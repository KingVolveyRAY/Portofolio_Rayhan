import { execFileSync } from 'node:child_process';
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const target = 'refs/heads/main';
const tracking = 'refs/remotes/origin/main';
const debounceMs = 5000;
const ignoredDirectories = new Set(['.git', '.next', 'node_modules', '.playwright-mcp', '.vercel', 'coverage', 'out', 'build']);

function git(args, stdio = 'pipe') {
  return execFileSync('git', args, {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
    stdio,
  })?.trim();
}

function sync() {
  const branch = git(['branch', '--show-current']);
  if (branch !== 'main' && branch !== 'work') {
    throw new Error('Sinkronisasi ke origin/main tersedia dari branch main atau checkout Cloud work.');
  }

  if (git(['ls-files', '--unmerged'])) {
    throw new Error('Selesaikan konflik Git sebelum menyinkronkan perubahan.');
  }

  if (git(['status', '--porcelain'])) {
    git(['add', '-A', '--', '.'], 'inherit');
    if (git(['diff', '--cached', '--name-only'])) {
      const timestamp = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
      git(['commit', '-m', 'auto: sinkronisasi perubahan (' + timestamp + ')'], 'inherit');
    }
  }

  const head = git(['rev-parse', 'HEAD']);
  const upstream = git(['for-each-ref', '--format=%(objectname)', tracking]);
  if (head === upstream) return;

  git(['push', 'origin', 'HEAD:' + target], 'inherit');
  console.log('[Auto-push] origin/main tersinkronisasi pada ' + head.slice(0, 7) + '.');
}

function run() {
  try {
    sync();
    return true;
  } catch (error) {
    console.error('[Auto-push]', error.message);
    return false;
  }
}

if (process.argv.includes('--watch')) {
  let timer;
  const watcher = watch(root, { recursive: true }, (_event, filename) => {
    const firstDirectory = filename?.split(/[/\\]/, 1)[0];
    if (!firstDirectory || ignoredDirectories.has(firstDirectory)) return;

    clearTimeout(timer);
    timer = setTimeout(run, debounceMs);
  });

  watcher.on('error', (error) => {
    console.error('[Auto-push]', error.message);
    clearTimeout(timer);
    watcher.close();
    process.exitCode = 1;
  });

  console.log('[Auto-push] Memantau perubahan untuk origin/main.');
  run();
} else if (!run()) {
  process.exitCode = 1;
}
