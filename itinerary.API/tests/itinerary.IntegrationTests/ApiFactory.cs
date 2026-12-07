using itinerary.Infrastructure.Persistence;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace itinerary.IntegrationTests;

/// <summary>Runs the API in memory against a throwaway LocalDB database.</summary>
public sealed class ApiFactory : WebApplicationFactory<Program>, IAsyncLifetime
{
	private readonly string _connectionString =
		$"Server=(localdb)\\MSSQLLocalDB;Database=ItineraryTests_{Guid.NewGuid():N};Trusted_Connection=True;TrustServerCertificate=True";

	protected override void ConfigureWebHost(IWebHostBuilder builder) =>
		builder.UseSetting("ConnectionStrings:Default", _connectionString);

	public async ValueTask InitializeAsync()
	{
		await using var scope = Services.CreateAsyncScope();
		await scope.ServiceProvider.GetRequiredService<AppDbContext>().Database.MigrateAsync();
	}

	public override async ValueTask DisposeAsync()
	{
		await using (var scope = Services.CreateAsyncScope())
		{
			await scope.ServiceProvider.GetRequiredService<AppDbContext>().Database.EnsureDeletedAsync();
		}

		await base.DisposeAsync();
	}
}
