export const apiUrl = process.env.RETROBID_API_URL ?? "http://localhost:4000";

export type CurrentUser = {
  username: string;
};
