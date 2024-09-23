const { Client, IntentsBitField} = require("discord.js");

const client = new Client( {
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
    ],
});

client.login("NTE3NzU3OTAzMzk1MDk0NTQx.GIHncN.xHdem29UvHB15PVrijMhm1i1Ir4Ke4peg6FYxU");