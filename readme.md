```shell

# Google Maps Website Generator

A sophisticated automated system that generates professional websites for businesses without existing online presence. It leverages Google Maps data, artificial intelligence, and automated deployment to create modern, responsive websites in minutes.

## 🌟 Key Features

- **Smart Business Discovery**: Intelligent search across Google Maps using natural language queries
- **Comprehensive Data Extraction**: Automatic collection of photos, contact information, reviews, and business details
- **AI-Powered Website Generation**: Utilizes Claude 3.5 Sonnet to create beautiful, responsive HTML websites
- **Automated Deployment**: Seamlessly deploys generated websites to Vercel with custom URLs
- **Smart Filtering**: Automatically skips businesses that already have websites
- **Error Resilient**: Robust error handling for API failures and edge cases

## 🏗️ System Architecture
```

┌─────────────────┐ ┌──────────────────┐ ┌─────────────────┐ │ Business │ -> │ Google Maps API │ -> │ Analyze & Check │ │ Query Input │ │ Search & Data │ │ Existing Sites │ └─────────────────┘ └──────────────────┘ └─────────────────┘ │ │\
▼ ▼ ┌──────────────────┐ ┌─────────────────┐ │ Download Photos │ -> │ Skip Business │ │ & Reviews │ │ Already Has Site│ └──────────────────┘ └─────────────────┘ │ ▼ ┌─────────────────────┐ │ Claude 3.5 Sonnet │ │ Generate HTML/CSS │ └─────────────────────┘ │ ▼ ┌──────────────────┐ │ Vercel Deploy │ │ Live Website │ └──────────────────┘

````javascript

## 🛠️ Technology Stack

- **Backend**: Node.js
- **APIs**: Google Places API, Anthropic Claude API, Vercel API
- **Automation**: Puppeteer for photo downloads
- **Data Processing**: Native JavaScript with async/await
- **File Management**: fs-extra for reliable file operations

## 📋 Prerequisites

