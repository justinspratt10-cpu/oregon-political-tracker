/**
 * Oregon Cash Grab - Application Logic
 * Contains the database, search/filter systems, and custom SVG charting engine.
 */

// --- Database & Datasets ---

const leadersData = {
  governors: [
    {
      id: "gov-kulongoski",
      name: "Ted Kulongoski",
      role: "Governor of Oregon",
      party: "Democrat",
      term: "2003 – 2011",
      startYear: 2003,
      endYear: 2011,
      good: [
        "Invested heavily in Oregon's highway infrastructure and state parks system.",
        "Pushed clean energy by establishing a standard of 25% renewable power by 2025.",
        "Signed landmark legislation establishing civil unions for same-sex couples in Oregon."
      ],
      bad: [
        "Criticized for failing to solve the escalating PERS (Public Employees Retirement System) pension crisis.",
        "Faced massive budget deficits during the 2008 Great Recession, leading to steep spending cuts.",
        "Authorized public pension fund investments that faced heavy losses during the market crash."
      ],
      controversy: 20, // percentage
      controversyDetails: "Faced standard policy struggles; primarily criticized for public pension liabilities and recession-era budget constraints.",
      scandalAmount: "$0",
      avatarLetter: "TK"
    },
    {
      id: "gov-kitzhaber",
      name: "John Kitzhaber",
      role: "Governor of Oregon",
      party: "Democrat",
      term: "2011 – 2015",
      startYear: 2011,
      endYear: 2015,
      good: [
        "Pioneered Coordinated Care Organizations (CCOs), reducing state Medicaid spending and improving care integration.",
        "Negotiated a major bipartisan budget deal in 2013 to stabilize school funding and reform public pensions."
      ],
      bad: [
        "Oversaw the failed 'Cover Oregon' health insurance exchange, costing taxpayers over $300 million before being abandoned.",
        "Resigned in disgrace in February 2015 amid escalating federal ethics investigations."
      ],
      controversy: 85,
      controversyDetails: "Resigned due to influence-peddling allegations regarding his fiancée Cylvia Hayes securing private consulting fees while acting as an unpaid policy advisor. He later paid a $20,000 civil penalty to settle state ethics charges.",
      scandalAmount: "$200,000",
      avatarLetter: "JK"
    },
    {
      id: "gov-brown",
      name: "Kate Brown",
      role: "Governor of Oregon",
      party: "Democrat",
      term: "2015 – 2023",
      startYear: 2015,
      endYear: 2023,
      good: [
        "Passed the Student Success Act, securing $1 billion annually in dedicated funding for public K-12 education.",
        "Implemented paid family and medical leave and enacted some of the nation's strongest clean energy targets.",
        "Maintained low COVID-19 mortality rates through proactive public health management."
      ],
      bad: [
        "Oversaw a rapid increase in corporate tax rates and regulatory rules, prompting criticism from business groups.",
        "Faced intense public pushback over long-term COVID-19 school closures and business lockdowns.",
        "Criticized for failing to make visible progress on the state's growing unsheltered housing and drug addiction crisis."
      ],
      controversy: 40,
      controversyDetails: "Faced significant polarization and Recall attempts due to emergency lockdowns, high tax structures, and executive pardons near the end of her term.",
      scandalAmount: "$0",
      avatarLetter: "KB"
    },
    {
      id: "gov-kotek",
      name: "Tina Kotek",
      role: "Governor of Oregon",
      party: "Democrat",
      term: "2023 – Present",
      startYear: 2023,
      endYear: 2026,
      good: [
        "Declared a state of emergency on homelessness, accelerating funding and cutting red tape for shelter development.",
        "Allocated hundreds of millions of dollars to boost semiconductor manufacturing (CHIPS Act matching).",
        "Passed key land-use reforms to increase housing density and housing production."
      ],
      bad: [
        "Drew public ire for persisting high income and business taxes, which critics argue is causing an exodus of high earners.",
        "Faced ethics complaints and staff departures regarding the official policy role and state resources allocated to her wife."
      ],
      controversy: 50,
      controversyDetails: "Three top aides resigned in early 2024 after raising concerns about the expanded public role, office space, and security detail provided to First Lady Aimee Kotek Wilson.",
      scandalAmount: "$0",
      avatarLetter: "TK"
    }
  ],
  portland: [
    {
      id: "mayor-adams",
      name: "Sam Adams",
      role: "Mayor of Portland",
      party: "Democrat",
      term: "2009 – 2012",
      startYear: 2009,
      endYear: 2012,
      good: [
        "Expanded light-rail, streetcar, and bicycle networks, making Portland a national transit leader.",
        "Pioneered school dropout prevention programs and local job creation programs.",
        "First openly gay mayor of a top-tier U.S. city, championing LGBTQ rights."
      ],
      bad: [
        "Lied to the public and press about a sexual relationship with a 17-year-old legislative intern.",
        "Faced immediate calls for resignation, destroying his political capital and rendering him a single-term mayor."
      ],
      controversy: 80,
      controversyDetails: "Initially denied and then admitted to lying about his relationship with a minor, leading to an investigation by the Oregon DOJ. He chose not to run for re-election.",
      scandalAmount: "$0",
      avatarLetter: "SA"
    },
    {
      id: "mayor-hales",
      name: "Charlie Hales",
      role: "Mayor of Portland",
      party: "Democrat",
      term: "2013 – 2016",
      startYear: 2013,
      endYear: 2016,
      good: [
        "Oversaw a period of strong economic growth and downtown real estate expansion.",
        "Passed the 'Ban the Box' ordinance to assist formerly incarcerated individuals in obtaining employment.",
        "Balanced the city budget and restored reserves following the post-recession crunch."
      ],
      bad: [
        "Declared a housing emergency but failed to curtail unsheltered street camping, drawing ire from neighborhoods.",
        "Faced pushback for a lack of transparency and for failing to resolve ongoing police union contract disputes."
      ],
      controversy: 35,
      controversyDetails: "Oversaw early stages of Portland's modern homelessness crisis, drawing criticism for allowing 'controlled' street camping without sufficient shelters.",
      scandalAmount: "$0",
      avatarLetter: "CH"
    },
    {
      id: "mayor-wheeler",
      name: "Ted Wheeler",
      role: "Mayor of Portland",
      party: "Democrat",
      term: "2017 – 2024",
      startYear: 2017,
      endYear: 2024,
      good: [
        "Established Portland's first 'Safe Rest Villages' to move individuals from streets into managed shelters.",
        "Managed the complex transition from the commission form of government to the new Council-Mayor charter.",
        "Passed a major clean energy fund (PCEF) targeting climate investments in underserved communities."
      ],
      bad: [
        "Oversaw a period of historic downtown deterioration, rising gun violence, and rampant retail theft.",
        "Policed protests during 2020 in a way that drew condemnation from both civil rights advocates and law enforcement supporters."
      ],
      controversy: 45,
      controversyDetails: "Highly polarized term; faced multiple protest occupations outside his home, recall efforts, and criticism for failing to curb open-air drug markets.",
      scandalAmount: "$0",
      avatarLetter: "TW"
    },
    {
      id: "mayor-wilson",
      name: "Keith Wilson",
      role: "Independent",
      party: "Independent",
      term: "2025 – Present",
      startYear: 2025,
      endYear: 2026,
      good: [
        "Won office as a political outsider and CEO with a focus on professional management.",
        "Launched a comprehensive 'Zero Unsheltered Homelessness' program, establishing night shelters.",
        "Implemented the city's new 12-member council system, restructuring city bureaus."
      ],
      bad: [
        "It is early in his term, but critics argue his shelter goals are logistically impossible and too expensive.",
        "Faced pushback from some council members for attempting to consolidate executive authority."
      ],
      controversy: 10,
      controversyDetails: "Newly elected under a historic voter charter change. Critics question the financial feasibility of his rapid shelter expansion plans.",
      scandalAmount: "$0",
      avatarLetter: "KW"
    }
  ],
  gresham: [
    {
      id: "mayor-bemis",
      name: "Shane Bemis",
      role: "Mayor of Gresham",
      party: "Republican",
      term: "2007 – 2020",
      startYear: 2007,
      endYear: 2020,
      good: [
        "Longest-serving mayor in Gresham history, bringing consistent administrative leadership.",
        "Championed public safety along the MAX light-rail line, opening a dedicated transit police precinct.",
        "Supported small businesses and focused on industrial park development to create local manufacturing jobs."
      ],
      bad: [
        "Resigned suddenly mid-term in June 2020, leaving the city leaderless during a public health and budget crisis.",
        "Oversaw a growing structural budget deficit that required cuts to parks and public safety."
      ],
      controversy: 25,
      controversyDetails: "Resigned abruptly citing the extreme personal stress of balancing mayoral duties and keeping his private restaurant afloat during pandemic lockdowns.",
      scandalAmount: "$0",
      avatarLetter: "SB"
    },
    {
      id: "mayor-echols",
      name: "Karylinn Echols",
      role: "Mayor of Gresham (Interim)",
      party: "Independent",
      term: "2020 – 2021",
      startYear: 2020,
      endYear: 2021,
      good: [
        "Stepped in as interim mayor to stabilize city government following Bemis's sudden resignation.",
        "Coordinated the hiring of a new city manager and police chief during a turbulent transition period."
      ],
      bad: [
        "Served purely as a caretaker and did not propose new long-term initiatives or solutions to Gresham's budget shortfall."
      ],
      controversy: 10,
      controversyDetails: "Appointed unanimously as interim mayor. Did not run for a permanent term.",
      scandalAmount: "$0",
      avatarLetter: "KE"
    },
    {
      id: "mayor-stovall",
      name: "Travis Stovall",
      role: "Mayor of Gresham",
      party: "Democrat",
      term: "2021 – Present",
      startYear: 2021,
      endYear: 2026,
      good: [
        "First Black mayor in Gresham history and the first Black mayor of any major Portland metro city.",
        "Oversaw a documented 30% reduction in Gresham's local poverty rate through targeted development.",
        "Successfully secured millions in state and federal infrastructure grants for East Multnomah County."
      ],
      bad: [
        "Struggled to resolve the city's structural budget deficit, leading to controversial utility fee increases.",
        "Pushed for multiple local ballot levies for police/fire funding that failed, causing staff vacancy struggles."
      ],
      controversy: 20,
      controversyDetails: "Faced resident backlash over rising city service fees and utility rate hikes enacted to balance the budget.",
      scandalAmount: "$0",
      avatarLetter: "TS"
    }
  ],
  scandals: [
    {
      id: "scandal-fagan",
      name: "Shemia Fagan",
      role: "Former Oregon Secretary of State",
      party: "Democrat",
      term: "Resigned 2023",
      scandalTitle: "La Mota Cannabis Consulting Conflict",
      amountValue: 37000,
      scandalAmount: "$37,000",
      details: "Secretary of State Shemia Fagan resigned in May 2023 after it was revealed she had signed a private $10,000-a-month consulting contract with the founders of La Mota, a major cannabis dispensary chain. At the same time, her office was conducting an audit of the Oregon Liquor and Cannabis Commission. She had received about $37,000 under the contract before resigning.",
      timeline: [
        { date: "February 2023", event: "Signs private consulting agreement with La Mota cannabis chain while serving as Secretary of State." },
        { date: "April 2023", event: "Journalists expose the contract, highlighting that her office is auditing the state cannabis regulator." },
        { date: "May 2023", event: "Resigns from office following intense public bipartisan outcry." },
        { date: "January 2025", event: "Settles ethics cases with the Oregon Government Ethics Commission, agreeing to pay civil fines." }
      ],
      avatarLetter: "SF",
      controversy: 95
    },
    {
      id: "scandal-hayes",
      name: "Cylvia Hayes",
      role: "Former First Lady of Oregon",
      party: "Democrat",
      term: "Resigned 2015 (with Gov)",
      scandalTitle: "Green-Energy Consulting Ethics Violation",
      amountValue: 200000,
      scandalAmount: "$200,000",
      details: "While serving as the unpaid First Lady and policy advisor to Governor John Kitzhaber, Cylvia Hayes accepted approximately $200,000 in private green-energy consulting contracts from groups trying to influence state policy. Her dual roles created a massive conflict of interest that ultimately forced Governor Kitzhaber's resignation.",
      timeline: [
        { date: "2011 – 2014", event: "Accepts $200,000 in energy contracts from organizations seeking to lobby the Governor's office." },
        { date: "October 2014", event: "Willamette Week exposes the contracts, prompting investigations into influence-peddling." },
        { date: "February 2015", event: "Fiancé Gov. John Kitzhaber resigns. Both face state and federal investigations." },
        { date: "2017 – 2018", event: "Ethics Commission fines Hayes $44,000 for utilizing her public position for private financial gain." }
      ],
      avatarLetter: "CH",
      controversy: 90
    },
    {
      id: "scandal-kitzhaber",
      name: "John Kitzhaber",
      role: "Former Governor of Oregon",
      party: "Democrat",
      term: "Resigned 2015",
      scandalTitle: "Failing to Declare Conflicts of Interest",
      amountValue: 20000,
      scandalAmount: "$20,000",
      details: "Former Governor John Kitzhaber resigned in 2015 during his historic fourth term. The scandal centered on his failure to declare or prevent the conflicts of interest surrounding his fiancée Cylvia Hayes, who used executive branch resources for her private clean-energy business. He settled with the state for a $20,000 fine.",
      timeline: [
        { date: "Late 2014", event: "Ethics investigation launched regarding his awareness of his fiancée's private business contracts." },
        { date: "February 2015", event: "Resigns as Governor of Oregon to avoid further state paralysis." },
        { date: "2019", event: "Pays a $20,000 civil penalty to settle state ethics charges for conflict of interest violations." }
      ],
      avatarLetter: "JK",
      controversy: 85
    },
    {
      id: "scandal-fireside",
      name: "Melissa Fireside",
      role: "Former Clackamas County Commissioner",
      party: "Democrat",
      term: "Resigned & Fled 2025",
      scandalTitle: "Fugitive Grand Theft & Forgery Charges",
      amountValue: 30000,
      scandalAmount: "$30,000+",
      details: "Elected Clackamas County Commissioner Melissa Fireside was indicted in March 2025 on eight felony counts including aggravated theft, identity theft, and forgery. She was accused of stealing over $30,000 from her mother's 83-year-old boyfriend and forging an Oregon state representative's signature on a financial document. She resigned, was released on bond, and subsequently fled the country to avoid trial.",
      timeline: [
        { date: "March 2025", event: "Indicted by Oregon Department of Justice on 8 felony counts of fraud and identity theft." },
        { date: "April 2025", event: "Resigns from Clackamas County Board of Commissioners." },
        { date: "Late 2025", event: "Violates conditional release; DOJ reports she fled to Mexico under a fake identity and she remains a fugitive." }
      ],
      avatarLetter: "MF",
      controversy: 100
    },
    {
      id: "scandal-oha",
      name: "OHA Vaccine Fund Fraud",
      role: "Former OHA Coordinator",
      party: "Independent",
      term: "Indicted 2022",
      scandalTitle: "Embezzlement of Federal COVID Funds",
      amountValue: 1470000,
      scandalAmount: "$1,470,000",
      details: "A former employee of the Oregon Health Authority (OHA) was indicted in federal court in 2022 for orchestrating a scheme that embezzled nearly $1.5 million in federal COVID-19 vaccination funds. The employee used stolen identities, forged documents, and created a sham catering business to submit fake invoices for vaccination events that never happened.",
      timeline: [
        { date: "2021 – 2022", event: "Creates fake catering invoices and routes $1.47 million in federal COVID funds to personal bank accounts." },
        { date: "July 2022", event: "Indicted on federal wire fraud and identity theft charges. A majority of the money is frozen and recovered." }
      ],
      avatarLetter: "OH",
      controversy: 95
    }
  ]
};

