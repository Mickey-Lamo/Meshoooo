# Meesho Jewelry Autofiller - Installation Guide

This Chrome Extension helps you speed up product listing on the Meesho Supplier Panel by automatically filling out common fields for jewelry products.

## Step 1: Create the Extension Folder
1. Create a new folder on your computer named `meesho-autofiller`.
2. Inside this folder, create four files:
   - `manifest.json`
   - `popup.html`
   - `popup.js`
   - `content.js`

## Step 2: Copy the Code
Copy the code provided in the AI Studio chat for each of these files and paste them into the corresponding files you just created.

## Step 3: Load the Extension in Chrome
1. Open Google Chrome.
2. Go to `chrome://extensions/` by typing it into the address bar.
3. In the top right corner, turn on **Developer mode**.
4. Click the **Load unpacked** button in the top left.
5. Select the `meesho-autofiller` folder you created in Step 1.

## Step 4: How to Use
1. Log in to your [Meesho Supplier Panel](https://supplier.meesho.com/panel/v3).
2. Go to the **Add Single Catalog** page.
3. Click the **Extensions** icon (puzzle piece) in Chrome and pin the **Meesho Jewelry Autofiller**.
4. Click the extension icon to open the popup.
5. Enter your product details (Product Name, Description, etc.).
6. Click **Save Data** to remember these values for next time.
7. Click **Autofill Meesho Form**.
8. Watch as the fields are filled automatically!

## Debugging
If a field isn't filling, right-click on the Meesho page, select **Inspect**, and go to the **Console** tab. You will see logs showing which fields were found or missed. You can share these logs with me to improve the selectors!
