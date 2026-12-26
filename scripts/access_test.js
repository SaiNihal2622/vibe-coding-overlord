const fs = require('fs');
const path = require('path');

const targetDir = path.join(process.env.USERPROFILE, 'Desktop');
const testFile = path.join(targetDir, 'overlord_access_test.txt');

try {
    console.log(`Checking access to: ${targetDir}`);
    
    // Write test
    fs.writeFileSync(testFile, `Access test by Vibe Coding Overlord at ${new Date().toISOString()}`);
    console.log('✓ Write access: OK');
    
    // Read test
    const content = fs.readFileSync(testFile, 'utf8');
    console.log('✓ Read access: OK');
    console.log('Content:', content);
    
    // Delete test
    fs.unlinkSync(testFile);
    console.log('✓ Delete access: OK');
    
    console.log('\nUniversal Access Test: PASSED');
    process.exit(0);
} catch (e) {
    console.error('✗ Access Test: FAILED');
    console.error(e.message);
    process.exit(1);
}