// Historical Economic Data for Oregon (2010 - 2026)
const economicData = [
  { year: 2010, unemployment: 10.6, gdp: 176.4, housing: 180.2, governor: "Ted Kulongoski" },
  { year: 2011, unemployment: 9.5,  gdp: 183.1, housing: 175.5, governor: "John Kitzhaber" },
  { year: 2012, unemployment: 8.8,  gdp: 188.7, housing: 182.1, governor: "John Kitzhaber" },
  { year: 2013, unemployment: 7.9,  gdp: 195.2, housing: 196.4, governor: "John Kitzhaber" },
  { year: 2014, unemployment: 6.9,  gdp: 202.0, housing: 212.8, governor: "John Kitzhaber" },
  { year: 2015, unemployment: 5.7,  gdp: 210.5, housing: 230.1, governor: "Kate Brown" },
  { year: 2016, unemployment: 4.8,  gdp: 217.9, housing: 255.4, governor: "Kate Brown" },
  { year: 2017, unemployment: 4.1,  gdp: 224.8, housing: 278.3, governor: "Kate Brown" },
  { year: 2018, unemployment: 4.0,  gdp: 231.6, housing: 295.0, governor: "Kate Brown" },
  { year: 2019, unemployment: 3.7,  gdp: 237.9, housing: 310.2, governor: "Kate Brown" },
  { year: 2020, unemployment: 8.1,  gdp: 233.5, housing: 335.6, governor: "Kate Brown" }, // Spiked to 13.7% but annual avg ~8.1%
  { year: 2021, unemployment: 5.2,  gdp: 246.3, housing: 390.1, governor: "Kate Brown" },
  { year: 2022, unemployment: 4.2,  gdp: 253.1, housing: 440.5, governor: "Kate Brown" },
  { year: 2023, unemployment: 3.7,  gdp: 258.4, housing: 455.2, governor: "Tina Kotek" },
  { year: 2024, unemployment: 4.2,  gdp: 263.0, housing: 475.8, governor: "Tina Kotek" },
  { year: 2025, unemployment: 4.8,  gdp: 266.0, housing: 495.0, governor: "Tina Kotek" },
  { year: 2026, unemployment: 5.2,  gdp: 266.6, housing: 505.4, governor: "Tina Kotek" }
];


