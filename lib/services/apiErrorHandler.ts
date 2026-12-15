import { ApiError } from "@/lib/errors/ApiError";

export async function handleApiError(response: Response): Promise<never> {
  const messages: Record<number, string> = {
    400: "Invalid request. Please check your input.",
    401: "You need to sign in to continue.",
    403: "You don't have permission to perform this action.",
    404: "The requested resource could not be found.",
    409: "This action conflicts with the current state.",
    422: "The submitted data is invalid.",
    500: "Something went wrong on our server. Please try again later.",
    502: "The server is temporarily unavailable.",
    503: "The service is temporarily unavailable. Please try again later.",
  };

  let message = messages[response.status] ?? "An unexpected error occurred.";

  try {
    const body = await response.json();

    if (response.status >= 400 && response.status < 500) {
      message = Array.isArray(body.message)
        ? body.message.join(", ")
        : body.message || message;
    }
  } catch {}

  throw new ApiError(response.status, message);
}
