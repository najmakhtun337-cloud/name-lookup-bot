const TelegramBot = require("node-telegram-bot-api");
const fs = require("fs");

// এখানে নিজের Telegram BOT_TOKEN বসাও
const TOKEN = "8562351786:AAFdwiGH87w1NIA4QEjpn3P0eVx3He3cxRs";
const bot = new TelegramBot(TOKEN, { polling: true });

// Local database load
const db = JSON.parse(fs.readFileSync("database.json"));

// Start command
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "👋 Welcome!\nSend:\n/name 01XXXXXXXXX"
  );
});

// Name lookup command
bot.onText(/\/name (.+)/, (msg, match) => {
  const number = match[1].trim();
  const name = db[number];

  if (name) {
    bot.sendMessage(
      msg.chat.id,
      `📞 Number: ${number}\n👤 Name: ${name}`
    );
  } else {
    bot.sendMessage(
      msg.chat.id,
      `❌ No name found for ${number}`
    );
  }
});