// --- Application State ---
let currentTab = "governors";
let searchQuery = "";
let selectedParty = "all";
let selectedSort = "chronological";
let selectedMetric = "unemployment"; // For economy tab

// --- DOM References ---
const searchInput = document.getElementById("search-input");
const partyFilter = document.getElementById("party-filter");
const sortFilter = document.getElementById("sort-filter");
const filtersContainer = document.getElementById("filters-container");
const cardsGrid = document.getElementById("cards-grid");
const profilesSection = document.getElementById("profiles-section");
const economyContainer = document.getElementById("economy-container");
const detailsModal = document.getElementById("details-modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

// Navigation Tabs
const tabs = {
  governors: document.getElementById("tab-governors"),
  portland: document.getElementById("tab-portland"),
  gresham: document.getElementById("tab-gresham"),
  scandals: document.getElementById("tab-scandals"),
  economy: document.getElementById("tab-economy")
};

// Economic Metric Buttons
const metricButtons = {
  unemployment: document.getElementById("btn-unemployment"),
  gdp: document.getElementById("btn-gdp"),
  housing: document.getElementById("btn-housing")
};


// --- Event Listeners Initialization ---

function initEventListeners() {
  // Tab Switching
  Object.keys(tabs).forEach(tabName => {
    tabs[tabName].addEventListener("click", () => switchTab(tabName));
  });

  // Filter & Search listeners
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderActiveTab();
  });

  partyFilter.addEventListener("change", (e) => {
    selectedParty = e.target.value;
    renderActiveTab();
  });

  sortFilter.addEventListener("change", (e) => {
    selectedSort = e.target.value;
    renderActiveTab();
  });

  // Economy Metric Toggles
  Object.keys(metricButtons).forEach(metricName => {
    metricButtons[metricName].addEventListener("click", () => {
      // Toggle button classes
      Object.values(metricButtons).forEach(btn => btn.classList.remove("active"));
      metricButtons[metricName].classList.add("active");
      
      selectedMetric = metricName;
      drawEconomyChart();
    });
  });

  // Modal Close
  modalClose.addEventListener("click", closeModal);
  detailsModal.addEventListener("click", (e) => {
    if (e.target === detailsModal) closeModal();
  });

  // Keyboard navigation for Modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailsModal.classList.contains("active")) {
      closeModal();
    }
  });

  // Sticky Header Effect
  window.addEventListener("scroll", () => {
    const nav = document.getElementById("sticky-nav");
    if (window.scrollY > 250) {
      nav.classList.add("sticky-active");
    } else {
      nav.classList.remove("sticky-active");
    }
  });
}


