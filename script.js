/* =====================================================
   KISAN SETU
   COMPLETE FRONTEND APPLICATION
===================================================== */
/* =====================================================
   KISAN SETU
   COMPLETE FRONTEND APPLICATION
===================================================== */

// ================= FIREBASE =================

const firebaseConfig = {
    apiKey: "AIzaSyDWyCo8W5KftVnb7JPfyTRtggY0aR-eE78",
    authDomain: "kisan-setu-a6167.firebaseapp.com",
    projectId: "kisan-setu-a6167",
    storageBucket: "kisan-setu-a6167.firebasestorage.app",
    messagingSenderId: "38562419602",
    appId: "1:38562419602:web:48ad8eb0acd8aae39ae74b"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

// ==============================================

const app = document.getElementById("app");

let currentLanguage = "Hindi";

let cropListings = JSON.parse(
    localStorage.getItem("kisanSetuListings")
) || [
    {
        id: 1,
        crop: "Wheat",
        variety: "HD-2967",
        quantity: 120,
        unit: "Quintal",
        price: 2450,
        location: "Haryana",
        farmer: "Rajesh Kumar",
        quality: "Grade A",
        buyerDemand: "High",
        verified: true
    },
    {
        id: 2,
        crop: "Tomato",
        variety: "Hybrid",
        quantity: 80,
        unit: "Quintal",
        price: 2100,
        location: "Himachal Pradesh",
        farmer: "Suresh Farmer Group",
        quality: "Grade A",
        buyerDemand: "Medium",
        verified: true
    },
    {
        id: 3,
        crop: "Potato",
        variety: "Kufri Jyoti",
        quantity: 200,
        unit: "Quintal",
        price: 1850,
        location: "Uttar Pradesh",
        farmer: "Kisan FPO",
        quality: "Grade A",
        buyerDemand: "High",
        verified: true
    }
];


const marketData = [
    {
        crop: "Wheat",
        mandi: "Karnal Mandi",
        price: 2450,
        change: "+6.2%",
        arrival: "4,250 Q",
        demand: "High"
    },
    {
        crop: "Wheat",
        mandi: "Delhi Mandi",
        price: 2580,
        change: "+7.1%",
        arrival: "3,100 Q",
        demand: "High"
    },
    {
        crop: "Potato",
        mandi: "Agra Mandi",
        price: 1850,
        change: "+3.8%",
        arrival: "5,800 Q",
        demand: "High"
    },
    {
        crop: "Tomato",
        mandi: "Azadpur",
        price: 2100,
        change: "-2.1%",
        arrival: "2,400 Q",
        demand: "Medium"
    },
    {
        crop: "Rice",
        mandi: "Panipat Mandi",
        price: 3100,
        change: "+4.5%",
        arrival: "3,900 Q",
        demand: "High"
    }
];


function saveListings() {

    localStorage.setItem(
        "kisanSetuListings",
        JSON.stringify(cropListings)
    );
}


function money(value) {

    return "₹" + Number(value).toLocaleString("en-IN");
}


function showToast(message) {

    const toast = document.getElementById("toast");

    toast.innerText = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 3000);
}


/* =====================================================
   PAGE ROUTING
===================================================== */

function showPage(page) {
    

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    switch(page) {

        case "home":
            homePage();
            break;

        case "farmer":
            farmerDashboard();
            break;

        case "buyer":
            buyerDashboard();
            break;

        case "health":
            cropHealth();
            break;

        case "market":
            marketPage();
            break;
        case "history":
            historyPage();
            break;

        case "listings":
            browseListings();
            break;

        case "sell":
            sellCrop();
            break;

        case "ai":
            aiAssistant();
            break;

        case "official":
            officialDashboard();
            break;

        case "signin":
            signIn();
            break;

        default:
            homePage();
    }
}
/* =====================================================
   HOME PAGE
===================================================== */
function homePage() {

    app.innerHTML = `

        <section class="hero">

            <div class="hero-content">

                <div>

                    <div class="badge badge-green">
                        SMART AGRICULTURE • SIH 2026
                    </div>

                    <h1>
                        One Platform for
                        <span>Healthy Crops</span>
                        & Better Markets
                    </h1>

                    <p>
                        KISAN SETU combines AI-powered crop-health
                        intelligence with market intelligence to help
                        farmers detect risks early, make better decisions
                        and connect with reliable buyers.
                    </p>

                    <div class="hero-actions">

                        <button
                            class="primary-btn"
                            onclick="showPage('health')">
                            📷 Check Crop Health
                        </button>

                        <button
                            class="blue-btn"
                            onclick="showPage('market')">
                            📊 Explore Market
                        </button>

                        <button
                            class="secondary-btn"
                            onclick="showPage('buyer')">
                            🤝 Find Buyers
                        </button>

                    </div>

                </div>


                <div class="hero-panel">

                    <h3>Today's Agriculture Snapshot</h3>

                    <div class="quick-stat">
                        <span>Crop Health Risk</span>
                        <span class="good">Low</span>
                    </div>

                    <div class="quick-stat">
                        <span>Market Trend</span>
                        <span class="good">↑ Positive</span>
                    </div>

                    <div class="quick-stat">
                        <span>Buyer Demand</span>
                        <span class="good">High</span>
                    </div>

                    <div class="quick-stat">
                        <span>Weather Risk</span>
                        <span class="warning">Moderate</span>
                    </div>

                </div>

            </div>

        </section>


        <section class="page">

            <div class="container">

                <div class="section-title">
                    <h2>Everything in One Platform</h2>
                    <p>
                        From early crop-risk detection to transparent
                        farm-to-market transactions.
                    </p>
                </div>


                <div class="grid grid-3">

                    <div class="feature-card"
                         onclick="showPage('health')">

                        <div class="feature-icon">🌿</div>

                        <h3>AI Crop Health</h3>

                        <p>
                            Identify symptoms, analyse crop risk,
                            combine weather and farm conditions,
                            receive advisory and request expert validation.
                        </p>

                    </div>


                    <div class="feature-card"
                         onclick="showPage('market')">

                        <div class="feature-icon">📈</div>

                        <h3>Market Intelligence</h3>

                        <p>
                            Compare mandi prices, trends, arrivals,
                            demand and recommended selling windows.
                        </p>

                    </div>


                    <div class="feature-card"
                         onclick="showPage('listings')">

                        <div class="feature-icon">🤝</div>

                        <h3>Farmer–Buyer Matching</h3>

                        <p>
                            Connect farmers and FPOs with verified buyers
                            based on crop, quantity, quality and location.
                        </p>

                    </div>


                    <div class="feature-card">

                        <div class="feature-icon">🌦️</div>

                        <h3>Weather Risk Forecast</h3>

                        <p>
                            Weather conditions are combined with crop stage
                            and disease information for farm-level alerts.
                        </p>

                    </div>


                    <div class="feature-card">

                        <div class="feature-icon">📍</div>

                        <h3>Hotspot Surveillance</h3>

                        <p>
                            Geospatial crop-health hotspots help extension
                            workers identify priority areas.
                        </p>

                    </div>


                    <div class="feature-card">

                        <div class="feature-icon">🧾</div>

                        <h3>Transparent Transactions</h3>

                        <p>
                            Digital offers, logistics, payments and
                            grievance records in one place.
                        </p>

                    </div>

                </div>

            </div>

        </section>

    `;
}


/* =====================================================
   FARMER DASHBOARD
===================================================== */

