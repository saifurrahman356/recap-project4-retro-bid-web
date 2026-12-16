"use server";
import { endSession } from "./sessionService";
import { redirect } from "next/navigation";

export async function logout() {
  await endSession();
  redirect("/");
}
