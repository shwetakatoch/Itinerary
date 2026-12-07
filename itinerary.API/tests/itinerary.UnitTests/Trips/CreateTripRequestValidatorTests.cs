using itinerary.Application.Trips;

namespace itinerary.UnitTests.Trips;

public sealed class CreateTripRequestValidatorTests
{
	private readonly CreateTripRequestValidator _validator = new();

	[Fact]
	public void Accepts_a_valid_request()
	{
		var request = new CreateTripRequest("Spring break", "Jaipur", new(2027, 4, 2), new(2027, 4, 9));

		Assert.True(_validator.Validate(request).IsValid);
	}

	[Fact]
	public void Reports_each_invalid_field()
	{
		var request = new CreateTripRequest("", "Jaipur", new(2027, 4, 9), new(2027, 4, 2));

		var fields = _validator.Validate(request).Errors.Select(error => error.PropertyName);

		Assert.Equal(["Title", "EndDate"], fields);
	}
}