function farmerDashboard() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>Farmer Dashboard</h1>

                <p>
                    Make better crop-health and selling decisions
                    using KISAN SETU intelligence.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">

                <div class="grid grid-4">

                    <div class="stat-card">
                        <small>Crop Health</small>
                        <div class="stat-number good">Healthy</div>
                    </div>

                    <div class="stat-card">
                        <small>Market Trend</small>
                        <div class="stat-number good">↑ 6.2%</div>
                    </div>

                    <div class="stat-card">
                        <small>Buyer Demand</small>
                        <div class="stat-number">High</div>
                    </div>

                    <div class="stat-card">
                        <small>Active Crop Lots</small>
                        <div class="stat-number">3</div>
                    </div>

                </div>


                <br>


                <div class="section-title">

                    <h2>Quick Actions</h2>

                    <p>
                        Access important farming services.
                    </p>

                </div>


                <div class="grid grid-4">

                    <div class="card action-card">

                        <h3>📷 Check Crop Health</h3>

                        <p>
                            Upload crop image and analyse disease,
                            pest and weather-related risk.
                        </p>

                        <button
                            class="primary-btn"
                            onclick="showPage('health')">
                            Start Analysis
                        </button>

                    </div>


                    <div class="card action-card">

                        <h3>🌾 Sell My Crop</h3>

                        <p>
                            Create a crop lot and connect with
                            suitable verified buyers.
                        </p>

                        <button
                            class="primary-btn"
                            onclick="showPage('sell')">
                            Create Lot
                        </button>

                    </div>


                    <div class="card action-card">

                        <h3>📊 Market Prices</h3>

                        <p>
                            Compare nearby mandi prices,
                            arrivals and demand.
                        </p>

                        <button
                            class="blue-btn"
                            onclick="showPage('market')">
                            View Prices
                        </button>

                    </div>


                    <div class="card action-card">

                        <h3>🤖 AI Assistant</h3>

                        <p>
                            Ask questions about crop health,
                            markets and farming.
                        </p>

                        <button
                            class="secondary-btn"
                            onclick="showPage('ai')">
                            Ask AI
                        </button>

                    </div>

                </div>


                <br><br>


                <div class="grid grid-2">

                    <div class="card">

                        <h3>🌦️ Farm Risk Snapshot</h3>

                        <br>

                        <div class="quick-stat">
                            <span>Rainfall Risk</span>
                            <span class="warning">Moderate</span>
                        </div>

                        <div class="quick-stat">
                            <span>Pest Risk</span>
                            <span class="good">Low</span>
                        </div>

                        <div class="quick-stat">
                            <span>Disease Risk</span>
                            <span class="warning">Medium</span>
                        </div>

                        <div class="quick-stat">
                            <span>Recommended Action</span>
                            <span class="good">
                                Monitor
                            </span>
                        </div>

                    </div>


                    <div class="card market-highlight">

                        <h3>💰 Recommended Sale Window</h3>

                        <br>

                        <h2>
                            Next 5–7 Days
                        </h2>

                        <p>
                            Wheat prices are showing a positive trend
                            in nearby markets.
                        </p>

                        <br>

                        <button
                            class="primary-btn"
                            onclick="showPage('market')">
                            Compare Markets
                        </button>

                    </div>

                </div>

            </div>

        </section>

    `;
}


/* =====================================================
   BUYER DASHBOARD
===================================================== */

function buyerDashboard() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>Buyer Dashboard</h1>

                <p>
                    Discover reliable farmer and FPO crop supplies.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">

                <div class="grid grid-4">

                    <div class="stat-card">
                        <small>Available Lots</small>
                        <div class="stat-number">
                            ${cropListings.length}
                        </div>
                    </div>

                    <div class="stat-card">
                        <small>High Demand Crops</small>
                        <div class="stat-number">
                            12
                        </div>
                    </div>

                    <div class="stat-card">
                        <small>Verified Farmers/FPOs</small>
                        <div class="stat-number">
                            148
                        </div>
                    </div>

                    <div class="stat-card">
                        <small>Active Offers</small>
                        <div class="stat-number">
                            24
                        </div>
                    </div>

                </div>


                <br>


                <div class="grid grid-4">

                    <div class="card action-card">

                        <h3>🔎 Browse Listings</h3>

                        <p>
                            Search farmer and FPO crop lots.
                        </p>

                        <button
                            class="primary-btn"
                            onclick="showPage('listings')">
                            Browse
                        </button>

                    </div>


                    <div class="card action-card">

                        <h3>📊 Market Prices</h3>

                        <p>
                            View mandi prices and demand trends.
                        </p>

                        <button
                            class="blue-btn"
                            onclick="showPage('market')">
                            Market
                        </button>

                    </div>


                    <div class="card action-card">

                        <h3>🤖 Ask AI</h3>

                        <p>
                            Get market and procurement insights.
                        </p>

                        <button
                            class="secondary-btn"
                            onclick="showPage('ai')">
                            Ask AI
                        </button>

                    </div>


                    <div class="card action-card">

                        <h3>⭐ Saved Crops</h3>

                        <p>
                            View crop lots saved for later.
                        </p>

                        <button
                            class="secondary-btn"
                            onclick="showSavedCrops()">
                            View Saved
                        </button>

                    </div>

                </div>


                <br><br>


                <div class="card">

                    <h2>Market Demand Snapshot</h2>

                    <br>

                    <div class="table-wrap">

                        <table>

                            <thead>

                                <tr>
                                    <th>Crop</th>
                                    <th>Demand</th>
                                    <th>Quality</th>
                                    <th>Required Volume</th>
                                    <th>Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                <tr>
                                    <td>Wheat</td>
                                    <td>
                                        <span class="badge badge-green">
                                            High
                                        </span>
                                    </td>
                                    <td>Grade A</td>
                                    <td>500 Q</td>
                                    <td>
                                        <button
                                            class="primary-btn"
                                            onclick="showPage('listings')">
                                            Find Supply
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td>Potato</td>
                                    <td>
                                        <span class="badge badge-green">
                                            High
                                        </span>
                                    </td>
                                    <td>Grade A</td>
                                    <td>800 Q</td>
                                    <td>
                                        <button
                                            class="primary-btn"
                                            onclick="showPage('listings')">
                                            Find Supply
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td>Tomato</td>
                                    <td>
                                        <span class="badge badge-orange">
                                            Medium
                                        </span>
                                    </td>
                                    <td>Grade A</td>
                                    <td>300 Q</td>
                                    <td>
                                        <button
                                            class="primary-btn"
                                            onclick="showPage('listings')">
                                            Find Supply
                                        </button>
                                    </td>
                                </tr>

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </section>

    `;
}


/* =====================================================
   CROP HEALTH PAGE
===================================================== */

