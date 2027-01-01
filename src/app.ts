import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres";
import { Keyboard, VK } from "vk-io";
import { SceneManager } from "@vk-io/scenes";
import {
  greetOwner
} from "./core/owner-onboarding/owner-onboarding-service.ts";
import { logger } from "./utils/logger.ts";
import {SessionManager} from "@vk-io/session";
import {connect_bot_scene} from "./core/owner-onboarding/scenes/connect-bot-scene.ts";


// ----- DB instantiation -----
const { POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB, POSTGRES_PORT } =
  process.env;

if (!POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DB || !POSTGRES_PORT) {
  throw new Error("Missing PostgreSQL environment variables");
}

const DATABASE_URL = `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:${POSTGRES_PORT}/${POSTGRES_DB}`;

export const db = drizzle({
  connection: {
    url: DATABASE_URL,
  },
});
// ----- DB instantiation -----


// ----- Command Aggregation Root -----
const vk = new VK({
  token: String(process.env.VK_ACCESS_KEY),
});

const sessionManager = new SessionManager()
const sceneManager = new SceneManager()

vk.updates.on("message_new", sessionManager.middleware)
vk.updates.on("message_new", sceneManager.middleware)
vk.updates.on("message_new", sceneManager.middlewareIntercept)

// Register scenes
sceneManager.addScenes([
    connect_bot_scene
])

// Add new user command here...
const appUserCommands = {
  start: "Начать",
};

// Add new system command here...
const appSystemCommands = {
  connect_bot: "connect_bot"
}

vk.updates.on("message_new", async (ctx) => {
  const user_command: string = String(ctx.text?.trim());

  // Process user commands
  switch (user_command) {
    // Add command handler here...

    case appUserCommands.start:
      const user = (await vk.api.users.get({ user_ids: [ctx.senderId] })).pop();

      if (!user) {
        logger.error(`Failed to fetch user=${ctx.senderId}: not found`)
        throw new Error(`User with id ${ctx.senderId} was not found`);
      }

      const keyboard = Keyboard.builder()
        .textButton({
          label: "Добавить бота",
          color: Keyboard.PRIMARY_COLOR,
          payload: {
            command: "connect_bot"
          }
        }).oneTime()

      logger.info(`Sending greetings: user=${ctx.senderId}`)
      await ctx.send({
        message: greetOwner(user["first_name"]),
        keyboard: keyboard
      });
  }

  const system_command: string = ctx.messagePayload?.command.trim()

    // Process system commands
    switch (system_command) {
      // Add system commands here...

      case appSystemCommands.connect_bot:
        return ctx.scene.enter("connect_bot")
  }
});
// ----- Command Aggregation Root -----

vk.updates.start();
