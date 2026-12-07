using itinerary.Application.Assistant;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace itinerary.API.ErrorHandling;

/// <summary>Turns AI provider failures into 429 or 503 problem details.</summary>
internal sealed class AssistantExceptionHandler(
	IProblemDetailsService problemDetailsService,
	ILogger<AssistantExceptionHandler> logger) : IExceptionHandler
{
	public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
	{
		if (exception is not AssistantUnavailableException unavailable)
		{
			return false;
		}

		logger.LogWarning(unavailable, "The assistant could not answer.");

		var status = unavailable.IsRateLimit
			? StatusCodes.Status429TooManyRequests
			: StatusCodes.Status503ServiceUnavailable;
		httpContext.Response.StatusCode = status;

		return await problemDetailsService.TryWriteAsync(new ProblemDetailsContext
		{
			HttpContext = httpContext,
			ProblemDetails = new ProblemDetails { Status = status, Title = unavailable.Message },
		});
	}
}
