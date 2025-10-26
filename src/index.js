require("dotenv").config();
const { EmbedBuilder } = require('discord.js');
const { Client, IntentsBitField} = require("discord.js");
const { ActionRowBuilder, ButtonBuilder, ButtonStyle, SlashCommandBuilder } = require('discord.js');
const fs = require("fs");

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


// LEAGUE OF LEGENDS PART
// let currentGame;
// let lastCharacter;
// let targetPlayer;
// let totalDeadTime; 
// let x;
// let currentGamePlayer;
// function resetVars(){}
// let players = [

//     froztik =  {
//     name: "froztik",
//     tag: "1902",
//     uuid: ""
// },
//     wildknife7 =  {
//     name: "wildknife7",
//     tag: "euw",
//     uuid: ""
// },
//     fatmansballlover =  {
//     name: "fatmansballlover",
//     tag: "euw",
//     uuid: ""
// },
//     foureskingaming =  {
//     name: "foureskingaming",
//     tag: "2456",
//     uuid: ""
// },
//     yowhatthefucc =  {
//     name: "yowhatthefucc",
//     tag: "EUW",
//     uuid: ""
// },
//     Schnible =  {
//     name: "Schnible",
//     tag: "door",
//     uuid: ""
// },
//     Haeqaevi =  {
//     name: "Haeqaevi",
//     tag: "euw",
//     uuid: ""
// },
//     Glock5UCCY =  {
//     name: "Glock5UCCY",
//     tag: "euw",
//     uuid: ""
// }]

// //Retrieve UUID on every player

    

// for (let i = 0; i < players.length; i++) {
//    let fetchUUID = fetch(
//     "https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/" + players[i].name + "/" + players[i].tag + "?api_key=RGAPI-f87e89b9-3343-4223-bf6c-c06560662396");
        
//     // FetchRes is the promise to resolve
//     // it by using.then() method
//     fetchUUID.then(res =>
//         res.json()).then(d => {
//             players[i].uuid = d.puuid
            
//             //console.log(players[i])
//         })
// }



//    client.on("messageCreate", (message) => {
//     if (message.author.bot) {
//         return;
//     }
//     for (let i = 0; i < players.length; i++) {
//     if (message.content === "!game " + players[i].name) {
//         targetPlayer = players[i].uuid
//         callFetchGames()
//         let embedGame;
//         let embedNext;
        
//         setTimeout(() => {
            
        
//         let currentGameOn = currentGame;
//         let lastCharacterOn = lastCharacter;
//         let targetPlayerOn = targetPlayer;
//         let totalDeadTimeOn = totalDeadTime; 
//         let xOn = x;
//         let currentGamePlayerOn = currentGamePlayer;
//         }, 300);
//         setTimeout(() => {
//         //message.reply("Last game " + players[i].name + " played " + lastCharacter + " and stared at a grey screen for " + totalDeadTime + "seconds")
//         embedGame = new EmbedBuilder()
//         .setTitle("Peed Game Tracker")
//         .addFields(
//             {
//             name: "Played",
//             value: "players[i].name",
//             inline: true
//             },
//             {
//             name: "Champion played",
//             value: "lastCharacter + \n\n**  **",
//             inline: true
//             },
//             {
//             name: "Time spent away from Leauge",
//             value: "Hoppas du kan räkna ut det!!!!\n\n** **",
//             inline: false
//             },
//             {
//             name: "Time stared at gray screen",
//             value: "totalDeadTimeOn",
//             inline: false
//             },
//         )
//         .setImage("https://media.discordapp.net/attachments/968603285953060955/1287842067405344869/Earl_the_Divine.png?ex=66f303e3&is=66f1b263&hm=6d2fce0e68cacd0caaa1676423f2a4f7eb35184d0b1f5e4e5656f04d1cb2b031&=&format=webp&quality=lossless&width=675&height=675")
//         .setColor("#008080")
//         .setTimestamp();
        
//         embedNext = new EmbedBuilder()
//         .setDescription("FF")
//     }, 500);
//     setTimeout(() => {
//     message.reply(
//                 { embeds: [
//                     embedGame,
//                     embedNext
//                 ] },
            
//             );    
//     }, 1000);
//     setTimeout(() => {
//     resetVars()     
//      }, 1200);
           
        
        
//     }
//     }
// }) 

// function callFetchGames() {
//     let fetchGames = fetch(
//     "https://europe.api.riotgames.com/lol/match/v5/matches/by-puuid/" + targetPlayer + "/ids?start=0&count=20&api_key=RGAPI-f87e89b9-3343-4223-bf6c-c06560662396");
//     console.log("HELL=?")   
//     // FetchRes is the promise to resolve
//     // it by using.then() method
//     fetchGames.then(res =>
//         res.json()).then(d => {
//             console.log(d)
//             currentGame = d[0]
//             console.log(currentGame)
//             loadCurrentGame();
//         })
// }


// function loadCurrentGame() {
//     let fetchCurrentGame = fetch(
//         "https://europe.api.riotgames.com/lol/match/v5/matches/"+ currentGame +"?api_key=RGAPI-f87e89b9-3343-4223-bf6c-c06560662396");
//         fetchCurrentGame.then(res =>
//             res.json()).then(d => {
//                 console.log(d)
//                 let participants = d.metadata.participants
                
//                 for (x = 0; x < participants.length; x++) {
//                     if (participants[x] === targetPlayer) {
                        
//                         console.log(x + " THIS IS THE PLAYER IN THE LOBBY")
//                         console.log(x + " CURRENT PLAYER")
//                         lastCharacter = d.info.participants[x].championName;
//                         totalDeadTime = d.info.participants[x].totalTimeSpentDead
//                 }
                
                
//             }
//             });
// }
/**
client.on("messageCreate", (message) => {
    if (message.author.bot) {
        return;
    }
    if (message.content === "69test") {
        console.log("69test")
        const embedGame = new EmbedBuilder()
  .setTitle("Peed Game Tracker")
  .addFields(
    {
      name: "Gamemode",
      value: "Summoners' Rift",
      inline: true
    },
    {
      name: "Champion played",
      value: "Cho' Gath\n\n**  **",
      inline: true
    },
    {
      name: "Time spent away from Leauge",
      value: "Hoppas du kan räkna ut det!!!!\n\n** **",
      inline: false
    },
    {
      name: "Kanske kommer vara en knapp",
      value: "hogrider",
      inline: false
    },
  )
  .setImage("https://media.discordapp.net/attachments/968603285953060955/1287842067405344869/Earl_the_Divine.png?ex=66f303e3&is=66f1b263&hm=6d2fce0e68cacd0caaa1676423f2a4f7eb35184d0b1f5e4e5656f04d1cb2b031&=&format=webp&quality=lossless&width=675&height=675")
  .setColor("#008080")
  .setTimestamp();
  
  const embedNext = new EmbedBuilder()
  .setDescription("FF")
    message.reply(
        { embeds: [
            embedGame,
            embedNext
        ] },
    
    );

    }
})
/* */
