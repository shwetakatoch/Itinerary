using FluentValidation;
using itinerary.Domain.Trips;

namespace itinerary.Application.Trips;

public sealed class CreateTripRequestValidator : AbstractValidator<CreateTripRequest>
{
	public CreateTripRequestValidator()
	{
		RuleFor(x => x.Title).NotEmpty().MaximumLength(Trip.TitleMaxLength);
		RuleFor(x => x.Destination).NotEmpty().MaximumLength(Trip.DestinationMaxLength);
		RuleFor(x => x.StartDate).NotEmpty();
		RuleFor(x => x.EndDate)
			.NotEmpty()
			.GreaterThanOrEqualTo(x => x.StartDate)
			.WithMessage("End date cannot be before start date.");
	}
}
