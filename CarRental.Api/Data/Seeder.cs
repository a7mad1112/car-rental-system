using CarRental.Api.Models;

namespace CarRental.Api.Data;

public static class Seeder
{
    public static async Task SeedAsync(AppDbContext context)
    {
        if (!context.Users.Any(u => u.Email == "admin@carrental.com"))
        {
            var adminUser = new User
            {
                FirstName = "Admin",
                LastName = "User",
                Email = "admin@carrental.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                PhoneNumber = "1234567890",
                Role = "Admin",
                City = "System",
                Country = "System"
            };
            context.Users.Add(adminUser);
            await context.SaveChangesAsync();
        }

        if (context.Cars.Any())
        {
            return; // Cars DB has been seeded
        }

        var cars = new List<Car>
        {
            new Car
            {
                Make = "Toyota",
                Model = "Camry",
                Year = 2023,
                Category = "Sedan",
                Location = "New York",
                PricePerDay = 55.00m,
                ImageUrl = "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 5,
                FuelType = "Gasoline"
            },
            new Car
            {
                Make = "Honda",
                Model = "CR-V",
                Year = 2024,
                Category = "SUV",
                Location = "Los Angeles",
                PricePerDay = 75.00m,
                ImageUrl = "https://images.unsplash.com/photo-1568844293986-8d0400ba4704?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 5,
                FuelType = "Hybrid"
            },
            new Car
            {
                Make = "Tesla",
                Model = "Model 3",
                Year = 2023,
                Category = "Sedan",
                Location = "San Francisco",
                PricePerDay = 95.00m,
                ImageUrl = "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 5,
                FuelType = "Electric"
            },
            new Car
            {
                Make = "Ford",
                Model = "Mustang",
                Year = 2022,
                Category = "Sports",
                Location = "Miami",
                PricePerDay = 120.00m,
                ImageUrl = "https://images.unsplash.com/photo-1584345604476-8ac5e3bbda93?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 4,
                FuelType = "Gasoline"
            },
            new Car
            {
                Make = "Chevrolet",
                Model = "Tahoe",
                Year = 2024,
                Category = "SUV",
                Location = "Chicago",
                PricePerDay = 110.00m,
                ImageUrl = "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 7,
                FuelType = "Gasoline"
            },
            new Car
            {
                Make = "BMW",
                Model = "3 Series",
                Year = 2023,
                Category = "Luxury Sedan",
                Location = "New York",
                PricePerDay = 90.00m,
                ImageUrl = "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 5,
                FuelType = "Gasoline"
            },
            new Car
            {
                Make = "Audi",
                Model = "Q5",
                Year = 2024,
                Category = "Luxury SUV",
                Location = "Boston",
                PricePerDay = 100.00m,
                ImageUrl = "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 5,
                FuelType = "Gasoline"
            },
            new Car
            {
                Make = "Mercedes-Benz",
                Model = "C-Class",
                Year = 2023,
                Category = "Luxury Sedan",
                Location = "Los Angeles",
                PricePerDay = 105.00m,
                ImageUrl = "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800",
                IsAvailable = true,
                Transmission = "Automatic",
                Seats = 5,
                FuelType = "Gasoline"
            }
        };

        await context.Cars.AddRangeAsync(cars);
        await context.SaveChangesAsync();
    }
}
