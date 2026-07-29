const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const os = require('os');

const phoneNumber = "79999841730"; 

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('ready', async () => {
    console.log('🤖 Ze Bot sudah online dan siap digunakan!');
});

client.on('code', async (code) => {
    console.log(`\n========================================`);
    console.log(` KODE PAIRING WHATSAPP KAMU: ${code}`);
    console.log(`========================================\n`);
    console.log(`Masukkan kode ini di WhatsApp HP kamu (Linked Devices -> Link with phone number instead)`);
});

client.on('message', async message => {
    const body = message.body.trim();
    const sender = message.from;

    if (body === '.menu') {
        const menuText = `*⚡ ZE BOT PANEL ⚡*

Halo! Selamat datang di Ze Bot. 
Silakan pilih menu di bawah ini:

1️⃣ *Main Menu* (Info VPS & Sistem)
2️⃣ *AI Menu* (Segera Datang)
3️⃣ *Download Menu* (Segera Datang)
4️⃣ *Tools Menu* (Segera Datang)

_Ketik *main menu* untuk membuka Main Menu._`;
        await message.reply(menuText);
    }
    else if (body.toLowerCase() === 'main menu' || body === '1') {
        const totalMem = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
        const freeMem = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
        const usedMem = (totalMem - freeMem).toFixed(2);
        const uptimeHours = (os.uptime() / 3600).toFixed(1);

        const infoText = `*📊 ZE BOT - MAIN MENU & SYSTEM INFO*

🤖 *Nama Bot:* Ze Bot
👑 *Owner/Nomor:* +7 999 984-17-30
🏓 *Ping Status:* Stabil (Fast Response)

*💻 Informasi VPS:*
• *Platform:* ${os.platform()} (${os.arch()})
• *CPU Cores:* ${os.cpus().length} Core
• *RAM Digunakan:* ${usedMem} GB / ${totalMem} GB (${freeMem} GB Tersedia)
• *Uptime VPS:* ${uptimeHours} Jam

_Terima kasih telah menggunakan Ze Bot!_`;

        try {
            const imageUrl = "https://i.ibb.co.com/q3SKqSFJ/09-CB5419-7440-47-A2-A2-FE-0-D053-BD5979-D-ADA4-CD79-1832-4-E1-D-A960-086-AE1344740.jpg";
            const media = await MessageMedia.fromUrl(imageUrl);
            await client.sendMessage(sender, media, { caption: infoText });
        } catch (error) {
            console.error("Gagal mengirim gambar:", error);
            await message.reply(infoText); 
        }
    }
    else if (body === '2' || body === '3' || body === '4') {
        await message.reply('🚧 Fitur ini *Segera Datang*! Silakan gunakan `.menu` kembali.');
    }
});

client.initialize().then(async () => {
    try {
        await client.requestPairingCode(phoneNumber);
        console.log(`Meminta kode pairing untuk nomor: ${phoneNumber}...`);
    } catch (err) {
        console.log("Gagal meminta pairing code:", err);
    }
});
