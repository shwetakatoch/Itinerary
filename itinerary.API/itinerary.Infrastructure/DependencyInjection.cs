using itinerary.Application.Assistant;
using itinerary.Application.Trips;
using itinerary.Infrastructure.Assistant;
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

		// Created on first use, so the rest of the app runs without an AI key.
		services.AddSingleton(provider => GeminiChatClient.Create(provider.GetRequiredService<IConfiguration>()));
		services.AddHttpClient<IWeatherForecaster, OpenMeteoForecaster>(http => http.Timeout = TimeSpan.FromSeconds(10));

		services.AddMemoryCache();
		services.AddSingleton<RequestPacer>();
		services.AddHttpClient<IMapService, OpenStreetMapService>(http =>
		{
			http.Timeout = TimeSpan.FromSeconds(15);
			// The map servers require apps to identify themselves. No personal details here.
			http.DefaultRequestHeaders.UserAgent.ParseAdd("TravelPlannerLearningApp/1.0");
		});
		services.AddHealthChecks().AddDbContextCheck<AppDbContext>();

		return services;
	}
}
