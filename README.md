# NAICS Code Lookup API

This repository contains both the AWS Lambda function and local development server for the NAICS Code Lookup API.

## Project Structure

- `lambda.js` - Main Lambda function handler
- `local/` - Local development server code
- `naics-data.json` - NAICS code database

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your environment variables:
```
HUGGINGFACE_API_KEY=your_api_key_here
FRONTEND_URL=http://localhost:3000  # Optional, for local frontend development
```

3. Start the development server:
```bash
npm run dev
```

The server will run on http://localhost:3000

## API Usage

Send a POST request to `/api/lookup` with a JSON body:
```json
{
    "description": "Your business description here"
}
```

## AWS Lambda Deployment

The Lambda function is ready to be deployed. Make sure to:

1. Set the following environment variables in your Lambda function configuration:
   - `HUGGINGFACE_API_KEY` - Required for AI-powered NAICS code lookup
   - `FRONTEND_URL` - Optional, set to your Amplify frontend URL (e.g., `https://your-app.amplifyapp.com`)

2. Configure the Lambda function:
   - Runtime: Node.js 18.x or later
   - Handler: `lambda.handler`
   - Memory: 256MB (minimum recommended)
   - Timeout: 30 seconds (recommended for AI operations)

3. Set up API Gateway:
   - Create a new REST API
   - Create a POST method for `/lookup`
   - Enable CORS
   - Deploy the API

4. Update your Amplify frontend:
   - Set the API endpoint to your API Gateway URL
   - Example: `https://your-api-id.execute-api.region.amazonaws.com/stage/lookup`

## Environment Variables

- `HUGGINGFACE_API_KEY` - Required for AI-powered NAICS code lookup
- `FRONTEND_URL` - Optional, for CORS configuration. If not set, allows all origins (`*`)
- `PORT` - Optional, defaults to 3000 for local development 