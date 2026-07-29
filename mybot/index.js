
const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys");
const QRCode = require("qrcode-terminal");

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  sock.ev.on("connection.update", ({ qr, connection }) => {
    if (qr) {
      QRCode.generate(qr, { small: true });
    }

    if (connection === "open") {
      console.log("✅ البوت اتصل بنجاح");
    }
  });

  sock.ev.on("creds.update", saveCreds);
}

startBot();
