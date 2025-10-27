const { EmbedBuilder } = require('discord.js');

let vars = {
        "veryHigh": {
            "name": "veryHigh",
            "desc": "",
            "tresh": 16,
            "color": "#ff0707",
            "img": "https://i.pinimg.com/236x/68/7d/8d/687d8d5e4c6b991f15388fe6b85fcc37.jpg",
        },
        "high": {
            "name": "high",
            "desc": "",
            "tresh": 11,
            "color": "#fbff07",
            "img": "https://tr.rbxcdn.com/180DAY-dad9b12d81f1df0f86996766fa97dcc0/420/420/Hat/Webp/noFilter",
        },
        "normal": {
            "name": "normal",
            "desc": "Chilling",
            "tresh": 6,
            "color": "#07ff1c",
            "img": "https://static.wikitide.net/sillycatsbookwiki/2/2e/Sneaky_Cuh.png",
        },
        "low": {
            "name": "low",
            "desc": "Gulp...",
            "thresh": 3,
            "color": "#0749ff",
            "img": "https://i.pinimg.com/236x/00/a1/b5/00a1b5166a36a2143b91c2dc66d98268.jpg",
        },
        "veryLow": {
            "name": "veryLow",
            "desc": "Erm..",
            "thresh": 2,
            "color": "#07eeff",
            "img": "https://i.pinimg.com/236x/63/52/15/635215ef22b34303c0ab1927b98966de.jpg",
        },
    }
let trends = {
    0: "",
    1: "⬆️⬆️",
    2: "⬆️",
    3: "↗️",
    4: "➡️",
    5: "↘️",
    6: "⬇️",
    7: "⬇️⬇️",
    8: "unsure",
    9: "out of range"
}
module.exports = {
    name: 'bg',
    description: 'What is Olles Blood Sugar',
    async execute(message, args) {
        try {
            console.log("here")
            const res = await  fetch(process.env.SERVER_URL+"/glucose")

            if (!res.ok) {
                return message.channel.send("Could not retrieve any data (HTTP error)");
            }
        
            const data = await res.json();
            
                console.log(`Glucose: ${data.value_mmol} mmol/L`);
                console.log(`Trend: ${data.trend}`);
                //values[0] = data.value_mmol;
                //values[1] = data.trend;
                let obj = { // object for all relevent imaging and shit
                    "trend": JSON.parse(data.trend_value),
                    "mmol": JSON.parse(data.value_mmol),
                    "value": "",
                    "color": "",
                    "img": "",

                }
                if (obj.mmol >= 16) {
                    obj.value = "veryHigh"
                    obj.color = vars.veryHigh.color
                    obj.img = vars.veryHigh.img
                }
                if (obj.mmol >= 11 && obj.mmol < 16) { //high
                    obj.value = "high"
                    obj.color = vars.high.color
                    obj.img = vars.high.img
                    
                }
                if (obj.mmol < 11 && obj.mmol > 3) { //high
                    obj.value = "normal"
                    obj.color = vars.normal.color
                    obj.img = vars.normal.img
                    
                }
                if (obj.mmol <= 3 && obj.mmol > 2) { //high
                    obj.value = "low"
                    obj.color = vars.low.color
                    obj.img = vars.low.img
                    
                }
                if (obj.mmol <= 2) { //high
                    obj.value = "veryLow"
                    obj.color = vars.veryLow.color
                    obj.img = vars.veryLow.img
                    
                }
                const embed = new EmbedBuilder()
                    .setDescription("Bloodsugar: " + obj.mmol + " mmol/L\n Direction: " + trends[obj.trend])
                    .setThumbnail(obj.img)
                    .setColor(obj.color)
                    .setFooter({
                        text: "data from",
                    })
                .setTimestamp();

                await message.reply({ embeds: [embed] });
            }

            catch(err) {
                console.log(err)
                await message.channel.send("Could not retrieve any data")
                
            };
    },
};