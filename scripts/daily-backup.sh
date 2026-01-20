#!/bin/bash

# Daily Automated Backup Script
# Run via cron: 0 2 * * * /path/to/scripts/daily-backup.sh

BACKUP_DIR="./backups"
RETENTION_DAYS=7
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/backup_$TIMESTAMP.tar.gz"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Backup properties and leads
echo "Starting backup at $(date)"

# Backup properties
if [ -f "app/data/properties.ts" ]; then
  cp app/data/properties.ts "$BACKUP_DIR/properties_$TIMESTAMP.ts"
  echo "✅ Properties backed up"
fi

# Backup leads (would be database export in production)
# For now, create placeholder
echo "{\"timestamp\":\"$(date -Iseconds)\",\"count\":0,\"data\":[]}" > "$BACKUP_DIR/leads_$TIMESTAMP.json"
echo "✅ Leads backup created"

# Create encrypted archive (requires gpg)
# gpg --encrypt --recipient backup@example.com "$BACKUP_FILE"

# Compress backup
tar -czf "$BACKUP_FILE" -C "$BACKUP_DIR" "properties_$TIMESTAMP.ts" "leads_$TIMESTAMP.json" 2>/dev/null

# Remove old backups (keep last 7 days)
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +$RETENTION_DAYS -delete
find "$BACKUP_DIR" -name "properties_*.ts" -mtime +$RETENTION_DAYS -delete
find "$BACKUP_DIR" -name "leads_*.json" -mtime +$RETENTION_DAYS -delete

echo "✅ Backup completed. Old backups purged (retaining last $RETENTION_DAYS days)"
echo "Backup file: $BACKUP_FILE"
