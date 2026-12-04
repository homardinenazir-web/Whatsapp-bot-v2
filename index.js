const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

client.on('qr', (qr) => {
    console.log('Escaneia o QR Code:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot conectado com sucesso!');
});

client.on('message', async (msg) => {
    if (msg.body === 'oi' || msg.body === 'Olá') {
        msg.reply('Olá! Sou o bot, como posso ajudar?');
    }
    if (msg.body === 'menu') {
        msg.reply('1 - Horários\n2 - Preços\n3 - Falar com humano');
    }
});

client.initialize();
