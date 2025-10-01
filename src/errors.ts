import type { AxiosError } from "axios";

/**
 * Convert an unknown thrown value (often an AxiosError) into a friendly Error.
 *
 * - If the value is an AxiosError, returns an Error with a clearer message.
 * - If it's already an Error, returns it.
 * - Otherwise, stringifies the value into an Error.
 *
 * subject is used to make messages like "Location \"foo\" not found" or
 * "Failed to fetch Location \"foo\": <axios message>".
 */
export function toFriendlyError(err: unknown, subject?: string): Error {
  const maybeAxios = err as AxiosError | Error | undefined;

  if (maybeAxios && (maybeAxios as AxiosError).isAxiosError) {
    const axiosErr = maybeAxios as AxiosError;
    const status = axiosErr.response?.status;
    if (status === 404) {
      return new Error(`${subject ?? "Resource"} not found`);
    }
    return new Error(
      `Failed to fetch ${subject ?? "resource"}: ${axiosErr.message}`
    );
  }

  if (maybeAxios instanceof Error) return maybeAxios;

  return new Error(String(err));
}

export default toFriendlyError;
