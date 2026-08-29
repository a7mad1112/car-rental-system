using CarRental.Api.Data;
using CarRental.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace CarRental.Api.Endpoints;

public static class AdminEndpoints
{
    public static void MapAdminEndpoints(this IEndpointRouteBuilder app)
    {
        // CAR MANAGEMENT
        app.MapPost("/api/admin/cars", async ([FromBody] Car car, AppDbContext context) =>
        {
            context.Cars.Add(car);
            await context.SaveChangesAsync();
            return Results.Created($"/api/cars/{car.Id}", car);
        }).RequireAuthorization(new Microsoft.AspNetCore.Authorization.AuthorizeAttribute { Roles = "Admin" });

        app.MapPut("/api/admin/cars/{id}", async (int id, [FromBody] Car updatedCar, AppDbContext context) =>
        {
            var car = await context.Cars.FindAsync(id);
            if (car == null) return Results.NotFound();

            car.Make = updatedCar.Make;
            car.Model = updatedCar.Model;
            car.Year = updatedCar.Year;
            car.Category = updatedCar.Category;
            car.Location = updatedCar.Location;
            car.PricePerDay = updatedCar.PricePerDay;
            car.ImageUrl = updatedCar.ImageUrl;
            car.IsAvailable = updatedCar.IsAvailable;
            car.Transmission = updatedCar.Transmission;
            car.Seats = updatedCar.Seats;
            car.FuelType = updatedCar.FuelType;

            await context.SaveChangesAsync();
            return Results.Ok(car);
        }).RequireAuthorization(new Microsoft.AspNetCore.Authorization.AuthorizeAttribute { Roles = "Admin" });

        app.MapDelete("/api/admin/cars/{id}", async (int id, AppDbContext context) =>
        {
            var car = await context.Cars.FindAsync(id);
            if (car == null) return Results.NotFound();

            context.Cars.Remove(car);
            await context.SaveChangesAsync();
            return Results.NoContent();
        }).RequireAuthorization(new Microsoft.AspNetCore.Authorization.AuthorizeAttribute { Roles = "Admin" });

        // BOOKING MANAGEMENT
        app.MapGet("/api/admin/bookings", async (AppDbContext context) =>
        {
            var bookings = await context.Bookings
                .Include(b => b.Car)
                .Include(b => b.User)
                .OrderByDescending(b => b.CreatedAt)
                .ToListAsync();

            return Results.Ok(bookings);
        }).RequireAuthorization(new Microsoft.AspNetCore.Authorization.AuthorizeAttribute { Roles = "Admin" });

        app.MapPut("/api/admin/bookings/{id}/status", async (int id, [FromBody] UpdateBookingStatusRequest request, AppDbContext context) =>
        {
            var booking = await context.Bookings.FindAsync(id);
            if (booking == null) return Results.NotFound();

            booking.Status = request.Status; // e.g. "Confirmed", "Cancelled", "Completed"
            await context.SaveChangesAsync();
            return Results.Ok(booking);
        }).RequireAuthorization(new Microsoft.AspNetCore.Authorization.AuthorizeAttribute { Roles = "Admin" });
    }
}

public class UpdateBookingStatusRequest
{
    public string Status { get; set; } = string.Empty;
}
