import { SpritesClient } from '@fly/sprites';
import { readFileSync } from 'node:fs';

const client = new SpritesClient(process.env.SPRITE_TOKEN);
const sprite = client.sprite('macrometer'); 

async function run(cmd) {
  try {
    const { stdout, stderr } = await sprite.execFile('bash', ['-lc', cmd]);
    if (stdout) process.stdout.write(stdout);
    if (stderr) process.stderr.write(stderr.replace(/^.*bind: warning.*\n/gm, ''));
  } catch (err) {
    console.error('Command failed:', err.message ?? err);
    process.exitCode = 1;
  }
}

if (process.argv[2]) {
  await run(process.argv.slice(2).join(' '));
  process.exit();
}

const files = ['agent.mjs', 'prices.mjs', 'market-quotes.mjs', 'risk.mjs', 'analysis.mjs', 'analysis.md'];
await run('mkdir -p ~/macrometer');
for (const f of files) {
  console.log(`--- uploading ${f} ---`);
  const b64 = Buffer.from(readFileSync(f)).toString('base64');
  await run(`echo '${b64}' | base64 -d > ~/macrometer/${f}`);
}

console.log('--- running agent ---');
await run('cd ~/macrometer && node agent.mjs');
