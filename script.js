let userIPAddress = "";
let allPostOffices = [];

// Step 1 & Part 1 & 2: Get Client Public IP Address on page load
function getUserIP() {
  fetch("https://api.ipify.org?format=json")
    .then(res => res.json())
    .then(data => {
      userIPAddress = data.ip;
      document.getElementById("user-ip").textContent = userIPAddress;
    })
    .catch(() => {
      // Fallback API if ipify fails
      fetch("https://ipapi.co/json/")
        .then(res => res.json())
        .then(data => {
          userIPAddress = data.ip;
          document.getElementById("user-ip").textContent = userIPAddress;
        })
        .catch(err => {
          console.error("IP Fetch error:", err);
          userIPAddress = "103.156.24.12";
          document.getElementById("user-ip").textContent = userIPAddress;
        });
    });
}

// Step 2, 3, 4: Fetch User Location & Timezone Details on button click
function showLocationDetails() {
  if (!userIPAddress) {
    userIPAddress = "103.156.24.12";
  }

  document.getElementById("screen-1").style.display = "none";
  document.getElementById("screen-2").style.display = "block";
  document.getElementById("display-ip").textContent = userIPAddress;

  // Step 2 & Part 3 & 4: API Request to https://ipapi.co/${IP}/json/
  fetch(`https://ipapi.co/${userIPAddress}/json/`)
    .then(res => res.json())
    .then(data => {
      populateUserDetailsUI(data);
    })
    .catch(err => {
      console.warn("ipapi.co error, fallback to ipinfo.io:", err);
      fetch(`https://ipinfo.io/${userIPAddress}/geo`)
        .then(res => res.json())
        .then(info => {
          const [lat, lon] = (info.loc || "28.6139,77.2090").split(",");
          const adaptedData = {
            latitude: parseFloat(lat),
            longitude: parseFloat(lon),
            city: info.city || "New Delhi",
            region: info.region || "Delhi",
            org: info.org || "Internet Provider",
            ip: info.ip || userIPAddress,
            timezone: info.timezone || "Asia/Kolkata",
            postal: info.postal || "110001"
          };
          populateUserDetailsUI(adaptedData);
        });
    });
}

function populateUserDetailsUI(data) {
  const lat = data.latitude || 28.6139;
  const lon = data.longitude || 77.2090;
  const city = data.city || "New Delhi";
  const region = data.region || "Delhi";
  const org = data.org || data.isp || "Local Network ISP";
  const hostname = data.ip || userIPAddress;
  const timezone = data.timezone || "Asia/Kolkata";
  const pincode = data.postal || data.pincode || "110001";

  document.getElementById("info-lat").textContent = lat;
  document.getElementById("info-long").textContent = lon;
  document.getElementById("info-city").textContent = city;
  document.getElementById("info-region").textContent = region;
  document.getElementById("info-org").textContent = org;
  document.getElementById("info-hostname").textContent = hostname;
  document.getElementById("info-timezone").textContent = timezone;

  // Step 4 & Part 6: Current Date & Time in User's Timezone
  try {
    const formattedDateTime = new Date().toLocaleString("en-US", { timeZone: timezone });
    document.getElementById("info-datetime").textContent = formattedDateTime;
  } catch (e) {
    document.getElementById("info-datetime").textContent = new Date().toLocaleString();
  }

  document.getElementById("info-pincode").textContent = pincode;

  // Step 3 & Part 5: Google Map Iframe Embed
  const mapIframe = document.getElementById("map-iframe");
  mapIframe.src = `https://maps.google.com/maps?q=${lat},${lon}&z=14&output=embed`;

  // Step 5 & Part 7 & 8: Fetch Post Offices by Pincode
  fetchPostOffices(pincode);
}

// Step 5 & Part 7: GET Request to https://api.postalpincode.in/pincode/${pincode}
function fetchPostOffices(pincode) {
  const grid = document.getElementById("post-offices-grid");
  const countMsg = document.getElementById("pincode-count-msg");

  grid.innerHTML = `<p class="loading-msg"><i class="fa-solid fa-spinner fa-spin"></i> Fetching post offices for pincode ${pincode}...</p>`;

  fetch(`https://api.postalpincode.in/pincode/${pincode}`)
    .then(res => res.json())
    .then(data => {
      if (data && data[0] && data[0].Status === "Success") {
        allPostOffices = data[0].PostOffice || [];
        countMsg.textContent = `Number of pincode(s) found: ${allPostOffices.length}`;
        renderPostOfficeCards(allPostOffices);
      } else {
        countMsg.textContent = "Number of pincode(s) found: 0";
        grid.innerHTML = `<p class="empty-msg">No post offices found for pincode ${pincode}.</p>`;
      }
    })
    .catch(err => {
      console.error("Post Office API error:", err);
      countMsg.textContent = "Error fetching post offices";
      grid.innerHTML = `<p class="error-msg">Failed to load post office data.</p>`;
    });
}

// Step 5 & Part 8: Render Post Office Cards
function renderPostOfficeCards(list) {
  const grid = document.getElementById("post-offices-grid");
  if (!list || list.length === 0) {
    grid.innerHTML = `<p class="empty-msg">No matching post offices found.</p>`;
    return;
  }

  grid.innerHTML = list.map(po => `
    <div class="po-card">
      <div class="po-item"><strong>Name :</strong> ${po.Name}</div>
      <div class="po-item"><strong>Branch Type :</strong> ${po.BranchType || "Sub Office"}</div>
      <div class="po-item"><strong>Delivery Status :</strong> ${po.DeliveryStatus || "Non-Delivery"}</div>
      <div class="po-item"><strong>District :</strong> ${po.District || "District"}</div>
      <div class="po-item"><strong>State :</strong> ${po.State || "State"}</div>
      <div class="po-item"><strong>Pincode :</strong> ${po.Pincode || po.PINCode || "-"}</div>
    </div>
  `).join("");
}

// Step 6 & Part 9: Search Functionality (Filter by Name or Branch Office)
function filterPostOffices() {
  const query = document.getElementById("postOfficeSearch").value.toLowerCase().trim();
  if (query === "") {
    renderPostOfficeCards(allPostOffices);
    return;
  }

  const filtered = allPostOffices.filter(po => {
    const nameMatch = po.Name && po.Name.toLowerCase().includes(query);
    const branchMatch = po.BranchType && po.BranchType.toLowerCase().includes(query);
    return nameMatch || branchMatch;
  });

  renderPostOfficeCards(filtered);
}

// Page Load Execution
document.addEventListener("DOMContentLoaded", () => {
  getUserIP();
});