function cropHealth() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>🌿 AI Crop Health Intelligence</h1>

                <p>
                    Detect symptoms early, combine farm conditions
                    with weather and pest information, and receive
                    actionable management support.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">

                <div class="health-layout">


                    <!-- LEFT SIDE -->

                    <div>

                        <div class="card">

                            <h2>1. Farm & Crop Information</h2>

                            <br>

                            <div class="form-group">

                                <label>Crop</label>

                                <select id="healthCrop">

                                    <option>Wheat</option>
                                    <option>Rice</option>
                                    <option>Potato</option>
                                    <option>Tomato</option>
                                    <option>Cotton</option>
                                    <option>Mustard</option>

                                </select>

                            </div>


                            <div class="form-group">

                                <label>Crop Stage</label>

                                <select id="cropStage">

                                    <option>Seedling</option>
                                    <option>Vegetative</option>
                                    <option>Flowering</option>
                                    <option>Fruiting</option>
                                    <option>Harvesting</option>

                                </select>

                            </div>


                            <div class="form-group">

                                <label>Crop Variety</label>

                                <input
                                    id="cropVariety"
                                    placeholder="Example: HD-2967"
                                >

                            </div>


                            <div class="form-group">

                                <label>Soil Condition</label>

                                <select id="soilCondition">

                                    <option>Normal</option>
                                    <option>Dry</option>
                                    <option>Waterlogged</option>
                                    <option>High Moisture</option>

                                </select>

                            </div>


                            <div class="form-group">

                                <label>Farm Location</label>

                                <input
                                    id="farmLocation"
                                    placeholder="Village / District"
                                >

                            </div>

                        </div>


                        <br>


                        <div class="card">

                            <h2>2. Crop Image</h2>

                            <br>

                            <label class="upload-box">

<label class="crop-upload-box">

    <input
        type="file"
        id="cropImage"
        accept="image/*"
        onchange="previewCropImage(event)"
        hidden
    >

    <div class="crop-upload-content">

        <div class="crop-camera-icon">📷</div>

        <strong>Upload Crop / Leaf Image</strong>

        <small>JPG, PNG supported</small>

    </div>

    <img
        id="imagePreview"
        class="image-preview"
        style="display:none;"
    >

