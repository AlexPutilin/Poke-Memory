# Poké Memory

Ein lokales Pokémon-Memory mit Vanilla JavaScript, HTML, CSS und der PokéAPI. Aktuell stehen die Generationen I bis III zur Auswahl.

## Starten

Voraussetzung: Node.js 18 oder neuer.

```bash
npm ci
npm start
```

Danach ist die App unter `http://localhost:3000` erreichbar. Der Port kann über die Umgebungsvariable `PORT` geändert werden.

## Betrieb im Proxmox-Container

Die Dateien in den Container kopieren, Node.js 18+ installieren und `npm start` ausführen. Für den Dauerbetrieb eignet sich ein Prozessmanager wie systemd oder PM2 sowie ein vorgeschalteter Reverse Proxy.

## PokéAPI

Die App lädt die Arten direkt über `https://pokeapi.co/api/v2/generation/{id}`. Anschließend werden 32 Arten zufällig gewählt, die jeweiligen Pokémon-Daten geladen und zu 64 Memorykarten (32 Paare) verdoppelt.
