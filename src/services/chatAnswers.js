// The chatbot's answers. Everything here comes from Lance's resume and bio.
// Topics are checked in order, so specific questions come before broad ones.
// "more" names the topic to show if the visitor replies "tell me more".

const EMAIL = "LSUHEBERT@gmail.com";
const RESUME = "https://www.lance-hebert.com/Lance-Hebert-Resume.pdf";
const askLance = (subject) =>
  `I don't have information about ${subject}, so it's best to ask Lance directly at ${EMAIL}.`;

export const TOPICS = [
  // About the chatbot
  {
    id: "bot",
    pattern: /\b(are you|r u)\b.*\b(real|human|person|ai|bot|robot|chat ?gpt|lance)\b|\b(who|what) are you\b|\byour name\b|\bchad ?gpt\b|\bhow (do|does) (you|this|the) .*work\b|\bwho (made|built|created) (you|this)\b/,
    answer:
      "I'm ChadGPT, a chatbot Lance built for this site. I answer from a set of prepared answers about his background, so I can't cover everything, but I won't make things up.\n\nTry asking about his experience, skills, projects, or education.",
  },
  {
    id: "site",
    pattern: /\b(this|the|your|his) (web ?site|site|page)\b/,
    answer:
      "Lance built this site with React and Material UI, and it's hosted on Netlify. The code is on GitHub: https://github.com/LanceHebert/portfolio-site",
  },

  // Things only Lance can answer
  {
    id: "salary",
    pattern: /\b(salary|salaries|pay|paid|compensation|hourly|rates?|how much does (he|lance))\b/,
    answer: askLance("pay or rates"),
  },
  {
    id: "workAuthorization",
    pattern: /\b(visa|sponsorship|sponsor|citizen\w*|work authorization|authorized to work|green card|clearance)\b/,
    answer: askLance("work authorization"),
  },
  {
    id: "availability",
    pattern: /\b(available|availability|start date|notice period|looking for (a |an |new )*(job|work|role|position|opportunit\w*)|open to|job (hunting|search\w*)|when can (he|lance) start|freelanc\w*|contract work|part[- ]time|full[- ]time|interview)\b/,
    answer: `Lance currently works at AlayaCare. To talk about a role, project, or timing, it's best to reach out directly at ${EMAIL} or linkedin.com/in/Lance-Hebert.`,
  },
  {
    id: "relocation",
    pattern: /\b(relocat\w*|move to|willing to (move|travel)|travel|commute|hybrid|on-?site|in[- ]office)\b/,
    answer: `Lance is based in Minneapolis, MN, and works remotely. For questions about relocating, travel, or on-site work, it's best to ask at ${EMAIL}.`,
  },
  {
    id: "references",
    pattern: /\b(references?|recommendations?|testimonials?)\b/,
    answer: `For references, contact Lance at ${EMAIL}. You can also see his LinkedIn profile: https://www.linkedin.com/in/lance-hebert/`,
  },
  {
    id: "personal",
    pattern: /\b(how old|age|birthday|married|single|girlfriend|boyfriend|wife|husband|partner|kids|children|family|religio\w*|politic\w*|ethnic\w*|race|gender|pronouns?|disabilit\w*|home address)\b/,
    answer:
      "I only cover Lance's professional background. I can tell you about his experience, skills, projects, education, or hobbies.",
  },
  {
    id: "weakness",
    pattern: /\b(weakness\w*|improve on|worst|flaws?|fail(ed|ures?)?|fired|laid off|gap|why did (he|lance) leave(?! (physical therapy|pt|healthcare)))\b/,
    answer: `That's a better question for Lance directly: ${EMAIL}. I can tell you about his experience, strengths, and results.`,
  },

  {
    id: "goals",
    pattern: /\b(goals?|do next|next (step|move|role)|future|plans for|(5|five) years|dream job|ideal (job|role))\b/,
    answer: `Lance likes work that connects care teams and technology. For his plans and goals, it's best to ask at ${EMAIL}.`,
    more: "fit",
  },
  {
    id: "license",
    pattern: /\b(licen[sc]\w*|still (a )?(practic\w*|treat\w*))\b/,
    answer: `Lance holds a Doctor of Physical Therapy and practiced from 2015 to 2020. I don't have information about his current license status, so ask at ${EMAIL}.`,
    more: "clinical",
  },
  {
    id: "clients",
    pattern: /\b(clients?|customers?|industr(y|ies)|sectors?)\b/,
    answer:
      "At AlayaCare, Lance works with US home care agencies. At VOGLIO Marketing he served enterprise clients, including healthcare insurers with $700M+ in annual revenue.",
    more: "experience",
  },

  // Fit for a role
  {
    id: "epic",
    pattern: /\b(epic|cerner|oracle health|meditech|athena\w*|ehrs?|emrs?|electronic (health|medical) records?)\b/,
    answer: `I don't have any information about Lance working with Epic or other hospital record systems. His closest experience is configuring AlayaCare's home care platform, including clinical forms and workflows, plus his own clinical documentation as a physical therapist.\n\nFor specifics, ask Lance at ${EMAIL}.`,
    more: "alayacare",
  },
  {
    id: "fit",
    pattern: /\b(analysts?|good fit|right fit|fit for|hire|hiring|qualif\w*|strengths?|stand out|unique|different|best at|value|why lance|why should|what .*good at|recommend|informatics|consultant|product manager|project manager|business analyst)\b/,
    answer:
      "Lance has worked on both sides of healthcare technology, as a clinician and as the person setting up the systems:\n\n- Clinical: Doctor of Physical Therapy with five years of patient care\n- Systems: Configures workflows, forms, and payroll exports for home care agencies\n- Requirements: Turns care teams' needs into system requirements\n- Data: Validated migration data with SQL and JSON\n- Training: Creates training materials and documentation",
    more: "achievements",
  },
  {
    id: "careerChange",
    pattern: /\b(career (change|switch|pivot)|pandemic|pivot\w*|transition\w*|switch\w*|why (did )?(he|lance) (leave|left|stop\w*|quit|change\w*)|(leave|left|quit) (physical therapy|pt|healthcare)|from (physical therapy|pt|healthcare) to|(get|got) into (tech|software|coding|web development)|(his|lance's) story|become a (developer|programmer))\b/,
    answer:
      'Lance practiced physical therapy for five years before what he calls the "Pandemic Pivot" took him into software. He completed Flatiron School\'s software engineering program in 2022, worked as a web developer, and now combines both backgrounds in health tech at AlayaCare.',
    more: "experience",
  },
  {
    id: "achievements",
    pattern: /^(?!.*project).*\b(achiev\w*|accomplish\w*|results?|impact|proud\w*|success\w*|awards?|metrics|wins)\b/,
    answer:
      "Some of Lance's results:\n\n- Raised WCAG 2.1 AA accessibility conformance from about 45% to over 90% at VOGLIO Marketing\n- Improved Google PageSpeed scores by 40 points\n- Mentored and onboarded 2 developers\n- Published a Chrome extension with 6,000+ impressions\n- Completed clinical documentation within 24 hours of each visit as a physical therapist",
    more: "experience",
  },

  // Individual jobs and projects
  {
    id: "alayacare",
    pattern: /\b(alaya ?care|current(ly)? (job|role|position|work\w*|employer|company)|(job|role|work|working|do) (right )?now|does (he|lance) do(?! (for fun|outside|in his|on (the )?weekends))|day[- ]to[- ]day|implementation\w*|go-?live|home care (software|platform))\b/,
    answer:
      "Lance is a Senior Implementation Specialist at AlayaCare (Mar 2026 - Present), working remotely. He:\n\n- Configures the home care platform for US agencies, including workflows, clinical and operational forms, and payroll exports\n- Leads implementations from discovery through go-live\n- Works with product, support, and engineering teams to resolve configuration and data issues\n- Creates training materials and documentation",
    more: "voglio",
  },
  {
    id: "voglio",
    pattern: /\b(voglio|marketing|web developer|previous (job|role|company|employer)|last (job|role)|before alaya ?care)\b/,
    answer:
      "Lance worked at VOGLIO Marketing from Aug 2022 to Jul 2025, first as a Web Developer, then as an Implementation and Workflow Configuration Specialist (Web Developer II). He:\n\n- Configured CMS workflows, data models, and validation rules in Contentful\n- Validated migration data with SQL and JSON\n- Turned client needs into technical requirements and user stories\n- Raised accessibility conformance from about 45% to over 90%\n- Served enterprise clients, including healthcare insurers with $700M+ in annual revenue",
    more: "clinical",
  },
  {
    id: "adSkipper",
    pattern: /\b(giga|ad[- ]?skip\w*|youtube|chrome|browser extension|extension)\b/,
    answer:
      "Giga-Speed YouTube Ad Skipper is a Chrome extension that speeds up ads to 15x and adds playback speed control with the Alt key. Lance built it with JavaScript and the Chrome Extensions API.\n\nCode: https://github.com/LanceHebert/Giga-Speed-ad-Skipper",
    more: "projects",
  },
  {
    id: "painPoint",
    pattern: /\b(pain ?point|exercise app|injury prevention)\b/,
    answer:
      "Pain Point lets people pick a physical therapy exercise plan and stores their results. It uses Ruby, PostgreSQL, and React, with charts and embedded exercise videos.\n\nCode: https://github.com/LanceHebert/pain_point\nDemo: https://www.loom.com/share/f97df21b1b2043d1a31ca52334706479",
    more: "projects",
  },
  {
    id: "duelist",
    pattern: /\b(duelist|dungeons|dragons|d&d|dnd|character (builder|creator|creation))\b/,
    answer:
      "Duelist is a Dungeons and Dragons-inspired character builder with user accounts and randomized starting gear. Lance built it with React and Ruby on Rails.\n\nCode: https://github.com/LanceHebert/phase-4-project-react-rails-api\nDemo: https://www.loom.com/share/c81c57ec61d54378a2e0977e3b1d8a62",
    more: "projects",
  },
  {
    id: "poddr",
    pattern: /\b(poddr|podcasts?|spotify)\b/,
    answer:
      "Poddr is a podcast recommendation app. It uses the Spotify API to search podcasts and lets people save the ones they like.\n\nCode: https://github.com/LanceHebert/Podcast-Recommender-Project-2\nDemo: https://www.loom.com/share/12a522060170467a842d5dc5d4b38881",
    more: "projects",
  },

  // Specific skills
  {
    id: "unlistedSkill",
    pattern: /\b(python|java|php|swift|kotlin|golang|rust|typescript|angular|vue|tableau|power ?bi|looker|salesforce|servicenow|sap|sas|hl7|fhir|icd-?10|azure|docker|kubernetes|snowflake|mongodb|figma|scrum master|pmp)\b|c\+\+|c#|\.net\b/,
    answer: `That isn't listed on Lance's resume, so I can't say. What is listed: SQL, REST APIs, Postman, CSV and JSON, JavaScript, Ruby on Rails, HTML/CSS, Contentful, Jira, Confluence, Asana, Excel, and Git.\n\nTo ask about something specific, email ${EMAIL}.`,
    more: "skills",
  },
  {
    id: "data",
    pattern: /\b(sql|databases?|postgres\w*|sqlite|data|json|csv|migrations?|reports?|reporting|excel|spreadsheets?)\b/,
    answer:
      "Lance uses SQL, JSON, CSV, and Excel to check that data is right before people rely on it. At VOGLIO Marketing he validated migration data so reports matched the source systems, and his skills include data mapping and validation. He has also built apps on PostgreSQL and SQLite.",
    more: "skills",
  },
  {
    id: "accessibility",
    pattern: /\b(accessib\w*|wcag|a11y|ada|screen readers?)\b/,
    answer:
      "Accessibility is one of Lance's specialties. At VOGLIO Marketing he audited and fixed older code, raising WCAG 2.1 AA conformance from about 45% to over 90% across top client sites.",
    more: "voglio",
  },
  {
    id: "performance",
    pattern: /\b(page ?speed|lighthouse|site speed|web performance|optimi[sz]\w*)\b/,
    answer:
      "Lance improved Google PageSpeed scores by 40 points at VOGLIO Marketing, using techniques such as deferred loading, image compression, and critical CSS.",
    more: "voglio",
  },
  {
    id: "requirements",
    pattern: /\b(requirements?|user stor(y|ies)|stakeholders?|workflows?|uat|user acceptance|testing|configur\w*|discovery|process(es)?)\b/,
    answer:
      "This is a big part of Lance's work. He gathers requirements from care teams and clients, turns them into system configuration and user stories, and tests the result before go-live. At AlayaCare that covers workflows, clinical and operational forms, payroll exports, and system settings.",
    more: "alayacare",
  },
  {
    id: "training",
    pattern: /\b(train(s|ed|ing|er)?|teach\w*|mentor\w*|onboard\w*|documentation|user adoption)\b/,
    answer:
      "Lance creates training materials and documentation that help people adopt new systems at AlayaCare. At VOGLIO Marketing he mentored and onboarded 2 developers, and as a physical therapist he supervised physical therapist assistants.",
    more: "alayacare",
  },
  {
    id: "teamwork",
    pattern: /\b(team ?work|teams?|collaborat\w*|communicat\w*|leader(ship)?|leads?|led|manage[ds]?|managing|management|soft skills|people skills|(to )?work with (others|people)|like to work with|agile|scrum)\b/,
    answer:
      "Lance leads customer implementations and works with product, support, and engineering teams at AlayaCare. Before that he worked with engineers, designers, and stakeholders from planning through launch and mentored 2 developers. As a clinician he coordinated care with physicians and supervised assistants. He also holds a Google Project Management Certificate.",
    more: "alayacare",
  },
  {
    id: "coding",
    pattern: /\b(cod(e|es|ing|er)|program(s|ming|mer)?|javascript|js|react|ruby|rails|html|css|front[- ]?end|back[- ]?end|full[- ]?stack|apis?|postman|contentful|cms|git|developer|software engineer\w*|languages?|frameworks?|stack|aws|s3|cloud\w*|netlify|heroku|railway|hosting)\b/,
    answer:
      "Lance's technical skills include:\n\n- Languages: JavaScript, Ruby, SQL, HTML/CSS\n- Frameworks: React, Ruby on Rails, Bootstrap\n- APIs and content: REST APIs, Postman, Contentful\n- Databases: PostgreSQL, SQLite\n- Hosting: Netlify, Heroku, Railway, AWS S3, and CloudFront\n- Workflow: Git\n\nCode: https://github.com/LanceHebert",
    more: "projects",
  },
  {
    id: "ai",
    pattern: /\b(ai|artificial intelligence|machine learning|llms?|openai|gpt)\b/,
    answer:
      "Lance enjoys experimenting with AI projects. He built this chatbot with a React front end and a Node.js server connected to OpenAI, including spending limits. It now runs on prepared answers instead.",
    more: "projects",
  },
  {
    id: "compliance",
    pattern: /\b(hipaa|privacy|compliance|pdgm|medicare|plans? of care|payers?|payroll|billing|revenue cycle)\b/,
    answer:
      "Lance's healthcare knowledge includes home health operations, PDGM, plans of care, clinical documentation, patient outcomes reporting, and HIPAA. He applied PDGM to care planning as a physical therapist, and he now sets up payroll exports and clinical forms at AlayaCare.",
    more: "clinical",
  },

  // Broad topics
  {
    id: "years",
    pattern: /\b(how (many years|long)|years of)\b/,
    answer:
      "Lance has five years of clinical practice as a physical therapist (2015 - 2020), plus nearly four years in software implementation and web development since 2022.",
    more: "experience",
  },
  {
    id: "resume",
    broad: true,
    pattern: /\b(resume|cv|curriculum vitae)\b/,
    answer: `You can view Lance's resume here: ${RESUME}`,
    more: "experience",
  },
  {
    id: "contact",
    broad: true,
    pattern: /\b(contact|e-?mail|phone|call (him|lance|you)|text (him|lance|you)|reach|connect|get in touch|talk to|speak (to|with)|message (him|lance)|linkedin|github|medium|social\w*)\b/,
    answer: `You can connect with Lance through:\n\n- Email: ${EMAIL}\n- Phone: 281-703-1477\n- LinkedIn: https://www.linkedin.com/in/lance-hebert/\n- GitHub: https://github.com/LanceHebert\n- Medium: https://medium.com/@LanceHebert`,
  },
  {
    id: "projects",
    broad: true,
    pattern: /\b(projects?|portfolio|apps?|built|build|created|made|side work)\b/,
    answer:
      "Lance's projects:\n\n- Giga-Speed YouTube Ad Skipper: Chrome extension that speeds up ads\n- Pain Point: physical therapy exercise plans with results tracking (React, Ruby)\n- Duelist: character builder with randomized gear (React, Rails)\n- Poddr: podcast recommendations using the Spotify API\n- This chatbot\n\nAsk about any of them by name for details.",
    more: "painPoint",
  },
  {
    id: "education",
    broad: true,
    pattern: /\b(educat\w*|degrees?|school\w*|college|university|utmb|stud(y|ied|ies)|graduat\w*|major\w*|certif\w*|credentials?|boot ?camp|flatiron|doctorate|dpt|google (project|cert\w*)|courses?)\b/,
    answer:
      "Lance's education and certifications:\n\n- Doctor of Physical Therapy, University of Texas Medical Branch (2015)\n- Software Engineering Program, Flatiron School (2022)\n- Google Project Management Certificate (2025)",
    more: "clinical",
  },
  {
    id: "clinical",
    broad: true,
    pattern: /\b(physical therap\w*|therap(y|ist)|pt|clinic\w*|patients?|home health|health ?care|medical|hospital|doctor|nurs\w*)\b/,
    answer:
      "Lance is a Doctor of Physical Therapy who treated patients from 2015 to 2020, including at Assured Home Healthcare and Signature Healthcare at Home. He:\n\n- Managed a home health caseload end to end\n- Completed documentation within 24 hours of each visit\n- Supervised physical therapist assistants\n- Tracked patient outcomes to justify care to payers and physicians\n- Coordinated with physicians and other clinicians",
    more: "careerChange",
  },
  {
    id: "interests",
    broad: true,
    pattern: /\b(interests?|hobb(y|ies)|passion\w*|for fun|free time|spare time|outside( of)? work|hockey|sports?|gam(e|es|er|ing)|gym|crypto\w*|web3|blockchain|enjoys?|likes? to do)\b/,
    answer:
      "Off-hours, Lance plays ice hockey, experiments with AI projects, works out, and plays PC games. He's also interested in augmented reality, health hacking, and Web3.",
  },
  {
    id: "location",
    broad: true,
    pattern: /\b(located|location|based|lives?|living|where .*\bfrom|where is (he|lance)|where('s| is) lance|city|state|time ?zone|minne\w*|remote(ly)?)\b/,
    answer:
      "Lance is based in Minneapolis, MN (Central Time), and works remotely. He previously worked in the Seattle area and in Texas.",
  },
  {
    id: "skills",
    broad: true,
    pattern: /\b(skills?|skilled|technolog\w*|technical|tech|tools?|software|expert\w*|speciali[sz]\w*|jira|confluence|asana|know(s|ledge)?|capab\w*|abilit\w*)\b/,
    answer:
      "Lance's core skills:\n\n- Healthcare: Home health operations, PDGM, plans of care, clinical documentation, HIPAA\n- Systems: Workflow and forms configuration, requirements gathering, UAT, data mapping and validation, user training\n- Technical: SQL, REST APIs, Postman, JavaScript, Ruby on Rails, React, HTML/CSS, Contentful, WCAG 2.1 accessibility\n- Tools: Jira, Confluence, Asana, Excel, Google Workspace, Git",
    more: "coding",
  },
  {
    id: "experience",
    broad: true,
    pattern: /\b(experience\w*|work(s|ed|ing)?|jobs?|career|roles?|positions?|background|history|employ\w*|compan(y|ies)|title|professional\w*)\b/,
    answer:
      "Lance's experience:\n\n- AlayaCare (Mar 2026 - Present): Senior Implementation Specialist, setting up home care software for US agencies\n- VOGLIO Marketing (Aug 2022 - Jul 2025): Web Developer, then Implementation and Workflow Configuration Specialist\n- Physical Therapist (2015 - 2020): Multiple providers in WA and TX, including home health\n\nAsk about any of these for details.",
    more: "alayacare",
  },
  {
    id: "about",
    pattern: /\b(who('s| is)|about) (lance|him|he|you|yourself)\b|\b(summary|summar\w*|overview|bio|introduc\w*|elevator pitch)\b/,
    answer:
      "Lance Hebert is a healthcare technology professional in Minneapolis with a Doctor of Physical Therapy and a software development background. After five years treating patients he moved into software, and he now sets up home care systems at AlayaCare.",
    more: "experience",
  },

  // Small talk
  {
    id: "thanks",
    pattern: /\b(thanks?|thank you|thx|awesome|great|cool|nice|perfect|helpful)\b/,
    answer: `You're welcome! If you'd like to talk with Lance, email ${EMAIL}.`,
  },
  {
    id: "bye",
    pattern: /\b(bye|goodbye|see (you|ya)|later)\b/,
    answer: "Thanks for stopping by!",
  },
  {
    id: "greeting",
    pattern: /\b(hi|hello|hey|yo|howdy|sup|good (morning|afternoon|evening)|how are you|help|what can (you|i)|menu|options|start)\b/,
    answer:
      "Hi! You can ask me things like:\n\n- What does Lance do now?\n- What's his clinical background?\n- What are his technical skills?\n- What has he built?\n- Is he a good fit for an analyst role?\n- How can I contact him?",
  },
];

export const NOT_COVERED = `I don't have an answer for that one. I can help with Lance's experience, skills, projects, education, clinical background, hobbies, or contact details.\n\nFor anything else, email ${EMAIL}.`;

const MORE = /^(yes|yeah|yep|sure|ok(ay)?|please|more|go on|continue|and|elaborate|(can you |please )?(tell me|say|explain|give me)( a bit| a little)? more( details?)?|more (details?|info\w*))( please)?$/;

// Common words people misspell
const SPELLINGS =
  "experience skills projects education contact resume technical certification background accessibility healthcare physical therapist therapy clinical hobbies interests location available salary weakness strengths implementation requirements documentation university degree languages analyst alayacare".split(
    " "
  );

function isNear(a, b) {
  const limit = b.length > 7 ? 2 : 1;
  if (Math.abs(a.length - b.length) > limit) return false;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    row = next;
  }
  return row[b.length] <= limit;
}

const fixSpelling = (text) =>
  text.replace(/[a-z]{5,}/g, (word) =>
    SPELLINGS.find((known) => isNear(word, known)) || word
  );

const matchTopics = (text) => TOPICS.filter(({ pattern }) => pattern.test(text));

// Returns the matching topics: usually one, or two for "skills and education"
export function findTopics(message, lastTopic) {
  const text = String(message || "")
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\br\u00e9sum\u00e9\b|r\u00e9sum\u00e9/g, "resume")
    .trim();

  if (MORE.test(text.replace(/[^a-z ]/g, "").trim())) {
    const next = lastTopic && TOPICS.find(({ id }) => id === lastTopic.more);
    return [next || TOPICS.find(({ id }) => id === "greeting")];
  }

  let matches = matchTopics(text);
  if (!matches.length) matches = matchTopics(fixSpelling(text));
  if (matches.length > 1 && matches[0].broad && /\band\b|&|,/.test(text)) {
    return matches.filter(({ broad }) => broad).slice(0, 2);
  }
  return matches.slice(0, 1);
}
