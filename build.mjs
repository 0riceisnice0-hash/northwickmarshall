import { mkdir, rm, writeFile, cp } from 'node:fs/promises';

const out = new URL('./dist/', import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL('./assets/', import.meta.url), new URL('assets/', out), { recursive: true });
const site = 'https://northwickmarshall.com/';
const urlFor = path => new URL(path === 'index.html' ? '' : path, site).href;
const webImage = file => 'assets/web/' + file.split('/').pop().split('.')[0] + '.webp';
const phoneDisplay = '07879 650669';
const phoneInternational = '+447879650669';
const homeIntroduction = 'We specialise in enabling businesses to deliver key projects on time and on budget. Using years of experience with large blue-chip companies, we act as the perfect plug in to your business helping you navigate IT Change & Transformation.';
const introduction = "We're here to help with everything from health checks, strategic roadmaps and long-term partnerships, supporting small and medium-sized business owners to move their business forward.";
const companyParagraphs = [
  "We're here to help and support our clients to achieve a positive outcome, gaining their trust through developing step by step plans and working alongside them to hit their targets. We've been around for 12 years, and even during that time, the things that matter to our customers have changed. We want to make an impact every time we engage and bring our experience to bear on whatever business problem is presented.",
  "The clients we've worked with are some of the most well known, blue chip organisations across Financial Services and Banking, Automotive, Telecoms, Travel and Tourism, and Retail.",
];
const companyCopy = () => companyParagraphs.map(text => `<p>${text}</p>`).join('');
const people = [
  {
    role: 'Business analysis & project delivery', name: 'Ben Thompson', slug: 'ben-thompson', image: 'people/ben.png', width: 780, height: 1080,
    paragraphs: [
      'Ben Thompson is an experienced Business Analyst and Project Manager with over two decades of experience delivering change across the automotive, financial services, travel, and retail sectors.',
      'A Principal Business Analyst for more than 20 years and the owner of Northwick Marshall Consulting since 2015, he has led more than 40 successfully delivered projects and initiatives for clients including Mercedes-Benz, Volkswagen Financial Services, Weatherbys Private Bank, ParcelForce Worldwide, Barclaycard Corporate, and Premier Inn.',
      'Ben has experience in delivering strategic business analysis and design, IT consulting, and change management. Focussed on value through revenue generation or cost savings, he takes a top-down approach and works at all levels within his clients’ organisations. Ben is dedicated to a thorough and rigorous process, ensuring positive outcomes.',
    ],
  },
  {
    role: 'Learning & development', name: 'Rebecca Wood', slug: 'rebecca-wood', image: 'people/rebecca.jpg', width: 391, height: 521,
    paragraphs: [
      'Rebecca Wood is a dynamic and results-driven learning and development consultant with a proven track record of leading transformational programmes across the UK and internationally. With deep expertise spanning multiple sectors, from housing and local government to automotive, finance, retail, and aviation, Rebecca has partnered with some of the world’s most respected organisations, including Clarion Housing, Orbit Housing, Vodafone, Unilever, Jaguar Land Rover, Mercedes-Benz, Royal Bank of Scotland, Network Rail, and South African Airways.',
      'As a specialist in behavioural change and performance coaching, Rebecca empowers individuals and teams to unlock their full potential and drive meaningful impact. Her strategic approach blends insight with action, helping organisations shift culture, strengthen leadership, and elevate performance.',
    ],
  },
  {
    role: 'Organisational development', name: 'Cate Hutchins-Emery', slug: 'cate-hutchins-emery', image: 'people/cate.jpg', width: 1158, height: 1544,
    paragraphs: [
      'Cate Hutchins-Emery brings over 25 years of experience in key roles spanning organisational and community development in the UK, Ireland and India. She has worked extensively across the charity, education, and business sectors and holds professional qualifications in mediation and business analysis.',
      'Cate excels in managing complex processes and workflows, collaborating with teams to cultivate a positive and productive culture. Her passion is empowering individuals to achieve their full potential through training, mentorship, and nurturing a supportive organisational environment.',
    ],
  },
  {
    role: 'Web & Software Developer', name: 'Zachery Bartley', slug: 'zachery-bartley', image: 'people/zachery.png', width: 592, height: 866,
    paragraphs: [
      'Zac Bartley leads website production for Northwick Marshall. He has built 38 websites and manages projects from the initial brief through design, development and launch. He is used to working to tight deadlines and takes care to test each site before it goes live.',
      'Zac specialises in search engine optimisation (SEO), helping businesses build their visibility on Google and turn more visits into enquiries. He focuses on how sites are structured, how quickly they load and how easily customers can find what they need.',
      'He also develops CRMs and custom business software. He works with clients to understand their day-to-day processes and builds tools around the work their teams need to do.',
    ],
  },
];
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const link = (href, label, style = 'text-link') => `<a class="${style}" href="${href}"><span>${label}</span>${arrow}</a>`;
const photo = (file, alt, eager = false) => `<img src="${webImage(file)}" alt="${alt}" width="1600" height="1067" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;

const services = [
  { slug: 'diagnose', name: 'Diagnose', summary: 'A comprehensive business health audit identifying operational gaps and growth goals.', description: 'We provide detailed business assessments to uncover bottlenecks. Deliverables include a SWOT analysis, financial health check, and a feasibility report. Structured as a fixed-fee diagnostic package, this offers small and medium-sized business owners total clarity on their current standing.', image: 'assessment.jpg', alt: 'Reviewing financial documents with a calculator', heading: 'Clarity on where you stand', included: 'An introduction to our services with a sample of the deliverables we are confident will help move your business forward.',
    sections: [
      { title: 'Business assessment', text: 'An overall view of the business including sales, marketing, finances, operations, people and risks, and a rundown of customer feedback and opportunities. Presenting a short- and longer-term view, we help put an action plan together to take you to the next level.' },
      { title: 'SWOT analysis', text: 'A review of the business through the lenses of strengths, weaknesses, opportunities and threats. This gives the business a view of what is going well and where to improve, both internally and externally, creating a framework of options to move forward.' },
      { title: 'Financial health check', text: 'A deeper dive into the financial health of the business, looking at revenue and profit trends, margins, cash flow, pricing, overheads, break-even and debt levels. We review the key financial metrics and risks, and look ahead to identify what could be improved or needs to be corrected.' },
      { title: 'Feasibility report', text: 'This focuses on a specific opportunity and reviews the scope or idea, the potential size of the opportunity, possible outcomes, a likely entry strategy and an outline business process. We consider the commercial, operational, legal, technical and financial feasibility before making a recommendation.' },
    ],
  },
  {
    slug: 'design-deliver',
    name: 'Design & Deliver',
    summary: 'Building custom roadmaps and delivery frameworks for immediate tactical improvements.',
    description: 'With the foundations in place and stable, we help to deliver growth with specialised solutions including project and change management, staff training and development, or targeted technology to help our customers’ businesses move into high gear.',
    image: 'workshop.jpg',
    alt: 'A team organising ideas on a whiteboard during a planning workshop',
    heading: 'Turn direction into delivery',
    included: 'A full range of services with a joint ownership and delivery, helping to get the best out of people, process and technology.',
    sections: [
      { title: 'Your roadmap', text: 'Designing a roadmap of activities that prioritise the biggest value to the business and setting out a delivery plan to get from start to finish.' },
      { title: 'Practical frameworks', text: 'Deploying tools and techniques from project management to process re-engineering, and leadership coaching to training and development plans, to drive the business to the next level of success.' },
      { title: 'Delivery approach', text: 'With monthly coaching, project reporting and oversight, and regular updates on staff progress, we make sure that changes made to the business are visible and embedded for maximum value.' },
      { title: 'Next steps', text: 'We can work with existing suppliers to make sure everything is aligned, from the website and social media to branding, financial reporting, legal and compliance, or any other business partner, to ensure success.' },
    ],
  },
  {
    slug: 'transform',
    name: 'Partner and Transform',
    summary: 'Embedded partnership focusing on long-term value creation and organisational evolution.',
    description: 'Building long-term partnerships to help our clients transform, launch new products and deliver projects to grow their client portfolio.',
    image: 'partnership.jpg',
    alt: 'Two colleagues in conversation across a table with an open laptop',
    heading: 'Build what comes next',
    sections: [
      { title: 'Partnership', text: 'Supporting clients with expertise in a wide variety of areas, from marketing to IT, training and HR to finance and legal.' },
      { title: 'Business evaluation', text: 'Looking at opportunities to reduce costs or increase revenue, and providing detailed plans to deliver these improvements with our clients.' },
      { title: 'Long-term value', text: 'We take a long-term view, working with clients to keep their IT security up to date, help manage risk and improve performance across all their KPIs.' },
      { title: 'Next steps', text: 'Regular business reviews and check-ins to recommend new avenues for exploration and new opportunities to investigate.' },
    ],
  },
];

function brand() {
  return `<a href="./" class="brand" aria-label="Northwick Marshall home"><img src="assets/mark.svg?v=5" width="65" height="44" alt=""><span>Northwick Marshall<small>Consulting</small></span></a>`;
}
function nav(active) {
  const items = [['about', 'About'], ['services', 'Services'], ['associates', 'Associates'], ['contact', 'Contact']];
  return `<header class="header"><div class="wrap header-inner">${brand()}<button class="menu-toggle" aria-expanded="false" aria-controls="navigation">Menu <span aria-hidden="true">+</span></button><nav id="navigation" aria-label="Main navigation">${items.map(([key, label]) => `<a href="${key}.html" ${active === key ? 'aria-current="page"' : ''}>${label}</a>`).join('')}${link('contact.html', 'Contact us', 'button button-small')}</nav></div></header>`;
}
function footer(compact = false) {
  return `<footer class="footer"><div class="wrap footer-main">${brand()}<div class="footer-links"><a href="about.html">About</a><a href="services.html">Services</a><a href="associates.html">Associates</a><a href="contact.html">Contact</a></div>${compact ? '' : '<a class="footer-email" href="mailto:northwickmarshall@gmail.com">northwickmarshall@gmail.com</a>'}</div><div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} Northwick Marshall</span><span>northwickmarshall.com</span><a href="privacy.html">Privacy policy</a></div></footer>`;
}
const cta = () => `<section class="cta"><div class="wrap closing-content"><div class="closing-copy"><h2>Let’s talk about<br> your business</h2><p>A health check, a strategic roadmap or support through a wider business change. Tell us what you want to work on.</p>${link('contact.html', 'Contact us', 'button button-dark')}<p class="closing-preparation">Tell us about your current challenge, the outcome you want and any key timescales.</p></div><div class="closing-details"><h3>Contact Ben</h3><p class="closing-experience">Business analysis and project delivery, backed by over 20 years of experience.</p><a class="closing-email" href="mailto:northwickmarshall@gmail.com">northwickmarshall@gmail.com${arrow}</a><div class="closing-service-links">${services.map(service => link(`${service.slug}.html`, service.name)).join('')}</div></div></div></section>`;
const teamContact = () => `<section class="cta team-contact" aria-labelledby="team-contact-title">
    <div class="wrap closing-content">
      <div class="closing-copy">
        <h2 id="team-contact-title">Let’s talk about your business</h2>
        <p>Tell us what you’re working on, what you want to achieve and any key timescales.</p>
        ${link('contact.html', 'Contact us', 'button button-dark')}
      </div>
      <div class="closing-details">
        <h3>Contact Us</h3>
        <p class="closing-experience">Our team brings more than 45 years of combined experience across business analysis, project delivery, learning and development, and organisational change.</p>
        <a class="closing-email" href="mailto:northwickmarshall@gmail.com">northwickmarshall@gmail.com${arrow}</a>
      </div>
    </div>
  </section>`;
const office = () => `<figure class="office-image">${photo('workspace.jpg', 'Stock photograph of a bright meeting room with a long table and glass partitions')}</figure>`;

function serviceList(items = services, heading = 'h3') {
  return `<div class="service-grid">${items.map(s => `<article class="service-card"><a class="service-photo" href="${s.slug}.html" aria-label="Explore ${s.name}">${photo(s.image, s.alt)}</a><${heading}><a href="${s.slug}.html">${s.name}${arrow}</a></${heading}><p>${s.summary}</p></article>`).join('')}</div>`;
}
const approach = () => `<section class="section approach"><div class="wrap"><div class="section-top"><h2>Clear thinking<br>Practical progress</h2><p>${introduction}</p></div><div class="approach-words">${services.map(service => `<h3><a href="${service.slug}.html">${service.name}${arrow}</a></h3>`).join('')}</div></div></section>`;
const intro = (title, body = '', className = '') => `<section class="page-intro wrap ${className}"><h1>${title}</h1>${body ? `<p>${body}</p>` : ''}</section>`;

const support = () => `<section class="support-section" data-stack-panel><div class="wrap">
  <div class="support-intro"><h2>From business health checks<br> to business transformation</h2><p>A focussed diagnostic, a practical delivery plan or an ongoing partnership.</p></div>
  <div class="support-layout"><div class="support-image">${photo('project-team.jpg', 'A project team working together around a shared table')}</div>
    <div class="support-services">${services.map(service => `<article class="support-service"><h3><a href="${service.slug}.html">${service.name}${arrow}</a></h3><p>${service.summary}</p></article>`).join('')}</div>
  </div>