</label>

                        </div>


                        <br>


                        <div class="card">

                            <h2>3. Pest Trap / Sensor Data</h2>

                            <br>

                            <div class="form-group">

                                <label>
                                    Pest Trap Count
                                </label>

                                <input
                                    type="number"
                                    id="trapCount"
                                    placeholder="Example: 12"
                                >

                            </div>


                            <div class="form-group">

                                <label>
                                    Sensor Observation
                                </label>

                                <select id="sensorStatus">

                                    <option>
                                        No abnormal reading
                                    </option>

                                    <option>
                                        High soil moisture
                                    </option>

                                    <option>
                                        High temperature
                                    </option>

                                    <option>
                                        Pest activity detected
                                    </option>

                                </select>

                            </div>


                            <div class="form-group">

                                <label>
                                    Local Pest History
                                </label>

                                <select id="pestHistory">

                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>

                                </select>

                            </div>

                        </div>


                        <br>


                        <button
                            class="primary-btn"
                            style="width:100%;"
                            onclick="runCropAnalysis()">

                            🔬 Run AI Crop Health Analysis

                        </button>

                    </div>


                    <!-- RIGHT SIDE -->

                    <div>

                        <div
                            id="healthResult"
                            class="card"
                        >

                            <h2>
                                AI Analysis Result
                            </h2>

                            <br>

                            <p>
                                Upload a crop image and provide
                                farm information to generate
                                a preliminary analysis.
                            </p>

                            <br>

                            <div class="risk-box">

                                <small>
                                    Preliminary status
                                </small>

                                <div class="risk-score">
                                    —
                                </div>

                                <p>
                                    Awaiting analysis
                                </p>

                            </div>

                        </div>


                        <br>


                        <div class="card">

                            <h2>🌦️ Weather-Based Risk</h2>

                            <br>

                            <div class="grid grid-2">

                                <div class="stat-card">

                                    <small>
                                        Temperature
                                    </small>

                                    <div class="stat-number">
                                        29°C
                                    </div>

                                </div>


                                <div class="stat-card">

                                    <small>
                                        Humidity
                                    </small>

                                    <div class="stat-number">
                                        78%
                                    </div>

                                </div>


                                <div class="stat-card">

                                    <small>
                                        Rain Probability
                                    </small>

                                    <div class="stat-number">
                                        65%
                                    </div>

                                </div>


                                <div class="stat-card">

                                    <small>
                                        Disease Weather Risk
                                    </small>

                                    <div class="stat-number warning">
                                        Medium
                                    </div>

                                </div>

                            </div>

                        </div>


                        <br>


                        <div class="card">

                            <h2>📍 Geospatial Disease Hotspots</h2>

                            <br>

                            <div class="map">

                                <div class="map-label">
                                    Demo surveillance map
                                </div>

                                <div class="hotspot one"></div>
                                <div class="hotspot two"></div>
                                <div class="hotspot three"></div>

                            </div>

                            <br>

                            <p>
                                Red zones represent areas requiring
                                higher surveillance priority.
                            </p>

                        </div>


                        <br>


                        <div id="advisorySection"></div>

                    </div>

                </div>

            </div>

        </section>

    `;
}


/* =====================================================
   IMAGE PREVIEW
===================================================== */

function previewCropImage(event) {

    const file = event.target.files[0];

    if (!file) return;

    const preview =
        document.getElementById("imagePreview");

    preview.src = URL.createObjectURL(file);

    preview.style.display = "block";
}


/* =====================================================
   AI CROP ANALYSIS
===================================================== */

function runCropAnalysis() {

    const crop =
        document.getElementById("healthCrop").value;

    const stage =
        document.getElementById("cropStage").value;

    const soil =
        document.getElementById("soilCondition").value;

    const trap =
        Number(document.getElementById("trapCount").value || 0);

    const sensor =
        document.getElementById("sensorStatus").value;

    const history =
        document.getElementById("pestHistory").value;


    let risk = 25;


    if (trap >= 10) risk += 20;

    if (history === "Medium") risk += 10;

    if (history === "High") risk += 20;

    if (soil === "Waterlogged") risk += 15;

    if (soil === "High Moisture") risk += 10;

    if (sensor === "Pest activity detected") {
        risk += 15;
    }

    if (sensor === "High soil moisture") {
        risk += 10;
    }


    if (risk > 95) risk = 95;


    let disease = "Low disease/pest indication";

    let status = "Low Risk";

    let statusClass = "good";


    if (risk >= 70) {

        disease = "Possible fungal / pest stress";
        status = "High Risk";
        statusClass = "bad";

    } else if (risk >= 45) {

        disease = "Possible early crop stress";
        status = "Moderate Risk";
        statusClass = "warning";
    }


    const result =
        document.getElementById("healthResult");


    result.innerHTML = `

        <h2>AI Analysis Result</h2>

        <br>

        <div class="risk-box">

            <small>Preliminary Risk Score</small>

            <div class="risk-score ${statusClass}">
                ${risk}%
            </div>

            <div class="progress">

                <div
                    class="progress-bar"
                    style="width:${risk}%">
                </div>

            </div>

            <h3 class="${statusClass}">
                ${status}
            </h3>

        </div>


        <br>


        <div class="grid grid-2">

            <div class="stat-card">

                <small>Crop</small>

                <div class="stat-number">
                    ${crop}
                </div>

            </div>


            <div class="stat-card">

                <small>Crop Stage</small>

                <div class="stat-number">
                    ${stage}
                </div>

            </div>


            <div class="stat-card">

                <small>AI Indication</small>

                <div class="stat-number"
                     style="font-size:18px;">
                    ${disease}
                </div>

            </div>


            <div class="stat-card">

                <small>Weather Risk</small>

                <div class="stat-number warning">
                    Medium
                </div>

            </div>

        </div>


        <br>

        <div class="card">

            <strong>
                ⚠️ Important
            </strong>

            <p style="margin-top:8px; color:#687583;">
                This is a preliminary AI-assisted result.
                It should not be treated as a definitive diagnosis.
                Expert/extension validation is recommended before
                taking major treatment decisions.
            </p>

        </div>

    `;


    showAdvisory(crop, risk);

    showToast("Crop health analysis completed.");
}


/* =====================================================
   ADVISORY
===================================================== */

function showAdvisory(crop, risk) {

    const advisory =
        document.getElementById("advisorySection");


    advisory.innerHTML = `

        <div class="card">

            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                gap:10px;
                flex-wrap:wrap;
            ">

                <div>

                    <h2>🗣️ Multilingual Advisory</h2>

                    <p style="color:#687583;">
                        Localised crop-health management support
                    </p>

                </div>


                <select
                    onchange="changeLanguage(this.value)"
                    style="width:160px;">

                    <option>Hindi</option>
                    <option>English</option>

                </select>

            </div>


            <br>


            <div id="languageAdvisory">

                ${getAdvisoryText(crop, risk)}

            </div>


            <br>


            <h3>🌱 Integrated Pest Management</h3>

            <ul style="
                margin:15px 0 20px 20px;
                line-height:1.9;">

                <li>
                    Remove heavily affected plant material where appropriate.
                </li>

                <li>
                    Monitor pest population using traps and field scouting.
                </li>

                <li>
                    Prefer preventive and biological control measures
                    where suitable.
                </li>

                <li>
                    Use crop-specific inputs only according to
                    approved label directions and local guidance.
                </li>

                <li>
                    Avoid unnecessary pesticide applications.
                </li>

            </ul>


            <h3>🧪 Safe Input Usage</h3>

            <p style="
                color:#687583;
                margin-top:10px;">

                Follow approved label instructions, correct dosage,
                waiting period and required safety precautions.
                Consult an agriculture expert before application.

            </p>


            <br>


            <div class="hero-actions">

                <button
                    class="primary-btn"
                    onclick="requestExpertValidation()">

                    👨‍🌾 Request Expert Validation

                </button>


                <button
                    class="blue-btn"
                    onclick="requestReferral()">

                    🧪 Extension / Lab Referral

                </button>

            </div>

        </div>


        <br>


        <div class="card">

            <h2>🔄 Follow-up Monitoring</h2>

            <br>

            <div class="timeline">

                <div class="timeline-item">

                    <strong>Day 0 — Initial Detection</strong>

                    <p>
                        AI-assisted preliminary assessment created.
                    </p>

                </div>


                <div class="timeline-item">

                    <strong>Day 3 — Recheck</strong>

                    <p>
                        Upload a new crop image and compare symptoms.
                    </p>

                </div>


                <div class="timeline-item">

                    <strong>Day 7 — Field Confirmation</strong>

                    <p>
                        Farmer/extension worker confirms whether
                        the condition improved or spread.
                    </p>

                </div>

            </div>


            <br>


            <button
                class="secondary-btn"
                onclick="fieldConfirmation()">

                ✓ Submit Field Confirmation

            </button>

        </div>

    `;
}


function getAdvisoryText(crop, risk) {

    if (currentLanguage === "English") {

        return `
            <p>
                For <strong>${crop}</strong>, the current
                preliminary risk level is
                <strong>${risk}%</strong>.
                Continue field monitoring and use
                integrated pest management practices.
                Seek expert validation before applying
                major crop-protection inputs.
            </p>
        `;

    }

    return `
        <p>
            <strong>${crop}</strong> के लिए वर्तमान
            प्रारंभिक जोखिम स्तर
            <strong>${risk}%</strong> है।
            खेत की नियमित निगरानी करें और
            एकीकृत कीट एवं रोग प्रबंधन अपनाएँ।
            किसी बड़े उपचार से पहले कृषि विशेषज्ञ
            से पुष्टि करवाना उचित है।
        </p>
    `;
}


function changeLanguage(language) {

    currentLanguage = language;

    const crop =
        document.getElementById("healthCrop").value;

    const advisory =
        document.getElementById("languageAdvisory");

    if (advisory) {

        advisory.innerHTML =
            getAdvisoryText(crop, 55);

    }
}


/* =====================================================
   EXPERT VALIDATION
===================================================== */

function requestExpertValidation() {

    showToast(
        "Expert validation request submitted successfully."
    );

    setTimeout(() => {

        alert(
            "Expert Validation\n\n" +
            "Your crop-health case has been forwarded " +
            "to the extension/expert queue.\n\n" +
            "Status: Pending Review"
        );

    }, 400);
}


function requestReferral() {

    showToast(
        "Extension / laboratory referral created."
    );

    alert(
        "Referral Created\n\n" +
        "Nearest available extension/laboratory " +
        "support will be contacted.\n\n" +
        "Status: Referral Pending"
    );
}


function fieldConfirmation() {

    showToast(
        "Field confirmation saved. Thank you."
    );

    alert(
        "Field Confirmation\n\n" +
        "Your observation has been recorded and can " +
        "be used for future model improvement."
    );
}


/* =====================================================
   MARKET PAGE
===================================================== */

function marketPage() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>📊 Market Intelligence</h1>

                <p>
                    Transparent price discovery, demand intelligence
                    and recommended selling windows.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">


                <div class="grid grid-4">

                    <div class="stat-card">

                        <small>
                            Average Wheat Price
                        </small>

                        <div class="stat-number">
                            ₹2,515/Q
                        </div>

                    </div>


                    <div class="stat-card">

                        <small>
                            Wheat Trend
                        </small>

                        <div class="stat-number good">
                            ↑ 6.2%
                        </div>

                    </div>


                    <div class="stat-card">

                        <small>
                            Buyer Demand
                        </small>

                        <div class="stat-number">
                            High
                        </div>

                    </div>


                    <div class="stat-card">

                        <small>
                            Recommended Window
                        </small>

                        <div class="stat-number"
                             style="font-size:20px;">
                            5–7 Days
                        </div>

                    </div>

                </div>


                <br><br>


                <div class="card">

                    <h2>Nearby Market Prices</h2>

                    <p style="
                        color:#687583;
                        margin:8px 0 20px;">

                        Demo market intelligence data.
                        Production version can connect to live
                        mandi/API data.

                    </p>


                    <div class="table-wrap">

                        <table>

                            <thead>

                                <tr>

                                    <th>Crop</th>
                                    <th>Market</th>
                                    <th>Price/Q</th>
                                    <th>Trend</th>
                                    <th>Arrivals</th>
                                    <th>Demand</th>
                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                ${marketData.map(item => `

                                    <tr>

                                        <td>
                                            <strong>
                                                ${item.crop}
                                            </strong>
                                        </td>

                                        <td>
                                            ${item.mandi}
                                        </td>

                                        <td>
                                            <strong>
                                                ${money(item.price)}
                                            </strong>
                                        </td>

                                        <td class="good">
                                            ${item.change}
                                        </td>

                                        <td>
                                            ${item.arrival}
                                        </td>

                                        <td>

                                            <span class="
                                                badge
                                                ${
                                                    item.demand === "High"
                                                    ? "badge-green"
                                                    : "badge-orange"
                                                }
                                            ">

                                                ${item.demand}

                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                class="primary-btn"
                                                onclick="
                                                saleRecommendation(
                                                    '${item.crop}',
                                                    '${item.mandi}',
                                                    ${item.price}
                                                )">

                                                Analyse

                                            </button>

                                        </td>

                                    </tr>

                                `).join("")}

                            </tbody>

                        </table>

                    </div>

                </div>


                <br>


                <div class="grid grid-3">


                    <div class="card">

                        <h3>📈 Price Trend</h3>

                        <br>

                        <div class="risk-box">

                            <div class="risk-score good">
                                +6.2%
                            </div>

                            <p>
                                Positive movement in selected markets.
                            </p>

                        </div>

                    </div>


                    <div class="card">

                        <h3>🚚 Logistics</h3>

                        <br>

                        <p>
                            Nearby transport options:
                        </p>

                        <br>

                        <ul style="line-height:1.9;">

                            <li>Truck — ₹1,800 estimated</li>
                            <li>Mini Truck — ₹1,100</li>
                            <li>FPO Aggregation — Available</li>

                        </ul>

                    </div>


                    <div class="card">

                        <h3>🏪 Storage</h3>

                        <br>

                        <p>
                            Nearby storage availability:
                        </p>

                        <br>

                        <div class="good">
                            72% capacity available
                        </div>

                        <br>

                        <p>
                            Estimated cost: ₹4/Q/month
                        </p>

                    </div>


                </div>


                <br>


                <div class="card market-highlight">

                    <h2>
                        💡 Smart Sale Recommendation
                    </h2>

                    <br>

                    <p>

                        Based on price trend, buyer demand,
                        arrival volume and estimated logistics,
                        farmers may compare multiple markets
                        before deciding where to sell.

                    </p>

                    <br>

                    <button
                        class="primary-btn"
                        onclick="showPage('listings')">

                        Find Suitable Buyers

                    </button>

                </div>

            </div>

        </section>

    `;
}


