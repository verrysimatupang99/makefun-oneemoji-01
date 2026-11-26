// melting — tiny CLI that prints one emoji line.
// Flags are parsed once so unknown input fails instead of being ignored.

const LINE = '🫠';

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }
  return LINE;
}

function usage() {
  return [
    'Usage: node main.ts [--shout] [--help]',
    '',
    'Options:',
    '  --shout  Uppercase the output before printing.',
    '  --help   Print this usage message to stderr and exit.',
  ].join('\n');
}

function parseFlags(argv) {
  const flags = new Set();
  let error = null;
  for (const arg of argv) {
    if (arg === '--shout' || arg === '--help') {
      flags.add(arg);
    } else {
      error = `Unknown argument: ${arg}`;
      break;
    }
  }
  return { flags, error };
}

const parsed = parseFlags(process.argv.slice(2));

function hasFlag(flag) {
  return parsed.flags.has(flag);
}

function main() {
  if (parsed.error) {
    console.error(parsed.error);
    console.error(usage());
    process.exit(1);
  }
  if (hasFlag('--help')) {
    console.error(usage());
    process.exit(0);
  }
  console.log(renderLine(hasFlag('--shout')));
}

main();
