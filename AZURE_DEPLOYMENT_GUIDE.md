# MERN App Deployment to Azure - Complete Guide

## Prerequisites Checklist
- [ ] MERN application fully developed and tested locally
- [ ] Node.js/Express backend configured
- [ ] MongoDB connection working locally
- [ ] Microsoft Azure account created
- [ ] MongoDB Atlas account created with cluster setup
- [ ] Git repository initialized for your MERN app

## Step-by-Step Deployment Process

### Phase 1: Prepare Your MERN Application

#### 1.1 Environment Variables Setup
Create a `.env` file in your backend root directory:

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority
NODE_ENV=production
PORT=5000
REACT_APP_API_URL=https://<your-azure-app-name>.azurewebsites.net/api
```

Create a `.env.production` or configure environment in React build:

```
REACT_APP_API_URL=https://<your-azure-app-name>.azurewebsites.net/api
```

#### 1.2 Update Backend Configuration
- Update `server.js` or `index.js` to serve static React files
- Ensure CORS is configured for production URL

Example (Express):
```javascript
const path = require('path');

// Serve static files from React build folder
app.use(express.static(path.join(__dirname, '../client/build')));

// API routes
app.use('/api', require('./routes/api'));

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});
```

#### 1.3 Build React Frontend
```bash
cd client
npm run build
cd ..
```

#### 1.4 Update package.json
Your backend `package.json` should have:

```json
{
  "scripts": {
    "start": "node server.js",
    "build": "cd client && npm run build && cd .."
  },
  "engines": {
    "node": "18.x",
    "npm": "9.x"
  }
}
```

### Phase 2: Create MongoDB Atlas Cluster

1. Log in to MongoDB Atlas: https://www.mongodb.com/cloud/atlas
2. Create a new cluster (Free tier available)
3. Configure database access (username/password)
4. Whitelist Azure IP or use "0.0.0.0/0" for all IPs (less secure)
5. Get connection string from "Connect" button
6. Replace `<username>`, `<password>`, `<dbname>` in connection string

### Phase 3: Create Azure Web App

1. Go to Azure Portal: https://portal.azure.com
2. Click "Create a resource"
3. Search for "Web App" and select it
4. Configure:
   - **Resource Group**: Create new (e.g., "myappgroup")
   - **App name**: `your-unique-app-name` (will be azurewebsites.net URL)
   - **Publish**: Code
   - **Runtime stack**: Node 18 LTS
   - **Operating System**: Linux or Windows
   - **Region**: Choose closest to users
   - **Pricing Tier**: Free tier or B1 (production recommended)
5. Click "Review + Create" → "Create"

### Phase 4: Set Up Local Git Deployment

1. In Azure Portal, go to your Web App
2. Navigate to **Deployment Center**
3. Select **Local Git** as source
4. Click "Save"
5. Go to **Deployment Credentials**
6. Set username and password
7. Get the Git clone URL (appears in Deployment Center)

### Phase 5: Prepare Repository Structure

Your local directory should look like:
```
your-mern-app/
├── server.js (or index.js)
├── package.json
├── .gitignore
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── build/ (after npm run build)
├── routes/
├── models/
└── config/
```

Important `.gitignore` entries:
```
node_modules/
client/node_modules/
.env
.DS_Store
```

### Phase 6: Deploy to Azure

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial MERN deployment to Azure"

# Add Azure remote (replace with your Git URL)
git remote add azure https://<username>@<app-name>.scm.azurewebsites.net:443/<app-name>.git

# Push to Azure
git push azure master (or main, depending on your branch)
```

### Phase 7: Configure Environment Variables in Azure

1. Go to your Azure Web App
2. Navigate to **Settings** → **Configuration**
3. Add "New application setting" for each variable:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `NODE_ENV`: `production`
   - `REACT_APP_API_URL`: `https://your-app-name.azurewebsites.net/api`
4. Click "Save"

### Phase 8: Configure CORS in Backend

In your Express app, update CORS configuration:

```javascript
const cors = require('cors');

const allowedOrigins = [
  'http://localhost:3000',
  'https://your-app-name.azurewebsites.net'
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
```

### Phase 9: Verify Deployment

1. Access your app at `https://your-app-name.azurewebsites.net`
2. Check **Deployment Center** for deployment logs
3. Go to **App Service logs** for runtime errors
4. Monitor **Application Insights** if enabled

## Troubleshooting

### Common Issues

**Issue**: App crashes on startup
- **Solution**: Check Application Service logs, ensure all dependencies in `package.json`

**Issue**: MongoDB connection fails
- **Solution**: Verify connection string in Azure Configuration, check IP whitelisting in MongoDB Atlas

**Issue**: Frontend not loading/404 errors
- **Solution**: Ensure React build folder exists, backend static file serving is configured

**Issue**: CORS errors
- **Solution**: Update CORS allowed origins to include Azure URL

**Issue**: Environment variables not loading
- **Solution**: Restart the app service, ensure variable names match code references

## Useful Azure CLI Commands

```bash
# View deployment logs
az webapp deployment source show -g <resource-group> -n <app-name>

# Restart web app
az webapp restart -g <resource-group> -n <app-name>

# View app settings
az webapp config appsettings list -g <resource-group> -n <app-name>

# Set environment variable
az webapp config appsettings set -g <resource-group> -n <app-name> --settings MONGODB_URI="your-connection-string"
```

## Post-Deployment Checklist
- [ ] Application loads without errors
- [ ] Database operations work (create, read, update, delete)
- [ ] Frontend communicates with backend
- [ ] Environment variables are set correctly
- [ ] CORS is properly configured
- [ ] HTTPS is enabled (automatic with Azure)
- [ ] Monitoring/logging is configured

## Security Notes
- Never commit `.env` files
- Use Azure Key Vault for sensitive secrets (advanced)
- Whitelist specific IPs in MongoDB Atlas for production
- Enable authentication on all API routes
- Keep dependencies updated

## Next Steps for Production
- Set up auto-scaling
- Configure custom domain
- Enable CDN for static files
- Set up automated backups
- Monitor performance metrics
- Implement CI/CD pipeline with GitHub Actions