</div></section>`;

const pages = {};
pages['index.html'] = {
  title: 'Consultancy for small and medium businesses', active: '',
  content: `<section class="home-hero" data-stack-panel aria-labelledby="hero-title">
    <div class="hero-backdrop" aria-hidden="true"><img src="assets/web/london-dusk.webp" srcset="assets/web/london-mobile.webp 828w, assets/web/london-dusk.webp 1800w" sizes="100vw" alt="" width="1800" height="2400" fetchpriority="high"></div>
    <div class="wrap hero-composition"><div class="hero-copy"><h1 id="hero-title">Consultancy for<br> <span class="accent">small and medium<br> businesses</span></h1><p>${homeIntroduction}</p>${link('contact.html', 'Contact us', 'button')}</div></div>
  </section>
  <div class="home-content">${support()}<div class="panel-pause" aria-hidden="true"></div>
  <section class="section home-partnership" data-stack-panel><div class="wrap partnership-layout"><div><h2>Northwick Marshall<br> Consulting</h2>${companyCopy()}<div class="partnership-links">${link('about.html', 'About Northwick Marshall')}${link('associates.html', 'Meet our associates')}</div></div>${office()}</div></section><div class="panel-pause" aria-hidden="true"></div>${cta()}</div>`,
};
pages['about.html'] = {
  title: 'About us', active: 'about',
  content: `${intro('About<br> Northwick Marshall', "We're here to help and support our clients to achieve a positive outcome.")}<section class="about-visual wrap"><figure class="office-image">${photo('studio.jpg', 'Daylight streaming into an open-plan office with exposed timber beams')}</figure></section><section class="section"><div class="wrap reading-split"><h2>Working<br>in partnership</h2><div>${companyCopy()}</div></div></section>${approach()}<section class="section"><div class="wrap editorial-split">${photo('meeting.jpg', 'Stock photograph of colleagues collaborating around a shared table')}<div><h2>Our associates</h2><p>Business analysis and project management, learning and development, and organisational and community development.</p>${link('associates.html', 'Meet our associates')}</div></div></section>${cta()}`,
};
pages['services.html'] = {
  title: 'Our services', active: 'services',
  content: `${intro('Business consultancy<br> <span class="accent">services</span>', introduction)}<section class="section service-directory"><div class="wrap">${serviceList(services, 'h2')}</div></section><section class="section service-explanation"><div class="wrap reading-split"><h2>Start with<br>a clearer picture</h2><div><p class="lead">${services[0].description}</p>${link('diagnose.html', 'Explore Diagnose')}</div></div></section>${teamContact()}`,
};
for (const service of services) {
  const title = service.slug === 'design-deliver' ? 'Design<br> & Deliver' : service.slug === 'transform' ? 'Partner and<br> Transform' : service.name;
  pages[`${service.slug}.html`] = {
    title: service.name, active: 'services',
    content: `<section class="service-hero wrap"><div><h1>${title}</h1><p>${service.summary}</p>${link('contact.html', 'Contact us', 'button')}</div>${photo(service.image, service.alt, true)}</section><section class="section"><div class="wrap reading-split"><h2>${service.heading}</h2><p class="lead">${service.description}</p></div></section><section class="section deliverables"><div class="wrap"><div class="section-top"><h2>What’s included</h2>${service.included ? `<p>${service.included}</p>` : ''}</div><div class="detail-grid">${service.sections.map(section => `<article><h3>${section.title}</h3><p>${section.text}</p></article>`).join('')}</div></div></section><section class="section"><div class="wrap"><div class="section-top"><h2>Keep exploring</h2>${link('services.html', 'All services')}</div>${serviceList(services.filter(s => s.slug !== service.slug))}</div></section>${cta()}`,
  };
}
pages['associates.html'] = {
  title: 'Our associates', active: 'associates',
  content: `<section class="people-hero wrap"><div class="people-heading"><h1>Our<br> <span class="accent">associates</span></h1><p>Different experience. A shared commitment to your business. Meet the people behind Northwick Marshall.</p></div><div class="people-stage"><div class="people-portraits">
  <button class="people-step" type="button" data-direction="-1" aria-label="Previous associate" aria-controls="people-gallery" hidden>${arrow}</button>
  <div class="people-gallery" id="people-gallery">${people.map((person, index) => `<a class="person-link person-link-${person.slug}" href="#${person.slug}" data-person="${person.slug}" aria-controls="${person.slug}" aria-label="About ${person.name}"><div class="person-frame associate-image-${person.slug}"><img src="${webImage(person.image)}" alt="${person.name}" width="${person.width}" height="${person.height}" fetchpriority="${index === 0 ? 'high' : 'auto'}"></div><div class="person-name"><h2>${person.name}</h2>${arrow}</div><p>${person.role}</p></a>`).join('')}</div>
  <button class="people-step" type="button" data-direction="1" aria-label="Next associate" aria-controls="people-gallery" hidden>${arrow}</button>
  <p class="people-status" role="status"></p></div>
  <div class="people-biographies">${people.map(person => `<article class="person-biography" id="${person.slug}" aria-labelledby="bio-title-${person.slug}"><h2 id="bio-title-${person.slug}">${person.name}</h2>${person.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}</article>`).join('')}</div></div></section>${teamContact()}`,
};
pages['contact.html'] = {
  title: 'Contact us', active: 'contact',
  content: `${intro('Contact<br> <span class="accent">Northwick Marshall</span>', '', 'contact-intro')}<section class="section contact-section"><div class="wrap contact-grid"><div class="contact-details"><h2>Let’s talk</h2><div><h3>Email</h3><a href="mailto:northwickmarshall@gmail.com">northwickmarshall@gmail.com${arrow}</a></div><div><h3>Phone & WhatsApp</h3><a href="tel:${phoneInternational}">${phoneDisplay}${arrow}</a><a class="whatsapp-link" href="https://wa.me/${phoneInternational.slice(1)}">Message on WhatsApp${arrow}</a></div><div><h3>Website</h3><p>northwickmarshall.com</p></div></div><form id="enquiry-form" action="mailto:northwickmarshall@gmail.com" method="post" enctype="text/plain"><h2>Make an enquiry</h2><div class="field-row"><div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required></div><div class="field"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" required></div></div><div class="field"><label for="company">Company <span>(optional)</span></label><input id="company" name="company" autocomplete="organization"></div><div class="field"><label for="service">I’m interested in</label><select id="service" name="service"><option>A first conversation</option>${services.map(s => `<option>${s.name}</option>`).join('')}</select></div><div class="field"><label for="message">How can we help?</label><textarea id="message" name="message" rows="4" required></textarea></div><p class="form-note">Opens your email app with your enquiry ready to send. <a href="privacy.html">Privacy policy</a></p><button class="button" type="submit"><span>Prepare email</span>${arrow}</button><p id="form-status" role="status" aria-live="polite"></p></form></div></section>`,
};
pages['privacy.html'] = {
  title: 'Privacy policy', active: '',
  content: `${intro('Privacy policy', 'How Northwick Marshall Consulting handles information when you visit this site or make an enquiry.')}
  <section class="section policy-section"><div class="wrap policy">
    <section><h2>Contacting us</h2><p>Northwick Marshall Consulting is responsible for the personal information you share with us. To ask a question or raise a concern, email <a href="mailto:northwickmarshall@gmail.com">northwickmarshall@gmail.com</a> or call <a href="tel:${phoneInternational}">${phoneDisplay}</a>.</p></section>
    <section><h2>What we receive</h2><p>The enquiry form prepares a draft in your email app. We receive your name, email address, chosen service, message and any company name you include only when you send the email. If you call or use WhatsApp, we may also receive your phone number and any details you share. Please leave out sensitive information.</p></section>
    <section><h2>Why we use it</h2><p>We use your details to answer questions, discuss a project and prepare proposals. When you ask us to take steps towards a contract with you, those steps are our legal basis. For general enquiries and when you represent a business, we rely on our legitimate interest in responding to prospective clients.</p></section>
    <section><h2>Hosting and cookies</h2><p>GitHub Pages hosts this site and <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">logs visitor IP addresses for security</a>. The site runs without analytics or advertising cookies. The enquiry form prepares your message on your device and does not store it on the website.</p></section>
    <section><h2>Communication providers</h2><p>We use Gmail for email. If you choose WhatsApp, it processes your communications under its own terms. These providers may process information outside the UK. See the <a href="https://policies.google.com/privacy">Google privacy policy</a> and <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp privacy policy</a> for information about their processing and international transfers.</p></section>
    <section><h2>How long we keep information</h2><p>We keep correspondence for as long as needed to handle your enquiry and any follow-up, taking account of whether a project goes ahead and whether records are needed to meet legal obligations or resolve a dispute.</p></section>
    <section><h2>Your rights</h2><p>You can ask us for a copy of your information or to correct it. Depending on the circumstances, you may also ask us to delete, restrict or transfer it, or object to how we use it. Contact us using the details above. You can also <a href="https://ico.org.uk/make-a-complaint/">complain to the Information Commissioner’s Office</a>.</p></section>
  </div></section>`,
};
pages['404.html'] = { title: 'Page not found', active: '', content: `<section class="page-intro wrap error-page"><h1>Page not found</h1><p>The page you’re looking for may have moved.</p>${link('./', 'Back to home', 'button')}</section>` };

