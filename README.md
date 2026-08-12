# IP Address Tracker & Post Office Lookup

A responsive web application that retrieves client IP geolocation metadata, embeds a Google Map with lat/long markers, displays current timezone date & time, and lists nearby post offices using Pincode lookup APIs for AccioJob project evaluation.

## 🔗 Submission Links
- **GitHub Repository**: [https://github.com/ARAVINTH0022/ip-postoffice-tracker](https://github.com/ARAVINTH0022/ip-postoffice-tracker)
- **Live Deployed App**: [https://aravinth0022.github.io/ip-postoffice-tracker/](https://aravinth0022.github.io/ip-postoffice-tracker/)

## ✨ Key Features & Requirements Covered
1. **Get Client IP Address (Part 1 & 2)**: Fetches client public IP address on page load using `https://api.ipify.org?format=json` / `ipapi.co`.
2. **Fetch User Info via IP (Part 3 & 4)**: Sends API request to `https://ipapi.co/${IP}/json/` or `https://ipinfo.io/${IP}/geo` on "Get Started" button click.
3. **Google Map Marker Embed (Part 5)**: Uses latitude and longitude coordinates from JSON response to embed an interactive Google Maps iframe (`maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`).
4. **Current Time in User's Timezone (Part 6)**: Displays local date and time formatted in user's timezone (`new Date().toLocaleString("en-US", { timeZone: timezone })`).
5. **Post Office Lookup by Pincode (Part 7 & 8)**: GET request to `https://api.postalpincode.in/pincode/${pincode}` to parse and display all post office cards with Name, Branch Type, Delivery Status, District, State, and Pincode.
6. **Search Box Filter (Part 9)**: Search box allowing users to filter post offices in real-time by Name or Branch Office.
