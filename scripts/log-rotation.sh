#!/bin/bash

# Log Rotation Script
# Run via cron: 0 0 * * * /path/to/scripts/log-rotation.sh

LOG_DIR="./logs"
MAX_LOG_SIZE=10485760  # 10MB
RETENTION_DAYS=30
TIMESTAMP=$(date +%Y%m%d)

# Create logs directory if it doesn't exist
mkdir -p "$LOG_DIR"

# Rotate logs if they exceed max size
for logfile in "$LOG_DIR"/*.log; do
  if [ -f "$logfile" ]; then
    size=$(stat -f%z "$logfile" 2>/dev/null || stat -c%s "$logfile" 2>/dev/null)
    
    if [ "$size" -gt "$MAX_LOG_SIZE" ]; then
      mv "$logfile" "$logfile.$TIMESTAMP"
      touch "$logfile"
      echo "✅ Rotated log: $logfile"
      
      # Compress rotated log
      gzip "$logfile.$TIMESTAMP" 2>/dev/null || echo "⚠️  Could not compress log"
    fi
  fi
done

# Purge old logs (keep last 30 days)
find "$LOG_DIR" -name "*.log.*" -mtime +$RETENTION_DAYS -delete
find "$LOG_DIR" -name "*.log.gz" -mtime +$RETENTION_DAYS -delete

echo "✅ Log rotation completed at $(date)"
