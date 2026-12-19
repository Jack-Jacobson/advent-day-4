import { App } from "@slack/bolt";
import { config } from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});


(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`Hi <@${event.user}>! Welcome.`)
        }
    });

    app.event('message', async({ event, client }) => {
        await client.reactions.add({
            channel: event.channel,
            timestamp: event.ts,
            name: 'star',
        });
    });

    app.message(/pineapple/i, async({ say }) => {
        await say ("It better not be on pizza.")
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Slack bot started")
})();