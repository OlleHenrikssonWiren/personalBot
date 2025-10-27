
const {EmbedBuilder} = require("discord.js");

module.exports = {
    name: "submit",
    description: "Register images for commands!",
    async execute(message) {
        try {
            msg = message.content
            const url = msg.replace(/\s/g,'').slice(8);
            console.log(url);
        }
        catch (err) {

        }
    }
}
// Validation
function isValid(url) {
    try {
        const parse = new URL(url);
        return ["http", "https:"].includes(parsed.protocol);
    }
    catch {
        return false;
    }
}

function isPublicDomain(hostname) {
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
        const res = await fetch(url)
        const type = res.headers.get("content-type")
        return type.startsWith("image/")
    }
    catch {
        return false
    }
}

async function validateUrl(url) {
    if (!isValid(url)) return false;
    const {hostname} = new URL(url)
    if (!await isPublicDomain(hostname)) return false;
    if (!await isImage(url)) return false;
    
    return true
}