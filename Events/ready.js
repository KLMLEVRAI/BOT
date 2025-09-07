const { ActivityType } = require('discord.js');

module.exports = {
    name: 'ready',
    async execute(bot) {
        await bot.application.commands.set(bot.arrayOfSlashCommands);

        bot.user.setPresence({
            activities: [{ name: 'azur', type: ActivityType.Streaming, url: 'https://twitch.tv/twitch' }],
            status: 'online'
        });
    }
};