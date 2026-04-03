module.exports = {
  apps: [{
    name: 'valan',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/Valan',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3053,
      HOSTNAME: '127.0.0.1'
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3053,
      HOSTNAME: '127.0.0.1'
    },
    log_file: '/var/www/Valan/logs/valan.log',
    out_file: '/var/www/Valan/logs/valan-out.log',
    error_file: '/var/www/Valan/logs/valan-error.log',
    log_date_format: 'YYYY-MM-DD HH:mm Z',
    merge_logs: true,
    time: true
  }]
};