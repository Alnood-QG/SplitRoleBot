# Split Role Bot

A Discord bot that automatically organizes new members into roles and guides them to appropriate channels through simple button-based questions. It assigns **gender** and **artistic roles** to users via **buttons**. 
Once a user selects an option, it becomes **locked and cannot be changed**, providing a reliable role setup experience.
Designed for communities that want to onboard members with a clean structure, such as artists, writers, and voice actors.

---

## ✨ Features
- Choose gender role with a single click 
- Choose one artistic specialty 🎨 🖌️ ✍️ 🎤
- Prevents role change after first selection
- Lightweight and easy to deploy on Render
- Fully customizable via `.env`

---

## ⚙️ Setup

### 1. Clone the Repo
```bash
git clone https://github.com/YOUR_USERNAME/SplitRoleBot.git
cd SplitRoleBot
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create `.env` file
Create a file named `.env` in the root directory with the following:

```
TOKEN=your_discord_bot_token
CHANNEL_ID=your_channel_id

# Gender roles
ROLE_MALE=role_id_for_male
ROLE_FEMALE=role_id_for_female

# Specialty roles
ROLE_ARTIST_MALE=role_id_for_artist_male
ROLE_ARTIST_FEMALE=role_id_for_artist_female
ROLE_WRITER=role_id_for_writer
ROLE_VOICE=role_id_for_voice_actor

```

Make sure the bot has permission to **Manage Roles**, **Send Messages**, and **Read Message History**.

---
## 🚀 Deployment (Render)

1. Go to https://render.com and create an account (or log in).
2. Click "New Web Service", connect your GitHub repo, and select this bot.
3.  Set the **Start Command** to:
```
node index.js
```
4. Add the Environment Variables (same values from `.env`).
5. Click Deploy!
- 🧠 Make sure to give your bot enough permissions in your Discord server:
  - Manage Roles, 
  - Read Messages
  - View Channels
  - Send Messages.


⚠️ Render's free tier may sleep your app after inactivity.

---

## 🔧  Customization

To change buttons or emojis:

1. Open index.js.
2. Edit the button *label*, *customId*, and *emojis*.
3. Update .env with correct role IDs to match.
💡 You can use this structure to assign other roles like regions, game modes, pronouns — anything.

---

## 🧼 License & Credit

- Created by Alanood Algharib aka Anu Dev
- Feel free to fork or modify with credit
- MIT License

---

©️ Designed and maintained by Anu.