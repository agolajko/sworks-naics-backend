const fs = require('fs');
const OpenAI = require('openai');
require('dotenv').config();

const naicsData = JSON.parse(fs.readFileSync('../naics-data.json', 'utf8'));

// Validate required environment variables
if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY environment variable is required');
}

// Build a flat lookup map from the hierarchical structure
const codeMap = {};
function buildCodeMap(node) {
    if (node.code) {
        codeMap[node.code] = node.title;
    }
    if (node.subsectors) {
        Object.values(node.subsectors).forEach(buildCodeMap);
    }
}
Object.values(naicsData).forEach(buildCodeMap);

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function getNAICSCodeFromOpenAI(description) {
    // const prompt = `Given this business description: "${description}", provide:\n0. Use 2022 NAICS codes.\n1. The most appropriate 6-digit NAICS code from 2022\n2. A professional, business-focused description of what this industry classification means\n\nFormat your response exactly like this:\nNAICS: 541511\nDescription: Specialized technology services provider focused on custom software development and programming solutions.\n3. Make sure to use 2022 NAICS codes.`;
    // "You are an industry‐classification expert.  Always use only the *2022* NAICS manual—never any prior or later revision. Make sure you don't use these codes that expired in 2022: 212111,212113,212112,212113,212221,212222,212299,212291,212324,212325,212399,212391,212392,212393,315190,315110,315280,315220,315240,316998,316992,321213,321214,322121,322122,333249,333244,333316,333318,333314,333999,333997,334613,334614,335121,335122,335110,335129,335911,335912,336111,336112,337125,337124,424320,424330,425110,441228,454110,441310,454110,454390,441320,444130,454110,454390,444190,454110,454390,444210,454110,454390,444220,454110,454390,445120,454110,454390,454210,445210,454390,454110,445220,454390,454110,445299,454110,454390,445310,454110,454390,442110,454110,454390,442210,454110,454390,442291,454110,454390,442299,454110,454390,443141,443142,454110,454390,452210,454110,452311,454110,452319,454110,454390,446110,454110,454390,446120,454110,454390,446130,454110,454390,446191,454110,454390,446199,454110,454390,447110,447190,454310,448110,448120,448130,448140,448150,448190,454110,454390,448210,454110,454390,448310,454110,454390,448320,454110,454390,451110,454110,454390,451120,454110,454390,451130,451130,454110,454390,451140,454110,454390,451211,451212,454110,454390,453110,454110,454390,453210,454110,454390,453220,454110,454390,453310,454110,454390,453910,454110,454390,453920,454110,454390,453930,453991,454110,454390,453998,454110,454390,511110,519130,511120,519130,511130,519130,511140,511191,519130,511199,511210,515112,515120,515111,515210,519110,517311,517312,517911,517311,517919,519120,519190,522190,522120,522293,522294,522298,523110,523120,523130,523140,523920,523930,811112,811113,811118,811211,811212,811213,811219"

    const prompt = [
        {
            role: "system", content:
                "You are an industry‐classification expert.  Always use only the *2022* NAICS manual—never any prior or later revision. Make sure you don't use these codes that expired in 2022: 425110,445310,511110,519130,511120,519130,511130,519130,511140,511191,519130,511199,511210,515112,515120,515111,515210,519110,517311,517312,517911,517311,517919,519120,519190,522190,522120,522293,522294,522298,523110,523120,523130,523140,523920,523930,811112,811113,811118,811211,811212,811213,811219 "
        },
        {
            role: "user", content:
                `Here’s a business description: "${description}".  
           Provide exactly:
           • 2017 and 2022 NAICS codes
           • Official NAICS title  
           • A concise, business-focused definition  
            Make sure you don't use these codes that expired in 2022: 212111,212113,212112,212113,212221,212222,212299,212291,212324,212325,212399,212391,212392,212393,315190,315110,315280,315220,315240,316998,316992,321213,321214,322121,322122,333249,333244,333316,333318,333314,333999,333997,334613,334614,335121,335122,335110,335129,335911,335912,336111,336112,337125,337124,424320,424330,425110,441228,454110,441310,454110,454390,441320,444130,454110,454390,444190,454110,454390,444210,454110,454390,444220,454110,454390,445120,454110,454390,454210,445210,454390,454110,445220,454390,454110,445299,454110,454390,445310,454110,454390,442110,454110,454390,442210,454110,454390,442291,454110,454390,442299,454110,454390,443141,443142,454110,454390,452210,454110,452311,454110,452319,454110,454390,446110,454110,454390,446120,454110,454390,446130,454110,454390,446191,454110,454390,446199,454110,454390,447110,447190,454310,448110,448120,448130,448140,448150,448190,454110,454390,448210,454110,454390,448310,454110,454390,448320,454110,454390,451110,454110,454390,451120,454110,454390,451130,451130,454110,454390,451140,454110,454390,451211,451212,454110,454390,453110,454110,454390,453210,454110,454390,453220,454110,454390,453310,454110,454390,453910,454110,454390,453920,454110,454390,453930,453991,454110,454390,453998,454110,454390,511110,519130,511120,519130,511130,519130,511140,511191,519130,511199,511210,515112,515120,515111,515210,519110,517311,517312,517911,517311,517919,519120,519190,522190,522120,522293,522294,522298,523110,523120,523130,523140,523920,523930,811112,811113,811118,811211,811212,811213,811219

      
           Format:
           2017 NAICS: 541511
           2022 NAICS: 541511  
           Description: Custom Computer Programming Services  
           Definition: …`

            //    Make sure you don't use these codes that expired in 2022: 425110,445310,511110,519130,511120,519130,511130,519130,511140,511191,519130,511199,511210,515112,515120,515111,515210,519110,517311,517312,517911,517311,517919,519120,519190,522190,522120,522293,522294,522298,523110,523120,523130,523140,523920,523930,811112,811113,811118,811211,811212,811213,811219 

        }
    ];

    try {
        const completion = await client.chat.completions.create({
            model: "gpt-4.1-2025-04-14",
            messages: prompt,
            max_tokens: 200
        });
        const text = completion.choices[0].message.content.trim();
        console.log('OpenAI response:', text);
        const naicsMatch = text.match(/NAICS:\s*(\d{6})/);
        const descMatch = text.match(/Description:\s*([\s\S]*)/);
        if (!naicsMatch || !descMatch) {
            throw new Error('Could not parse NAICS code or description from response');
        }
        return {
            code: naicsMatch[1],
            professionalDescription: descMatch[1].trim()
        };
    } catch (error) {
        console.error('OpenAI API error:', error);
        throw new Error('Failed to get NAICS code from OpenAI model');
    }
}

exports.handler = async (event) => {
    try {
        const { description } = JSON.parse(event.body || '{}');
        if (!description) throw 400;
        const { code: predicted, professionalDescription } = await getNAICSCodeFromOpenAI(description);
        if (!predicted || !codeMap[predicted]) {
            return {
                statusCode: 404,
                headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
                body: JSON.stringify({ error: 'No valid NAICS code found', predictedCode: predicted })
            };
        }
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
            body: JSON.stringify({
                code: predicted,
                description: codeMap[predicted],
                professionalDescription,
                confidence: 0.95
            })
        };
    } catch (err) {
        const status = err === 400 ? 400 : 500;
        return {
            statusCode: status,
            headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
            body: JSON.stringify({ error: status === 400 ? 'Business description is required' : 'Internal server error' })
        };
    }
}; 