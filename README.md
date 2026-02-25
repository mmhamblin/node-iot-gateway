# Node.js IoT Gateway

A lightweight IoT gateway built with Node.js and MQTT.

## Features

- Local MQTT ingestion
- Message transformation
- Cloud MQTT forwarding
- Offline disk buffering
- Health check API
- Multi-device wildcard subscriptions

## Architecture

Devices → Local MQTT → Gateway → Cloud MQTT

## Run

1. Install dependencies:
   npm install

2. Start gateway:
   node src/server.js

3. Start device simulator:
   node src/deviceSimulator.js sensor-1