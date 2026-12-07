using FluentValidation;
using itinerary.Application.Assistant;
using itinerary.Application.Trips;
using Microsoft.Extensions.DependencyInjection;

namespace itinerary.Application;

public static class DependencyInjection
{
	public static IServiceCollection AddApplication(this IServiceCollection services)
	{
		services.AddSingleton(TimeProvider.System);
		services.AddValidatorsFromAssembly(typeof(DependencyInjection).Assembly);
		services.AddScoped<ITripService, TripService>();
		services.AddScoped<IAssistantService, AssistantService>();
		services.AddScoped<TravelTools>();

		return services;
	}
}
