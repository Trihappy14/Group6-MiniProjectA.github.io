// config.js (Students edit only this file)
window.SITE_CONFIG = {
  pageTitle: "Group 6 Mini Project A: Bayview and Finch SUMO Study | Student Showcase",
  homeUrl: "https://roadwayvr.com",

  hero: {
    profileImage: "assets/img/image1.jpg?v=3",

    // NEW: course code tag shown above the course project pill
    courseTag: "SMRTTECH 4SC3",

    // updated tagline text (big pill)
    tagline: "Course Project: Smart Cities and Communities",

    studentName: "Group 6: Kevin Nguyen, Tri Pham, Aaron Sohail",
    program: "B-Tech Automation Smart System",
    university: "McMaster University, Canada",
    email: "phamt39@mcmaster.ca"
  },

  disclaimer: {
    short:
      "Academic project for a university course. Educational purposes only. Not an official city analysis, consultation, or endorsement.",
    long:
      "This website presents a student academic project created for coursework. Any analyses, results, and potential improvements are simulation-based and provided for educational purposes only. They do not represent official work, endorsement, or consultation for any city or agency.",
    videoOverlaySuggestion:
      "Academic Project · Educational Use Only · Not Official City Work"
  },

  theme: {
    heroBg: "#5C0A2E",
    heroText: "#ffffff",
    pageBg: "#FAF7F5",
    accent: "#7A003C"
  },

  dividers: {
    dividerBg: "#F3ECE8",
    dividerText: "#ffffff"
  },

  footer: {
	  footerBg: "#3D0620",
	  footerText: "#F5E9EE",
	  footerBorder: "#5C0A2E",
	
	  homeLinkText: "RoadwayVR",
	
	  templateCredit:
	    "This academic showcase template was developed by RoadwayVR.",
	
	  templateCreditLinkText:
	    "Learn more at RoadwayVR.com",
	
	  templateCreditUrl:
	    "https://roadwayvr.com"
  },

  intro: {
    projectTitleLabel: "Project Title",
    projectTitle: "Digital Twin of the Bayview Avenue and Finch Avenue East Intersection Using SUMO Traffic Simulation",
    heroVideo: "assets/video/video.mp4",
    heroVideoPoster: "",
    heroVideoAlt: "Autoplay preview video (academic project)",
    videoCaption:
      "Autoplay preview (≈20 seconds): SUMO footage of the Base Scenario (100% HDV) followed by Scenario 1 (100% CAV) at Bayview Avenue and Finch Avenue East."
  },

  caseStudy: {
    title: "Introduction",

    backgroundTitle: "Background",
    backgroundBullets: [
      "Bayview Avenue and Finch Avenue East is a major intersection in North York, Toronto, near Ruddington Drive, Estelle Avenue, Tollerton Avenue, and Heathview Avenue.",
      "Both roads carry major-road traffic, so signal timing has to share green time between competing movements.",
      "Connected and autonomous vehicles (CAVs) can follow with shorter gaps and stronger braking, which may change how traffic flows.",
      "SUMO microsimulation can test these changes on a digital road network without disrupting real roads."
    ],

    problemTitle: "Problem Statement",
    problemBullets: [
      "The intersection needs a coherent digital road network and a transparent 100% HDV traffic baseline.",
      "The effect of replacing HDVs with CAVs on edge E66's speed–density relationship is uncertain.",
      "Edge E66 shows persistent congestion in the baseline, with most intervals between 27 and 61 veh/km.",
      "A signal timing change needs before-and-after evidence before it can be justified."
    ],

    objectivesTitle: "Project Objectives",
    objectivesBullets: [
      "Develop the SUMO road network and traffic model for the intersection and characterize the 100% HDV baseline.",
      "Compare edge E66's speed–density relationship in the 100% CAV scenario versus the 100% HDV baseline.",
      "Select, implement, and evaluate one intervention using before-and-after speed–density results on edge E66.",
      "Present the project's methods and findings through a web showcase."
    ]
  },

  overview: {
    title: "Methodology",
    steps: [
      {
        title: "Step 1: Study Area Selection (GIS Map)",
        text: "Select the Bayview and Finch intersection and map its surrounding major and local roads.",
        image: "assets/img/image2.jpg"
      },
      {
        title: "Step 2: HDV Baseline Scenario (SUMO)",
        text: "Build the road network in NetEdit and run a 100% HDV traffic baseline.",
        image: "assets/img/image3.jpg"
      },
      {
        title: "Step 3: 100% CAV Scenario (SUMO)",
        text: "Replace all HDVs with CAVs and compare speed–density on edge E66.",
        image: "assets/img/image4.jpg"
      },
      {
        title: "Step 4: Signal Timing Intervention (SUMO)",
        text: "Extend the green phase serving E66 from 27 s to 30 s and compare results.",
        image: "assets/img/image5.jpg"
      }
    ]
  },

  implementation: {
    title: "Methodology Steps (Demo Modules)",
    modules: [
      {
        title: "Module 1: Study Area Selection (GIS Map)",
        bullets: [
          { text: "Select the Bayview Avenue and Finch Avenue East intersection in North York, Toronto (about 43.781°N, 79.386°W)." },
          { text: "Use a GIS map to identify nearby local roads such as Ruddington Drive, Estelle Avenue, Tollerton Avenue, and Heathview Avenue." },
          { text: "Choose edge E66 on Finch Avenue East, an upstream major-road approach, as the road segment to analyze." }
        ],
        image: "assets/img/image2.jpg"
      },
      {
        title: "Module 2: HDV Baseline Scenario (SUMO)",
        bullets: [
          { text: "Trace major and local roads in NetEdit with lanes, turning lanes, and junction connections, fixing turnaround areas and middle turning lanes." },
          { text: "Add traffic demand, routes, signal phases, and speed limits at the main intersection." },
          { text: "Run a 100% HDV baseline (minGap 2.5 m, headway 1.0 s, accel 2.6 m/s², decel 4.5 m/s²) and record speed–density on edge E66." }
        ],
        image: "assets/img/image3.jpg"
      },
      {
        title: "Module 3: 100% CAV Scenario (SUMO)",
        bullets: [
          { text: "Replace the HDV vehicle type with a CAV type at a 100% share." },
          { text: "Give CAVs a shorter gap (1.5 m), shorter headway (0.6 s), and stronger acceleration (2.9 m/s²) and braking (7.5 m/s²)." },
          { text: "Keep the network, demand, routes, and signals the same, and record speed–density on edge E66." }
        ],
        image: "assets/img/image4.jpg"
      },
      {
        title: "Module 4: Signal Timing Intervention (SUMO)",
        bullets: [
          { text: "Diagnose persistent congestion on edge E66 in the HDV baseline, where many intervals exceed the critical density of 41.5 veh/km." },
          { text: "Increase the green time of the phase serving E66 from 27 s to 30 s, a low-cost change that needs no construction." },
          { text: "Keep all other phases, demand, routes, and the 100% HDV fleet unchanged and compare before-and-after speed–density." }
        ],
        image: "assets/img/image5.jpg"
      }
    ]
  },

  results: {
    title: "Results & Potential Improvements",
    subtitle:
      "Speed–density results on edge E66 for the Base Scenario (100% HDV) and Scenario 1 (100% CAV), fitted with the Greenshields model v = vf(1 − k/kj). Results are for educational purposes only.",

    charts: {
      left: {
        title: "Base Scenario — 100% HDV: Speed vs. Density on Edge E66",
        src: "assets/img/image6.jpg",
        alt: "Base scenario speed–density plot with Greenshields fit for 100% HDV on edge E66"
      },
      right: {
        title: "Scenario 1 — 100% CAV: Speed vs. Density on Edge E66",
        src: "assets/img/image7.jpg",
        alt: "Scenario 1 speed–density plot with Greenshields fit for 100% CAV on edge E66"
      }
    },

    discussionTitle: "Discussion",
    discussionBullets: [
      "Base Scenario (100% HDV): free-flow speed 8.0 m/s, jam density 83 veh/km, R² = 0.904, from 37 observations.",
      "Scenario 1 (100% CAV): lower free-flow speed of 7.4 m/s, higher jam density of 92 veh/km, R² = 0.914.",
      "At 20 veh/km HDV is slightly faster (6.07 vs 5.79 m/s); at 50 veh/km CAV is slightly faster (3.38 vs 3.18 m/s), so CAV benefits appear only at higher densities.",
      "Intervention (27 s → 30 s green): free-flow speed rose from 8 to 10 m/s, jam density fell to 74 veh/km, and fitted capacity rose about 11% (598 to 666 veh/h).",
      "However, most observations stayed at 2.5–5.5 m/s, R² fell to 0.748, and one high-speed point drove the fit, so the improvement is not confirmed.",
      "Limitations: one run per scenario, no field calibration, and jam densities are extrapolated beyond the observed data.",
      "Improvement: repeat runs with several green extensions and measure queue length, delay, and throughput before recommending the change."
    ]
  },

  team: {
    title: "Team & Acknowledgments",
    subtitle:
      "This section clarifies academic context, roles, tools, and sources. Clear attribution improves credibility and shows ethical data handling.",

    members: [
      { name: "Kevin Nguyen", role: "Study Area Selection (GIS Map, Edge E66) + HDV Baseline Simulation + Results Analysis (Greenshields Fits) + Report Writing + SUMO Video Recording and Editing" },
      { name: "Tri Pham", role: "SUMO Road Network Development (NetEdit) + Traffic Demand and Signal Configuration + 100% CAV Scenario Setup and Simulation + Report Writing + Website Development and Publishing" },
      { name: "Aaron Sohail", role: "SUMO Road Network Development (NetEdit) + Traffic Demand and Signal Configuration + Signal Timing Intervention Design and Implementation + Report Writing + SUMO Video Recording and Editing" }
    ],

    acknowledgments: [
      "Course: SMRTTECH 4SC3 Smart Cities and Communities",
      "Institution: McMaster University, W Booth School of Engineering Practice and Technology",
      "Instructor: Ahmad Mohammadi",
      "Tools: SUMO and NetEdit (Eclipse SUMO), GIS map for study-area selection",
      "Sources: López et al. (2018) on SUMO; FHWA (2008) Traffic Signal Timing Manual; Eclipse SUMO edge-based output documentation",
      "Results are from SUMO simulation only and are not field-calibrated"
    ],

    repoLabel: "Project Repository",
    repoUrl: "https://github.com/Trihappy14/Group6-MiniProjectA.github.io"
  }
};
