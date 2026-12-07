using System.ComponentModel;
using Microsoft.Extensions.AI;

namespace itinerary.Application.Assistant;

/// <summary>
/// The things the model may ask us to do. It only sees each tool's name and descriptions,
/// so write those as instructions to it.
/// </summary>
public sealed class TravelTools(IWeatherForecaster weather, IMapService maps)
{
	public const string Weather = "get_weather";
	public const string Directions = "get_route";

	public IList<AITool> All() =>
	[
		AIFunctionFactory.Create(GetWeatherAsync, Weather),
		AIFunctionFactory.Create(GetRouteAsync, Directions),
	];

	[Description("Road distance, travel time without traffic, and turn-by-turn directions between two places in India.")]
	private async Task<object> GetRouteAsync(
		[Description("Start: a hotel, station, landmark or area with its city, for example 'Jaipur Junction, Jaipur'. Never a private home address.")]
		string from,
		[Description("Destination, with its city, for example 'Amber Fort, Jaipur'.")]
		string to,
		[Description("How the traveller moves. Use Car for taxi and auto-rickshaw too.")]
		TravelMode mode,
		CancellationToken cancellationToken)
	{
		try
		{
			var start = await maps.FindAsync(from, cancellationToken);
			var end = await maps.FindAsync(to, cancellationToken);

			if (start is null || end is null)
			{
				var unknown = start is null ? from : to;
				return $"The map has no match for '{unknown}'. Ask for a nearby landmark or a fuller name.";
			}

			var route = await maps.RouteAsync(start, end, mode, cancellationToken);

			// The matched addresses go back too, so the model can notice a wrong match.
			return route is null
				? "No route was found between these places."
				: new { From = start.Address, To = end.Address, Mode = mode.ToString(), Route = route };
		}
		catch (Exception exception) when (exception is HttpRequestException or TaskCanceledException
			&& !cancellationToken.IsCancellationRequested)
		{
			return "The map service is not responding. Say that distances and directions are unavailable right now.";
		}
	}

	[Description("Daily weather forecast for a city or town in India, from today up to 16 days ahead.")]
	private async Task<object> GetWeatherAsync(
		[Description("City or town name only, for example 'Munnar'.")] string place,
		CancellationToken cancellationToken)
	{
		// A failed lookup is described to the model, so it can tell the traveller.
		try
		{
			var forecast = await weather.GetForecastAsync(place, cancellationToken);

			return forecast is null
				? $"No town called '{place}' was found. Ask for the name of a nearby town."
				: forecast;
		}
		catch (Exception exception) when (exception is HttpRequestException or TaskCanceledException
			&& !cancellationToken.IsCancellationRequested)
		{
			return "The weather service is not responding. Say that live weather is unavailable right now.";
		}
	}
}
