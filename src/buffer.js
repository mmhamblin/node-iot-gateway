const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const { v4: uuidv4 } = require('uuid');

const adapter = new JSONFile('buffer.json');
const db = new Low(adapter, { messages: [] });

async function init() {
    await db.read();
}

async function add(message) {
    db.data.messages.push({ id: uuidv4(), message });
    await db.write();
}

async function getAll() {
    await db.read();
    return db.data.messages;
}

async function clear() {
    db.data.messages = [];
    await db.write();
}

module.exports = { init, add, getAll, clear };