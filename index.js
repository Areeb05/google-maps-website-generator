require('dotenv').config();
const fs = require('fs-extra');
const axios = require('axios');
const Anthropic = require('@anthropic-ai/sdk');
const { google } = require('googleapis');
const puppeteer = require('puppeteer');

// Function to process a Google Maps business entry
async function processBusinessEntry(businessQuery, googleApiKey, anthropicApiKey, vercelToken) {
  // Google Maps Places API client
  const mapsClient = google.places({
    version: 'v1',
    auth: googleApiKey,
  });

  // Search for business
  const searchResponse = await axios.get(`https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(businessQuery)}&inputtype=textquery&fields=place_id&key=${googleApiKey}`);
  const placeId = searchResponse.data.candidates[0]?.place_id;
  if (!placeId) throw new Error('Business not found');

  // Get detailed place information
  const detailsResponse = await axios.get(`https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,formatted_address,formatted_phone_number,website,rating,reviews,photos&key=${googleApiKey}`);
  const place = detailsResponse.data.result;

  // Check if website exists
  if (place.website) {
    return { hasWebsite: true, website: place.website };
  }

  // Collect business information
  const businessData = {
    name: place.name,
    address: place.formatted_address,
    phone: place.formatted_phone_number,
    rating: place.rating,
    reviews: place.reviews || [],
    photos: [],
  };

  // Download photos
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    for (let i = 0; i < Math.min(5, place.photos?.length || 0); i++) {
      const photoRef = place.photos[i].photo_reference;
      const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxheight=400&photoreference=${photoRef}&key=${googleApiKey}`;
      const imageResponse = await axios.get(photoUrl, { responseType: 'arraybuffer' });
      const photoPath = `./temp/${place.name.replace(/[^a-zA-Z0-9]/g, '_')}_photo_${i}.jpg`;
      await fs.ensureDir('./temp');
      await fs.writeFile(photoPath, imageResponse.data);
      businessData.photos.push(photoPath);
    }
  } finally {
    await browser.close();
  }

  // Use Claude 3.5 Sonnet to generate website
  const anthropic = new Anthropic({
    apiKey: anthropicApiKey,
  });

  const prompt = `Create a simple, modern HTML webpage for a business named "${businessData.name}". Include sections for about, contact info, photos, reviews, and services. Use the following data:

Name: ${businessData.name}
Address: ${businessData.address}
Phone: ${businessData.phone}
Rating: ${businessData.rating}/5 (${businessData.reviews.length} reviews)
Photos: ${businessData.photos.length} available
Reviews: ${businessData.reviews.slice(0,3).map(r => `${r.author_name}: "${r.text}" (${r.rating}/5)`).join('\n')}

Make it responsive, professional, and visually appealing. Use modern CSS with a clean design. Include proper semantic HTML5 structure. Output only the complete HTML code with inline CSS for simplicity.`;

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2048,
    messages: [{ role: 'user', content: prompt }],
  });

  const websiteHtml = message.content[0].text;

  // Create Vercel deployment
  const projectName = businessData.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
  await deployToVercel(projectName, websiteHtml, vercelToken, businessData.photos);

  return { hasWebsite: false, deployedUrl: `https://${projectName}.vercel.app` };
}

// Vercel deployment function
async function deployToVercel(projectName, htmlContent, vercelToken, photos) {
  // Create deployment payload
  const files = {
    'index.html': htmlContent.replace(/^```html\s*|\s*```$/gm, ''), // Remove any markdown code blocks
  };

  // Add photos to deployment
  for (let i = 0; i < photos.length; i++) {
    const photoContent = await fs.readFile(photos[i], 'base64');
    files[`photo_${i}.jpg`] = {
      type: 'file',
      data: photoContent,
      encoding: 'base64',
    };
  }

  const response = await axios.post('https://api.vercel.com/v8/projects', {
    name: projectName,
    files,
  }, {
    headers: {
      Authorization: `Bearer ${vercelToken}`,
      'Content-Type': 'application/json',
    },
  });

  console.log('Deployment successful:', response.data.url);
}

// Main application
async function main() {
  const googleApiKey = process.env.GOOGLE_API_KEY;
  const anthropicApiKey = process.env.ANTHROPIC_API_KEY;
  const vercelToken = process.env.VERCEL_TOKEN;

  if (!googleApiKey || !anthropicApiKey || !vercelToken) {
    throw new Error('Missing required environment variables: GOOGLE_API_KEY, ANTHROPIC_API_KEY, VERCEL_TOKEN');
  }

  // Example usage - replace with actual business queries
  const businessQueries = [
    'Some Local Restaurant',
    'Local Coffee Shop',
    // Add more queries as needed
  ];

  for (const query of businessQueries) {
    try {
      console.log(`Processing business: ${query}`);
      const result = await processBusinessEntry(query, googleApiKey, anthropicApiKey, vercelToken);
      console.log(`Result for ${query}:`, result);
    } catch (error) {
      console.error(`Error processing ${query}:`, error.message);
    }
  }
}

main().catch(console.error);
