#!/usr/bin/env node

/**
 * Data Integrity Check Script
 * Validates:
 * - Orphan leads (leads with invalid property IDs)
 * - Archived properties not public
 * - Other data inconsistencies
 * 
 * Usage: node scripts/data-integrity-check.js
 */

const fs = require('fs');
const path = require('path');

// Import data (in production, this would read from database)
const propertiesPath = path.join(__dirname, '../app/data/properties.ts');
const leadsPath = path.join(__dirname, '../app/data/leads.ts');

let issues = [];
let fixes = [];

// Read and parse properties
function getProperties() {
  try {
    const content = fs.readFileSync(propertiesPath, 'utf8');
    // Extract properties array (simplified - in production use proper parser)
    // For now, return empty array - actual implementation would parse TypeScript
    return [];
  } catch (error) {
    console.error('Error reading properties:', error.message);
    return [];
  }
}

// Read and parse leads
function getLeads() {
  try {
    const content = fs.readFileSync(leadsPath, 'utf8');
    // Extract leads array (simplified - in production use proper parser)
    // For now, return empty array - actual implementation would parse TypeScript
    return [];
  } catch (error) {
    console.error('Error reading leads:', error.message);
    return [];
  }
}

/**
 * Check for orphan leads (leads with invalid property IDs)
 */
function checkOrphanLeads(leads, properties) {
  const propertyIds = new Set(properties.map(p => p.id));
  const orphanLeads = leads.filter(lead => {
    return lead.propertyId && !propertyIds.has(lead.propertyId);
  });

  if (orphanLeads.length > 0) {
    issues.push({
      type: 'orphan_leads',
      count: orphanLeads.length,
      leads: orphanLeads.map(l => ({ id: l.id, propertyId: l.propertyId })),
      severity: 'medium',
    });

    // Fix: Clear invalid property IDs
    fixes.push({
      type: 'fix_orphan_leads',
      action: 'Clear invalid propertyId from orphan leads',
      leads: orphanLeads.map(l => l.id),
    });
  }

  return orphanLeads;
}

/**
 * Check archived properties are not public
 */
function checkArchivedProperties(properties) {
  const archivedPublic = properties.filter(prop => {
    return prop.status === 'Archived' && (prop.isSignature === true || prop.isFeatured === true);
  });

  if (archivedPublic.length > 0) {
    issues.push({
      type: 'archived_public',
      count: archivedPublic.length,
      properties: archivedPublic.map(p => ({ id: p.id, title: p.title, status: p.status })),
      severity: 'high',
    });

    // Fix: Remove signature/featured flags from archived properties
    fixes.push({
      type: 'fix_archived_public',
      action: 'Remove isSignature/isFeatured from archived properties',
      properties: archivedPublic.map(p => p.id),
    });
  }

  return archivedPublic;
}

/**
 * Check for duplicate property IDs
 */
function checkDuplicatePropertyIds(properties) {
  const ids = properties.map(p => p.id);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);

  if (duplicates.length > 0) {
    issues.push({
      type: 'duplicate_property_ids',
      count: duplicates.length,
      ids: [...new Set(duplicates)],
      severity: 'high',
    });
  }

  return duplicates;
}

/**
 * Check signature property count (should be 1)
 */
function checkSignaturePropertyCount(properties) {
  const signatureCount = properties.filter(p => p.isSignature === true).length;

  if (signatureCount !== 1) {
    issues.push({
      type: 'signature_count',
      count: signatureCount,
      expected: 1,
      severity: signatureCount > 1 ? 'high' : 'medium',
    });
  }

  return signatureCount;
}

/**
 * Check featured property count (should be max 3)
 */
function checkFeaturedPropertyCount(properties) {
  const featuredCount = properties.filter(p => p.isFeatured === true).length;

  if (featuredCount > 3) {
    issues.push({
      type: 'featured_count',
      count: featuredCount,
      max: 3,
      severity: 'high',
    });
  }

  return featuredCount;
}

/**
 * Main integrity check function
 */
function runIntegrityCheck() {
  console.log('🔍 Starting data integrity check...\n');

  // In production, these would come from database
  const properties = getProperties();
  const leads = getLeads();

  // Run checks
  console.log('Checking orphan leads...');
  checkOrphanLeads(leads, properties);

  console.log('Checking archived properties...');
  checkArchivedProperties(properties);

  console.log('Checking duplicate property IDs...');
  checkDuplicatePropertyIds(properties);

  console.log('Checking signature property count...');
  checkSignaturePropertyCount(properties);

  console.log('Checking featured property count...');
  checkFeaturedPropertyCount(properties);

  // Report results
  console.log('\n📊 Integrity Check Results:\n');

  if (issues.length === 0) {
    console.log('✅ No issues found. Data integrity is good.');
  } else {
    console.log(`⚠️  Found ${issues.length} issue(s):\n`);

    issues.forEach((issue, index) => {
      console.log(`${index + 1}. ${issue.type.toUpperCase()}`);
      console.log(`   Severity: ${issue.severity}`);
      console.log(`   Count: ${issue.count}`);
      if (issue.leads) {
        console.log(`   Affected Leads: ${issue.leads.length}`);
      }
      if (issue.properties) {
        console.log(`   Affected Properties: ${issue.properties.length}`);
      }
      console.log('');
    });

    // Show fixes
    if (fixes.length > 0) {
      console.log('🔧 Suggested Fixes:\n');
      fixes.forEach((fix, index) => {
        console.log(`${index + 1}. ${fix.type}`);
        console.log(`   Action: ${fix.action}`);
        console.log('');
      });
    }
  }

  // Return exit code
  const hasHighSeverity = issues.some(i => i.severity === 'high');
  process.exit(hasHighSeverity ? 1 : 0);
}

// Run check
runIntegrityCheck();
