using FluentValidation;
using itinerary.Domain.Common;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace itinerary.API.ErrorHandling;

/// <summary>Turns validation and business rule failures into 400 problem details.</summary>
internal sealed class ValidationExceptionHandler(IProblemDetailsService problemDetailsService) : IExceptionHandler
{
	public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
	{
		ProblemDetails? problem = exception switch
		{
			ValidationException validation => new ValidationProblemDetails(
				validation.Errors
					.GroupBy(error => error.PropertyName)
					.ToDictionary(group => group.Key, group => group.Select(error => error.ErrorMessage).ToArray())),
			DomainException domain => new ProblemDetails { Title = domain.Message },
			_ => null,
		};

		if (problem is null)
		{
			return false;
		}

		problem.Status = StatusCodes.Status400BadRequest;
		httpContext.Response.StatusCode = StatusCodes.Status400BadRequest;

		return await problemDetailsService.TryWriteAsync(new ProblemDetailsContext
		{
			HttpContext = httpContext,
			ProblemDetails = problem,
			Exception = exception,
		});
	}
}
