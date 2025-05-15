require('dotenv').config();
const { handler } = require('./lambda');

async function test() {
    const testCases = [
        "software development company",
        "restaurant with delivery service",
        "dentist office"
    ];

    for (const description of testCases) {
        console.log(`\nTesting: "${description}"`);
        try {
            const result = await handler({
                body: JSON.stringify({ description })
            });
            console.log('Response:', JSON.stringify(JSON.parse(result.body), null, 2));
        } catch (error) {
            console.error('Error:', error);
        }
    }
}

test(); 