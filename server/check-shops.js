const supabase = require('./lib/supabase');

async function checkShops() {
    try {
        console.log('Fetching shops from Supabase...');
        const { data: shops, error } = await supabase
            .from('shops')
            .select('id, shop_name, email, created_at');

        if (error) {
            console.error('Error fetching shops:', error.message);
            return;
        }

        console.log(`\nFound ${shops.length} shop(s) in the database:\n`);
        shops.forEach((shop, index) => {
            console.log(`${index + 1}. Name: "${shop.shop_name}" | Email: "${shop.email}" | Created: ${shop.created_at}`);
        });
        console.log('\nDone!');
    } catch (err) {
        console.error('Error:', err.message);
    }
}

checkShops();
