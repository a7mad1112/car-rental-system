namespace CarRental.Api.Models;

public class Car
{
    public int Id { get; set; }
    public string Make { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int Year { get; set; }
    public string Category { get; set; } = string.Empty; // SUV, Sedan, etc.
    public string Location { get; set; } = string.Empty;
    public decimal PricePerDay { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsAvailable { get; set; } = true;
    public string Transmission { get; set; } = string.Empty; // Automatic | Manual
    public int Seats { get; set; }
    public string FuelType { get; set; } = string.Empty;
}
