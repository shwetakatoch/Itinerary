using itinerary.Application.Trips;
using itinerary.Infrastructure.Persistence;
using itinerary.Infrastructure.Persistence.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace itinerary.Infrastructure;

public static class DependencyInjection
{
	public static IServiceCollection AddInfrastructure(this IServiceCollection services)
	{
		services.AddDbContext<AppDbContext>((provider, options) =>
		{
			var connectionString = provider.GetRequiredService<IConfiguration>().GetConnectionString("Default")
				?? throw new InvalidOperationException("Connection string 'Default' is not configured.");

			options.UseSqlServer(connectionString);
		});

		services.AddScoped<ITripRepository, TripRepository>();
		services.AddHealthChecks().AddDbContextCheck<AppDbContext>();

		return services;
	}
}
