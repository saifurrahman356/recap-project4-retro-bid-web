"use server";
import { apiUrl } from "./types";
type RegisterInput = {
  username: string;
  password: string;
};

export async function registerUser(
  data: RegisterInput,
): Promise<{ success: boolean; message?: string }> {
  try {
    const response = await fetch(`${apiUrl}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      cache: "no-store",
    });

    const result = await response.json();

    if (response.status === 409) {
      return {
        success: false,
        message: "This username is already taken.",
      };
    }

    if (!response.ok) {
      return {
        success: false,
        message: result.message ?? "Registration failed.",
      };
    }

    return {
      success: true,
      message: "Account created successfully.",
    };
  } catch {
    return {
      success: false,
      message: "RetroBid is currently unavailable. Please try again.",
    };
  }
}
