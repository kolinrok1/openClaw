// claude_orchestrator.js — минимальный оркестратор для отправки задач субагентам Claude
// Требует: NODE_ENV переменные: CLAUDE_ENDPOINT, CLAUDE_API_KEY

const fs = require('fs');
const path = require('path');
const axios = require('axios');

const TASKS_DIR = path.resolve(__dirname, 'tasks');
const ENDPOINT = process.env.CLAUDE_ENDPOINT || 'http://127.0.0.1:8080/v1/claude';
const API_KEY = process.env.CLAUDE_API_KEY || '';

async function sendTask(taskPath) {
  const task = JSON.parse(fs.readFileSync(taskPath, 'utf8'));
  console.log('Отправляю задачу:', task.id, task.title);
  const resp = await axios.post(ENDPOINT, { task }, {
    headers: {
      'Authorization': `Bearer ${API_KEY}`
    },
    timeout: 60000
  });
  const result = resp.data;
  const outPath = taskPath.replace('.json', '.result.json');
  fs.writeFileSync(outPath, JSON.stringify(result, null, 2));
  console.log('Результат сохранён в', outPath);
}

async function main() {
  const files = fs.readdirSync(TASKS_DIR).filter(f => f.endsWith('.json'));
  for (const f of files) {
    try { await sendTask(path.join(TASKS_DIR, f)); }
    catch (err) { console.error('Ошибка при отправке', f, err.message); }
  }
}

if (require.main === module) main();

module.exports = { sendTask };