import {StepScene} from "@vk-io/scenes";
import {logger} from "../../../utils/logger.ts";
import {connectBotInstructionText, connectBotInstructionVideoSource} from "../owner-onboarding-service.ts";

export const connect_bot_scene = new StepScene("connect_bot", [
    async (ctx) => {
        if (ctx.scene.step.firstTime)
        {
            // Send connect instructions text
            logger.info(`Sending connect instructions: owner=${ctx.senderId}`);
            await ctx.send({
                message: connectBotInstructionText(),
                attachment: connectBotInstructionVideoSource()
            })

            // Small pause to let owner read some text
            await new Promise(resolve => setTimeout(resolve, 2600))

            // Ask owner for bot access key
            logger.info(`Ask for bot access key: owner=${ctx.senderId}`)
            await ctx.send({
                message: "После настройки, отправьте созданный ключ в этот чат"
            })

            // Enter FSM state to await bot access key
            return
        }

        // Get bot access key
        const bot_access_key = ctx.text?.trim()

        if (!bot_access_key)
        {
            logger.warn(`Sent empty string instead of bot access key: owner=${ctx.senderId}`)
            await ctx.send("Неккоректный ключ. Повторите отправку")

            return
        }

        // Save bot access key locally
        logger.info(`Saving bot access key locally: owner=${ctx.senderId}}`)
        ctx.scene.state.bot_access_key = bot_access_key

        // TODO: Validate key

        // TODO: save key to the database

        await ctx.send("✅ Бот добавлен! Перейдем к настройке...")

        return ctx.scene.step.next()
    }
])