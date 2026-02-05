# Azure Deployment Checklist

## Pre-Deployment Phase

### Local Development
- [ ] MERN app fully developed and tested locally
- [ ] Backend server runs without errors (`npm start`)
- [ ] Frontend builds successfully (`npm run build`)
- [ ] Database operations work correctly
- [ ] No hardcoded credentials in code
- [ ] .env file created with placeholder values
- [ ] .gitignore properly configured
- [ ] Git repository initialized

### MongoDB Atlas Setup
- [ ] MongoDB Atlas account created
- [ ] Cluster created (Free tier acceptable)
- [ ] Database user created (username/password)
- [ ] Network access configured
- [ ] Connection string obtained and tested
- [ ] Connection string format: `mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`

### Azure Account Setup
- [ ] Microsoft Azure account created
- [ ] Free trial or subscription activated
- [ ] Azure Portal accessible
- [ ] Resource group created (optional but recommended)

## Deployment Phase

### Azure Web App Creation
- [ ] Web App created in Azure Portal
- [ ] Runtime: Node 18 LTS selected
- [ ] Operating System: Linux (recommended) or Windows
- [ ] Pricing tier selected (Free for testing, B1 for production)
- [ ] App name noted: `https://your-app-name.azurewebsites.net`

### Git Deployment Setup
- [ ] Deployment Center configured for Local Git
- [ ] Deployment credentials created
- [ ] Git clone URL obtained
- [ ] Git remote added to local repository
- [ ] `.git` folder exists in project

### Code Preparation
- [ ] Server configured to serve React static files
- [ ] Environment variables referenced properly
- [ ] CORS configured for Azure URL
- [ ] API calls use environment variable URL
- [ ] React build folder exists or can be created
- [ ] No node_modules in git commit

### Deployment
- [ ] `git add .` executed
- [ ] `git commit -m "Deploy to Azure"` executed
- [ ] `git push azure main` (or master) executed successfully
- [ ] No Git push errors

## Post-Deployment Phase

### Azure Configuration
- [ ] Environment variables set in Azure Configuration:
  - [ ] MONGODB_URI
  - [ ] NODE_ENV
  - [ ] REACT_APP_API_URL
- [ ] Application settings saved
- [ ] Web App restarted after setting variables

### Testing & Verification
- [ ] App accessible at Azure URL without errors
- [ ] Homepage loads correctly
- [ ] API endpoints respond
- [ ] Database CRUD operations work
- [ ] Frontend can communicate with backend
- [ ] No CORS errors in browser console
- [ ] No console errors in Application Insights
- [ ] Responsive design works on mobile

### Monitoring
- [ ] Application Insights enabled (optional but recommended)
- [ ] Deployment logs checked for errors
- [ ] App Service logs monitored for runtime issues
- [ ] Performance metrics reviewed

## Troubleshooting Checks

If app doesn't work:
1. [ ] Check Azure Portal > App Service logs
2. [ ] Check Application Insights > Failures
3. [ ] Verify MongoDB connection string in Configuration
4. [ ] Confirm IP whitelisting in MongoDB Atlas
5. [ ] Test API endpoints with curl/Postman
6. [ ] Check browser console for frontend errors
7. [ ] Verify environment variable names match code
8. [ ] Restart Web App from Azure Portal
9. [ ] Check that client/build folder was created
10. [ ] Verify server.js serves React static files

## Important Azure URLs & Locations

- **Azure Portal**: https://portal.azure.com
- **Your App**: https://your-app-name.azurewebsites.net
- **Deployment Center**: Web App > Deployment Center
- **Configuration**: Web App > Settings > Configuration
- **Logs**: Web App > App Service logs
- **Application Insights**: Web App > Application Insights
- **Deployment Credentials**: Web App > Deployment Center > Local Git Credentials

## Useful Commands

```bash
# Test MongoDB connection locally
node -e "require('mongoose').connect(process.env.MONGODB_URI).then(() => console.log('Connected')).catch(e => console.log('Error:', e))"

# Build React production files
cd client && npm run build && cd ..

# Test server locally
npm start

# Check what will be deployed
git status

# View deployment history
git log --oneline
```

## Success Indicators
✅ App loads without errors  
✅ Pages render correctly  
✅ API calls work  
✅ Database operations complete  
✅ No console errors  
✅ Mobile responsive  
✅ HTTPS working (automatic with Azure)  
