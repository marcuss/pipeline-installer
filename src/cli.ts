#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(
  await readFile(join(__dirname, '..', 'package.json'), 'utf-8'),
);

const program = new Command();

program
  .name('pipeline-installer')
  .description('Install autonomous AI dev pipelines into your codebase in 30 minutes')
  .version(pkg.version, '-v, --version')
  .option('--config <path>', 'config file location', './pipeline-installer.config.json')
  .option('--dry-run', 'show what would happen, do not create anything')
  .option('--verbose', 'enable debug logging')
  .option('--no-color', 'disable ANSI color output')
  .option('--yes', 'skip interactive confirmations');

program
  .command('init <repo>')
  .description('generate config file via interactive prompts (war-room #52)')
  .action(async (_repo: string) => {
    console.log(chalk.yellow('not implemented yet — see war-room #52'));
    process.exit(1);
  });

program
  .command('preflight')
  .description('run pre-flight checks only (war-room #50)')
  .requiredOption('--repo <owner/repo>', 'target repository')
  .action(async (_opts) => {
    console.log(chalk.yellow('not implemented yet — see war-room #50'));
    process.exit(1);
  });

program
  .command('install')
  .description('full install: preflight + labels + workflows + agents + smoke test')
  .requiredOption('--repo <owner/repo>', 'target repository')
  .action(async (_opts) => {
    console.log(chalk.yellow('not implemented yet — see war-room #51, #53–#56'));
    process.exit(1);
  });

program
  .command('smoke')
  .description('run smoke test only (war-room #57)')
  .requiredOption('--repo <owner/repo>', 'target repository')
  .action(async (_opts) => {
    console.log(chalk.yellow('not implemented yet — see war-room #57'));
    process.exit(1);
  });

program
  .command('setup-runner')
  .description('register a self-hosted runner (interactive)')
  .requiredOption('--repo <owner/repo>', 'target repository')
  .action(async (_opts) => {
    console.log(chalk.yellow('not implemented yet'));
    process.exit(1);
  });

program.parse();
