const { Client, GatewayIntentBits } = require("discord.js");
const axios = require('axios');
const config = require('./config.json');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
const GOOGLE_APPS_SCRIPT_URL = config.script; // il tuo script GAS
const PREFIX = '!';

client.on('ready', () => {
  console.log(`Bot avviato come ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return; // Ignora i messaggi dei bot
  if (!message.content.startsWith(PREFIX)) return; // Ignora i messaggi senza prefisso

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === 'aggiorna') {
    try {
      // Invia richiesta POST a Google Apps Script
      const response = await axios.post(GOOGLE_APPS_SCRIPT_URL, {
        function: 'aggiornaClassifica', // Nome della funzione da eseguire
        parameters: {} // Parametri opzionali, es. { giocatore: 'Agente Rossi' }
      }, {
        headers: { 'Content-Type': 'application/json' }
      });

      // Invia conferma al canale Discord
      message.channel.send('Richiesta inviata Risposta: ' + JSON.stringify(response.data));

    } catch (error) {
      // Gestione errori
      console.error('Errore nella richiesta POST:', error.message);
      message.channel.send('Errore durante l\'invio della richiesta a Google Apps Script.');
    }
  } else if (command === 'aggiungiPunti') {
    const response = await axios.post(GOOGLE_APPS_SCRIPT_URL, {
        function: 'aggiungiPunti', // Nome della funzione da eseguire
        parameters: {player: args[1]} // Parametri opzionali, es. { giocatore: 'Agente Rossi' }
      }, {
        headers: { 'Content-Type': 'application/json' }
      });

      // Invia conferma al canale Discord
      message.channel.send('Richiesta inviata Risposta: ' + JSON.stringify(response.data));
  } else if (command === 'resettaPunti') {
    const response = await axios.post(GOOGLE_APPS_SCRIPT_URL, {
        function: 'resettaPunti', // Nome della funzione da eseguire
        parameters: {player: args[1] || 0} // Parametri opzionali, es. { giocatore: 'Agente Rossi' }
      }, {
        headers: { 'Content-Type': 'application/json' }
      });

      // Invia conferma al canale Discord
      message.channel.send('Richiesta inviata Risposta: ' + JSON.stringify(response.data));
  }
});

// Avvia il bot
client.login(config.token);