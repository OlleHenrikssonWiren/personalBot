require("dotenv").config();
const { EmbedBuilder } = require('discord.js');
const { Client, IntentsBitField} = require("discord.js");
const { ActionRowBuilder, ButtonBuilder, ButtonStyle, SlashCommandBuilder } = require('discord.js');
const fs = require("fs");
const dns = require("dns");
const {URL} = require("url");

const TOKEN = process.env.DISCORD_TOKEN;

const client = new Client( {
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
    ],
});

client.commands = new Map();

const commandFiles = fs.readdirSync("./src/commands").filter(file => file.endsWith(".js"));

const submitCommand = require("./commands/submit.js");

const pendingSubmissions = {};

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    client.commands.set(command.name, command);
}

client.on("messageCreate", message => {
    if (!message.content.startsWith("!!") || message.author.bot) {
        return;
    }
    const args = message.content.slice(2).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);
    if (command) command.execute(message, args);
})

client.once("ready", () => {
    console.log(`Logged in as ${client.user.tag}!`);
})
console.log(TOKEN)
client.login(TOKEN)


client.on('messageCreate', message => {
    if (message.author.bot) return; // Ignore bot messages
    if (message.content === '!!ping') {
        message.channel.send('Pong!');
    }
});

// Forward button interactions to submit.js handler
client.on("interactionCreate", async (interaction) => {
    await submitCommand.handleButtonInteraction(interaction);
});


