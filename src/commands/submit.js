
const {EmbedBuilder} = require("discord.js");
const fs = require("fs");
const dns = require("dns");
const path = require("path");
const { randomUUID } = require("crypto");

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
            storeJSON(message, msgUrl);
            console.log("after storeJSON");
            await message.reply("Image added to the pool!");
        }
        catch (err) {
            console.log(err)
        }
    }
}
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

function storeJSON(message, msgUrl) {
    const filePath = path.join(__dirname, "..", "imgCollection.json")
    let data = {}

    // Try to read existing file
  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, "utf8");
        if (raw.trim().length > 0) {
        try {
            data = JSON.parse(raw);
        } catch (err) {
            console.error("❌ Failed to parse existing JSON, initializing empty object:", err.message);
            data = {};
        }
        }
    } else {
        console.log("File does not exist, creating new JSON file.");
    }




    // Generate unique ID
    const id = `img_${Date.now()}_${randomUUID().slice(0, 8)}`;
    data[id] =  {
            'url': msgUrl,
            'author': message.author.globalName,
            "authorId": message.author.id,
            "timestamp": Date.now()
            }
    //JSON.stringify(obj);
    console.log("writing to file", data)
    fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8", (err) => {
        if (err) console.error("Failed to write JSON:", err);
        else console.log("✅ JSON file written successfully");
});
}