// --- Core Functions ---

function switchTab(tabName) {
  // Update UI active states
  Object.values(tabs).forEach(tab => tab.classList.remove("active"));
  tabs[tabName].classList.add("active");
  currentTab = tabName;

  // Reset filters
  searchInput.value = "";
  searchQuery = "";
  partyFilter.value = "all";
  selectedParty = "all";
  sortFilter.value = "chronological";
  selectedSort = "chronological";

  // Tab specific displays
  if (tabName === "economy") {
    filtersContainer.classList.add("hidden");
    profilesSection.classList.add("hidden");
    economyContainer.classList.remove("hidden");
    drawEconomyChart();
  } else {
    filtersContainer.classList.remove("hidden");
    profilesSection.classList.remove("hidden");
    economyContainer.classList.add("hidden");
    
    // Customize filters depending on tab
    if (tabName === "scandals") {
      partyFilter.parentElement.classList.add("hidden");
      sortFilter.innerHTML = `
        <option value="controversy-level">Scandal Metric (High to Low)</option>
        <option value="scandal-amount">Misplaced Amount (High to Low)</option>
        <option value="alphabetical">Alphabetical Name</option>
      `;
      selectedSort = "controversy-level";
    } else {
      partyFilter.parentElement.classList.remove("hidden");
      sortFilter.innerHTML = `
        <option value="chronological">Chronological (Oldest First)</option>
        <option value="reverse">Newest First</option>
        <option value="alphabetical">Alphabetical Name</option>
        <option value="controversy-level">Scandal Metric (High to Low)</option>
      `;
      selectedSort = "chronological";
    }

    renderActiveTab();
  }
}

