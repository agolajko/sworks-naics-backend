require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Choose handler based on USE_OPENAI env var
let handler;
console.log('USE_OPENAI:', process.env.USE_OPENAI);
if (process.env.USE_OPENAI === 'true') {
    console.log('Using OpenAI handler');
    // handler = require('./lambda_oai').handler;
    handler = require('../lambda_oai_semantic').handler;
} else {
    console.log('Using HuggingFace handler');
    handler = require('./lambda').handler;
}

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/lookup', async (req, res) => {
    try {
        const result = await handler({
            body: JSON.stringify(req.body)
        });
        console.log('Response:', JSON.parse(result.body));
        res.status(result.statusCode).json(JSON.parse(result.body));
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 