function saleRecommendation(crop, mandi, price) {

    alert(
        "Market Analysis\n\n" +
        "Crop: " + crop + "\n" +
        "Market: " + mandi + "\n" +
        "Current Price: " + money(price) + "/Q\n\n" +
        "Recommendation:\n" +
        "Compare this price with buyer offers, " +
        "transport cost, storage availability and " +
        "quality requirements before selling."
    );
}


/* =====================================================
   SELL CROP / LOT CREATION
===================================================== */

function sellCrop() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>🌾 Create Crop Lot</h1>

                <p>
                    Create a digital lot for buyers and FPO aggregation.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">

                <div class="card">

                    <h2>Crop Lot Details</h2>

                    <br>


                    <div class="grid grid-2">


                        <div>

                            <div class="form-group">

                                <label>Crop</label>

                                <select id="lotCrop">

                                    <option>Wheat</option>
                                    <option>Rice</option>
                                    <option>Potato</option>
                                    <option>Tomato</option>
                                    <option>Cotton</option>

                                </select>

                            </div>


                            <div class="form-group">

                                <label>Variety</label>

                                <input
                                    id="lotVariety"
                                    placeholder="Crop variety"
                                >

                            </div>


                            <div class="form-group">

                                <label>Quantity</label>

                                <input
                                    type="number"
                                    id="lotQuantity"
                                    placeholder="Quantity"
                                >

                            </div>


                            <div class="form-group">

                                <label>Unit</label>

                                <select id="lotUnit">

                                    <option>Quintal</option>
                                    <option>Ton</option>
                                    <option>Kg</option>

                                </select>

                            </div>

                        </div>


                        <div>

                            <div class="form-group">

                                <label>Expected Price / Q</label>

                                <input
                                    type="number"
                                    id="lotPrice"
                                    placeholder="₹"
                                >

                            </div>


                            <div class="form-group">

                                <label>Location</label>

                                <input
                                    id="lotLocation"
                                    placeholder="Village / District / State"
                                >

                            </div>


                            <div class="form-group">

                                <label>Quality Grade</label>

                                <select id="lotQuality">

                                    <option>Grade A</option>
                                    <option>Grade B</option>
                                    <option>Standard</option>

                                </select>

                            </div>


                            <div class="form-group">

                                <label>Harvest / Availability Date</label>

                                <input
                                    type="date"
                                    id="lotDate"
                                >

                            </div>

                        </div>

                    </div>


                    <br>


                    <h3>Quality Information</h3>

                    <br>

                    <textarea
                        id="lotDescription"
                        placeholder="
Mention moisture, size, quality parameters,
certification, packaging etc.
                    "></textarea>


                    <br><br>


                    <button
                        class="primary-btn"
                        onclick="createLot()">

                        📦 Publish Crop Lot

                    </button>

                </div>

            </div>

        </section>

    `;
}


function createLot() {

    const crop =
        document.getElementById("lotCrop").value;

    const variety =
        document.getElementById("lotVariety").value;

    const quantity =
        Number(document.getElementById("lotQuantity").value);

    const unit =
        document.getElementById("lotUnit").value;

    const price =
        Number(document.getElementById("lotPrice").value);

    const location =
        document.getElementById("lotLocation").value;

    const quality =
        document.getElementById("lotQuality").value;


    if (!quantity || !price || !location) {

        showToast(
            "Please fill quantity, price and location."
        );

        return;
    }


    const newLot = {

        id: Date.now(),

        crop,
        variety: variety || "Not specified",

        quantity,

        unit,

        price,

        location,

        farmer: "Current Farmer",

        quality,

        buyerDemand: "Matching",

        verified: false

    };


    cropListings.push(newLot);

    saveListings();

    showToast(
        "Crop lot published successfully."
    );


    setTimeout(() => {

        showPage("listings");

    }, 700);
}


/* =====================================================
   BROWSE FARMER LISTINGS
===================================================== */

function browseListings() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>🤝 Farmer & FPO Listings</h1>

                <p>
                    Find crop lots based on crop, quantity,
                    quality and location.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">


                <div class="card">

                    <div class="grid grid-3">

                        <input
                            id="listingSearch"
                            placeholder="Search crop / farmer / location"
                            oninput="filterListings()"
                        >


                        <select
                            id="qualityFilter"
                            onchange="filterListings()">

                            <option value="">
                                All Quality
                            </option>

                            <option>Grade A</option>
                            <option>Grade B</option>
                            <option>Standard</option>

                        </select>


                        <select
                            id="demandFilter"
                            onchange="filterListings()">

                            <option value="">
                                All Demand
                            </option>

                            <option>High</option>
                            <option>Medium</option>

                        </select>

                    </div>

                </div>


                <br>


                <div
                    id="listingContainer"
                    class="grid grid-3">

                </div>

            </div>

        </section>

    `;


    renderListings(cropListings);
}


