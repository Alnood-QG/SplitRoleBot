/* 1- downloud discord.js library and set .evn file.
   2- downloud dotenv library for .evn file */
require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  Partials,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events,
} = require("discord.js");

//Binds emojis to role IDs specified in an .env file. Change them to suit your questions.
const config = {
  channel_id: process.env.CHANNEL_ID,
  roles: {
    gender: {
      "🔵": process.env.ROLE_MALE,
      "🔴": process.env.ROLE_FEMALE
    },
    spec: {
      "🎨": process.env.ROLE_ARTIST_MALE,
      "🖌️": process.env.ROLE_ARTIST_FEMALE,
      "✍️": process.env.ROLE_WRITER,
      "🎤": process.env.ROLE_VOICE
    }
  }
};

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

// Used to store user interactions and stop selecting more than once.
const userClicks = new Set(); 

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  const channel = client.channels.cache.get(config.channel_id);
  if (!channel) return console.error("Channel not found");

  // First question message to set it is button
  const genderRow = new ActionRowBuilder().addComponents(
    // Male gender button 
    new ButtonBuilder()
      .setCustomId("gender_🔵")
      .setLabel("🔵 ذكر")
      .setStyle(ButtonStyle.Primary),
    // Female gender button 
    new ButtonBuilder()
      .setCustomId("gender_🔴")
      .setLabel("🔴 أنثى")
      .setStyle(ButtonStyle.Danger),
  );

  // First question message to set it is text
  channel.send({
    content: "👋 أهلاً بك في فايولي!\nاختر جنسك 👇 (لا يمكنك التغير)",
    components: [genderRow],
  });

   // Second question message to set it is button (Section Major)
  const specRow = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("spec_🎨")
      .setLabel("🎨 رسام")
      .setStyle(ButtonStyle.Secondary),
    //next button
    new ButtonBuilder()
      .setCustomId("spec_🖌️")
      .setLabel("🖌️ رسامة")
      .setStyle(ButtonStyle.Secondary),
    //next button
    new ButtonBuilder()
      .setCustomId("spec_✍️")
      .setLabel("✍️ كاتب")
      .setStyle(ButtonStyle.Secondary),
    //next button
    new ButtonBuilder()
      .setCustomId("spec_🎤")
      .setLabel("🎤 ممثل/ة صوت")
      .setStyle(ButtonStyle.Secondary),
  );


  // Second question message to set it is text
  channel.send({
    content: "✨ الآن اختر تخصصك الفني 👇 (لا يمكنك التغير)",
    components: [specRow],
  });
});

// This event handles button presses and assigns the user the appropriate role.
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;

  const userId = interaction.user.id;
  const customId = interaction.customId;

  if (userClicks.has(`${userId}_${customId.split("_")[0]}`)) {
    await interaction.reply({

      //Error message when trying to choose again. It says: "You can't choose more than once."
      content: "❌ لا يمكنك اختيار مرة أخرى.",
      ephemeral: true,
    });
    return;
  }

  // Give"spec" which refer to unique
  const category = customId.split("_")[0]; 
  const emoji = customId.split("_")[1];
  const roleId = config.roles[category][emoji];

  if (!roleId) {
    await interaction.reply({
      //Error message when something woring happend. It says: "An internal error occurred. Please contact the administrators."
      content: "⚠️ حدث خطأ داخلي. الرجاء التواصل مع المسؤولين.",
      ephemeral: true,
    });
    return;
  }

  const member = await interaction.guild.members.fetch(userId);
  await member.roles.add(roleId);

  userClicks.add(`${userId}_${category}`);
  await interaction.reply({
    content: `✅ تم منحك الدور المناسب: ${emoji}`,
    ephemeral: true,
  });
});

// Logs in the bot using the token stored in the .env file
client.login(process.env.TOKEN);
