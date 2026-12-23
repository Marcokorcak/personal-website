export const github = "https://github.com/MarcoKorcak";
export const linkedin = "https://www.linkedin.com/in/marco-korcak/";
export const email = "Marcokorcak02@gmail.com";

export const work = [
  { name: "Enterprise AI ERP Assistant", field: "Enterprise operations", summary: "I built React interfaces, Python services, and database integrations for a guided item-creation workflow. Staff can review proposed changes, and role-based approvals control who can apply them.", detail: "I worked directly with staff to validate the steps in the guided workflow. I built dashboards that showed where users abandoned requests, how long approvals took, and which requests failed.", stack: "React · TypeScript · FastAPI · LangGraph · PostgreSQL" },
  { name: "AI Shopping Assistant", field: "Conversational commerce", summary: "I helped architect a shopping assistant that sales representatives use to prepare quotes and process orders through conversation.", detail: "I built components that route requests between agents and keep track of the conversation. I benchmarked those components against standalone agents to measure the time spent routing a request and how quickly the assistant responded.", stack: "LangChain · Google ADK · API integrations · Agent evaluation" },
  { name: "Product Configuration Redesign", field: "Customer experience", summary: "I reduced an 11-question product configuration flow to two steps. After an A/B test, the team rolled it out to all customers.", detail: "The redesign focused on how shoppers selected options on the product detail page. Testing the new flow against the original gave the team evidence for the rollout.", stack: "Product detail pages · A/B testing" },
  { name: "Engagement Analytics", field: "Frontend architecture", summary: "I eliminated duplicate impressions so product teams could compare customer engagement across page layouts.", detail: "I separated meaningful impressions from React re-renders, consolidated tracking across templates, and refactored the event interface to make new tracking calls easier to review.", stack: "React · Event tracking · Analytics interfaces" },
  { name: "Internal Developer Tools", field: "Developer experience", summary: "I built a browser extension that helps engineering and QA teams inspect components and validate changes.", detail: "The extension surfaces active experiments and component context on the page being tested. Persistent preferences let teammates keep their inspection setup across visits.", stack: "Chrome extensions · APIs · Persistent state" },
];

export const employers = [
  { name: "Lowe’s Companies, Inc.", roles: [
    ["Software Engineer, Enterprise AI", "Sep 2026 – Present", "Build full-stack AI applications for enterprise operations and Pro shopping, from interface design through release validation. Raised automated test coverage to approximately 86% across critical AI and ERP workflows."],
    ["Associate Software Engineer, Enterprise AI", "Sep 2025 – Sep 2026", "Moved from product-page engineering into Enterprise AI, working on service integrations and production testing."],
    ["Associate Software Engineer, Product Detail Page", "Jun 2024 – Sep 2025", "Delivered and tested customer-facing changes on the product detail page. Resolved 100+ security vulnerabilities across nine repositories."],
    ["Front-End Web Development Intern", "May – Aug 2023", "Integrated Firebase notifications with Capacitor and tested customer-facing React features with Cypress."],
  ] },
  { name: "City University of New York, College of Staten Island", roles: [["Computer Lab Assistant", "Sep 2022 – Jun 2024", ""]] },
  { name: "Hawkeye MedTech", roles: [["Web Development Intern", "Jun – Sep 2022", "Integrated Garmin smartwatch data into user profiles and improved cross-device compatibility."]] },
];

export const skills = [
  ["Frontend", "React, TypeScript, JavaScript, HTML, CSS"],
  ["Backend", "Python, FastAPI, Node.js, Express.js, Java, C++, REST APIs"],
  ["Applied AI", "LangGraph, LangChain, Google ADK, LLM agents, DistilBERT, TF-IDF"],
  ["Data & messaging", "PostgreSQL, MySQL, MongoDB, Redis, Kafka, BigQuery"],
  ["Observability", "Arize session tracing, Elasticsearch logs"],
  ["Cloud, DevOps & testing", "GCP, Docker, Jenkins, Git, Nginx, Cypress, Jest, JUnit, k6, Snyk"],
];

export const projects = [
  {
    name: "Pac-Man Remastered",
    stack: "Java · JavaFX · Object serialization",
    body: "I worked with a team on a desktop maze game. A text grid tracks the board, each ghost follows a randomized route, and players can save a game and pick up where they left off.",
    url: github + "/PacMan-Remastered",
    link: "View source",
    recording: "/images/pacman-gameplay.mp4",
    image: "/images/pacman-remastered.png",
  },
  { name: "FloodNet", stack: "Firebase Realtime Database · Retool", body: "I used Firebase Realtime Database and Retool to turn flood sensor readings into visualizations for monitoring and comparing water levels over time.", url: "https://www.floodnet.nyc/", link: "About FloodNet" },
  { name: "Cybersecurity coursework", stack: "Web security · Networking", body: "I documented how browsers handle cross-site interactions and how network traffic behaves in controlled coursework labs." },
];