require("dotenv").config();
const { Client, IntentsBitField} = require("discord.js");

const client = new Client( {
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
    ],
});

let currentGame;
let lastCharacter;
let targetPlayer;
let totalDeadTime; 
let x;
let currentGamePlayer;
function resetVars(){}
let players = [

    froztik =  {
    name: "froztik",
    tag: "1902",
    uuid: ""
},
    wildknife7 =  {
    name: "wildknife7",
    tag: "euw",
    uuid: ""
},
    fatmansballlover =  {
    name: "fatmansballlover",
    tag: "euw",
    uuid: ""
},
    foureskingaming =  {
    name: "foureskingaming",
    tag: "2456",
    uuid: ""
},
    yowhatthefucc =  {
    name: "yowhatthefucc",
    tag: "EUW",
    uuid: ""
},
    Schnible =  {
    name: "Schnible",
    tag: "door",
    uuid: ""
},
    Haeqaevi =  {
    name: "Haeqaevi",
    tag: "euw",
    uuid: ""
},
    Glock5UCCY =  {
    name: "Glock5UCCY",
    tag: "euw",
    uuid: ""
}]

//Retrieve UUID on every player

    

for (let i = 0; i < players.length; i++) {
   let fetchUUID = fetch(
    "https://europe.api.riotgames.com/riot/account/v1/accounts/by-riot-id/" + players[i].name + "/" + players[i].tag + "?api_key=RGAPI-cfc1c653-767a-4e7f-a0f9-1c6f6a7602a1");
        
    // FetchRes is the promise to resolve
    // it by using.then() method
    fetchUUID.then(res =>
        res.json()).then(d => {
            players[i].uuid = d.puuid
            
            //console.log(players[i])
        })
}

client.on("messageCreate", (message) => {
    if (message.author.bot) {
        return;
    }
    if (message.content === "69balls") {
        message.reply("hogrider")
    }
})

   client.on("messageCreate", (message) => {
    if (message.author.bot) {
        return;
    }
    for (let i = 0; i < players.length; i++) {
    if (message.content === "!game " + players[i].name) {
        targetPlayer = players[i].uuid
        callFetchGames()
        setTimeout(() => {
        message.reply("Last game " + players[i].name + " played " + lastCharacter + " and stared at a grey screen for " + totalDeadTime + "seconds")
        resetVars()    
        }, 500);
        
    }
    }
}) 

function callFetchGames() {
    let fetchGames = fetch(
    "https://europe.api.riotgames.com/lol/match/v5/matches/by-puuid/" + targetPlayer + "/ids?start=0&count=20&api_key=RGAPI-cfc1c653-767a-4e7f-a0f9-1c6f6a7602a1");
    console.log("HELL=?")   
    // FetchRes is the promise to resolve
    // it by using.then() method
    fetchGames.then(res =>
        res.json()).then(d => {
            console.log(d)
            currentGame = d[0]
            console.log(currentGame)
            loadCurrentGame();
        })
}


function loadCurrentGame() {
    let fetchCurrentGame = fetch(
        "https://europe.api.riotgames.com/lol/match/v5/matches/"+ currentGame +"?api_key=RGAPI-cfc1c653-767a-4e7f-a0f9-1c6f6a7602a1");
        fetchCurrentGame.then(res =>
            res.json()).then(d => {
                console.log(d)
                let participants = d.metadata.participants
                
                for (x = 0; x < participants.length; x++) {
                    if (participants[x] === targetPlayer) {
                        
                        console.log(x + " THIS IS THE PLAYER IN THE LOBBY")
                        console.log(x + " CURRENT PLAYER")
                        lastCharacter = d.info.participants[x].championName;
                        totalDeadTime = d.info.participants[x].totalTimeSpentDead
                }
                
                
            }
            });
}

//setInterval(() => {
    console.log(players)
//}, 3000);
client.login(process.env.TOKEN);


/*
https://developer.riotgames.com/apis#account-v1/GET_getByPuuid . Get player for match history

https://developer.riotgames.com/apis#account-v1/GET_getByRiotId . GET ID FROM PLAYERTAG

// froztik#1902                             NRWSX0zauMUS4d0unWriLJ0CTnC_0tjMcfL2Qfrcs4AREqT36jISthz2uhYF__-5hTDs9Wdw00rgKw
// wildknife7#EUW                           7HJFjo9YTRislDUB6JUzM9W1ymPgJ5g9SF16mr6Wma-6qxIvT1egFSTdPpBpkiDDmPuGa6w8aVQSxA
// fatmansballlover#EUW                     tUrRe6k2NCLwRU54vj2M2BcF23x9jOBgX4N6Alen1wzSXj0XlTLrpG9093eFrReM9unuoSeAFJFUkQ 
// foureskingaming#2456                     
// yowhatthefucc#EUW
// Schnible#DOOR
// Haeqaevi#EUW
// Glock5UCCY#EUW

https://europe.api.riotgames.com/lol/match/v5/matches/by-puuid/"PUUID HERE"/ids?start=0&count=20&api_key=RGAPI-cfc1c653-767a-4e7f-a0f9-1c6f6a7602a1

senaste 20 gamesen



SENASTE GAMET
https://europe.api.riotgames.com/lol/match/v5/matches/"MATCH ID HERE"?api_key=RGAPI-cfc1c653-767a-4e7f-a0f9-1c6f6a7602a1

*/