### 1. Google Maps API Setup
1. Visit [Google Cloud Console](https://console.developers.google.com/)
2. Create or select a project
3. Enable the **Places API** and **Places Photos API**
4. Create an API key
5. Optional: Restrict usage to specific domains/IPs for security

### 2. Anthropic Claude API
1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Create an account and verify
3. Generate an API key for production use
4. Monitor usage and costs

### 3. Vercel Account
1. Sign up at [Vercel](https://vercel.com)
2. Upload an SSH public key
3. Generate a personal access token from Account Settings > Tokens
4. Choose deployment preferences

## 🚀 Quick Start

### 1. Environment Setup
```bash
# Clone or navigate to project directory
cd google-maps-website-generator

# Copy environment template
cp .env.example .env

# Edit .env with your API keys
GOOGLE_API_KEY=your_google_maps_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
VERCEL_TOKEN=your_vercel_token_here
````

### 2. Installation

```bash
# Install dependencies
npm install
```

### 3. Configuration

The application requires three API keys to be configured in the `.env` file:

- `GOOGLE_API_KEY`: For accessing Google Places and Photos APIs
- `ANTHROPIC_API_KEY`: For Claude 3.5 Sonnet AI website generation
- `VERCEL_TOKEN`: For automated deployment to Vercel platform

### 4. Usage

```bash
# Run the website generator
npm start
```

## 🎯 How It Works

### 1. Business Discovery

The system uses Google Places Find Place API to search for businesses based on natural language descriptions like:

- "Italian restaurant downtown Chicago"
- "Family-owned coffee shop in Seattle"
- "Local dentist near Central Park"

### 2. Data Intelligence Gathering

For each discovered business, the system:

- Extracts detailed business information
- Checks for existing website presence
- Downloads up to 5 high-quality photos
- Collects customer reviews and ratings
- Validates contact information

### 3. Website Generation

Claude 3.5 Sonnet creates a complete HTML website including:

- Modern, responsive design with inline CSS
- Business information display sections
- Photo gallery with carousel functionality
- Customer reviews showcase
- Contact details and location
- Mobile-optimized layouts
- Professional color schemes and typography

### 4. Automated Deployment

Generated websites are instantly deployed to Vercel:

- Automatic project creation
- File upload (HTML + photos)
- Custom subdomain generation
- SSL certificate provisioning
- Immediate live deployment

## 📁 Project Structure

```javascript
google-maps-website-generator/
├── index.js                 # Main application and business logic
├── package.json            # Dependencies and npm scripts
├── .env.example            # Template for environment variables
├── temp/                   # Temporary storage for downloaded photos
│   ├── business_name/
│   │   ├── photo_1.jpg
│   │   └── photo_2.jpg
└── generated-sites/        # Archive of created websites (optional)
```

## ⚙️ Configuration Options

### Claude 3.5 Sonnet Parameters

- __Model__: `claude-3-5-sonnet-20241022` (latest available)
- __Max Tokens__: 2048 (sufficient for complete HTML)
- __Temperature__: Default for consistent output (can be adjusted)

### Business Processing Settings

- __Max Photos__: 5 images per business (configurable)
- __Review Limit__: Top 3 reviews for website generation
- __Skip Existing__: Automatically skips businesses with websites

## 🚨 Error Handling & Reliability

The system includes comprehensive error management:

- __Missing API Keys__: Clear error messages with setup instructions
- __Business Not Found__: Graceful handling with retry options
- __Photo Download Failures__: Continues processing with available assets
- __AI Generation Limits__: Proper rate limiting and quota management
- __Deployment Issues__: Fallback strategies and retry logic
- __Network Connectivity__: Robust timeout and retry mechanisms

## 💰 Cost Considerations

### Approximate Costs (based on current pricing)

__Google Maps API__:

- Places Search: ~$0.017/callback (20 credits per call)
- Place Details: ~$0.017/callback
- Photos: ~$0.007/request (free with Places API)
- Monthly budget: $20-100 for moderate usage

__Anthropic Claude__:

- Claude 3.5 Sonnet: ~$3/1M input tokens, ~$15/1M output tokens
- Average website generation: ~2000 input + 1000 output tokens
- Per website cost: ~$0.01
- Monthly budget: $10-50 for moderate usage

__Vercel__:

- Free tier generous for static sites
- Hobby plan: $0/month (limits apply)
- Pro plan: $20/month for higher usage

## 🔧 Customization & Extensions

### Adding New Features

- __Database Integration__: Store processed businesses
- __Batch Processing__: Handle multiple queries simultaneously
- __Custom Templates__: Different website designs per category
- __Email Notifications__: Deployment success/failure alerts
- __Analytics Integration__: Google Analytics automatic inclusion

### Template Customization

Modify the Claude prompt in `index.js` to:

- Support multiple languages
- Include custom sections (menus, services, pricing)
- Use specific design requirements
- Add interactive features (contact forms, maps)

## 🧪 Testing & Development

### Local Testing

```bash
# Test with sample data
node index.js

# Or run specific functions
node -e "const { processBusinessEntry } = require('./index.js'); processBusinessEntry('Test Business', process.env.GOOGLE_API_KEY, process.env.ANTHROPIC_API_KEY, process.env.VERCEL_TOKEN);"
```

### Development Tips

- Use actual business queries that return results
- Monitor API usage and billing
- Test with various business types and sizes
- Verify generated websites on different devices

## 📈 Scaling Considerations

### Performance Optimization

- Implement caching for Google API results
- Use connection pooling for API calls
- Process businesses in batches with rate limiting
- Implement progress tracking for long operations

### Production Deployment

- Containerize with Docker
- Use environment-specific configuration
- Implement monitoring and logging
- Set up automated backups of generated files

## 🚨 Important Notes

- __API Keys Security__: Never commit `.env` files to version control
- __Rate Limits__: Respect Google Places API limits (6000 requests/day free tier)
- __Terms of Service__: Ensure compliance with all API provider terms
- __Content Ownership__: Generated websites belong to business owners
- __Domain Management__: Custom domains can be added to Vercel projects

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-functionality`
3. Make your changes and test thoroughly
4. Update documentation if needed
5. Submit a pull request with detailed description

## 📞 Support & Troubleshooting

### Common Issues

- __API Key Errors__: Verify correct API keys in `.env`
- __Business Not Found__: Try more specific search queries
- __Photo Download Failures__: Check Google Photos API availability
- __Generation Timeouts__: Adjust Claude timeout settings

### Getting Help

- Check console output for detailed error messages
- Verify API key validity and permissions
- Test individual components separately
- Monitor API usage limits

## 📄 License

This project is licensed under the MIT License - see the package.json file for details.

## 🙏 Acknowledgments

- __Google Maps Platform__ for comprehensive business data
- __Anthropic__ for Claude 3.5 Sonnet's exceptional AI capabilities
- __Vercel__ for seamless deployment platform
- __Open source community__ for robust Node.js ecosystem

---

*Built with ❤️ using cutting-edge AI and cloud technologies* EOF
