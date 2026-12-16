"use server";

import { loginUser } from "@/lib/services/loginService";

export async function loginAction(data: {
  username: string;
  password: string;
}) {
  return loginUser(data);
}
