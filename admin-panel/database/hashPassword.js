/**
 * Password Hashing Utility
 * Generate bcrypt hash for passwords
 * 
 * Usage: node hashPassword.js YourPasswordHere
 */

const bcrypt = require('bcrypt');

const password = process.argv[2];

if (!password) {
    console.log('❌ Please provide a password');
    console.log('Usage: node hashPassword.js YourPasswordHere');
    process.exit(1);
}

const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
        console.error('❌ Error hashing password:', err);
        process.exit(1);
    }

    console.log('\n✅ Password hashed successfully!\n');
    console.log('Original Password:', password);
    console.log('Hashed Password:', hash);
    console.log('\n📝 Use this hash in your database\n');
});
