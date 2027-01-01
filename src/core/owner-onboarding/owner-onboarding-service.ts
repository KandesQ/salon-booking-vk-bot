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


const connect_bot_instruction: string = await readFile(
    new URL("./templates/connect-bot-instruction.txt", import.meta.url),
    "utf-8"
)

/**
 * Returns connect bot instruction text.
 *
 * @returns Connect bot instruction text.
 */
export function connectBotInstructionText(): string {
  return connect_bot_instruction
}

/**
 * Returns ID of the bot connection instruction video.
 *
 * @remarks
 * The video already uploaded to the service's VK community.
 * The attachment ID is extracted from the video's URL in the community.
 *
 * @returns The connect bot instruction video ID.
 */
export function connectBotInstructionVideoSource(): string {
  return "video-244630664_456239017"
}