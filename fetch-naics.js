const fs = require('fs');
const XLSX = require('xlsx');

async function parseNAICS() {
    try {
        // Read the local Excel file
        console.log('Reading NAICS Excel file...');
        const workbook = XLSX.readFile('6-digit_2022_Codes.xlsx');
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(worksheet);

        // Transform the data into our desired structure
        console.log('Transforming data...');
        const naicsData = {};

        data.forEach(row => {
            const code = row['2022 NAICS Code'];
            const title = row['2022 NAICS Title'];

            if (code && title) {
                const codeStr = code.toString();
                const level = codeStr.length;

                // Create the hierarchical structure
                let current = naicsData;
                for (let i = 2; i <= level; i += 2) {
                    const prefix = codeStr.substring(0, i);
                    if (!current[prefix]) {
                        current[prefix] = {
                            code: prefix,
                            title: i === level ? title : '',
                            subsectors: {}
                        };
                    }
                    if (i < level) {
                        current = current[prefix].subsectors;
                    }
                }
            }
        });

        // Save to JSON file
        console.log('Saving to JSON...');
        fs.writeFileSync('naics-data.json', JSON.stringify(naicsData, null, 2));
        console.log('Successfully processed and saved NAICS data');
    } catch (error) {
        console.error('Error:', error.message);
    }
}

parseNAICS(); 