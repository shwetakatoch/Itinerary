using System.Globalization;
using System.Net.Http.Json;
using System.Text.Json.Serialization;
using itinerary.Application.Assistant;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Configuration;

namespace itinerary.Infrastructure.Assistant;

/// <summary>
/// Place search by Nominatim and routing by routing.openstreetmap.de. Both are free, shared
/// community servers for light use: https://operations.osmfoundation.org/policies/nominatim/
/// </summary>
internal sealed class OpenStreetMapService(
	HttpClient http,
	IMemoryCache cache,
	RequestPacer pacer,
	IConfiguration configuration) : IMapService
{
	private const int MaxSteps = 30;

	public async Task<Place?> FindAsync(string query, CancellationToken cancellationToken)
	{
		var url = $"{Setting("Maps:SearchUrl")}?format=jsonv2&limit=1&countrycodes=in&q={Uri.EscapeDataString(query.Trim())}";

		var matches = await GetCachedAsync<List<Match>>(url, cancellationToken);

		return matches is [var match, ..]
			? new Place(
				match.DisplayName,
				double.Parse(match.Latitude, CultureInfo.InvariantCulture),
				double.Parse(match.Longitude, CultureInfo.InvariantCulture))
			: null;
	}

	public async Task<Route?> RouteAsync(Place from, Place to, TravelMode mode, CancellationToken cancellationToken)
	{
		var profile = mode switch
		{
			TravelMode.Car => "car",
			TravelMode.Bicycle => "bike",
			_ => "foot",
		};

		// The routing server wants longitude first; the website link wants latitude first.
		var url = $"{Setting("Maps:RoutingUrl")}/routed-{profile}/route/v1/driving/" +
			FormattableString.Invariant($"{from.Longitude},{from.Latitude};{to.Longitude},{to.Latitude}") +
			"?overview=false&steps=true";

		var response = await GetCachedAsync<RouteResponse>(url, cancellationToken);

		if (response?.Routes is not [var route, ..])
		{
			return null;
		}

		var link = $"https://www.openstreetmap.org/directions?engine=fossgis_osrm_{profile}&route=" +
			FormattableString.Invariant($"{from.Latitude},{from.Longitude};{to.Latitude},{to.Longitude}");

		return new Route(
			Math.Round(route.Distance / 1000, 1),
			(int)Math.Round(route.Duration / 60),
			Describe(route.Legs.SelectMany(leg => leg.Steps)),
			link);
	}

	/// <summary>An empty setting switches the service off without changing code.</summary>
	private string Setting(string key) =>
		configuration[key] is { Length: > 0 } value
			? value.TrimEnd('/')
			: throw new HttpRequestException($"The map service is switched off ({key} is empty).");

	private async Task<T?> GetCachedAsync<T>(string url, CancellationToken cancellationToken) =>
		await cache.GetOrCreateAsync(url, async entry =>
		{
			entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromHours(24);
			await pacer.WaitTurnAsync(cancellationToken);

			return await http.GetFromJsonAsync<T>(url, cancellationToken);
		});

	/// <summary>Turns the routing data into short sentences.</summary>
	private static List<string> Describe(IEnumerable<Step> steps)
	{
		var lines = steps.Select(Describe).ToList();

		// A long walk can have 60+ turns. Keep the start and the end; the map link has the rest.
		if (lines.Count > MaxSteps)
		{
			var skipped = lines.Count - MaxSteps;
			lines.RemoveRange(MaxSteps - 10, skipped);
			lines.Insert(MaxSteps - 10, $"({skipped} more turns: see the map link)");
		}

		return lines;
	}

	private static string Describe(Step step)
	{
		var direction = step.Maneuver.Modifier;
		var action = step.Maneuver.Type switch
		{
			"depart" => "Start",
			"arrive" => "Arrive",
			"roundabout" or "rotary" => $"At the roundabout take exit {step.Maneuver.Exit}",
			_ when direction is null or "straight" => "Continue straight",
			_ when direction == "uturn" => "Make a U-turn",
			_ => $"Go {direction}",
		};
		var road = string.IsNullOrEmpty(step.Name) ? "" : $" on {step.Name}";
		var length = step.Distance >= 1000
			? FormattableString.Invariant($" for {step.Distance / 1000:0.0} km")
			: step.Distance > 0 ? FormattableString.Invariant($" for {step.Distance:0} m") : "";

		return action + road + length;
	}

	private sealed record Match(
		[property: JsonPropertyName("display_name")] string DisplayName,
		[property: JsonPropertyName("lat")] string Latitude,
		[property: JsonPropertyName("lon")] string Longitude);

	private sealed record RouteResponse(IReadOnlyList<FoundRoute> Routes);

	private sealed record FoundRoute(double Distance, double Duration, IReadOnlyList<Leg> Legs);

	private sealed record Leg(IReadOnlyList<Step> Steps);

	private sealed record Step(double Distance, string? Name, Maneuver Maneuver);

	private sealed record Maneuver(string Type, string? Modifier, int? Exit);
}
