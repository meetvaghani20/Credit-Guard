# Power BI Dashboard Integration Setup Guide

This guide will help you connect your Power BI dashboard (`bank loan dashboard.pbix`) to your website.

## Prerequisites

1. A Power BI Pro or Premium account
2. Your `bank loan dashboard.pbix` file
3. Access to Power BI Service (app.powerbi.com)

## Step 1: Publish Your Dashboard to Power BI Service

1. Open Power BI Desktop
2. Open your `bank loan dashboard.pbix` file
3. Click **Publish** in the Home ribbon
4. Select a workspace in Power BI Service (or create a new one)
5. Wait for the publish to complete

## Step 2: Get the Embed URL

There are two methods to embed your Power BI dashboard:

### Method A: Public Embed (Easiest - No Authentication Required)

1. Go to [Power BI Service](https://app.powerbi.com)
2. Navigate to your workspace and find your dashboard/report
3. Click on the **...** (three dots) menu next to your dashboard
4. Select **Embed** → **Website or portal**
5. Copy the **Embed URL** from the dialog
6. Click **Publish to web** if you want it publicly accessible (or use secure embed)

### Method B: Secure Embed (Recommended for Production)

1. Go to [Power BI Service](https://app.powerbi.com)
2. Navigate to your workspace and find your dashboard/report
3. Click on the **...** (three dots) menu next to your dashboard
4. Select **Embed** → **Secure embed**
5. Copy the **Embed URL**

**Note:** For secure embed, you'll need to set up authentication. See Step 3 for details.

## Step 3: Configure Environment Variables

Create a `.env` file in the root of your project (if it doesn't exist) and add the following:

```env
# Power BI Embed Configuration
VITE_POWERBI_EMBED_URL=https://app.powerbi.com/view?r=YOUR_EMBED_URL_HERE
VITE_POWERBI_ACCESS_TOKEN=your_access_token_here  # Optional, only needed for secure embed
```

### Getting the Embed URL Format

The embed URL typically looks like one of these formats:

**For Reports:**
```
https://app.powerbi.com/view?r=YOUR_REPORT_ID
```

**For Dashboards:**
```
https://app.powerbi.com/view?r=YOUR_DASHBOARD_ID
```

**For Secure Embed:**
```
https://app.powerbi.com/reportEmbed?reportId=YOUR_REPORT_ID&groupId=YOUR_GROUP_ID
```

### Getting Access Token (For Secure Embed)

If you need authentication, you have two options:

#### Option 1: Use Power BI REST API

You'll need to:
1. Register an Azure AD application
2. Get an access token using the Power BI REST API
3. Use that token in your application

For more details, see: [Power BI REST API Authentication](https://docs.microsoft.com/en-us/power-bi/developer/embedded/embed-service-principal)

#### Option 2: Use Power BI Embedded (Azure)

1. Create a Power BI Embedded capacity in Azure
2. Use Azure AD authentication
3. Generate embed tokens programmatically

For more details, see: [Power BI Embedded Documentation](https://docs.microsoft.com/en-us/power-bi/developer/embedded/)

## Step 4: Restart Your Development Server

After adding the environment variables:

```bash
npm run dev
```

The Power BI dashboard should now appear on your Dashboard page.

## Step 5: Verify the Integration

1. Navigate to your Dashboard page (`/dashboard` for customers or `/admin/dashboard` for admins)
2. You should see the Power BI dashboard embedded in the page
3. If you see an error message, check:
   - The embed URL is correct
   - The dashboard is published and accessible
   - Environment variables are set correctly

## Troubleshooting

### Dashboard Not Loading

1. **Check the embed URL**: Make sure it's the correct format and accessible
2. **Check browser console**: Look for any JavaScript errors
3. **Verify Power BI Service**: Ensure your dashboard is published and accessible in Power BI Service
4. **Check CORS**: If using secure embed, ensure CORS is configured correctly

### Authentication Errors

1. **Verify Access Token**: If using secure embed, ensure your access token is valid
2. **Check Token Expiration**: Access tokens expire; you may need to refresh them
3. **Verify Permissions**: Ensure your Azure AD app has the necessary permissions

### Dashboard Appears Blank

1. **Check Dashboard Permissions**: Ensure the dashboard is shared or publicly accessible
2. **Verify Embed Settings**: Check that embedding is enabled for your dashboard
3. **Check Browser Compatibility**: Ensure you're using a modern browser

## Advanced Configuration

### Customizing the Embed Component

You can customize the Power BI embed component by passing props:

```tsx
<PowerBIDashboard
  embedUrl="your-custom-url"
  accessToken="your-token"
  embedType="report" // or "dashboard" or "tile"
  height="1000px"
  className="custom-class"
/>
```

### Embed Types

- `report`: Embed a Power BI report
- `dashboard`: Embed a Power BI dashboard
- `tile`: Embed a single dashboard tile

## Security Best Practices

1. **Use Secure Embed**: For production, always use secure embed with authentication
2. **Protect Access Tokens**: Never commit access tokens to version control
3. **Use Environment Variables**: Store sensitive information in `.env` files
4. **Implement Token Refresh**: If using tokens, implement automatic refresh
5. **Restrict Access**: Use Power BI RLS (Row-Level Security) if needed

## Additional Resources

- [Power BI JavaScript SDK Documentation](https://github.com/microsoft/PowerBI-JavaScript)
- [Power BI Embedding Documentation](https://docs.microsoft.com/en-us/power-bi/developer/embedded/)
- [Power BI REST API Reference](https://docs.microsoft.com/en-us/rest/api/power-bi/)

## Support

If you encounter issues:
1. Check the browser console for errors
2. Verify your Power BI Service account has the necessary permissions
3. Ensure your `.env` file is properly configured
4. Review the Power BI documentation for embedding

