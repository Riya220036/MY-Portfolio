#!/usr/bin/env node
const { createServer } = require('vite');

const count = parseInt(process.argv[2] || process.env.N || '2', 10);
const basePort = parseInt(process.argv[3] || process.env.BASE_PORT || '5173', 10);
const configFile = process.env.VITE_CONFIG_FILE || 'vite.config.ts';

(async () => {
  if (isNaN(count) || count <= 0) {
    console.error('Invalid server count. Usage: node scripts/start-multi-dev.cjs <count> [basePort]');
    process.exit(1);
  }

  for (let i = 0; i < count; i++) {
    const port = basePort + i;
    try {
      const server = await createServer({ configFile, server: { port } });
      await server.listen();
      console.log(`Vite server started: http://localhost:${port}`);
    } catch (err) {
      console.error(`Failed to start server on port ${port}:`, err && err.message ? err.message : err);
    }
  }
})();
