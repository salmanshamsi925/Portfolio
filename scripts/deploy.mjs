import { spawnSync } from 'node:child_process';

const isWindows = process.platform === 'win32';
const targetName = (process.argv[2] || 'vercel').toLowerCase();

const TARGETS = {
  vercel: {
    label: 'Vercel',
    globalBin: 'vercel',
    npxPkg: 'vercel',
    authArgs: ['whoami'],
    loginArgs: ['login'],
    deployArgs: ['--prod', '--yes', '--project', 'salman-ahmed-portfolio', '--create-if-missing'],
  },
  netlify: {
    label: 'Netlify',
    globalBin: 'netlify',
    npxPkg: 'netlify-cli',
    authArgs: ['status'],
    loginArgs: ['login'],
    deployArgs: ['deploy', '--prod', '--dir=dist'],
  },
};

function run(command, args, { quiet = false } = {}) {
  const result = spawnSync(command, args, {
    stdio: quiet ? 'ignore' : 'inherit',
    shell: isWindows,
  });

  if (result.error) {
    return 1;
  }
  return result.status ?? 1;
}

function resolveCli(globalBin, npxPkg) {
  const hasGlobal = run(globalBin, ['--version'], { quiet: true }) === 0;
  if (hasGlobal) {
    return { cmd: globalBin, baseArgs: [] };
  }
  console.log(`Global "${globalBin}" CLI not found; running via npx (first run may take a moment)...`);
  return { cmd: 'npx', baseArgs: ['--yes', npxPkg] };
}

const config = TARGETS[targetName];
if (!config) {
  console.error(`Unknown deploy target "${targetName}". Use "vercel" or "netlify".`);
  process.exit(1);
}

console.log('\n[1/3] Verifying TypeScript & building production bundle...');
if (run('npm', ['run', 'build']) !== 0) {
  console.error('\nBuild failed. Fix errors above before deploying.');
  process.exit(1);
}

console.log(`\n[2/3] Checking ${config.label} CLI & authentication...`);
const cli = resolveCli(config.globalBin, config.npxPkg);

if (run(cli.cmd, [...cli.baseArgs, ...config.authArgs], { quiet: true }) !== 0) {
  console.log(`Not logged in to ${config.label} yet. Starting one-time browser login...`);
  if (run(cli.cmd, [...cli.baseArgs, ...config.loginArgs]) !== 0) {
    console.error(`\n${config.label} login failed or was cancelled.`);
    process.exit(1);
  }
}

console.log(`\n[3/3] Deploying directly to ${config.label} production...`);
const exitCode = run(cli.cmd, [...cli.baseArgs, ...config.deployArgs]);
process.exit(exitCode);