// Render profiles lists
function renderActiveTab() {
  const data = leadersData[currentTab];
  if (!data) return;

  // Filter Data
  let filtered = data.filter(item => {
    // Search filter
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery) ||
      item.role.toLowerCase().includes(searchQuery) ||
      item.term.toLowerCase().includes(searchQuery) ||
      (item.good && item.good.some(g => g.toLowerCase().includes(searchQuery))) ||
      (item.bad && item.bad.some(b => b.toLowerCase().includes(searchQuery))) ||
      (item.scandalTitle && item.scandalTitle.toLowerCase().includes(searchQuery)) ||
      (item.details && item.details.toLowerCase().includes(searchQuery));

    // Party filter
    let matchesParty = true;
    if (selectedParty !== "all" && item.party) {
      matchesParty = item.party === selectedParty;
    }

    return matchesSearch && matchesParty;
  });

  // Sort Data
  filtered.sort((a, b) => {
    if (selectedSort === "chronological") {
      return (a.startYear || 0) - (b.startYear || 0);
    } else if (selectedSort === "reverse") {
      return (b.startYear || 0) - (a.startYear || 0);
    } else if (selectedSort === "alphabetical") {
      return a.name.localeCompare(b.name);
    } else if (selectedSort === "controversy-level") {
      return (b.controversy || 0) - (a.controversy || 0);
    } else if (selectedSort === "scandal-amount") {
      return (b.amountValue || 0) - (a.amountValue || 0);
    }
    return 0;
  });

  // Empty state check
  if (filtered.length === 0) {
    cardsGrid.innerHTML = `
      <div class="empty-state-card glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-muted);">
        <i class="fa-solid fa-folder-open" style="font-size: 3rem; margin-bottom: 15px; color: var(--color-gold);"></i>
        <h3>No accountability records match your search</h3>
        <p style="margin-top: 10px; font-size: 0.9rem;">Try adjusting your keywords or clearing the party filters.</p>
      </div>
    `;
    return;
  }

  // Draw Grid Cards
  if (currentTab === "scandals") {
    renderScandalCards(filtered);
  } else {
    renderLeaderCards(filtered);
  }

  // Trigger meters animation
  setTimeout(animateMeters, 100);
}

