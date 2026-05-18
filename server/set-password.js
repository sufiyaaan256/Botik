const supabase = require('./lib/supabase');
const bcrypt = require('bcryptjs');

async function setPassword() {
    const email = process.argv[2];
    const password = process.argv[3];

    if (!email || !password) {
        console.error('Usage: node set-password.js <email> <password>');
        process.exit(1);
    }

    try {
        console.log(`Hashing new password for ${email}...`);
        const passwordHash = await bcrypt.hash(password, 10);

        console.log('Updating password in Supabase...');
        const { data, error } = await supabase
            .from('shops')
            .update({ password_hash: passwordHash })
            .eq('email', email)
            .select();

        if (error) {
            console.error('Error updating password:', error.message);
            return;
        }

        if (!data || data.length === 0) {
            console.error(`No shop found with email "${email}".`);
            return;
        }

        console.log(`\n🎉 Success! Password for "${email}" has been successfully updated to "${password}"!`);
    } catch (err) {
        console.error('Error:', err.message);
    }
}

setPassword();
