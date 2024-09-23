const {
    StringSelectMenuBuilder, 
    StringSelectMenuOptionBuilder, 
    ActionRowBuilder, 
    ComponentType
} = require("discord.js");

const data = {
    name: "show-games",
    description: "Show game details from last game.",
};

async function run({ interaction }) {
    const players = [
        {
            label: "Froztik",
            description: "yippers",
            value: "",
        },
        {
            label: "yowhatthefucc",
            description: "yippers",
            value: "",
        },
    ]
        

        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId(interaction.id)
            .setPlaceholder("make a selection...")
            .setMinValues(0)
            .setMaxValues(players.length)
            .addOptions(new players.map(players => 
                new StringSelectMenuOptionBuilder()
                .setLabel(players.label)
                .setDescription(players.description)
                .setValue(players.value)
            )
        );
        const actionRow = new ActionRowBuilder().addComponents(selectMenu);
        interaction.reply( {
            components: [actionRow],
        })
}
module.exports = {data, run};