function renderListings(data) {

    const container =
        document.getElementById("listingContainer");

    if (!container) return;


    if (data.length === 0) {

        container.innerHTML = `

            <div class="card">

                <h3>No matching crop lots found.</h3>

                <p>
                    Try another crop, location or quality.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML = data.map(item => `

        <div class="listing-card">

            <div class="listing-header">

                <div>

                    <h2>
                        ${item.crop}
                    </h2>

                    <p>
                        ${item.variety}
                    </p>

                </div>


                <span class="
                    badge
                    ${
                        item.verified
                        ? "badge-green"
                        : "badge-orange"
                    }
                ">

                    ${
                        item.verified
                        ? "✓ Verified"
                        : "Pending Verification"
                    }

                </span>

            </div>


            <div class="price">

                ${money(item.price)}/Q

            </div>


            <div class="listing-meta">

                <div class="meta-item">
                    📦 Quantity:
                    <strong>
                        ${item.quantity} ${item.unit}
                    </strong>
                </div>

                <div class="meta-item">
                    📍 Location:
                    <strong>
                        ${item.location}
                    </strong>
                </div>

                <div class="meta-item">
                    ⚖️ Quality:
                    <strong>
                        ${item.quality}
                    </strong>
                </div>

                <div class="meta-item">
                    👤 Farmer:
                    <strong>
                        ${item.farmer}
                    </strong>
                </div>

            </div>


            <div>

                <span class="
                    badge
                    ${
                        item.buyerDemand === "High"
                        ? "badge-green"
                        : "badge-blue"
                    }
                ">

                    Demand: ${item.buyerDemand}

                </span>

            </div>


            <br>


            <div class="hero-actions">

                <button
                    class="primary-btn"
                    onclick="contactFarmer(${item.id})">

                    Contact Farmer

                </button>


                <button
                    class="secondary-btn"
                    onclick="saveCrop(${item.id})">

                    ⭐ Save

                </button>

            </div>

        </div>

    `).join("");
}


function filterListings() {

    const search =
        document.getElementById("listingSearch")
        ?.value
        .toLowerCase() || "";


    const quality =
        document.getElementById("qualityFilter")
        ?.value || "";


    const demand =
        document.getElementById("demandFilter")
        ?.value || "";


    const filtered =
        cropListings.filter(item => {

            const text = (

                item.crop + " " +
                item.farmer + " " +
                item.location

            ).toLowerCase();


            return (

                text.includes(search) &&

                (!quality ||
                    item.quality === quality) &&

                (!demand ||
                    item.buyerDemand === demand)

            );

        });


    renderListings(filtered);
}


function contactFarmer(id) {

    const item =
        cropListings.find(x => x.id === id);

    if (!item) return;


    alert(
        "Farmer Contact Request\n\n" +

        "Crop: " + item.crop + "\n" +

        "Quantity: " +
        item.quantity + " " +
        item.unit + "\n\n" +

        "A buyer request has been created.\n\n" +

        "Production version can connect this " +
        "to verified phone/chat communication."
    );
}


function saveCrop(id) {

    let saved =
        JSON.parse(
            localStorage.getItem("savedCrops")
        ) || [];


    if (!saved.includes(id)) {

        saved.push(id);

        localStorage.setItem(
            "savedCrops",
            JSON.stringify(saved)
        );

        showToast("Crop saved successfully.");

    } else {

        showToast("Crop is already saved.");

    }
}


/* =====================================================
   SAVED CROPS
===================================================== */

function showSavedCrops() {

    const saved =
        JSON.parse(
            localStorage.getItem("savedCrops")
        ) || [];


    const data =
        cropListings.filter(
            item => saved.includes(item.id)
        );


    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>⭐ Saved Crop Lots</h1>

                <p>
                    Your saved farmer/FPO listings.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">

                <div
                    id="savedContainer"
                    class="grid grid-3">

                    ${
                        data.length
                        ? data.map(item => `

                            <div class="listing-card">

                                <h2>
                                    ${item.crop}
                                </h2>

                                <br>

                                <div class="price">
                                    ${money(item.price)}/Q
                                </div>

                                <p>
                                    ${item.quantity}
                                    ${item.unit}
                                </p>

                                <p>
                                    ${item.location}
                                </p>

                                <br>

                                <button
                                    class="primary-btn"
                                    onclick="contactFarmer(${item.id})">

                                    Contact Farmer

                                </button>

                            </div>

                        `).join("")

                        : `

                            <div class="card">

                                <h3>
                                    No saved crops yet.
                                </h3>

                                <p>
                                    Browse farmer listings
                                    and save suitable lots.
                                </p>

                            </div>

                        `
                    }

                </div>

            </div>

        </section>

    `;
}


/* =====================================================
   AI ASSISTANT
===================================================== */

function aiAssistant() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>🤖 KISAN SETU AI Assistant</h1>

                <p>
                    Ask about crop health, market prices,
                    selling decisions and farming.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">

                <div class="chat-box">

                    <div
                        id="chatMessages"
                        class="chat-messages">

                        <div class="message bot">

                            Namaste! 🙏

                            <br><br>

                            I am the KISAN SETU AI Assistant.

                            You can ask me about:

                            <br><br>

                            • Crop disease risk<br>
                            • Market prices<br>
                            • Best market to sell<br>
                            • Buyer demand<br>
                            • Crop health<br>
                            • Farming practices

                        </div>

                    </div>


                    <div class="chat-input">

                        <input
                            id="aiInput"
                            placeholder="Ask your question..."
                            onkeydown="
                            if(event.key==='Enter')
                            sendAIQuestion()
                            "
                        >

                        <button
                            class="primary-btn"
                            onclick="sendAIQuestion()">

                            Send

                        </button>

                    </div>

                </div>

            </div>

        </section>

    `;
}


function sendAIQuestion() {

    const input =
        document.getElementById("aiInput");

    const question =
        input.value.trim();


    if (!question) return;


    const messages =
        document.getElementById("chatMessages");


    messages.innerHTML += `

        <div class="message user">

            ${question}

        </div>

    `;


    let answer =
        "I can help you compare crop-health risk, " +
        "market prices, buyer demand and selling options.";


    const q =
        question.toLowerCase();


    if (
        q.includes("price") ||
        q.includes("mandi") ||
        q.includes("market")
    ) {

        answer =
            "Current demo data shows positive movement " +
            "for Wheat in selected markets. " +
            "You should compare mandi price, buyer offer, " +
            "transport and storage cost before selling.";

    }


    else if (
        q.includes("disease") ||
        q.includes("crop") ||
        q.includes("pest")
    ) {

        answer =
            "Upload a crop/leaf image in the Crop Health " +
            "module. KISAN SETU will combine image-based " +
            "signals with crop stage, soil, weather and " +
            "pest information for a preliminary risk assessment.";

    }


    else if (
        q.includes("sell") ||
        q.includes("buyer")
    ) {

        answer =
            "Go to Farmer Listings to compare verified " +
            "buyers and crop demand. You can also create " +
            "a digital crop lot for buyer matching.";

    }


    setTimeout(() => {

        messages.innerHTML += `

            <div class="message bot">

                ${answer}

            </div>

        `;


        messages.scrollTop =
            messages.scrollHeight;

    }, 400);


    input.value = "";
}


/* =====================================================
   OFFICIAL DASHBOARD
===================================================== */

function officialDashboard() {

    app.innerHTML = `

        <section class="dashboard-header">

            <div class="container">

                <h1>🏛️ Agriculture Official Dashboard</h1>

                <p>
                    Monitor crop-health surveillance,
                    hotspots, expert cases and market activity.
                </p>

            </div>

        </section>


        <section class="page">

            <div class="container">


                <div class="grid grid-4">

                    <div class="stat-card">

                        <small>
                            Farms Monitored
                        </small>

                        <div class="stat-number">
                            12,840
                        </div>

                    </div>


                    <div class="stat-card">

                        <small>
                            Active Health Alerts
                        </small>

                        <div class="stat-number warning">
                            186
                        </div>

                    </div>


                    <div class="stat-card">

                        <small>
                            Hotspot Areas
                        </small>

                        <div class="stat-number bad">
                            17
                        </div>

                    </div>


                    <div class="stat-card">

                        <small>
                            Expert Cases Pending
                        </small>

                        <div class="stat-number">
                            42
                        </div>

                    </div>

                </div>


                <br><br>


                <div class="grid grid-2">


                    <div class="card">

                        <h2>📍 Crop Health Hotspot Map</h2>

                        <br>

                        <div class="map">

                            <div class="map-label">
                                District Surveillance
                            </div>

                            <div class="hotspot one"></div>
                            <div class="hotspot two"></div>
                            <div class="hotspot three"></div>

                        </div>

                    </div>


                    <div class="card">

                        <h2>🚨 Priority Alerts</h2>

                        <br>

                        <div class="quick-stat">

                            <span>
                                Wheat fungal risk
                            </span>

                            <span class="bad">
                                High
                            </span>

                        </div>


                        <div class="quick-stat">

                            <span>
                                Potato pest activity
                            </span>

                            <span class="warning">
                                Medium
                            </span>

                        </div>


                        <div class="quick-stat">

                            <span>
                                Tomato disease
                            </span>

                            <span class="warning">
                                Medium
                            </span>

                        </div>


                        <div class="quick-stat">

                            <span>
                                Rice surveillance
                            </span>

                            <span class="good">
                                Normal
                            </span>

                        </div>

                    </div>

                </div>


                <br>


                <div class="card">

                    <h2>Expert Validation Queue</h2>

                    <br>

                    <div class="table-wrap">

                        <table>

                            <thead>

                                <tr>

                                    <th>Case</th>
                                    <th>Crop</th>
                                    <th>Risk</th>
                                    <th>Location</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                <tr>

                                    <td>#KS1024</td>
                                    <td>Wheat</td>
                                    <td class="bad">
                                        High
                                    </td>
                                    <td>Karnal</td>

                                    <td>
                                        <span class="
                                            badge
                                            badge-orange">
                                            Pending
                                        </span>
                                    </td>

                                    <td>

                                        <button
                                            class="blue-btn"
                                            onclick="
                                            reviewCase()">

                                            Review

                                        </button>

                                    </td>

                                </tr>


                                <tr>

                                    <td>#KS1025</td>
                                    <td>Potato</td>
                                    <td class="warning">
                                        Medium
                                    </td>
                                    <td>Agra</td>

                                    <td>
                                        <span class="
                                            badge
                                            badge-orange">
                                            Pending
                                        </span>
                                    </td>

                                    <td>

                                        <button
                                            class="blue-btn"
                                            onclick="
                                            reviewCase()">

                                            Review

                                        </button>

                                    </td>

                                </tr>

                            </tbody>

                        </table>

                    </div>

                </div>


                <br>


                <div class="card">

                    <h2>📈 Surveillance & Learning</h2>

                    <br>

                    <p>
                        Field confirmations can be stored as
                        validated observations to improve future
                        crop-health risk models.
                    </p>

                    <br>

                    <div class="grid grid-3">

                        <div class="stat-card">

                            <small>
                                Field Confirmations
                            </small>

                            <div class="stat-number">
                                8,420
                            </div>

                        </div>

                        <div class="stat-card">

                            <small>
                                Expert Validated Cases
                            </small>

                            <div class="stat-number">
                                6,912
                            </div>

                        </div>

                        <div class="stat-card">

                            <small>
                                Model Feedback Records
                            </small>

                            <div class="stat-number">
                                5,830
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    `;
}


function reviewCase() {

    alert(
        "Expert Case Review\n\n" +
        "Case opened for extension officer review.\n\n" +
        "Available actions:\n" +
        "• Validate AI indication\n" +
        "• Request laboratory test\n" +
        "• Send advisory\n" +
        "• Schedule follow-up"
    );
}


/* =====================================================
   SIGN IN
===================================================== */

function signIn() {

    app.innerHTML = `

        <section class="page">

            <div class="container">

                <div
                    class="card"
                    style="
                        max-width:480px;
                        margin:40px auto;
                    ">

                    <h2>
                        Sign In to KISAN SETU
                    </h2>

                    <p style="
                        color:#687583;
                        margin-top:8px;">

                        Access your farmer, buyer or
                        official dashboard.

                    </p>

                    <br>


                    <div class="form-group">

                        <label>
                            Mobile Number
                        </label>

                        <input
                            id="mobile"
                            placeholder="Enter mobile number"
                        >

                    </div>


                    <div class="form-group">

                        <label>
                            Select Role
                        </label>

                        <select id="userRole">

                            <option>Farmer</option>
                            <option>Buyer</option>
                            <option>Extension Worker</option>
                            <option>Agriculture Official</option>

                        </select>

                    </div>

                     <div id="recaptcha-container"></div>
                     <br>

                    <button
                        class="primary-btn"
                        style="width:100%;"
                        onclick="loginUser()">

                        Send OTP

                    </button>


                    <br><br>
                    <button
    class="primary-btn"
    style="width:100%;"
    onclick="googleSignIn()">

    🔵 Continue with Google

</button>
<br><br>

<div class="form-group">

    <label>
        Gmail / Email Address
    </label>

    <input
        type="email"
        id="email"
        placeholder="Enter your Gmail address"
    >

</div>

<button
    class="primary-btn"
    style="width:100%;"
    onclick="sendEmailVerificationLink()">

    ✉️ Send Verification Link

</button>

                    <p style="
                        text-align:center;
                        color:#687583;
                        font-size:13px;">

                        Demo frontend authentication.
                        Production version can integrate
                        secure OTP authentication.

                    </p>

                </div>

            </div>

        </section>

    `;
}


function loginUser() {

    const mobile = document.getElementById("mobile").value.trim();
    const role = document.getElementById("userRole").value;

    if (!/^[6-9]\d{9}$/.test(mobile)) {
        showToast("Enter a valid 10-digit Indian mobile number.");
        return;
    }

    const phoneNumber = "+91" + mobile;

    if (!window.recaptchaVerifier) {
        window.recaptchaVerifier =
            new firebase.auth.RecaptchaVerifier(
                "recaptcha-container",
                {
                    size: "normal"
                }
            );
    }

    auth.signInWithPhoneNumber(
        phoneNumber,
        window.recaptchaVerifier
    )
    .then(function (confirmationResult) {

        window.confirmationResult = confirmationResult;

        const otp = prompt(
            "OTP has been sent to " +
            phoneNumber +
            "\n\nEnter the OTP:"
        );

        if (!otp) {
            throw new Error("OTP was not entered.");
        }

        return confirmationResult.confirm(otp);
    })
    .then(function () {

        showToast("OTP verified successfully!");

        if (role === "Farmer") {
            showPage("farmer");
        } 
        else if (role === "Buyer") {
            showPage("buyer");
        } 
        else {
            showPage("official");
        }
    })
    .catch(function (error) {

        console.error(error);

        showToast("OTP failed: " + error.message);

        if (window.recaptchaVerifier) {
            window.recaptchaVerifier.clear();
            window.recaptchaVerifier = null;
        }
    });
}

function googleSignIn() {

    const role =
        document.getElementById("userRole").value;

    const provider =
        new firebase.auth.GoogleAuthProvider();

    auth.signInWithPopup(provider)

        .then(function(result) {

            const user = result.user;

            console.log("Google login successful:", user.email);

            showToast(
                "Google Sign-In successful!"
            );

            if (role === "Farmer") {

                showPage("farmer");

            } else if (role === "Buyer") {

                showPage("buyer");

            } else {

                showPage("official");

            }

        })

        .catch(function(error) {

            console.error(
                "Google Sign-In Error:",
                error
            );

            showToast(
                "Google Sign-In failed: " +
                error.message
            );

        });
}


function sendEmailVerificationLink() {

    const email = document.getElementById("email").value.trim();

    if (!email) {
        showToast("Please enter your Gmail address.");
        return;
    }

    const actionCodeSettings = {
        url: window.location.origin + window.location.pathname,
        handleCodeInApp: true
    };

    auth.sendSignInLinkToEmail(email, actionCodeSettings)
        .then(function () {

            window.localStorage.setItem(
                "emailForSignIn",
                email
            );

            showToast(
                "Verification link has been sent to your Gmail!"
            );

        })
        .catch(function (error) {

            console.error(error);

            showToast(
                "Email failed: " + error.message
            );

        });
}

// ================= EMAIL LINK LOGIN =================

if (auth.isSignInWithEmailLink(window.location.href)) {

    let email = window.localStorage.getItem("emailForSignIn");

    if (!email) {
        email = prompt("Please enter your email address:");
    }

    auth.signInWithEmailLink(
        email,
        window.location.href
    )
    .then(function(result) {

        window.localStorage.removeItem("emailForSignIn");

        showToast("Email verified successfully!");

        const role =
            document.getElementById("userRole")?.value || "Farmer";

        if (role === "Farmer") {
            showPage("farmer");
        } else if (role === "Buyer") {
            showPage("buyer");
        } else {
            showPage("official");
        }

    })
    .catch(function(error) {

        console.error(error);

        showToast(
            "Email verification failed: " +
            error.message
        );
    });
}
/* =====================================================
   START APPLICATION
===================================================== */

showPage("home");
// ================= PROFILE PANEL =================

function toggleProfilePanel() {
    const panel = document.getElementById("profilePanel");

    if (!panel) return;

    panel.classList.toggle("profile-panel-open");

    loadUserProfile();
}

function loadUserProfile() {

    if (typeof auth === "undefined") return;

    const user = auth.currentUser;

    if (!user) {
        document.getElementById("profileName").textContent = "Guest User";
        document.getElementById("profileEmail").textContent = "Please sign in";
        document.getElementById("profileMobile").textContent = "Not available";
        document.getElementById("profileRole").textContent = "Not selected";
        return;
    }

    document.getElementById("profileName").textContent =
        user.displayName || "KISAN SETU User";

    document.getElementById("profileEmail").textContent =
        user.email || "Email not available";

    document.getElementById("profileMobile").textContent =
        user.phoneNumber || "Not available";

    const role =
        document.getElementById("userRole")?.value || "Farmer";

    document.getElementById("profileRole").textContent = role;
}

function logoutUser() {

    if (typeof auth === "undefined") return;

    auth.signOut()
        .then(function () {

            showToast("Logged out successfully.");

            const panel =
                document.getElementById("profilePanel");

            if (panel) {
                panel.classList.remove("profile-panel-open");
            }

            showPage("home");
        })
        .catch(function (error) {

            console.error("Logout error:", error);

            showToast(
                "Logout failed: " + error.message
            );
        });
}
function editProfile() {

    const user = auth.currentUser;

    if (!user) {
        showToast("Please sign in first.");
        return;
    }

    const profileInfo = document.querySelector(".profile-info");

    if (!profileInfo) return;

    profileInfo.innerHTML = `

        <div class="profile-avatar">
            👤
        </div>

        <h3>Edit Profile</h3>

        <div class="profile-edit-form">

            <label>Profile Photo</label>

            <input
                type="file"
                id="profilePhoto"
                accept="image/*"
                onchange="previewProfilePhoto(event)"
            >

            <img
                id="profilePhotoPreview"
                style="
                    width:80px;
                    height:80px;
                    border-radius:50%;
                    object-fit:cover;
                    display:none;
                    margin:10px auto;
                "
            >

            <label>Full Name</label>

            <input
                type="text"
                id="editName"
                placeholder="Enter your full name"
                value="${user.displayName || ""}"
            >

            <label>Gmail / Email</label>

            <input
                type="email"
                id="editEmail"
                value="${user.email || ""}"
                readonly
            >

            <label>Mobile Number</label>

            <input
                type="tel"
                id="editMobile"
                placeholder="Enter mobile number"
                value="${user.phoneNumber || ""}"
            >

            <label>Role</label>

            <select id="editRole">
                <option value="Farmer">Farmer</option>
                <option value="Buyer">Buyer</option>
                <option value="Official">Official</option>
            </select>

            <label>Village</label>

            <input
                type="text"
                id="editVillage"
                placeholder="Enter village"
            >

            <label>District</label>

            <input
                type="text"
                id="editDistrict"
                placeholder="Enter district"
            >

            <label>State</label>

            <input
                type="text"
                id="editState"
                placeholder="Enter state"
            >

            <button
                class="profile-edit-btn"
                onclick="saveProfile()">
                💾 Save Profile
            </button>

            <button
                class="profile-logout-btn"
                onclick="loadUserProfile()">
                ← Back to Profile
            </button>

        </div>
    `;
}
// ==================== HISTORY PAGE ====================

function historyPage() {
    app.innerHTML = `
        <section class="page container">
            <div class="section-title">
                <h1>History</h1>
                <p>View your crop health checks, transactions and saved activities.</p>
            </div>

            <div class="history-tabs">
                <button onclick="showHistoryTab('all')">All</button>
                <button onclick="showHistoryTab('health')">Crop Health</button>
                <button onclick="showHistoryTab('transactions')">Transactions</button>
                <button onclick="showHistoryTab('sales')">Crop Sales</button>
            </div>

            <div id="historyContent" class="history-list"></div>
        </section>
    `;

    showHistoryTab("all");
}

function showHistoryTab(type) {
    const historyContent = document.getElementById("historyContent");

    const historyData = [
        {
            type: "health",
            icon: "🌱",
            title: "Wheat Crop Health Check",
            date: getCurrentDateTime(),
            status: "Moderate Risk",
            detail: "Crop health analysis completed."
        },
        {
            type: "transactions",
            icon: "💰",
            title: "Wheat Purchase Transaction",
            date: getCurrentDateTime(),
            status: "Completed",
            detail: "Transaction successfully completed."
        },
        {
            type: "sales",
            icon: "🌾",
            title: "Wheat Crop Listed for Sale",
            date: getCurrentDateTime(),
            status: "Active",
            detail: "120 Quintal • ₹2,450/Quintal"
        }
    ];

    const filteredData =
        type === "all"
            ? historyData
            : historyData.filter(item => item.type === type);

    historyContent.innerHTML = filteredData.map(item => `
        <div class="history-card">
            <div class="history-icon">${item.icon}</div>

            <div class="history-info">
                <h3>${item.title}</h3>
                <p>${item.detail}</p>
                <span>${item.date}</span>
            </div>

            <div class="history-status">
                ${item.status}
            </div>
        </div>
    `).join("");
}
function getCurrentDateTime() {
    const now = new Date();

    return now.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });
}

function openNotifications() {

    const panel = document.getElementById("notificationPanel");

    if (!panel) return;

    panel.classList.add("open");

    const dot = document.querySelector(".notification-dot");

    if (dot) {
        dot.style.display = "none";
    }
}


function closeNotifications() {

    const panel = document.getElementById("notificationPanel");

    if (!panel) return;

    panel.classList.remove("open");
}

