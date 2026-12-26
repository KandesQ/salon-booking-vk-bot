import express from 'express'

import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres"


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


export const app = express()

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
