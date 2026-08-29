using CarRental.Api.DTOs.Auth;
using CarRental.Api.Services;
using Microsoft.AspNetCore.Mvc;

using System.Security.Claims;
using Microsoft.EntityFrameworkCore;

namespace CarRental.Api.Endpoints;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/auth/register", async ([FromBody] RegisterRequest request, IAuthService authService) =>
        {
            var response = await authService.RegisterAsync(request);
            if (response.Message == "Email is already in use.")
            {
                return Results.Conflict(response);
            }
            return Results.Created("/api/auth/me", response);
        });

        app.MapPost("/api/auth/login", async ([FromBody] LoginRequest request, IAuthService authService) =>
        {
            var response = await authService.LoginAsync(request);
            if (response.Message == "Invalid credentials")
            {
                return Results.Unauthorized();
            }
            return Results.Ok(response);
        });

        app.MapGet("/api/auth/me", (ClaimsPrincipal user) =>
        {
            var email = user.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value;
            var role = user.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;
            
            return Results.Ok(new { Email = email, Role = role });
        }).RequireAuthorization();

        app.MapGet("/api/auth/profile", async (ClaimsPrincipal user, CarRental.Api.Data.AppDbContext context) =>
        {
            var email = user.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value;
            var dbUser = await context.Users.FirstOrDefaultAsync(u => u.Email == email);
            if (dbUser == null) return Results.NotFound();
            
            // Exclude PasswordHash for security
            return Results.Ok(new {
                dbUser.FirstName,
                dbUser.LastName,
                dbUser.Email,
                dbUser.PhoneNumber,
                dbUser.DateOfBirth,
                dbUser.AddressLine1,
                dbUser.AddressLine2,
                dbUser.City,
                dbUser.Country,
                dbUser.DriversLicenseNumber
            });
        }).RequireAuthorization();

        app.MapPut("/api/auth/profile", async ([FromBody] CarRental.Api.DTOs.Auth.RegisterRequest request, ClaimsPrincipal user, CarRental.Api.Data.AppDbContext context) =>
        {
            var email = user.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value;
            var dbUser = await context.Users.FirstOrDefaultAsync(u => u.Email == email);
            
            if (dbUser == null) return Results.NotFound();

            dbUser.FirstName = request.FirstName;
            dbUser.LastName = request.LastName;
            dbUser.PhoneNumber = request.PhoneNumber;
            dbUser.AddressLine1 = request.AddressLine1;
            dbUser.AddressLine2 = request.AddressLine2;
            dbUser.City = request.City;
            dbUser.Country = request.Country;

            await context.SaveChangesAsync();
            return Results.Ok(new { Message = "Profile updated successfully" });
        }).RequireAuthorization();
    }
}
