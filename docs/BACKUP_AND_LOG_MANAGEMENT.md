# Backup and Log Management

## Daily Automated Backup

### Setup Cron Job

#### Linux/macOS
```bash
# Edit crontab
crontab -e

# Add daily backup at 2 AM
0 2 * * * /path/to/project/scripts/daily-backup.sh
```

#### Windows (Task Scheduler)
1. Open Task Scheduler
2. Create Basic Task
3. Set trigger: Daily at 2:00 AM
4. Action: Start program
5. Program: `bash` or `sh`
6. Arguments: `/path/to/scripts/daily-backup.sh`

### Backup Storage

- **Location:** `./backups/` directory
- **Retention:** Last 7 days only
- **Encryption:** Use GPG for sensitive data
- **Format:** Timestamped files
  - `properties_YYYYMMDD_HHMMSS.ts`
  - `leads_YYYYMMDD_HHMMSS.json`
  - `backup_YYYYMMDD_HHMMSS.tar.gz`

### Manual Backup

```bash
# Run backup script manually
bash scripts/daily-backup.sh

# Or using Node.js script
node scripts/backup-data.js
```

## Log Rotation

### Setup Cron Job

#### Linux/macOS
```bash
# Edit crontab
crontab -e

# Add daily log rotation at midnight
0 0 * * * /path/to/project/scripts/log-rotation.sh
```

### Log Management

- **Max log size:** 10MB per file
- **Retention:** Last 30 days
- **Compression:** Gzip old logs
- **Location:** `./logs/` directory

### Log Rotation Rules

1. When log exceeds 10MB:
   - Rename with timestamp
   - Create new empty log file
   - Compress old log

2. Daily cleanup:
   - Remove logs older than 30 days
   - Remove compressed logs older than 30 days

## Production Considerations

### Database Backups
- In production, backup actual database
- Use database-native backup tools
- Store backups in secure location
- Encrypt sensitive backups

### Monitoring
- Monitor backup success/failure
- Alert on backup failures
- Verify backup integrity regularly
- Test restore procedures

---

**Status:** Scripts ready
**Next:** Configure cron jobs on production server
