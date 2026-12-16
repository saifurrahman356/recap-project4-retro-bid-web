import "server-only";
import { apiUrl } from "./types";
import { startSession } from "./sessionService";

type LoginInput = {
  username: string;
  password: string;
};

export async function loginUser(
  data: LoginInput,
): Promise<{ success: boolean; message?: string }> {
  try {
    const response = await fetch(`${apiUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      cache: "no-store",
    });

    const result = await response.json();

    if (response.status === 401) {
      return {
        success: false,
        message: "Invalid username or password.",
      };
    }

    if (!response.ok) {
      return {
        success: false,
        message: "Unable to sign in. Please try again.",
      };
    }

    if (result.accessToken) {
      await startSession(result.accessToken);
    } else {
      return {
        success: false,
        message: "Authentication token was not received.",
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      message: "RetroBid is temporarily unavailable.",
    };
  }
}
