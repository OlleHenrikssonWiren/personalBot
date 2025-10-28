
const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js")
const fs = require("fs");
const dns = require("dns");
const path = require("path");
const { randomUUID } = require("crypto");

const pendingSubmissions = {}; // top-level, accessible by all functions

module.exports = {
    name: "submit",
    description: "Register images for commands!",
    async execute(message) {
        try {
            msg = message.content
            const msgUrl = msg.replace(/\s/g,'').slice(8);
            console.log(msgUrl);

            if(!(await validateUrl(msgUrl))) {
                return await message.reply("Invalid link or unsafe Image!");
            }
            //console.log("validation complete, calling storeJSON...");

            // Create the new message HERE!!!
            const tiers = ["Very Low", "Low", "Normal", "High", "Very High"];
            const embed = new EmbedBuilder()
                .setTitle("Image Submission")
                .setDescription("Select the bloodsugar level for this submission:")
                .setColor("Blue")
                .setFooter({ text: `Submitted by ${message.author.globalName || message.author.username}` })
                .setTimestamp();

            const buttons = tiers.map(tier =>
                new ButtonBuilder()
                    .setCustomId(`tier_${tier.toLowerCase().replace(/\s+/g, "_")}`)
                    .setLabel(tier)
                    .setStyle(ButtonStyle.Primary)
            );

            const row = new ActionRowBuilder().addComponents(buttons);

            const sentMessage = await message.channel.send({
                embeds: [embed],
                components: [row],
            });

            // Store in memory until user clicks a tier
            pendingSubmissions[sentMessage.id] = {
                url: msgUrl,
                author: message.author.globalName || message.author.username,
                authorId: message.author.id
            };

            await message.reply("Image submitted! Click a level fitting the image.");

        }
        catch (err) {
            console.log(err)
        }
    },
    // Button interaction handler
    async handleButtonInteraction(interaction) {
        if (!interaction.isButton()) return;
        if (!interaction.customId.startsWith("tier_")) return;

        const msgId = interaction.message.id;
        const submission = pendingSubmissions[msgId];
        if (!submission) {
            return interaction.reply({ content: "Submission not found or already processed.", ephemeral: true });
        }

        const tier = interaction.customId.split("_")[1]; // e.g., "very_low"

        // Save to JSON
        storeJSON(submission, tier);

        // Disable buttons after selection
        const disabledRow = new ActionRowBuilder().addComponents(
        interaction.message.components[0].components.map(btn => 
        new ButtonBuilder()
            .setCustomId(btn.customId)
            .setLabel(btn.label)
            .setStyle(btn.style)
            .setDisabled(true) // now this works
            )
        );
        await interaction.message.edit({ components: [disabledRow] });

        // Reply to interaction so it doesn't fail
        await interaction.reply({ content: `Submission saved with level: ${tier}`, ephemeral: true });

        // Remove from memory
        delete pendingSubmissions[msgId];
    }
}
//

// Validation
function isValid(url) {
    try {
        //console.log("checking url...")
        const parse = new URL(url);
        return ["http", "https:"].includes(parse.protocol);
    }
    catch {
        return false;
    }
}

function isPublicDomain(hostname) {
    //console.log("checking domain...")
    return new Promise((resolve) => {
        dns.lookup(hostname, (err, adress) => {
            if (err) {
                return resolve(false);
            }

            const parts = adress.split(".")
            const first = parseInt(parseInt[0], 10)
            const second = parseInt(parseInt[1], 10)

            //privata IPs
            if (
            (first === 10) ||
            (first === 172 && second >= 16 && second <= 31) ||
            (first === 192 && second === 168) ||
            adress.startsWith("172") ||
            adress === "0.0.0.0"
            ) {
                return resolve(false)
            }
            return resolve(true)
        })
    })
}
async function isImage(url) {
     try {
    //console.log("Checking image headers...");

    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      timeout: 5000,
      headers: { "User-Agent": "Mozilla/5.0 (DiscordBot)" },
    });

    const type = res.headers.get("content-type") || "";
    //console.log("Content-Type:", type);
    return type.startsWith("image/");
  } catch (err) {
    console.error("isImage error:", err.message);
    return false;
  }
}

async function validateUrl(url) {
    console.log("complete validation...")
    if (!isValid(url)) return false;
    const {hostname} = new URL(url)
    if (!(await isPublicDomain(hostname))) return false;
    if (!(await isImage(url))) return false;
    
    return true
}

function storeJSON(submission, tier) {
    const filePath = path.join(__dirname, "..", "imgCollection.json")
    let data = {}

    // Try to read existing file
  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, "utf8");
        if (raw.trim().length > 0) {
        try {
            data = JSON.parse(raw);
        } catch (err) {
            console.error("Failed to parse existing JSON, initializing empty object:", err.message);
            data = {};
        }
        }
    } else {
        console.log("File does not exist, creating new JSON file.");
    }




    // Generate unique ID
    const id = `img_${Date.now()}_${randomUUID().slice(0, 8)}`;
    data[id] =  {
            'url': submission.url,
            'author': submission.author,
            "authorId": submission.authorId,
            tier,
            "timestamp": Date.now()
            }
    //JSON.stringify(obj);
    console.log("writing to file", data)
    fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8", (err) => {
        if (err) console.error("Failed to write JSON:", err);
        else console.log("✅ JSON file written successfully");
});
}