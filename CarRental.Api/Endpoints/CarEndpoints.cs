using CarRental.Api.Data;
using CarRental.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace CarRental.Api.Endpoints;

public static class CarEndpoints
{
    public static void MapCarEndpoints(this IEndpointRouteBuilder app)
    {
        // Cars
        app.MapGet("/api/cars", async (
            AppDbContext context,
            [FromQuery] string? location,
            [FromQuery] string? category,
            [FromQuery] DateTime? startDate,
            [FromQuery] DateTime? endDate) =>
        {
            var query = context.Cars.AsQueryable();

            if (!string.IsNullOrEmpty(location))
                query = query.Where(c => c.Location.Contains(location));
                
            if (!string.IsNullOrEmpty(category) && category != "All")
                query = query.Where(c => c.Category == category);

            // Simple availability check if dates are provided
            if (startDate.HasValue && endDate.HasValue)
            {
                var bookedCarIds = await context.Bookings
                    .Where(b => b.Status != "Cancelled" && 
                                b.StartDate < endDate.Value && 
                                b.EndDate > startDate.Value)
                    .Select(b => b.CarId)
                    .ToListAsync();

                query = query.Where(c => !bookedCarIds.Contains(c.Id));
            }

            var cars = await query.ToListAsync();
            return Results.Ok(cars);
        }).RequireAuthorization();

        app.MapGet("/api/cars/{id}", async (int id, AppDbContext context) =>
        {
            var car = await context.Cars.FindAsync(id);
            return car != null ? Results.Ok(car) : Results.NotFound();
        }).RequireAuthorization();

        // Bookings
        app.MapPost("/api/bookings", async ([FromBody] Booking bookingRequest, ClaimsPrincipal user, AppDbContext context) =>
        {
            var userIdStr = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Results.Unauthorized();

            var car = await context.Cars.FindAsync(bookingRequest.CarId);
            if (car == null) return Results.NotFound("Car not found");

            // Calculate total price based on days
            var days = (bookingRequest.EndDate - bookingRequest.StartDate).Days;
            if (days <= 0) days = 1; // Minimum 1 day

            var booking = new Booking
            {
                UserId = userId,
                CarId = bookingRequest.CarId,
                StartDate = bookingRequest.StartDate,
                EndDate = bookingRequest.EndDate,
                TotalPrice = days * car.PricePerDay,
                Status = "Confirmed"
            };

            context.Bookings.Add(booking);
            await context.SaveChangesAsync();

            return Results.Ok(booking);
        }).RequireAuthorization();

        app.MapGet("/api/bookings/my", async (ClaimsPrincipal user, AppDbContext context) =>
        {
            var userIdStr = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(userIdStr, out int userId)) return Results.Unauthorized();

            var bookings = await context.Bookings
                .Include(b => b.Car)
                .Where(b => b.UserId == userId)
                .OrderByDescending(b => b.CreatedAt)
                .ToListAsync();

            return Results.Ok(bookings);
        }).RequireAuthorization();
    }
}
