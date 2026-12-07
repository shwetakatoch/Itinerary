using System.Net;
using System.Net.Http.Json;
using itinerary.Application.Trips;
using Microsoft.AspNetCore.Mvc;

namespace itinerary.IntegrationTests.Trips;

public sealed class TripsEndpointTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
	private readonly HttpClient _client = factory.CreateClient();

	[Fact]
	public async Task Trip_can_be_created_read_and_deleted()
	{
		var token = TestContext.Current.CancellationToken;
		var request = new CreateTripRequest("Spring break", "Jaipur", new(2027, 4, 2), new(2027, 4, 9));

		var created = await _client.PostAsJsonAsync("/api/trips", request, token);
		Assert.Equal(HttpStatusCode.Created, created.StatusCode);

		var location = created.Headers.Location;
		var trip = await _client.GetFromJsonAsync<TripDto>(location, token);
		Assert.Equal("Jaipur", trip!.Destination);

		var deleted = await _client.DeleteAsync(location, token);
		Assert.Equal(HttpStatusCode.NoContent, deleted.StatusCode);

		var missing = await _client.GetAsync(location, token);
		Assert.Equal(HttpStatusCode.NotFound, missing.StatusCode);
	}

	[Fact]
	public async Task Invalid_trip_returns_field_errors()
	{
		var token = TestContext.Current.CancellationToken;
		var request = new CreateTripRequest("Spring break", "Jaipur", new(2027, 4, 9), new(2027, 4, 2));

		var response = await _client.PostAsJsonAsync("/api/trips", request, token);

		Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
		var problem = await response.Content.ReadFromJsonAsync<ValidationProblemDetails>(token);
		Assert.Contains("EndDate", problem!.Errors.Keys);
	}
}
