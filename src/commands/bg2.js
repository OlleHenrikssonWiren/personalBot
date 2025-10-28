const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js")

module.exports = {
    name: "bg2",
    description: "choose what bloodsugar level",
    async execute(message, args) {
        const tiers = ["Very Low", "Low", "Normal", "High", "Very High"]
       const embed = new EmbedBuilder()
        .setFooter({
            text: "data from",
        })
    .setTimestamp();

        const button = tiers.map((tier) => 
            new ButtonBuilder()
            .setCustomId(`tier_${tier.toLowerCase().replace(/\s+/g, "_")}`)
            .setLabel(tier)
            .setStyle(ButtonStyle.Primary)
        )    
    
    const row = new ActionRowBuilder().addComponents(button);

    await message.reply({ 
        embeds: [embed],
        components: [row],
    });
    
    }
}