using CarRental.Api.DTOs.Auth;
using CarRental.Api.Models;

namespace CarRental.Api.Services;

public interface IAuthService
{
    Task<AuthResponse> RegisterAsync(RegisterRequest request);
    Task<AuthResponse> LoginAsync(LoginRequest request);
}
