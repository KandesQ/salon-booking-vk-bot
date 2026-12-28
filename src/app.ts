import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres"
import { VK } from 'vk-io';

// ----- DB instantiation -----
const {
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DB,
  POSTGRES_PORT,
} = process.env;

if (
  !POSTGRES_USER ||
  !POSTGRES_PASSWORD ||
  !POSTGRES_DB ||
  !POSTGRES_PORT
) {
  throw new Error("Missing PostgreSQL environment variables");
}

const DATABASE_URL = `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:${POSTGRES_PORT}/${POSTGRES_DB}`;

export const db = drizzle({
    connection: {
        url: DATABASE_URL,
    }
})
// ----- DB instantiation -----


// ----- Command Aggregation Root -----
const vk = new VK({
  token: String(process.env.VK_ACCESS_KEY)
})

// Add new command here...
const appCommands = {
    start: "Начать",

}

vk.updates.on("message_new", async ctx => {
  const cmd: String = String(ctx.text?.trim())
  
  switch (cmd)
  {
    // Add command handler here...
  }
})
// ----- Command Aggregation Root -----


vk.updates.start()