// Render Governor and Mayor Cards
function renderLeaderCards(items) {
  cardsGrid.className = "grid-container";
  cardsGrid.innerHTML = items.map(item => {
    const partyClass = item.party.toLowerCase();
    const isHighScandal = item.controversy >= 60 ? "high-scandal" : "";

    return `
      <article class="glass-card politician-card ${isHighScandal}" id="card-${item.id}">
        <span class="party-badge ${partyClass}">${item.party}</span>
        
        <div class="card-header">
          <div class="avatar-wrapper">
            <div class="avatar">
              <span>${item.avatarLetter}</span>
            </div>
          </div>
          <div class="header-info">
            <h3>${item.name}</h3>
            <div class="term-badge"><i class="fa-solid fa-calendar-days"></i> ${item.term}</div>
          </div>
        </div>

        <div class="card-body">
          <div class="comparison-grid">
            <div class="comparison-col good">
              <h4><i class="fa-solid fa-circle-check"></i> Accomplishments</h4>
              <ul class="bullet-list">
                ${item.good.map(g => `<li>${g}</li>`).join("")}
              </ul>
            </div>
            <div class="comparison-col bad">
              <h4><i class="fa-solid fa-circle-xmark"></i> Failures</h4>
              <ul class="bullet-list">
                ${item.bad.map(b => `<li>${b}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="scandal-ticker">
            <div class="scandal-ticker-header">
              <span class="scandal-ticker-label">
                <i class="fa-solid fa-circle-exclamation"></i> Controversy Index
              </span>
              <span class="scandal-value">${item.controversy}%</span>
            </div>
            <div class="controversy-meter">
              <div class="controversy-fill ${getMeterColorClass(item.controversy)}" data-width="${item.controversy}%"></div>
            </div>
          </div>
        </div>

        <div class="card-footer">
          <span class="card-footer-info">Political Accountability Ledger</span>
          <button class="card-btn" onclick="openDetails('${currentTab}', '${item.id}')">
            View Details <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

// Render Scandals / Notable Mentions Cards
function renderScandalCards(items) {
  cardsGrid.className = "grid-container scandal-view";
  cardsGrid.innerHTML = items.map(item => {
    return `
      <article class="glass-card politician-card scandal-card" id="card-${item.id}">
        <span class="party-badge independent" style="background: rgba(245, 158, 11, 0.15); color: var(--color-gold); border: 1px solid rgba(245,158,11,0.3)">
          Scandal Highlight
        </span>
        
        <div class="card-header">
          <div class="avatar-wrapper">
            <div class="avatar">
              <span>${item.avatarLetter}</span>
            </div>
          </div>
          <div class="header-info">
            <h3>${item.name}</h3>
            <div class="term-badge" style="color: var(--color-gold); font-weight: 600;"><i class="fa-solid fa-triangle-exclamation"></i> ${item.role}</div>
          </div>
        </div>

        <div class="card-body">
          <div class="scandal-amount-card">
            <span class="scandal-amount-title">Looted / Fined / consulting Amount</span>
            <span class="scandal-amount-value">${item.scandalAmount}</span>
          </div>

          <p class="scandal-summary-text">
            <strong>${item.scandalTitle}:</strong> ${item.details}
          </p>

          <div class="scandal-ticker" style="margin-top: auto;">
            <div class="scandal-ticker-header">
              <span class="scandal-ticker-label" style="color: var(--color-gold);">
                <i class="fa-solid fa-radiation"></i> Severity Rating
              </span>
              <span class="scandal-value" style="color: var(--color-gold);">${item.controversy}%</span>
            </div>
            <div class="controversy-meter">
              <div class="controversy-fill fill-high" data-width="${item.controversy}%"></div>
            </div>
          </div>
        </div>

        <div class="card-footer">
          <span class="card-footer-info" style="color: var(--color-gold)">Ledger Record</span>
          <button class="card-btn" onclick="openDetails('scandals', '${item.id}')">
            Show Timeline <i class="fa-solid fa-timeline"></i>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

// Controversy Level class helper
function getMeterColorClass(percent) {
  if (percent < 30) return "fill-low";
  if (percent < 60) return "fill-medium";
  return "fill-high";
}

// Animate meters on loading
function animateMeters() {
  const fills = document.querySelectorAll(".controversy-fill");
  fills.forEach(fill => {
    const width = fill.getAttribute("data-width");
    fill.style.width = width;
  });
}


// --- Details Modal Handler ---

window.openDetails = function(category, id) {
  const item = leadersData[category].find(l => l.id === id);
  if (!item) return;

  const partyClass = item.party ? item.party.toLowerCase() : "independent";
  
  let bodyHTML = "";

  if (category === "scandals") {
    bodyHTML = `
      <div class="modal-body-header">
        <div class="avatar-wrapper" style="width: 70px; height: 70px;">
          <div class="avatar"><span>${item.avatarLetter}</span></div>
        </div>
        <div>
          <h2>${item.name}</h2>
          <p class="term-badge" style="color: var(--color-gold);"><i class="fa-solid fa-circle-exclamation"></i> ${item.role}</p>
        </div>
      </div>

      <div class="modal-scandal-section">
        <div class="modal-scandal-header">
          <h3><i class="fa-solid fa-sack-dollar"></i> Scandal Details & Funding Involved</h3>
          <span class="modal-scandal-badge">${item.scandalAmount}</span>
        </div>
        
        <p style="font-size: 1rem; color: var(--text-main); line-height: 1.6; background: rgba(0,0,0,0.2); padding: 15px; border-radius: var(--border-radius-md); border-left: 3px solid var(--color-gold);">
          <strong>${item.scandalTitle}:</strong> ${item.details}
        </p>

        <h3><i class="fa-solid fa-timeline"></i> Event Investigation Timeline</h3>
        <div class="modal-scandal-timeline">
          ${item.timeline.map(t => `
            <div class="timeline-step">
              <div class="timeline-marker">
                <div class="marker-circle"></div>
                <div class="marker-line"></div>
              </div>
              <div class="timeline-content">
                <h4>${t.date}</h4>
                <p>${t.event}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    bodyHTML = `
      <div class="modal-body-header">
        <div class="avatar-wrapper" style="width: 70px; height: 70px;">
          <div class="avatar"><span>${item.avatarLetter}</span></div>
        </div>
        <div>
          <h2>${item.name}</h2>
          <p class="term-badge"><i class="fa-solid fa-calendar-days"></i> ${item.term} (${item.party})</p>
        </div>
      </div>

      <div class="modal-scandal-section">
        <h3><i class="fa-solid fa-circle-info"></i> Administrative Background</h3>
        <p style="color: var(--text-muted); line-height: 1.6;">
          Serving as ${item.role} from ${item.term}, their administration navigated major issues. Below is a deep dive into the official accountability report details:
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 10px;">
          <div style="background: rgba(16, 185, 129, 0.05); padding: 15px; border-radius: var(--border-radius-md); border: 1px solid rgba(16, 185, 129, 0.15);">
            <h4 style="color: var(--color-green); margin-bottom: 10px;"><i class="fa-solid fa-check-double"></i> Full Achievement Audit</h4>
            <ul style="padding-left: 15px; font-size: 0.85rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 8px;">
              ${item.good.map(g => `<li>${g}</li>`).join("")}
            </ul>
          </div>
          <div style="background: rgba(239, 68, 68, 0.05); padding: 15px; border-radius: var(--border-radius-md); border: 1px solid rgba(239, 68, 68, 0.15);">
            <h4 style="color: var(--color-republican); margin-bottom: 10px;"><i class="fa-solid fa-triangle-exclamation"></i> Failures & Public Backlash</h4>
            <ul style="padding-left: 15px; font-size: 0.85rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 8px;">
              ${item.bad.map(b => `<li>${b}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="scandal-ticker" style="margin-top: 10px;">
          <h4 style="color: var(--color-gold); font-size: 0.85rem; display: flex; align-items: center; gap: 6px;">
            <i class="fa-solid fa-circle-exclamation"></i> Controversy & Audit Report Details
          </h4>
          <p style="font-size: 0.9rem; color: var(--text-muted);">${item.controversyDetails}</p>
          ${item.scandalAmount !== "$0" ? `
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: 10px; margin-top: 5px;">
              <span>Public Funds/Contracts In Question:</span>
              <span style="font-family: var(--font-mono); font-weight: 700; color: var(--color-gold);">${item.scandalAmount}</span>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = bodyHTML;
  detailsModal.classList.add("active");
  detailsModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Disable scroll
};

function closeModal() {
  detailsModal.classList.remove("active");
  detailsModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; // Enable scroll
}


// --- SVG Charting Engine ---

function drawEconomyChart() {
  const container = document.getElementById("svg-chart-container");
  if (!container) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  // Render basic layout for SVG
  container.innerHTML = `
    <svg class="svg-chart" width="${width}" height="${height}" id="economy-svg">
      <defs>
        <linearGradient id="unemployment-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--color-cyan)" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="var(--color-cyan)" stop-opacity="0.0"/>
        </linearGradient>
        <linearGradient id="gdp-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--color-gold)" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="var(--color-gold)" stop-opacity="0.0"/>
        </linearGradient>
        <linearGradient id="housing-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--color-crimson)" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="var(--color-crimson)" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      <!-- Chart contents will be drawn dynamically -->
    </svg>
    <div class="chart-tooltip hidden" id="chart-tooltip-bubble"></div>
  `;

  const svg = document.getElementById("economy-svg");
  const tooltip = document.getElementById("chart-tooltip-bubble");

  // Chart Margins
  const margin = { top: 40, right: 30, bottom: 40, left: 60 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  // Filter out values based on metric selection to get min/max
  let values = [];
  if (selectedMetric === "unemployment") {
    values = economicData.map(d => d.unemployment);
  } else if (selectedMetric === "gdp") {
    values = economicData.map(d => d.gdp);
  } else if (selectedMetric === "housing") {
    values = economicData.map(d => d.housing);
  }

  const minValue = Math.min(...values) * 0.9;
  const maxValue = Math.max(...values) * 1.1;

  const minYear = economicData[0].year;
  const maxYear = economicData[economicData.length - 1].year;
  const totalYears = maxYear - minYear;

  // Mapping coordinates helper
  function getX(year) {
    return margin.left + ((year - minYear) / totalYears) * chartWidth;
  }

  function getY(val) {
    return margin.top + chartHeight - ((val - minValue) / (maxValue - minValue)) * chartHeight;
  }

  // --- 1. Draw Governor Administration background shaded blocks ---
  // We group years by governor: 
  // Ted Kulongoski: 2010 (ended Jan 2011)
  // John Kitzhaber: 2011 - 2014
  // Kate Brown: 2015 - 2022
  // Tina Kotek: 2023 - 2026
  const govEras = [
    { name: "Ted Kulongoski", start: 2010, end: 2010.8, colorClass: "kulongoski", color: "#6b7280" },
    { name: "John Kitzhaber", start: 2010.8, end: 2015.1, colorClass: "kitzhaber", color: "var(--color-democrat)" },
    { name: "Kate Brown", start: 2015.1, end: 2023.0, colorClass: "brown", color: "var(--color-independent)" },
    { name: "Tina Kotek", start: 2023.0, end: 2026.0, colorClass: "kotek", color: "var(--color-crimson)" }
  ];

  govEras.forEach(era => {
    const xStart = getX(era.start);
    const xEnd = getX(era.end);
    const w = xEnd - xStart;

    // Draw background shading block
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", xStart);
    rect.setAttribute("y", margin.top);
    rect.setAttribute("width", w);
    rect.setAttribute("height", chartHeight);
    rect.setAttribute("class", `gov-shading ${era.colorClass}`);
    svg.appendChild(rect);

    // Draw division dotted line
    if (era.end < 2026) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", xEnd);
      line.setAttribute("y1", margin.top);
      line.setAttribute("x2", xEnd);
      line.setAttribute("y2", margin.top + chartHeight);
      line.setAttribute("class", "gov-divider");
      svg.appendChild(line);
    }

    // Draw Governor label at top
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", xStart + w / 2);
    text.setAttribute("y", margin.top - 12);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", era.color);
    text.setAttribute("style", "font-family: var(--font-header); font-size: 11px; font-weight:600; text-transform:uppercase; letter-spacing:0.5px; opacity:0.75");
    text.textContent = era.name.split(" ")[1]; // Surname only for space
    svg.appendChild(text);
  });

  // --- 2. Draw Gridlines ---
  // Horizontal grid lines
  const gridTicks = 5;
  for (let i = 0; i <= gridTicks; i++) {
    const val = minValue + (i / gridTicks) * (maxValue - minValue);
    const y = getY(val);

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", margin.left);
    line.setAttribute("y1", y);
    line.setAttribute("x2", width - margin.right);
    line.setAttribute("y2", y);
    line.setAttribute("class", "grid-line");
    svg.appendChild(line);

    // Grid labels (Y axis)
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", margin.left - 10);
    text.setAttribute("y", y + 4);
    text.setAttribute("text-anchor", "end");
    text.setAttribute("class", "axis-text");
    
    // Format label based on metric
    if (selectedMetric === "unemployment") {
      text.textContent = val.toFixed(1) + "%";
    } else if (selectedMetric === "gdp") {
      text.textContent = "$" + val.toFixed(0) + "B";
    } else {
      text.textContent = val.toFixed(0);
    }
    
    svg.appendChild(text);
  }

  // Vertical timeline grid ticks
  economicData.forEach(d => {
    const x = getX(d.year);
    
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x);
    line.setAttribute("y1", margin.top);
    line.setAttribute("x2", x);
    line.setAttribute("y2", margin.top + chartHeight);
    line.setAttribute("class", "grid-line");
    svg.appendChild(line);

    // Year text label (X axis) - skip alternate labels on small screens for legibility
    const skipLabel = (width < 600 && d.year % 2 !== 0);
    if (!skipLabel) {
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", x);
      text.setAttribute("y", margin.top + chartHeight + 20);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("class", "axis-text");
      text.textContent = d.year;
      svg.appendChild(text);
    }
  });

  // --- 3. Draw Line Path & Shaded Area ---
  let pathPoints = "";
  let areaPoints = `M ${getX(economicData[0].year)} ${margin.top + chartHeight} `;

  economicData.forEach((d, index) => {
    const x = getX(d.year);
    let val = d.unemployment;
    if (selectedMetric === "gdp") val = d.gdp;
    if (selectedMetric === "housing") val = d.housing;
    const y = getY(val);

    if (index === 0) {
      pathPoints += `M ${x} ${y} `;
    } else {
      // Draw smooth line
      const prevX = getX(economicData[index - 1].year);
      let prevVal = economicData[index - 1].unemployment;
      if (selectedMetric === "gdp") prevVal = economicData[index - 1].gdp;
      if (selectedMetric === "housing") prevVal = economicData[index - 1].housing;
      const prevY = getY(prevVal);

      // Bezier curve calculations for styling
      const cpX1 = prevX + (x - prevX) / 2;
      const cpY1 = prevY;
      const cpX2 = prevX + (x - prevX) / 2;
      const cpY2 = y;

      pathPoints += `C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y} `;
    }
    
    // Add for Area shading
    areaPoints += `L ${x} ${y} `;
  });

  areaPoints += `L ${getX(economicData[economicData.length - 1].year)} ${margin.top + chartHeight} Z`;

  // Draw Area Fill
  const area = document.createElementNS("http://www.w3.org/2000/svg", "path");
  area.setAttribute("d", areaPoints);
  area.setAttribute("fill", `url(#${selectedMetric}-gradient)`);
  svg.appendChild(area);

  // Draw Path Line
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathPoints);
  path.setAttribute("class", `chart-path path-${selectedMetric}`);
  svg.appendChild(path);

  // --- 4. Draw Interaction Dots & Attach Tooltips ---
  economicData.forEach(d => {
    const x = getX(d.year);
    let val = d.unemployment;
    if (selectedMetric === "gdp") val = d.gdp;
    if (selectedMetric === "housing") val = d.housing;
    const y = getY(val);

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", x);
    circle.setAttribute("cy", y);
    circle.setAttribute("r", "5");
    circle.setAttribute("class", `chart-dot dot-${selectedMetric}`);
    
    // Tooltip Mouse events
    circle.addEventListener("mouseenter", (e) => {
      // Highlight dot
      circle.setAttribute("r", "8");

      // Position and format tooltip
      let valFormatted = val.toFixed(1) + "% Unemployment";
      if (selectedMetric === "gdp") valFormatted = "$" + val.toFixed(1) + " Billion Real GDP";
      if (selectedMetric === "housing") valFormatted = "House Price Index: " + val.toFixed(0);

      tooltip.innerHTML = `
        <div class="tooltip-year">${d.year}</div>
        <div class="tooltip-gov"><i class="fa-solid fa-user-tie"></i> Admin: ${d.governor}</div>
        <div class="tooltip-value" style="color: var(--color-${selectedMetric === 'unemployment' ? 'cyan' : selectedMetric === 'gdp' ? 'gold' : 'crimson'}); font-weight:700; margin-top:4px;">${valFormatted}</div>
      `;
      tooltip.classList.remove("hidden");

      // Positioning tooltip bubble
      const rect = container.getBoundingClientRect();
      const dotX = x;
      const dotY = y;
      
      tooltip.style.left = `${dotX - 90}px`;
      tooltip.style.top = `${dotY - 110}px`;
    });

    circle.addEventListener("mouseleave", () => {
      circle.setAttribute("r", "5");
      tooltip.classList.add("hidden");
    });

    svg.appendChild(circle);
  });

  // --- 5. Draw axes lines ---
  const xAxis = document.createElementNS("http://www.w3.org/2000/svg", "line");
  xAxis.setAttribute("x1", margin.left);
  xAxis.setAttribute("y1", margin.top + chartHeight);
  xAxis.setAttribute("x2", width - margin.right);
  xAxis.setAttribute("y2", margin.top + chartHeight);
  xAxis.setAttribute("class", "axis-line");
  svg.appendChild(xAxis);

  const yAxis = document.createElementNS("http://www.w3.org/2000/svg", "line");
  yAxis.setAttribute("x1", margin.left);
  yAxis.setAttribute("y1", margin.top);
  yAxis.setAttribute("x2", margin.left);
  yAxis.setAttribute("y2", margin.top + chartHeight);
  yAxis.setAttribute("class", "axis-line");
  svg.appendChild(yAxis);
}

// Window resizing handler for dynamic SVG scaling
window.addEventListener("resize", () => {
  if (currentTab === "economy") {
    drawEconomyChart();
  }
});


// --- Initialization ---

document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  renderActiveTab();
});
