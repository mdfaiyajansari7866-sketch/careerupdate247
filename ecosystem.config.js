module.exports = {
  apps: [
    // ── NestJS API ──────────────────────────────────────────
    {
      name: 'careerupdate247-api',
      script: 'dist/main.js',
      cwd: '/var/www/careerupdate247/apps/api',
      instances: 2, // 2 CPU cores — adjust to server spec
      exec_mode: 'cluster',
      env_production: {
        NODE_ENV: 'production',
        PORT: 4000,
      },
      max_memory_restart: '512M',
      error_file: '/var/log/pm2/cu247-api-error.log',
      out_file: '/var/log/pm2/cu247-api-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      restart_delay: 1000,
      watch: false,
    },

    // ── Next.js Frontend ────────────────────────────────────
    {
      name: 'careerupdate247-web',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/careerupdate247/apps/web',
      instances: 1,
      exec_mode: 'fork',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      max_memory_restart: '768M',
      error_file: '/var/log/pm2/cu247-web-error.log',
      out_file: '/var/log/pm2/cu247-web-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      restart_delay: 2000,
      watch: false,
    },

    // ── Staging: API ────────────────────────────────────────
    {
      name: 'careerupdate247-api-staging',
      script: 'dist/main.js',
      cwd: '/var/www/careerupdate247-staging/apps/api',
      instances: 1,
      exec_mode: 'fork',
      env_staging: {
        NODE_ENV: 'staging',
        PORT: 4001,
      },
      max_memory_restart: '256M',
      error_file: '/var/log/pm2/cu247-api-staging-error.log',
      out_file: '/var/log/pm2/cu247-api-staging-out.log',
      watch: false,
    },

    // ── Staging: Web ────────────────────────────────────────
    {
      name: 'careerupdate247-web-staging',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/careerupdate247-staging/apps/web',
      instances: 1,
      exec_mode: 'fork',
      env_staging: {
        NODE_ENV: 'staging',
        PORT: 3001,
      },
      max_memory_restart: '384M',
      error_file: '/var/log/pm2/cu247-web-staging-error.log',
      out_file: '/var/log/pm2/cu247-web-staging-out.log',
      watch: false,
    },
  ],
};
