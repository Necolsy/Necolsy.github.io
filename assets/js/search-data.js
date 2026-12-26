// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Experiments, computational fluid dynamics, and AI for environmental systems, with a detour into games and human experience.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-academic-journey",
          title: "Academic Journey",
          description: "A chronological path through Israel, South Korea, and Singapore.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/journey/";
          },
        },{id: "nav-interests",
          title: "Interests",
          description: "Travel, games, and creative work beyond research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/interests/";
          },
        },{id: "news-passed-my-phd-oral-examination-at-the-national-university-of-singapore",
          title: 'Passed my PhD oral examination at the National University of Singapore.',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-published-does-building-porosity-consistently-improve-street-canyon-ventilation-a-wind-tunnel-validated-cfd-assessment-in-building-and-environment",
          title: 'Published Does building porosity consistently improve street canyon ventilation? A wind tunnel validated...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-co-instructor-at-bca-academy-for-the-certification-course-on-cfd-modelling-for-natural-ventilated-buildings-8th-run-26-27-amp-amp-30-nov-guiding-participants-through-the-cfd-software-and-answering-their-modelling-questions",
          title: 'Co-instructor at BCA Academy for the Certification Course on CFD Modelling for Natural...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-presented-impact-of-building-porosity-on-street-canyon-airflow-and-pedestrian-wind-availability-at-asim-2026-in-singapore-the-paper-is-in-the-conference-proceedings",
          title: 'Presented Impact of building porosity on street-canyon airflow and pedestrian wind availability at...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-started-a-research-internship-at-a-star-working-on-pollutant-dispersion-source-identification-and-concentration-forecasting-alongside-my-phd",
          title: 'Started a Research Internship at A*STAR, working on pollutant dispersion, source identification, and...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-our-preprint-does-building-porosity-consistently-improve-street-canyon-ventilation-a-wind-tunnel-validated-cfd-assessment-is-now-available-on-ssrn",
          title: 'Our preprint, Does building porosity consistently improve street canyon ventilation? A wind tunnel...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-joined-bps5234a-cfd-applications-in-the-built-environment-at-nus-as-a-teaching-assistant-supporting-graduate-students-with-modelling-simulation-and-troubleshooting",
          title: 'Joined BPS5234A CFD Applications in the Built Environment at NUS as a Teaching...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-presented-validation-of-rans-and-les-against-wind-tunnel-measurements-for-urban-street-canyon-aerodynamics-at-indoor-air-2026-in-singapore",
          title: 'Presented Validation of RANS and LES Against Wind Tunnel Measurements for Urban Street...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-presented-aerodynamic-response-and-ventilation-enhancement-in-urban-street-canyons-through-building-porosity-at-iaqvec-2026-in-los-angeles-and-received-the-iaqvec-fellowship",
          title: 'Presented Aerodynamic response and ventilation enhancement in urban street canyons through building porosity...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-published-design-trade-offs-in-building-porosity-a-parametric-analysis-of-vertical-placement-and-geometry-for-urban-ventilation-in-the-journal-of-wind-engineering-and-industrial-aerodynamics",
          title: 'Published Design trade-offs in building porosity: A parametric analysis of vertical placement and...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-physics-informed-large-language-models-for-hvac-anomaly-detection-with-autonomous-rule-generation-was-selected-as-an-oral-contribution-at-the-neurips-2025-urbanai-workshop",
          title: 'Physics-Informed Large Language Models for HVAC Anomaly Detection with Autonomous Rule Generation was...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{id: "news-presented-the-role-of-building-porosity-in-enhancing-passive-ventilation-in-high-density-urban-street-canyons-at-cobee-2025-in-eindhoven-the-netherlands",
          title: 'Presented The role of building porosity in enhancing passive ventilation in high-density urban...',
          description: "",
          section: "News",handler: () => {
            window.location.href = "/news/";
          },
        },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/subin-lin-cv.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'Email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6E%65%63%6F%6C%73%79@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Necolsy", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/subin-lin-81710b211", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-9385-0877", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=tbNGYBQAAAAJ", "_blank");
        },
      },];
