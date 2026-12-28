import Mustache from "mustache";
import { readFile } from "node:fs/promises";


const greeting: string = await readFile(
  new URL("./templates/greetings.txt", import.meta.url),
  "utf-8",
);

/**
 * Returns onboarding greeting message for the salon owner
 *
 * @param first_name - VK account first name.
 * @returns Rendered greeting message.
 */
export function greetOwner(first_name: string) {
  return Mustache.render(greeting, { first_name: first_name });
}
