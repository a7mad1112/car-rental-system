using CarRental.Api.DTOs.Auth;
using CarRental.Api.Services;
using Microsoft.AspNetCore.Mvc;

using System.Security.Claims;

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
    }
}