const metadata = {
  'index.html': ['Business Consultancy for Small & Medium Businesses', 'Northwick Marshall helps small and medium businesses plan and deliver IT change, manage projects and improve operations on time and on budget.', 'london-dusk.jpg'],
  'about.html': ['About Northwick Marshall Consulting', 'Learn how our consultants work alongside business owners, drawing on experience in banking, automotive, telecoms, travel and retail.', 'studio.jpg', 'AboutPage'],
  'services.html': ['Business Consulting & IT Change Services', 'Compare business health checks, project delivery and ongoing consultancy. Choose the level of support that fits your business and your plans for growth.', 'project-team.jpg', 'CollectionPage'],
  'diagnose.html': ['Business Health Checks & SWOT Analysis', 'Get a fixed-fee business assessment covering financial health, operational risks, customer feedback and the feasibility of new opportunities.', 'assessment.jpg'],
  'design-deliver.html': ['Project Delivery & Change Management', 'Turn business priorities into a delivery roadmap with project oversight, process improvement, leadership coaching and staff training.', 'workshop.jpg'],
  'transform.html': ['Long-Term Business Transformation Consulting', 'Work with a consultant on product launches, cost savings, revenue growth and IT risk. Regular business reviews keep your priorities in focus.', 'partnership.jpg'],
  'associates.html': ['Meet Our Business Consultants', 'Meet the Northwick Marshall team specialising in business analysis, project management, staff development, websites and custom software.', 'meeting.jpg', 'AboutPage'],
  'contact.html': ['Contact Northwick Marshall Consulting', 'Call 07879 650669, email or message Northwick Marshall on WhatsApp to discuss a business health check, a project or ongoing support.', 'workspace.jpg', 'ContactPage'],
  'privacy.html': ['Website Privacy Policy', 'How Northwick Marshall Consulting handles your personal information when you visit our website, email, call or contact us on WhatsApp.', 'london-dusk.jpg'],
  '404.html': ['Page not found', 'Return to Northwick Marshall Consulting to find our services and contact details.', 'london-dusk.jpg'],
};
const org = { '@id': site + '#organisation' };
const website = { '@id': site + '#website' };
const name = 'Northwick Marshall Consulting';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const sitemap = [];
for (const [path, page] of Object.entries(pages)) {
  const [headline, description, image, type = 'WebPage'] = metadata[path];
  const title = escape(headline.includes('Northwick Marshall') ? headline : headline + ' | Northwick Marshall');
  const canonical = urlFor(path);
  const social = urlFor('assets/' + image);
  const home = path === 'index.html';
  const error = path === '404.html';
  const service = services.find(item => path === item.slug + '.html');
  const graph = [
    { '@type': 'Organization', ...org, name, alternateName: 'Northwick Marshall', url: site,
      logo: urlFor('assets/mark.svg'), email: 'northwickmarshall@gmail.com', telephone: phoneInternational },
    { '@type': 'WebSite', ...website, name, url: site, publisher: org, inLanguage: 'en-GB' },
    { '@type': type, '@id': canonical + '#page', name: headline, description, url: canonical,
      isPartOf: website, inLanguage: 'en-GB', about: org },
  ];
  if (service) graph.push({ '@type': 'Service', name: service.name, serviceType: headline,
    url: canonical, provider: org, description: service.description, mainEntityOfPage: canonical });
  if (path === 'associates.html') for (const person of people) {
    graph.push({ '@type': 'Person', name: person.name, jobTitle: person.role,
      url: canonical + '#' + person.slug, image: urlFor(webImage(person.image)), affiliation: org });
  }
  if (!home && !error) {
    const trail = [['Home', site]];
    if (service) trail.push(['Services', urlFor('services.html')]);
    trail.push([page.title, canonical]);
    graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, item], i) =>
      ({ '@type': 'ListItem', position: i + 1, name, item })) });
  }
  if (!error) sitemap.push(`  <url><loc>${canonical}</loc></url>`);
  await writeFile(new URL(path, out), `<!doctype html>
<html lang="en-GB"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#031f40">
<title>${title}</title><meta name="description" content="${escape(description)}">
${error ? `<base href="${site}"><meta name="robots" content="noindex">` : `<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${canonical}">
<meta property="og:url" content="${canonical}"><meta property="og:locale" content="en_GB">
<meta property="og:site_name" content="${name}"><meta property="og:type" content="website">
<meta property="og:title" content="${title}"><meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${social}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`}
<link rel="icon" href="assets/favicon.svg?v=5" type="image/svg+xml"><link rel="preload" href="assets/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/styles.css?v=11"><script src="assets/site.js?v=3" defer></script>${path === 'index.html' ? '<link rel="stylesheet" href="assets/home.css?v=7"><script src="assets/home.js?v=6" defer></script>' : ''}${path === 'associates.html' ? '<link rel="stylesheet" href="assets/people.css?v=16"><script type="module" src="assets/people.js?v=10"></script>' : ''}
</head><body class="page-${path.replace('.html', '')}"><a class="skip-link" href="#main">Skip to content</a>${nav(page.active)}<main id="main">${page.content}</main>${footer(path === 'index.html')}</body></html>\n`);
}
await writeFile(new URL('.nojekyll', out), '');
await writeFile(new URL('robots.txt', out), `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
await writeFile(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.join('\n')}
</urlset>
`);
console.log(`Built ${Object.keys(pages).length} pages in dist`);
