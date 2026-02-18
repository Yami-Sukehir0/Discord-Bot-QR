import dotenv from "dotenv";

//Loading env vars
dotenv.config();

//validate config
if (!process.env.DISCORD_TOKEN) {
  throw new Error("DISCORD_TOKEN is required");
}

//import Discord.js
import { Client, GatewayIntentBits, AttachmentBuilder } from "discord.js";

// Import utility functions
import { parseQrArgs } from "./utils/qrParser.js";
import { buildQrUrl, downloadImageBuffer } from "./utils/qrApi.js";

//Create discord client with minimal intents
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
});

//Attach ready listener
client.once("clientReady", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

//Event handler for message creation
client.on("messageCreate", async (message) => {
  //ignore bot messages
  if (message.author.bot) return;

  //check prefix
  if (!message.content.startsWith("!qr")) return;
  const argsString = message.content.slice(3).trim(); //everything after !qr
  const parsed = parseQrArgs(argsString); //calling parse function written below
  // console.log(parsed);
  if (!parsed.ok) {
    await message.channel.send(
      `Usage: !qr [--size 300] [--color FF0000] <text> \nError : ${parsed.error}`
    );
    return;
  }
  const { text, size, color } = parsed.value;
  //Temporary reply to verify parsing
  await message.channel.send(
    `Parsed:\ntext=${text} \nsize = ${size}\ncolor =${color}`
  );
  const url = buildQrUrl({ text, size, color });
  try {
    const buffer = await downloadImageBuffer(url);

    const attachment = new AttachmentBuilder(buffer, { name: "qr.png" });
    await message.channel.send({
      content: "here is your QR code:",
      files: [attachment],
    });
    // await message.channel.send(url);
    console.log("QR URL =>", url);
  } catch (err) {
    console.error("Error generating QR code:", err);
    await message.channel.send("Failed to generate QR code");
  }
});

//Login
client.login(process.env.DISCORD_TOKEN);
console.log("Bot is ready to use");
