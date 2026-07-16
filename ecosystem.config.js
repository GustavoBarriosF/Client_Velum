module.exports = {
  apps: [
    {
      name: "VeltrixAppClient",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      exec_mode: "fork",
      node_args: "--max-old-space-size=256",
      max_memory_restart: "300M",
      autorestart: true,
      restart_delay: 3000,
      max_restarts: 10,
      min_uptime: "10s",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      merge_logs: true,
      env: {
        NODE_ENV: "production",
        PORT: 3012,
      },
    },
  ],
};
