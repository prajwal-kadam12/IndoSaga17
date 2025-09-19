# cPanel Deployment Guide for IndoSaga Furniture

## Issues Fixed ✅

1. **API Configuration**: Switched from Node.js to PHP backend
2. **Subdirectory Paths**: Configured for `/IndoSagaFurniture` hosting
3. **Image Paths**: Fixed for production environment
4. **Router Configuration**: Updated .htaccess for React Router
5. **COD Orders**: Fixed data type issues for MySQL

## Deployment Steps for cPanel

### Step 1: Build the Project Locally

```bash
# 1. Update the homepage in package.json manually
# Add this line: "homepage": "https://cybaentech.net/IndoSagaFurniture",

# 2. Build the project
npm run build

# 3. The build files will be in the 'dist' folder
```

### Step 2: Upload Files to cPanel

```
cybaentech.net/
└── public_html/
    └── IndoSaga_Furniture/          # Create this folder
        ├── index.html              # From dist folder
        ├── assets/                 # From dist folder (CSS, JS files)
        ├── images/                 # From public/images folder
        ├── api/                    # All PHP API files
        ├── data/                   # All data files
        ├── vendor/                 # PHP composer dependencies
        ├── public/                 # Additional assets
        └── .htaccess               # Updated .htaccess file
```

### Step 3: File Upload Instructions

1. **Frontend Build Files**:
   - Upload contents of `dist/` folder to `/public_html/IndoSaga_Furniture/`
   - Upload `public/images/` to `/public_html/IndoSaga_Furniture/images/`

2. **Backend PHP Files**:
   - Upload entire `api/` folder
   - Upload `data/` folder
   - Upload `vendor/` folder (if using composer)
   - Upload `.htaccess` file (updated version)

3. **Database Setup**:
   - Use the MySQL data you've already set up in phpMyAdmin
   - Update database credentials in `api/database/mysql_connection.php` if needed

### Step 4: Verify Configuration

**Check these files contain correct paths:**

1. **API Configuration** (`client/src/config/api-config.ts`):
   ```javascript
   BACKEND_TYPE: 'php',
   BASE_URLS: {
     php: '/IndoSaga_Furniture/api',
   }
   ```

2. **Image Paths** in React components should use:
   ```javascript
   // For images in public/images folder
   <img src="/IndoSaga_Furniture/images/product.jpg" alt="Product" />
   
   // Or use relative paths
   <img src="./images/product.jpg" alt="Product" />
   ```

### Step 5: Test the Deployment

1. **Navigate to**: `https://cybaentech.net/IndoSaga_Furniture`
2. **Check**:
   - ✅ Homepage loads
   - ✅ Products display with images
   - ✅ Navigation works
   - ✅ API calls succeed (check browser console)
   - ✅ Images load properly

## Common Issues & Solutions

### Issue 1: Blank White Page
**Solution**: Check if index.html is in the root of IndoSagaFurniture folder

### Issue 2: API Calls Failing
**Solution**: Verify PHP files are uploaded and database connection works

### Issue 3: Images Not Loading
**Solution**: 
- Check image paths are correct
- Verify images are in `/public_html/IndoSagaFurniture/images/`
- Check file permissions (644 for files, 755 for folders)

### Issue 4: React Router 404 Errors
**Solution**: Ensure .htaccess file is uploaded with correct rewrite rules

## Build Script for Easy Deployment

Create a build script to automate the process:

```bash
#!/bin/bash
# build-for-cpanel.sh

echo "Building IndoSaga for cPanel deployment..."

# Build the project
npm run build

# Create deployment folder
rm -rf deploy
mkdir deploy

# Copy build files
cp -r dist/* deploy/
cp -r public/images deploy/images/
cp -r api deploy/api/
cp -r data deploy/data/
cp -r vendor deploy/vendor/ 2>/dev/null || echo "No vendor folder found"
cp .htaccess deploy/

echo "✅ Deployment files ready in 'deploy' folder"
echo "📁 Upload contents of 'deploy' folder to /public_html/IndoSagaFurniture/"
```

## Environment Variables for PHP

Update your database connection in `api/database/mysql_connection.php`:

```php
// Use your cPanel MySQL credentials
$host = 'localhost'; // or your cPanel MySQL hostname
$dbname = 'your_database_name';
$username = 'your_mysql_username';
$password = 'your_mysql_password';
```

## UPDATED DEPLOYMENT GUIDE - MySQL Database Connected

### Your Project Status ✅
- ✅ Connected to your MySQL database successfully
- ✅ All JSON data files removed
- ✅ Project built for production deployment
- ✅ Image paths configured correctly
- ✅ API endpoints working with your MySQL database

### Quick Deployment Steps for cPanel

1. **Upload Frontend Files**:
   - Upload contents of `dist/public/` to `/public_html/IndoSaga_Furniture/`
   - Upload `public/images/` to `/public_html/IndoSaga_Furniture/images/`

2. **Upload Backend API**:
   - Upload `api/` folder to `/public_html/IndoSaga_Furniture/api/`
   - Upload `vendor/` folder (PHP dependencies)

3. **Database Import**:
   - Import `public/mysql_insert_queries.sql` into your phpMyAdmin
   - This creates all tables with 6 categories, 30 subcategories, and 19 products

4. **Test Your Website**:
   - Visit: `https://cybaentech.net/IndoSaga_Furniture/`
   - Products and images should display correctly from your MySQL database

### Database Connection
Your project is now using these environment variables:
- MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE, MYSQL_PORT

### Files Structure After Deployment
```
public_html/IndoSaga_Furniture/
├── index.html (from dist/public/)
├── assets/ (CSS & JS from dist/public/)
├── images/ (from public/images/)
└── api/ (PHP backend connected to your MySQL)
```

Your IndoSaga Furniture website is now fully ready for cPanel deployment with MySQL database integration!