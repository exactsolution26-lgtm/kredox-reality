#!/usr/bin/env node

/**
 * Data Backup Script
 * Backs up properties and leads data
 * 
 * Usage: node scripts/backup-data.js
 */

const fs = require('fs');
const path = require('path');

const BACKUP_DIR = path.join(__dirname, '../backups');
const TIMESTAMP = new Date().toISOString().replace(/[:.]/g, '-');

// Ensure backup directory exists
if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

// Import data (in production, this would read from database)
// For now, we'll create a template that can be adapted

const backupProperties = () => {
  const propertiesPath = path.join(__dirname, '../app/data/properties.ts');
  
  try {
    const propertiesContent = fs.readFileSync(propertiesPath, 'utf8');
    const backupPath = path.join(BACKUP_DIR, `properties-${TIMESTAMP}.ts`);
    fs.writeFileSync(backupPath, propertiesContent);
    console.log(`✅ Properties backed up to: ${backupPath}`);
    return true;
  } catch (error) {
    console.error('❌ Error backing up properties:', error.message);
    return false;
  }
};

const backupLeads = () => {
  // In production, this would export from database
  // For now, create a template
  const leadsBackup = {
    timestamp: new Date().toISOString(),
    count: 0, // Would be actual count from database
    data: [], // Would be actual leads data
  };

  const backupPath = path.join(BACKUP_DIR, `leads-${TIMESTAMP}.json`);
  fs.writeFileSync(backupPath, JSON.stringify(leadsBackup, null, 2));
  console.log(`✅ Leads backup template created: ${backupPath}`);
  console.log('⚠️  Note: In production, replace with actual database export');
  return true;
};

// Main backup function
const main = () => {
  console.log('🔄 Starting data backup...\n');
  
  const propertiesSuccess = backupProperties();
  const leadsSuccess = backupLeads();
  
  if (propertiesSuccess && leadsSuccess) {
    console.log('\n✅ Backup completed successfully');
    console.log(`📁 Backup location: ${BACKUP_DIR}`);
  } else {
    console.log('\n❌ Backup completed with errors');
    process.exit(1);
  }
};

// Run backup
main();
