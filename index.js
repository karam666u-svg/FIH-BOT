const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log(✅ Logged in as ${client.user.tag});
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (message.content === "!apply") {
    message.reply(
      "*Faith In Heaven – Application*\n\n" +
      "Reply with:\n" +
      "1️⃣ Your Town Hall level\n" +
      "2️⃣ War activity (Yes / No)\n" +
      "3️⃣ Discord activity level"
    );
  }
});

client.login(process.env.TOKEN);
