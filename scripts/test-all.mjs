#!/usr/bin/env node
/**
 * Executa toda a suíte de testes no ambiente dev:
 * 1. Vitest (unit + integração)
 * 2. Playwright E2E (sobe npm run dev automaticamente)
 * 3. Build de produção
 *
 * Uso: npm run test:all
 */
import { spawn } from 'node:child_process';

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', shell: true });
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(' ')} exit ${code}`));
    });
  });
}

const steps = [
  ['npm', ['run', 'test']],
  ['npm', ['run', 'test:coverage']],
  ['npm', ['run', 'test:e2e']],
  ['npm', ['run', 'build']],
];

console.log('=== Sistema Bibi - ServiceOS — suíte completa (dev) ===\n');

for (const [cmd, args] of steps) {
  console.log(`\n▶ ${cmd} ${args.join(' ')}\n`);
  await run(cmd, args);
}

console.log('\n✅ Todos os testes e build concluídos com sucesso.\n');
