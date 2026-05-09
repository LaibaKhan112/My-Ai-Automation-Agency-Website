export interface ProcessStep {
  step: number
  title: string
  description: string
}

export interface SubService {
  id: string
  title: string
  slug: string
  shortDescription: string
  description: string
  features: string[]
  benefits: string[]
  useCases: string[]
}

export interface Service {
  id: string
  title: string
  slug: string
  shortDescription: string
  fullDescription: string
  icon: string
  color: string
  category: string
  features: string[]
  benefits: string[]
  process: ProcessStep[]
  pricing: string
  timeline: string
  subServices: SubService[]
}

export const services: Service[] = [
  {
    id: 'ecommerce-automation',
    title: 'Ecommerce Automation',
    slug: 'ecommerce-automation',
    shortDescription:
      'Automate your entire ecommerce operation — from product discovery to post-purchase recovery — with AI-powered workflows.',
    fullDescription:
      'ElanorAI builds end-to-end ecommerce automation systems that increase revenue, reduce churn, and free your team from repetitive tasks. From intelligent product recommendations to abandoned cart recovery, every touchpoint in your store is optimized for conversion and retention.',
    icon: 'ShoppingCart',
    color: '#7C3AED',
    category: 'Sales & Commerce',
    features: [
      'AI-driven product recommendation engine',
      'Multi-channel customer support automation',
      'Real-time order tracking and notifications',
      'Abandoned cart recovery sequences',
      'Automated review collection workflows',
      'Smart inventory alert system',
    ],
    benefits: [
      'Increase average order value through intelligent upsells',
      'Recover 15–25% of abandoned carts automatically',
      'Reduce support ticket volume by up to 60%',
      'Automate post-purchase review collection',
    ],
    process: [
      {
        step: 1,
        title: 'Store Audit',
        description:
          'We analyze your store, customer journey, and existing tools to identify the highest-impact automation opportunities.',
      },
      {
        step: 2,
        title: 'Workflow Design',
        description:
          'We design custom automation flows tailored to your product catalog, audience, and platform.',
      },
      {
        step: 3,
        title: 'Integration & Build',
        description:
          'We connect your ecommerce platform, CRM, and communication channels, then deploy each automation.',
      },
      {
        step: 4,
        title: 'Testing & Launch',
        description:
          'Every flow is tested end-to-end before going live. We monitor performance and optimize after launch.',
      },
    ],
    pricing: 'Starting at $2,500',
    timeline: '2–4 weeks',
    subServices: [
      {
        id: 'ai-product-recommendations-chatbot',
        title: 'AI Product Recommendations Chatbot',
        slug: 'ai-product-recommendations-chatbot',
        shortDescription:
          'A conversational AI that guides shoppers to the right products in real time.',
        description:
          'Our AI product recommendation chatbot analyzes browsing behavior, purchase history, and stated preferences to surface the most relevant products — increasing conversion rates and average order value without manual merchandising.',
        features: [
          'Real-time behavioral analysis',
          'Personalized product suggestions per session',
          'Seamless integration with Shopify, WooCommerce, and custom stores',
          'Conversational product filtering by size, price, or use case',
        ],
        benefits: [
          'Higher conversion rates from browsing visitors',
          'Increased AOV through contextual upsells',
          'Reduced time-to-purchase for new customers',
        ],
        useCases: [
          'Fashion store guiding customers to their size and style',
          'Electronics shop recommending compatible accessories',
          'Health brand suggesting product bundles based on goals',
        ],
      },
      {
        id: 'customer-support-automation',
        title: 'Customer Support Automation',
        slug: 'customer-support-automation',
        shortDescription:
          'Resolve common customer queries instantly without human intervention.',
        description:
          'An AI support layer integrated directly into your store that handles order questions, return requests, policy clarifications, and more — 24/7, with human handoff when needed.',
        features: [
          'Pre-trained on your store policies and FAQs',
          'Order status lookups via API',
          'Return and refund initiation flows',
          'Seamless escalation to human agents',
        ],
        benefits: [
          'Deflect up to 60% of incoming support tickets',
          'Round-the-clock customer service coverage',
          'Faster resolution times and higher CSAT scores',
        ],
        useCases: [
          'DTC brand managing high holiday season ticket volume',
          'Subscription box company handling recurring billing questions',
          'Marketplace seller automating return approvals',
        ],
      },
      {
        id: 'order-tracking-automation',
        title: 'Order Tracking Automation',
        slug: 'order-tracking-automation',
        shortDescription:
          'Keep customers informed at every stage of their order without manual updates.',
        description:
          'Automated order tracking flows that push real-time shipping updates via email, SMS, or WhatsApp — reducing "Where is my order?" tickets and improving the post-purchase experience.',
        features: [
          'Carrier tracking API integrations',
          'Proactive delay notifications',
          'Multi-channel delivery: email, SMS, WhatsApp',
          'Branded tracking pages',
        ],
        benefits: [
          'Eliminate WISMO tickets entirely',
          'Improve post-purchase satisfaction',
          'Build customer trust through transparency',
        ],
        useCases: [
          'Apparel brand reducing post-purchase support load',
          'Furniture store managing long delivery windows',
          'Dropshipping business handling international shipments',
        ],
      },
      {
        id: 'abandoned-cart-recovery',
        title: 'Abandoned Cart Recovery',
        slug: 'abandoned-cart-recovery',
        shortDescription:
          'Recover lost revenue automatically with intelligent multi-step recovery sequences.',
        description:
          'AI-powered cart recovery flows that identify intent, personalize outreach, and trigger timely reminders across email, SMS, and paid retargeting — converting browsers who left without buying.',
        features: [
          'Multi-step recovery sequences (email + SMS)',
          'Personalized incentive logic (discount vs. urgency)',
          'A/B tested message templates',
          'Real-time conversion tracking',
        ],
        benefits: [
          'Recover 15–25% of abandoned carts',
          'Increase monthly revenue without new traffic',
          'Fully automated with zero manual input',
        ],
        useCases: [
          'Skincare brand recapturing high-AOV cart abandonments',
          'Sports equipment store recovering hesitant buyers',
          'Digital product shop converting trial sign-up drop-offs',
        ],
      },
      {
        id: 'email-sequence-automation',
        title: 'Email Sequence Automation',
        slug: 'email-sequence-automation',
        shortDescription:
          'Build automated post-purchase and lifecycle email flows that drive repeat sales.',
        description:
          'We design and deploy full email automation sequences — onboarding, upsell, loyalty, and win-back — triggered by customer actions and purchase behavior to keep your brand top-of-mind.',
        features: [
          'Behavior-triggered send logic',
          'Dynamic product blocks per customer segment',
          'Post-purchase upsell sequences',
          'Win-back campaigns for lapsed customers',
        ],
        benefits: [
          'Grow LTV without scaling headcount',
          'Consistent brand communication on autopilot',
          'Higher repeat purchase rates',
        ],
        useCases: [
          'Supplement brand driving subscription upgrades',
          'Home goods store encouraging second purchases',
          'Beauty brand re-engaging 90-day dormant customers',
        ],
      },
      {
        id: 'upsell-cross-sell-automation',
        title: 'Upsell / Cross-sell Automation',
        slug: 'upsell-cross-sell-automation',
        shortDescription:
          'Intelligently present higher-value offers at the right moment in the buyer journey.',
        description:
          'Automated upsell and cross-sell triggers at checkout, post-purchase, and in follow-up communication — powered by AI purchase pattern analysis to maximize revenue per customer.',
        features: [
          'In-cart and post-purchase upsell popups',
          'Email-based cross-sell sequences',
          'AI-matched product pairings',
          'Conversion rate tracking per offer',
        ],
        benefits: [
          'Increase AOV by 20–35% on average',
          'Monetize existing customers without paid acquisition',
          'Fully personalized offers per customer profile',
        ],
        useCases: [
          'Tech accessory brand bundling complementary items',
          'Food brand cross-selling sauces with main products',
          'SaaS ecommerce tool upselling annual plans',
        ],
      },
      {
        id: 'review-collection-automation',
        title: 'Review Collection Automation',
        slug: 'review-collection-automation',
        shortDescription:
          'Automatically collect reviews and UGC at the perfect moment post-purchase.',
        description:
          'Timed, personalized review request sequences sent after delivery confirmation — with smart retry logic for non-responders and routing to Google, Trustpilot, or your on-site platform.',
        features: [
          'Delivery-triggered review requests',
          'Multi-platform routing (Google, Trustpilot, Shopify)',
          'Photo and video UGC collection prompts',
          'Non-responder follow-up sequences',
        ],
        benefits: [
          'Scale social proof without manual outreach',
          'Improve SEO and conversion through review volume',
          'Collect high-quality UGC for ad creative',
        ],
        useCases: [
          'New DTC brand building credibility quickly',
          'Amazon seller boosting product listing reviews',
          'Service-based ecommerce gathering testimonials',
        ],
      },
      {
        id: 'inventory-alert-automation',
        title: 'Inventory Alert Automation',
        slug: 'inventory-alert-automation',
        shortDescription:
          'Notify customers and your team the moment stock levels change.',
        description:
          'Automated inventory alert flows that notify interested customers when out-of-stock products return, and alert your operations team when stock hits reorder thresholds.',
        features: [
          '"Back in stock" customer notification flows',
          'Low-stock internal team alerts',
          'Reorder threshold triggers',
          'Integrations with Shopify, WooCommerce, and warehouse tools',
        ],
        benefits: [
          'Recover demand from out-of-stock periods',
          'Prevent stockouts with proactive reorder alerts',
          'Capture warm buyer intent passively',
        ],
        useCases: [
          'Limited-edition product brand managing waitlists',
          'B2B supplier alerting account managers to stock drops',
          'Seasonal retailer planning inventory replenishment',
        ],
      },
      {
        id: 'faq-ai-assistant',
        title: 'FAQ AI Assistant',
        slug: 'faq-ai-assistant',
        shortDescription:
          'An intelligent, always-on assistant that answers customer questions instantly.',
        description:
          'A knowledge-base-trained AI assistant embedded on your store that answers product, shipping, return, and policy questions accurately — without a support agent involved.',
        features: [
          'Trained on your FAQ, policies, and product catalog',
          'Embeds as a chat widget on any page',
          'Escalation to live chat or email for complex queries',
          'Continuous learning from new questions',
        ],
        benefits: [
          'Reduce support volume with zero-touch answers',
          'Available 24/7 without staffing costs',
          'Consistent, accurate responses every time',
        ],
        useCases: [
          'High-traffic store reducing pre-sale hesitation',
          'International store answering shipping policy questions',
          'Subscription brand handling billing and cancellation queries',
        ],
      },
    ],
  },
  {
    id: 'ai-customer-support',
    title: 'AI Customer Support',
    slug: 'ai-customer-support',
    shortDescription:
      'Deploy intelligent support agents across every channel your customers use — 24/7, without adding headcount.',
    fullDescription:
      'ElanorAI builds multi-channel AI support systems that handle customer inquiries, route complex cases, and escalate to humans seamlessly. Whether your customers reach out via WhatsApp, Instagram, or email, our AI agents respond instantly and accurately.',
    icon: 'Bot',
    color: '#0891B2',
    category: 'Customer Experience',
    features: [
      'Multi-channel deployment: WhatsApp, Instagram, email',
      'Intelligent ticket routing and prioritization',
      'Smooth human handoff with full context transfer',
      'Multi-language support for global audiences',
      'AI trained on your brand voice and knowledge base',
    ],
    benefits: [
      'Cut support costs by up to 70%',
      'Respond to every inquiry within seconds',
      'Scale support without scaling headcount',
      'Improve CSAT with consistent, fast responses',
    ],
    process: [
      {
        step: 1,
        title: 'Support Audit',
        description:
          'We review your current support channels, ticket categories, and resolution times to design the right AI support stack.',
      },
      {
        step: 2,
        title: 'Knowledge Base Training',
        description:
          'We train the AI on your FAQs, product docs, and past ticket resolutions to ensure accurate, on-brand responses.',
      },
      {
        step: 3,
        title: 'Channel Integration',
        description:
          'We connect the AI to your active channels (WhatsApp Business API, Instagram, helpdesk) and configure routing rules.',
      },
      {
        step: 4,
        title: 'Go-Live & Monitoring',
        description:
          'We launch the system, monitor early conversations, and refine responses based on real interaction data.',
      },
    ],
    pricing: 'Starting at $1,800',
    timeline: '1–3 weeks',
    subServices: [
      {
        id: 'whatsapp-support-bot',
        title: 'WhatsApp Support Bot',
        slug: 'whatsapp-support-bot',
        shortDescription:
          'Handle customer support at scale directly inside WhatsApp.',
        description:
          'A WhatsApp Business API-powered support bot that resolves queries, sends order updates, and escalates complex issues — all within the messaging app your customers already use.',
        features: [
          'WhatsApp Business API integration',
          'Automated FAQ resolution',
          'Order lookup and status updates',
          'Human handoff with conversation history',
        ],
        benefits: [
          'Meet customers where they already are',
          'Instant response times around the clock',
          'Reduce email and call support volume significantly',
        ],
        useCases: [
          'Ecommerce brand handling order queries on WhatsApp',
          'Service business managing bookings and inquiries',
          'Financial company handling account queries securely',
        ],
      },
      {
        id: 'instagram-dm-automation',
        title: 'Instagram DM Automation',
        slug: 'instagram-dm-automation',
        shortDescription:
          'Respond to Instagram DMs instantly with AI-powered message handling.',
        description:
          'An AI layer connected to your Instagram account that responds to DM inquiries, qualifies leads, and routes conversations — without a social media manager watching every message.',
        features: [
          'Instagram Graph API integration',
          'Keyword and intent detection',
          'Product link sharing and catalog responses',
          'Lead capture with CRM handoff',
        ],
        benefits: [
          'Never leave a DM unanswered',
          'Convert follower inquiries into sales automatically',
          'Free your team from repetitive social DM management',
        ],
        useCases: [
          'Fashion brand handling sizing and availability DMs',
          'Creator monetizing audience inquiries',
          'Service business qualifying inbound Instagram leads',
        ],
      },
      {
        id: 'ai-email-support-agent',
        title: 'AI Email Support Agent',
        slug: 'ai-email-support-agent',
        shortDescription:
          'Automatically draft and send accurate responses to inbound support emails.',
        description:
          'An AI agent that reads, classifies, and responds to support emails — drafting or sending replies based on confidence level and routing unresolved cases to your human team with a full summary.',
        features: [
          'Email inbox integration (Gmail, Outlook, Zendesk)',
          'Intent classification and auto-response',
          'Draft mode for low-confidence replies',
          'Ticket tagging and priority assignment',
        ],
        benefits: [
          'Reduce email response time from hours to minutes',
          'Handle high email volume without additional staff',
          'Consistent tone and accuracy across all replies',
        ],
        useCases: [
          'SaaS business managing technical support emails',
          'Agency handling client inquiry overflow',
          'Retailer processing returns and complaint emails',
        ],
      },
      {
        id: 'ticket-creation-routing',
        title: 'Ticket Creation & Routing',
        slug: 'ticket-creation-routing',
        shortDescription:
          'Automatically create, categorize, and route support tickets to the right team.',
        description:
          'AI-powered ticket management that captures incoming requests from any channel, classifies them by type and urgency, and routes them to the appropriate agent or department in your helpdesk.',
        features: [
          'Multi-channel ticket ingestion',
          'AI classification by category, urgency, and department',
          'Auto-assignment based on team capacity',
          'Integration with Zendesk, Freshdesk, Intercom',
        ],
        benefits: [
          'Eliminate manual ticket triaging',
          'Reduce first response times significantly',
          'Ensure no ticket falls through the cracks',
        ],
        useCases: [
          'Growing startup handling mixed-channel support at scale',
          'Enterprise team routing by product line',
          'Agency routing client requests to dedicated account managers',
        ],
      },
      {
        id: 'human-handoff-system',
        title: 'Human Handoff System',
        slug: 'human-handoff-system',
        shortDescription:
          'Seamlessly transfer conversations from AI to human agents without losing context.',
        description:
          'A structured handoff layer that detects when a conversation exceeds AI capability, summarizes the full context, and passes it to a live agent — so customers never have to repeat themselves.',
        features: [
          'Sentiment-based escalation triggers',
          'Full conversation summary for the receiving agent',
          'Real-time transfer to live chat or ticketing',
          'Post-handoff resolution tracking',
        ],
        benefits: [
          'Higher CSAT from seamless transitions',
          'Agents receive full context instantly',
          'Reduce frustration caused by AI dead-ends',
        ],
        useCases: [
          'High-value customer complaint escalations',
          'Complex technical support beyond AI scope',
          'Sales-qualified leads handed to a closer',
        ],
      },
      {
        id: 'multi-language-support-bot',
        title: 'Multi-language Support Bot',
        slug: 'multi-language-support-bot',
        shortDescription:
          'Serve global customers in their native language without multilingual staff.',
        description:
          'An AI support bot that detects customer language automatically and responds fluently — supporting 50+ languages without the cost of multilingual agents.',
        features: [
          'Automatic language detection',
          'Support for 50+ languages',
          'Consistent brand voice across languages',
          'Fallback escalation for unsupported dialects',
        ],
        benefits: [
          'Expand globally without hiring multilingual support staff',
          'Improve satisfaction for non-English-speaking customers',
          'Single system managing all languages centrally',
        ],
        useCases: [
          'European ecommerce brand serving 5+ countries',
          'SaaS product with international user base',
          'Travel company handling multilingual booking inquiries',
        ],
      },
    ],
  },
  {
    id: 'lead-generation-automation',
    title: 'Lead Generation Automation',
    slug: 'lead-generation-automation',
    shortDescription:
      'Build automated outbound pipelines that find, qualify, and engage your ideal clients on autopilot.',
    fullDescription:
      'ElanorAI designs end-to-end lead generation systems — from targeted scraping and enrichment to AI-powered outreach and CRM auto-population. We help B2B businesses fill their pipeline without a large sales team.',
    icon: 'Users',
    color: '#059669',
    category: 'Sales & Commerce',
    features: [
      'Automated LinkedIn and email outreach sequences',
      'Lead scraping, enrichment, and verification',
      'AI-generated personalized outreach copy',
      'Lead scoring and qualification logic',
      'CRM auto-population and pipeline management',
      'Automated follow-up sequences',
    ],
    benefits: [
      'Generate qualified leads 24/7 without manual prospecting',
      'Reduce cost-per-lead through automation',
      'Shorten sales cycles with better-qualified prospects',
      'Keep your CRM clean and up to date automatically',
    ],
    process: [
      {
        step: 1,
        title: 'ICP Definition',
        description:
          'We define your ideal customer profile, target industries, and outreach triggers.',
      },
      {
        step: 2,
        title: 'Data & Enrichment Setup',
        description:
          'We configure lead scraping tools and enrichment APIs to build verified, targeted prospect lists.',
      },
      {
        step: 3,
        title: 'Sequence Build',
        description:
          'We write and automate multi-step outreach sequences across LinkedIn and email, personalized per prospect.',
      },
      {
        step: 4,
        title: 'CRM Integration',
        description:
          'All engaged leads are scored, qualified, and pushed into your CRM automatically with full context.',
      },
    ],
    pricing: 'Starting at $2,000',
    timeline: '2–3 weeks',
    subServices: [
      {
        id: 'linkedin-outreach-automation',
        title: 'LinkedIn Outreach Automation',
        slug: 'linkedin-outreach-automation',
        shortDescription:
          'Automate targeted connection requests, messages, and follow-ups on LinkedIn.',
        description:
          'A fully automated LinkedIn outreach system that sends personalized connection requests, opening messages, and follow-up sequences to your ideal buyers — without manual effort.',
        features: [
          'Targeted profile scraping by title, industry, and location',
          'AI-personalized connection and message templates',
          'Multi-step follow-up sequences',
          'Safety-first sending limits to protect your account',
        ],
        benefits: [
          'Book meetings from LinkedIn without daily manual outreach',
          'Scale prospecting across hundreds of leads per week',
          'Personalized messages that don\'t feel automated',
        ],
        useCases: [
          'B2B agency booking discovery calls with decision-makers',
          'SaaS company targeting VP-level buyers',
          'Consultant reaching niche industry professionals',
        ],
      },
      {
        id: 'lead-scraping-enrichment',
        title: 'Lead Scraping & Enrichment',
        slug: 'lead-scraping-enrichment',
        shortDescription:
          'Build clean, verified lead lists with contact data, firmographics, and intent signals.',
        description:
          'Automated pipelines that scrape targeted lead data from LinkedIn, directories, and web sources — then enrich each record with email, phone, company size, tech stack, and buying intent signals.',
        features: [
          'Multi-source scraping (LinkedIn, Apollo, custom sources)',
          'Email verification and phone enrichment',
          'Firmographic data appending',
          'Intent signal integration',
        ],
        benefits: [
          'Start outreach with verified, high-quality data',
          'Eliminate manual list-building entirely',
          'Higher deliverability and reply rates',
        ],
        useCases: [
          'Sales team needing 500+ verified prospects weekly',
          'Agency building niche-specific outreach lists',
          'Recruiter sourcing candidates by role and location',
        ],
      },
      {
        id: 'ai-cold-email-sequences',
        title: 'AI Cold Email Sequences',
        slug: 'ai-cold-email-sequences',
        shortDescription:
          'Send hyper-personalized cold email campaigns that get replies.',
        description:
          'AI-generated cold email sequences that personalize each message using prospect data — company news, role context, pain points — resulting in higher open and reply rates than generic templates.',
        features: [
          'Dynamic personalization per recipient',
          'Multi-step email sequences with smart delays',
          'A/B testing across subject lines and CTAs',
          'Deliverability optimization (SPF, DKIM, warm-up)',
        ],
        benefits: [
          'Above-average reply rates through personalization at scale',
          'Fill your calendar with qualified meetings',
          'Systematic outbound process that compounds over time',
        ],
        useCases: [
          'Agency owner outreaching to potential clients',
          'SaaS startup building early pipeline',
          'Recruiter reaching passive candidates by email',
        ],
      },
      {
        id: 'lead-scoring-system',
        title: 'Lead Scoring System',
        slug: 'lead-scoring-system',
        shortDescription:
          'Automatically prioritize leads so your sales team focuses on the ones most likely to close.',
        description:
          'A custom lead scoring model built on your CRM data, engagement signals, and firmographic fit — ranking every inbound and outbound lead so your team knows exactly where to focus.',
        features: [
          'Multi-factor scoring model (fit + intent + engagement)',
          'Real-time score updates based on behavior',
          'CRM integration with automatic prioritization',
          'Threshold-based alerts for high-score leads',
        ],
        benefits: [
          'Sales team works only on sales-ready leads',
          'Shorter time-to-close for prioritized prospects',
          'Higher win rates through better focus',
        ],
        useCases: [
          'B2B SaaS with high inbound lead volume',
          'Agency qualifying inbound inquiries before calls',
          'Enterprise sales team managing long pipeline cycles',
        ],
      },
      {
        id: 'crm-auto-population',
        title: 'CRM Auto-population',
        slug: 'crm-auto-population',
        shortDescription:
          'Automatically capture and log lead data into your CRM without manual data entry.',
        description:
          'Automated CRM data capture that pulls lead information from forms, emails, LinkedIn, and calls — creating and updating contact records in your CRM with zero manual input from your team.',
        features: [
          'Multi-source data capture (form, email, social)',
          'Automatic contact and deal creation',
          'Field mapping and deduplication',
          'Integration with HubSpot, Salesforce, Pipedrive',
        ],
        benefits: [
          'Eliminate manual CRM data entry completely',
          'Ensure every lead is logged and tracked',
          'Cleaner CRM data for better reporting',
        ],
        useCases: [
          'Sales team wasting hours on CRM data entry',
          'Marketing team ensuring all inbound leads are captured',
          'Agency tracking multi-channel lead sources in one place',
        ],
      },
      {
        id: 'follow-up-automation',
        title: 'Follow-up Automation',
        slug: 'follow-up-automation',
        shortDescription:
          'Never let a warm lead go cold with automated, timed follow-up sequences.',
        description:
          'Automated follow-up systems triggered by lead behavior — proposal sent, demo booked, or gone quiet — that reach out at the right time with the right message to keep deals moving forward.',
        features: [
          'Trigger-based follow-up sequences',
          'Multi-channel delivery (email + LinkedIn + SMS)',
          'CRM stage-aware messaging',
          'Auto-pause when reply received',
        ],
        benefits: [
          'Recover deals that would otherwise go cold',
          'Consistent follow-up without relying on rep memory',
          'Higher close rates through persistence and timing',
        ],
        useCases: [
          'Consultant following up after proposal submission',
          'SaaS rep re-engaging trial users who went silent',
          'Agency following up with inbound inquiries automatically',
        ],
      },
    ],
  },
  {
    id: 'ai-voice-agents',
    title: 'AI Voice Agents',
    slug: 'ai-voice-agents',
    shortDescription:
      'Deploy AI-powered voice agents that make and receive calls — handling sales, reminders, and support automatically.',
    fullDescription:
      'ElanorAI builds conversational AI voice agents that sound natural, follow intelligent scripts, and handle inbound and outbound calls at scale — from appointment reminders to full sales conversations.',
    icon: 'PhoneCall',
    color: '#DC2626',
    category: 'Customer Experience',
    features: [
      'Natural-sounding conversational voice AI',
      'Outbound sales and reminder call automation',
      'Inbound call handling and routing',
      'CRM and calendar integrations',
      'After-hours call coverage',
      'Call transcript and summary logging',
    ],
    benefits: [
      'Handle unlimited simultaneous calls without extra staff',
      'Reduce no-show rates with automated reminders',
      'Capture after-hours leads that would otherwise be lost',
      'Lower cost-per-call vs. human agents significantly',
    ],
    process: [
      {
        step: 1,
        title: 'Use Case Definition',
        description:
          'We identify the specific call types — outbound sales, reminders, inbound handling — to prioritize based on ROI.',
      },
      {
        step: 2,
        title: 'Script & Persona Build',
        description:
          'We write conversation flows, objection handling scripts, and define the voice persona for your brand.',
      },
      {
        step: 3,
        title: 'Integration & Testing',
        description:
          'We connect the voice agent to your CRM, calendar, and phone system, then run extensive call testing.',
      },
      {
        step: 4,
        title: 'Deployment & Optimization',
        description:
          'We launch the agent, monitor early calls, and iterate on conversation flows based on real outcomes.',
      },
    ],
    pricing: 'Starting at $3,000',
    timeline: '3–5 weeks',
    subServices: [
      {
        id: 'ai-sales-call-agent',
        title: 'AI Sales Call Agent',
        slug: 'ai-sales-call-agent',
        shortDescription:
          'An AI agent that makes outbound sales calls, qualifies prospects, and books meetings.',
        description:
          'A conversational AI voice agent that calls your prospect list, delivers a personalized pitch, handles objections, and schedules qualified meetings in your calendar — fully automated.',
        features: [
          'Personalized outbound call scripts per prospect segment',
          'Dynamic objection handling',
          'Live calendar booking integration',
          'CRM update after each call',
        ],
        benefits: [
          'Run hundreds of sales calls daily without a large SDR team',
          'Consistent pitch delivery every call',
          'Qualify leads before they reach human closers',
        ],
        useCases: [
          'B2B company running outbound prospecting campaigns',
          'Real estate agency qualifying buyer and seller leads',
          'Insurance broker reaching policy renewal candidates',
        ],
      },
      {
        id: 'appointment-reminder-calls',
        title: 'Appointment Reminder Calls',
        slug: 'appointment-reminder-calls',
        shortDescription:
          'Reduce no-shows with automated reminder calls before every appointment.',
        description:
          'An AI voice agent that calls booked clients before their appointment, confirms attendance, and offers rescheduling if needed — all without a receptionist making manual calls.',
        features: [
          'Calendar-triggered reminder calls',
          'Confirmation and rescheduling options via voice',
          'Multi-channel follow-up (call + SMS)',
          'No-show data logging for follow-up',
        ],
        benefits: [
          'Reduce no-show rates by 40–60%',
          'Free front desk staff from manual reminder calls',
          'Fill cancelled slots automatically with waitlist outreach',
        ],
        useCases: [
          'Medical practice reducing appointment no-shows',
          'Salon managing daily booking confirmations',
          'Coaching business confirming discovery calls',
        ],
      },
      {
        id: 'customer-survey-calls',
        title: 'Customer Survey Calls',
        slug: 'customer-survey-calls',
        shortDescription:
          'Collect customer feedback automatically via AI-conducted post-service calls.',
        description:
          'An AI voice agent that calls customers after service delivery to collect NPS scores, satisfaction feedback, and qualitative responses — at scale, without a research team.',
        features: [
          'Customizable survey scripts',
          'Post-service trigger integration',
          'Sentiment analysis on responses',
          'Structured data logging and reporting',
        ],
        benefits: [
          'Collect real customer feedback at scale',
          'Identify satisfaction issues before they become churn',
          'Data-driven insights without manual research costs',
        ],
        useCases: [
          'SaaS company running quarterly NPS surveys',
          'Service business following up after project delivery',
          'Healthcare provider collecting post-visit feedback',
        ],
      },
      {
        id: 'inbound-call-handler',
        title: 'Inbound Call Handler',
        slug: 'inbound-call-handler',
        shortDescription:
          'Handle inbound calls intelligently — routing, answering, and escalating as needed.',
        description:
          'An AI voice agent that answers inbound calls, identifies caller intent, answers common questions, and routes complex calls to the right team member — with full context passed on transfer.',
        features: [
          'Intelligent intent detection on inbound calls',
          'Automated FAQ resolution via voice',
          'Smart routing to departments or individuals',
          'Full call summary on transfer',
        ],
        benefits: [
          'Never miss an inbound call',
          'Eliminate hold times for common queries',
          'Route calls accurately without a receptionist',
        ],
        useCases: [
          'Law firm routing client calls to the right attorney',
          'Medical office triaging appointment and prescription calls',
          'Retail business handling store location and hours inquiries',
        ],
      },
      {
        id: 'after-hours-answering',
        title: 'After-Hours Answering',
        slug: 'after-hours-answering',
        shortDescription:
          'Capture and respond to every call that comes in outside business hours.',
        description:
          'An AI voice agent that handles all after-hours inbound calls — answering questions, taking messages, booking appointments, and qualifying urgent issues — so nothing is missed overnight.',
        features: [
          'Always-on after-hours coverage',
          'Appointment booking and message taking',
          'Urgency classification for escalation',
          'Morning summary reports for your team',
        ],
        benefits: [
          'Capture leads that call outside office hours',
          'Provide 24/7 coverage without overnight staffing',
          'Morning briefing on all after-hours interactions',
        ],
        useCases: [
          'Home services business receiving emergency calls',
          'Medical practice managing after-hours patient inquiries',
          'B2B company serving clients across multiple time zones',
        ],
      },
    ],
  },
  {
    id: 'email-automation',
    title: 'Email Automation',
    slug: 'email-automation',
    shortDescription:
      'Design and deploy full email automation systems that nurture leads, retain customers, and drive revenue.',
    fullDescription:
      'ElanorAI builds intelligent email automation infrastructure — from onboarding sequences to behavioral trigger campaigns — that communicates with the right person at the right time, every time.',
    icon: 'Mail',
    color: '#7C3AED',
    category: 'Marketing & Growth',
    features: [
      'Welcome and onboarding email sequences',
      'Behavioral trigger campaigns',
      'Drip campaign architecture',
      'Re-engagement campaigns for dormant subscribers',
      'Newsletter automation with dynamic content',
      'Performance analytics and A/B testing',
    ],
    benefits: [
      'Generate revenue from your email list on autopilot',
      'Increase engagement through timely, relevant emails',
      'Reduce churn with proactive re-engagement',
      'Scale communication without additional marketing headcount',
    ],
    process: [
      {
        step: 1,
        title: 'Email Audit',
        description:
          'We audit your current email stack, list segments, open rates, and gaps in automation coverage.',
      },
      {
        step: 2,
        title: 'Sequence Architecture',
        description:
          'We map out every email touchpoint in the customer lifecycle and design the full automation architecture.',
      },
      {
        step: 3,
        title: 'Copy & Build',
        description:
          'We write on-brand email copy, design templates, and build the sequences inside your ESP.',
      },
      {
        step: 4,
        title: 'Launch & Optimize',
        description:
          'We launch sequences, monitor performance, and optimize subject lines, timing, and content.',
      },
    ],
    pricing: 'Starting at $1,500',
    timeline: '1–3 weeks',
    subServices: [
      {
        id: 'welcome-email-sequences',
        title: 'Welcome Email Sequences',
        slug: 'welcome-email-sequences',
        shortDescription:
          'Make a strong first impression with a strategic welcome sequence that drives early engagement.',
        description:
          'A multi-email welcome sequence that onboards new subscribers or customers, communicates your value proposition, and drives a first conversion action — all sent automatically after sign-up.',
        features: [
          'Multi-step onboarding flow (3–7 emails)',
          'Dynamic content based on sign-up source',
          'First-purchase incentive logic',
          'Engagement-based branching',
        ],
        benefits: [
          'Convert new subscribers before interest fades',
          'Set expectations and build brand trust early',
          'Higher first-purchase rates vs. no welcome sequence',
        ],
        useCases: [
          'Ecommerce brand converting new email subscribers',
          'SaaS product onboarding trial users',
          'Content creator welcoming newsletter subscribers',
        ],
      },
      {
        id: 'drip-campaign-builder',
        title: 'Drip Campaign Builder',
        slug: 'drip-campaign-builder',
        shortDescription:
          'Build long-term nurture sequences that move leads toward purchase over time.',
        description:
          'Structured email drip campaigns that deliver value, build trust, and present offers at the right cadence — nurturing cold leads into sales-ready prospects without manual follow-up.',
        features: [
          'Time-based and behavior-based send logic',
          'Educational content mixed with soft offers',
          'Segment-specific campaign variants',
          'Lead scoring integration for escalation',
        ],
        benefits: [
          'Nurture leads who are not ready to buy immediately',
          'Increase conversion rates over a longer buying cycle',
          'Fully hands-off once built and deployed',
        ],
        useCases: [
          'B2B company nurturing long sales-cycle prospects',
          'Online course creator warming cold audience to purchase',
          'Agency educating prospects about their services over time',
        ],
      },
      {
        id: 'behavioral-trigger-emails',
        title: 'Behavioral Trigger Emails',
        slug: 'behavioral-trigger-emails',
        shortDescription:
          'Send the right email the moment a subscriber takes a specific action.',
        description:
          'Automated emails triggered by real-time subscriber behavior — page visits, link clicks, product views, or inaction — delivering hyper-relevant messages that convert at higher rates than batch sends.',
        features: [
          'Real-time behavioral trigger setup',
          'Page-view and click-based automation',
          'Inactivity triggers for re-engagement',
          'Full ESP integration (Klaviyo, ActiveCampaign, Mailchimp)',
        ],
        benefits: [
          'Higher relevance = higher conversion rates',
          'React to buying signals immediately and automatically',
          'Reduce list churn by staying contextually relevant',
        ],
        useCases: [
          'Ecommerce store following up on product page visits',
          'SaaS product triggering help emails after feature non-use',
          'Course platform prompting completion after inactivity',
        ],
      },
      {
        id: 're-engagement-campaigns',
        title: 'Re-engagement Campaigns',
        slug: 're-engagement-campaigns',
        shortDescription:
          'Win back dormant subscribers before they churn or unsubscribe.',
        description:
          'Targeted re-engagement sequences for subscribers who have gone quiet — designed to rekindle interest, offer an incentive, and either re-engage or cleanly sunset unresponsive contacts.',
        features: [
          'Segment detection for inactive subscribers',
          'Multi-step re-engagement sequence',
          'Incentive-based and curiosity-based variants',
          'Automatic sunset flow for non-responders',
        ],
        benefits: [
          'Recover revenue from lapsed subscribers',
          'Improve list quality and deliverability',
          'Avoid paying for unengaged contacts in your ESP',
        ],
        useCases: [
          'Newsletter brand reactivating 90-day dormant readers',
          'Ecommerce store recovering lapsed buyers',
          'SaaS product re-engaging churned trial users',
        ],
      },
      {
        id: 'newsletter-automation',
        title: 'Newsletter Automation',
        slug: 'newsletter-automation',
        shortDescription:
          'Automate your newsletter with dynamic, personalized content at scale.',
        description:
          'A fully automated newsletter system that curates, generates, and sends personalized content to segments of your list — on a consistent schedule, without a dedicated content team.',
        features: [
          'Content curation and AI-assisted copy generation',
          'Segment-based personalization',
          'Automated send scheduling',
          'Performance tracking per send',
        ],
        benefits: [
          'Maintain consistent email presence without weekly manual effort',
          'Personalize newsletters per subscriber segment',
          'Scale content output without additional hires',
        ],
        useCases: [
          'Media brand sending weekly curated roundups',
          'B2B company maintaining thought-leadership communication',
          'Creator monetizing email audience with consistent content',
        ],
      },
    ],
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    slug: 'whatsapp-automation',
    shortDescription:
      'Automate customer communication, broadcasts, and transactional flows inside WhatsApp Business.',
    fullDescription:
      'ElanorAI builds complete WhatsApp automation systems using the official Business API — from broadcast campaigns and order confirmations to support flows and payment reminders — all compliant and conversion-focused.',
    icon: 'MessageCircle',
    color: '#16A34A',
    category: 'Customer Experience',
    features: [
      'WhatsApp Business API integration',
      'Broadcast campaigns to segmented contact lists',
      'Transactional notification flows',
      'Conversational bot for support and sales',
      'Payment reminder and follow-up flows',
      'Rich media messaging (images, PDFs, CTAs)',
    ],
    benefits: [
      'Achieve 90%+ open rates vs. 20–25% for email',
      'Reach customers on their most-used messaging app',
      'Automate high-touch communication at scale',
      'Drive action with interactive message templates',
    ],
    process: [
      {
        step: 1,
        title: 'API Setup',
        description:
          'We configure your WhatsApp Business API account, verify your number, and set up message templates.',
      },
      {
        step: 2,
        title: 'Flow Design',
        description:
          'We design your conversation flows, broadcast logic, and automated trigger sequences.',
      },
      {
        step: 3,
        title: 'Integration',
        description:
          'We connect WhatsApp to your CRM, ecommerce platform, or payment system as required.',
      },
      {
        step: 4,
        title: 'Launch & Monitor',
        description:
          'We go live, monitor message delivery and engagement, and optimize flows.',
      },
    ],
    pricing: 'Starting at $1,800',
    timeline: '1–2 weeks',
    subServices: [
      {
        id: 'whatsapp-business-bot',
        title: 'WhatsApp Business Bot',
        slug: 'whatsapp-business-bot',
        shortDescription:
          'A conversational AI bot that handles customer queries directly in WhatsApp.',
        description:
          'A fully automated WhatsApp bot that responds to inbound messages, answers FAQs, routes inquiries, and collects lead information — operating as your always-on WhatsApp support and sales assistant.',
        features: [
          'Intent detection and automated responses',
          'Menu-driven and conversational flow options',
          'CRM and helpdesk integration',
          'Human handoff with full context',
        ],
        benefits: [
          'Instant WhatsApp responses around the clock',
          'Handle high message volumes without support staff',
          'Capture leads directly from WhatsApp conversations',
        ],
        useCases: [
          'Ecommerce brand managing order and product queries',
          'Service business qualifying WhatsApp leads',
          'Healthcare provider answering appointment queries',
        ],
      },
      {
        id: 'broadcast-campaigns',
        title: 'Broadcast Campaigns',
        slug: 'broadcast-campaigns',
        shortDescription:
          'Send targeted WhatsApp broadcasts to segmented lists with 90%+ open rates.',
        description:
          'Managed WhatsApp broadcast campaigns to opted-in contacts — promotional offers, product launches, event announcements — delivered to segmented lists with personalization and tracking.',
        features: [
          'Compliant opt-in list management',
          'Segment-based broadcast targeting',
          'Rich media message templates',
          'Delivery and engagement tracking',
        ],
        benefits: [
          'Higher open and click rates than any email campaign',
          'Reach your audience directly on their phone',
          'Drive immediate action from time-sensitive offers',
        ],
        useCases: [
          'Retailer promoting flash sales to loyal customers',
          'Event organizer sending reminders to registrants',
          'Brand launching new products to engaged followers',
        ],
      },
      {
        id: 'order-confirmation-flow',
        title: 'Order Confirmation Flow',
        slug: 'order-confirmation-flow',
        shortDescription:
          'Send instant, branded order confirmations and updates via WhatsApp.',
        description:
          'Automated order confirmation and status update messages sent through WhatsApp after purchase — replacing generic email notifications with high-visibility, interactive messages.',
        features: [
          'Order confirmation message triggers',
          'Shipping and delivery status updates',
          'Interactive CTAs (track order, contact support)',
          'Ecommerce platform integration',
        ],
        benefits: [
          'Higher engagement than email order confirmations',
          'Reduce inbound order status queries',
          'Strengthen post-purchase brand experience',
        ],
        useCases: [
          'Shopify store moving order notifications to WhatsApp',
          'DTC brand improving post-purchase communication',
          'Marketplace offering real-time order updates',
        ],
      },
      {
        id: 'customer-support-flow',
        title: 'Customer Support Flow',
        slug: 'customer-support-flow',
        shortDescription:
          'A structured support flow inside WhatsApp that resolves issues fast.',
        description:
          'A menu-driven and AI-assisted WhatsApp support flow that guides customers through issue resolution — covering returns, order issues, billing, and escalation — without requiring human agents for routine queries.',
        features: [
          'Structured support menus',
          'AI-powered query resolution',
          'Return and refund initiation flows',
          'Escalation to human agent when needed',
        ],
        benefits: [
          'Resolve support issues without leaving WhatsApp',
          'Reduce email and phone support volume',
          'Faster resolution for customers, fewer tickets for you',
        ],
        useCases: [
          'Ecommerce store handling returns via WhatsApp',
          'Service business managing booking changes',
          'Subscription brand handling cancellation requests',
        ],
      },
      {
        id: 'payment-reminder-flow',
        title: 'Payment Reminder Flow',
        slug: 'payment-reminder-flow',
        shortDescription:
          'Recover overdue payments with automated, professional WhatsApp reminders.',
        description:
          'Automated payment reminder sequences sent via WhatsApp for overdue invoices, subscription renewals, or installment payments — improving collection rates without awkward manual follow-ups.',
        features: [
          'Invoice-triggered reminder sequences',
          'Escalating reminder cadence',
          'Direct payment link in message',
          'Stop trigger on payment received',
        ],
        benefits: [
          'Improve payment collection rates significantly',
          'Reduce debtor management time for your team',
          'Professional, non-intrusive reminders that get seen',
        ],
        useCases: [
          'Agency recovering overdue client invoices',
          'SaaS business reducing subscription payment failures',
          'Lending company managing installment reminders',
        ],
      },
    ],
  },
  {
    id: 'crm-automation',
    title: 'CRM Automation',
    slug: 'crm-automation',
    shortDescription:
      'Automate your CRM workflows so your sales team spends time selling, not managing data.',
    fullDescription:
      'ElanorAI builds CRM automation systems across HubSpot, Salesforce, and Pipedrive — automating data entry, pipeline movement, deal stage triggers, and reporting so your revenue team always has accurate, actionable information.',
    icon: 'Database',
    color: '#2563EB',
    category: 'Operations',
    features: [
      'HubSpot and Salesforce workflow automation',
      'Automated pipeline stage transitions',
      'Deal stage trigger actions',
      'Automated reporting and dashboards',
      'Contact and company data enrichment',
      'Integration with sales tools and communication channels',
    ],
    benefits: [
      'Eliminate hours of manual CRM admin per rep per week',
      'Ensure pipeline accuracy for better forecasting',
      'Trigger the right action at every deal stage automatically',
      'Get real-time reporting without manual data pulling',
    ],
    process: [
      {
        step: 1,
        title: 'CRM Audit',
        description:
          'We audit your current CRM setup, pipeline stages, data quality, and automation gaps.',
      },
      {
        step: 2,
        title: 'Workflow Mapping',
        description:
          'We map the ideal automated workflow for each pipeline stage, trigger, and team action.',
      },
      {
        step: 3,
        title: 'Build & Configure',
        description:
          'We build automations inside your CRM using native tools and integrations with your existing stack.',
      },
      {
        step: 4,
        title: 'Training & Handoff',
        description:
          'We train your team on the new workflows and provide documentation for ongoing management.',
      },
    ],
    pricing: 'Starting at $2,200',
    timeline: '2–4 weeks',
    subServices: [
      {
        id: 'hubspot-automation',
        title: 'HubSpot Automation',
        slug: 'hubspot-automation',
        shortDescription:
          'Build intelligent HubSpot workflows that run your sales and marketing processes automatically.',
        description:
          'End-to-end HubSpot automation covering contact lifecycle management, deal pipeline automation, email sequences, and reporting — turning HubSpot into a fully active revenue system rather than a passive database.',
        features: [
          'Contact lifecycle stage automation',
          'Deal creation and pipeline movement triggers',
          'Automated email sequences via HubSpot',
          'Workflow-based lead assignment and routing',
        ],
        benefits: [
          'Get full value from your HubSpot subscription',
          'Reduce manual sales admin by 80%',
          'Consistent, automated follow-up at every stage',
        ],
        useCases: [
          'B2B company automating their HubSpot sales pipeline',
          'Marketing team building HubSpot nurture campaigns',
          'Agency managing multiple client pipelines in HubSpot',
        ],
      },
      {
        id: 'salesforce-workflows',
        title: 'Salesforce Workflows',
        slug: 'salesforce-workflows',
        shortDescription:
          'Automate Salesforce processes to eliminate manual work across your sales org.',
        description:
          'Custom Salesforce automation using Flow Builder, Process Builder, and Apex triggers — automating lead routing, opportunity updates, task creation, and approval processes across your sales team.',
        features: [
          'Salesforce Flow automation builds',
          'Lead and opportunity routing rules',
          'Automated task and activity logging',
          'Approval process automation',
        ],
        benefits: [
          'Salesforce becomes a true automation engine, not just a CRM',
          'Reduce admin burden across your entire sales org',
          'Enforce process consistency across all reps',
        ],
        useCases: [
          'Enterprise sales team automating Salesforce opportunity management',
          'RevOps team building Salesforce automation for SDR workflows',
          'SaaS company automating Salesforce with product usage data',
        ],
      },
      {
        id: 'pipeline-automation',
        title: 'Pipeline Automation',
        slug: 'pipeline-automation',
        shortDescription:
          'Automate deal movement through your pipeline based on real sales signals.',
        description:
          'Intelligent pipeline automation that moves deals between stages based on defined triggers — email replies, meetings booked, proposals sent — keeping your pipeline accurate without rep intervention.',
        features: [
          'Trigger-based deal stage progression',
          'Stale deal detection and alerts',
          'Automatic task creation per stage',
          'Pipeline health dashboards',
        ],
        benefits: [
          'Pipeline always reflects actual sales status',
          'Managers get accurate forecasts without chasing reps',
          'Reps know exactly what to do at each stage',
        ],
        useCases: [
          'Sales team struggling with stale, inaccurate pipelines',
          'Manager needing reliable weekly forecast data',
          'RevOps team standardizing pipeline management across reps',
        ],
      },
      {
        id: 'deal-stage-triggers',
        title: 'Deal Stage Triggers',
        slug: 'deal-stage-triggers',
        shortDescription:
          'Trigger the right action — email, task, notification — the moment a deal changes stage.',
        description:
          'Automated trigger systems that fire the correct next action every time a deal advances or stalls — sending follow-up emails, notifying managers, creating tasks, or updating external systems.',
        features: [
          'Stage-change trigger configuration',
          'Multi-action trigger sequences',
          'External system notifications (Slack, email)',
          'Customizable per pipeline and stage',
        ],
        benefits: [
          'Nothing falls through the cracks at any deal stage',
          'Reps get real-time next-step guidance',
          'Reduce deal slippage through proactive triggers',
        ],
        useCases: [
          'Sales team triggering proposal sends when demo is completed',
          'Manager notified automatically when a high-value deal stalls',
          'Finance team alerted when a deal reaches "closed-won"',
        ],
      },
      {
        id: 'reporting-automation',
        title: 'Reporting Automation',
        slug: 'reporting-automation',
        shortDescription:
          'Automate sales and revenue reporting so leadership always has current data.',
        description:
          'Automated reporting workflows that pull CRM data, calculate key metrics, and deliver regular reports to stakeholders — replacing manual spreadsheet updates with accurate, scheduled intelligence.',
        features: [
          'Automated weekly and monthly report generation',
          'CRM data aggregation and KPI calculation',
          'Delivery via email, Slack, or dashboard',
          'Custom metric tracking per team or pipeline',
        ],
        benefits: [
          'Leadership always has current pipeline and revenue data',
          'Eliminate manual reporting work for RevOps',
          'Faster, data-driven decision-making',
        ],
        useCases: [
          'VP of Sales automating their Monday pipeline report',
          'RevOps team replacing manual Excel reporting',
          'CEO receiving automated weekly business performance summaries',
        ],
      },
    ],
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbots',
    slug: 'ai-chatbots',
    shortDescription:
      'Deploy intelligent chatbots on your website that capture leads, answer questions, and book meetings — 24/7.',
    fullDescription:
      'ElanorAI builds custom AI chatbots trained on your business knowledge that engage website visitors, qualify leads, handle support queries, and route conversations — turning passive traffic into active pipeline.',
    icon: 'Workflow',
    color: '#9333EA',
    category: 'Customer Experience',
    features: [
      'Custom AI trained on your knowledge base',
      'Lead capture and qualification flows',
      'Product recommendation conversations',
      'Booking and scheduling integration',
      'Support escalation workflows',
      'Multi-page website deployment',
    ],
    benefits: [
      'Engage every website visitor at the right moment',
      'Capture leads outside of business hours',
      'Qualify prospects before they reach your sales team',
      'Reduce support load with self-service answers',
    ],
    process: [
      {
        step: 1,
        title: 'Goal Definition',
        description:
          'We identify the primary goal of your chatbot — lead capture, support, booking, or sales — and design accordingly.',
      },
      {
        step: 2,
        title: 'Knowledge Base Training',
        description:
          'We train the AI on your website content, FAQs, product information, and brand voice.',
      },
      {
        step: 3,
        title: 'Flow Build & Integration',
        description:
          'We build conversation flows, connect the chatbot to your CRM or calendar, and embed it on your site.',
      },
      {
        step: 4,
        title: 'Launch & Refinement',
        description:
          'We go live, monitor conversations, and refine responses and flows based on real visitor interactions.',
      },
    ],
    pricing: 'Starting at $1,200',
    timeline: '1–2 weeks',
    subServices: [
      {
        id: 'website-lead-capture-bot',
        title: 'Website Lead Capture Bot',
        slug: 'website-lead-capture-bot',
        shortDescription:
          'Proactively engage website visitors and convert them into qualified leads.',
        description:
          'A smart website chatbot that initiates conversations at the right moment, asks qualifying questions, captures contact details, and pushes leads into your CRM — automatically, without a salesperson present.',
        features: [
          'Proactive trigger logic (time on page, exit intent)',
          'Multi-step qualification conversation',
          'CRM integration and lead push',
          'Calendar booking for high-intent visitors',
        ],
        benefits: [
          'Capture leads from traffic you are already paying for',
          'Qualify visitors before they leave without converting',
          'Fill your pipeline from website visits alone',
        ],
        useCases: [
          'B2B SaaS company converting pricing page visitors',
          'Agency capturing service inquiry leads from their homepage',
          'Consultant booking discovery calls from their website',
        ],
      },
      {
        id: 'faq-knowledge-base-bot',
        title: 'FAQ & Knowledge Base Bot',
        slug: 'faq-knowledge-base-bot',
        shortDescription:
          'Answer visitor questions instantly with an AI trained on your knowledge base.',
        description:
          'A knowledge-base-powered chatbot that answers product, service, pricing, and policy questions accurately — reducing the volume of queries that reach your support or sales team.',
        features: [
          'Trained on your website, docs, and FAQs',
          'Natural language understanding for varied questions',
          'Escalation flow for unanswered queries',
          'Continuous learning from new questions',
        ],
        benefits: [
          'Deflect common pre-sale questions automatically',
          'Reduce repetitive support conversations',
          'Always-on, consistent answers across your site',
        ],
        useCases: [
          'Software product reducing trial user support questions',
          'Ecommerce store answering shipping and returns queries',
          'Professional service firm handling pricing and process questions',
        ],
      },
      {
        id: 'product-recommendation-bot',
        title: 'Product Recommendation Bot',
        slug: 'product-recommendation-bot',
        shortDescription:
          'Guide visitors to the right product through a conversational recommendation experience.',
        description:
          'A guided recommendation chatbot that asks targeted questions and surfaces the most suitable products or services — mimicking an expert sales conversation without a sales rep on standby.',
        features: [
          'Conversational product quiz logic',
          'Dynamic product suggestions based on responses',
          'Integration with product catalog or service menu',
          'Lead capture for non-converting browsers',
        ],
        benefits: [
          'Increase conversion rates from undecided visitors',
          'Reduce decision fatigue for new customers',
          'Upsell naturally through conversation',
        ],
        useCases: [
          'Ecommerce brand helping first-time buyers choose the right product',
          'SaaS company matching visitors to the right plan',
          'Supplement brand recommending products by health goal',
        ],
      },
      {
        id: 'booking-scheduling-bot',
        title: 'Booking & Scheduling Bot',
        slug: 'booking-scheduling-bot',
        shortDescription:
          'Let visitors book meetings, demos, or appointments directly through chat.',
        description:
          'A chatbot that qualifies visitors, checks real-time calendar availability, and books appointments or demos on the spot — removing friction from the booking process entirely.',
        features: [
          'Real-time calendar availability checking',
          'Qualification questions before booking',
          'Confirmation and reminder automation',
          'Integration with Calendly, Google Calendar, Cal.com',
        ],
        benefits: [
          'Convert website visitors directly into booked meetings',
          'Reduce friction in the scheduling process',
          'Qualify prospects before they reach your calendar',
        ],
        useCases: [
          'Consultant booking discovery calls from their website',
          'SaaS company booking product demos',
          'Healthcare provider allowing patient appointment booking',
        ],
      },
      {
        id: 'support-escalation-bot',
        title: 'Support & Escalation Bot',
        slug: 'support-escalation-bot',
        shortDescription:
          'Handle common support issues and escalate complex cases intelligently.',
        description:
          'A support chatbot that resolves tier-1 issues automatically and escalates unresolved cases to a human agent with full conversation context — reducing load on your support team without degrading service.',
        features: [
          'Automated tier-1 support resolution',
          'Sentiment detection for priority escalation',
          'Full context handoff to human agents',
          'Helpdesk ticket creation on escalation',
        ],
        benefits: [
          'Deflect 50–60% of support conversations',
          'Human agents receive full context, no recaps needed',
          'Faster resolution times overall',
        ],
        useCases: [
          'SaaS company reducing tier-1 support ticket volume',
          'Ecommerce store handling post-purchase support',
          'Agency managing client query routing',
        ],
      },
    ],
  },
  {
    id: 'appointment-booking-automation',
    title: 'Appointment Booking Automation',
    slug: 'appointment-booking-automation',
    shortDescription:
      'Automate your entire booking process — from scheduling to reminders to no-show recovery.',
    fullDescription:
      'ElanorAI builds end-to-end appointment booking automation systems that reduce no-shows, eliminate manual scheduling, and fill your calendar efficiently — whether you manage 10 or 10,000 appointments a month.',
    icon: 'Calendar',
    color: '#0284C7',
    category: 'Operations',
    features: [
      'Calendar integration and availability syncing',
      'Automated booking confirmation flows',
      'Reminder and follow-up sequences',
      'Rescheduling and cancellation automation',
      'No-show recovery workflows',
      'Multi-calendar sync for team scheduling',
    ],
    benefits: [
      'Reduce no-show rates by 40–60%',
      'Eliminate back-and-forth scheduling emails',
      'Fill cancelled slots automatically with waitlist contacts',
      'Save hours of manual scheduling admin per week',
    ],
    process: [
      {
        step: 1,
        title: 'Booking Flow Audit',
        description:
          'We review your current scheduling process, tools, and no-show rates to design the right automation.',
      },
      {
        step: 2,
        title: 'System Design',
        description:
          'We design the full booking, reminder, and recovery flow with the appropriate tools and integrations.',
      },
      {
        step: 3,
        title: 'Build & Integrate',
        description:
          'We build the automation and integrate it with your calendar, CRM, and communication tools.',
      },
      {
        step: 4,
        title: 'Launch & Monitor',
        description:
          'We launch the system and monitor no-show rates, booking completions, and recovery flow performance.',
      },
    ],
    pricing: 'Starting at $1,500',
    timeline: '1–2 weeks',
    subServices: [
      {
        id: 'calendar-integration-bot',
        title: 'Calendar Integration Bot',
        slug: 'calendar-integration-bot',
        shortDescription:
          'A smart bot that handles appointment booking with real-time calendar availability.',
        description:
          'A fully automated booking bot integrated with your live calendar that lets prospects or clients book appointments directly — checking real-time availability, capturing booking details, and confirming instantly.',
        features: [
          'Real-time calendar availability sync',
          'Multi-platform integration (Google, Outlook, Calendly)',
          'Automated booking confirmation messages',
          'Pre-booking qualification questions',
        ],
        benefits: [
          'Remove the back-and-forth of manual scheduling',
          'Books appointments 24/7 without your input',
          'Reduce time from inquiry to booked appointment',
        ],
        useCases: [
          'Coach allowing clients to self-book sessions',
          'Sales team enabling prospects to book demos directly',
          'Healthcare provider letting patients book consultations',
        ],
      },
      {
        id: 'reminder-followup-system',
        title: 'Reminder & Follow-up System',
        slug: 'reminder-followup-system',
        shortDescription:
          'Send automated reminders that drastically reduce appointment no-shows.',
        description:
          'Multi-channel reminder sequences sent automatically before every appointment — combining email, SMS, and WhatsApp at optimized intervals to maximize attendance rates.',
        features: [
          'Multi-step reminder cadence (48hr, 24hr, 1hr)',
          'Email, SMS, and WhatsApp delivery options',
          'One-click confirm and reschedule options',
          'No-show rate tracking and reporting',
        ],
        benefits: [
          'Reduce no-shows by up to 60% with consistent reminders',
          'Clients can confirm or reschedule in one click',
          'Zero manual reminder effort from your team',
        ],
        useCases: [
          'Medical clinic reducing appointment no-shows',
          'Personal trainer managing client session attendance',
          'B2B company reducing demo no-show rates',
        ],
      },
      {
        id: 'rescheduling-automation',
        title: 'Rescheduling Automation',
        slug: 'rescheduling-automation',
        shortDescription:
          'Let clients reschedule seamlessly without back-and-forth communication.',
        description:
          'An automated rescheduling flow that handles cancellations gracefully — offering alternative times, updating the calendar automatically, and notifying relevant parties — without manual intervention.',
        features: [
          'Self-service rescheduling links in all communications',
          'Automatic calendar update on reschedule',
          'Team and host notifications on change',
          'Buffer time and policy enforcement',
        ],
        benefits: [
          'Retain bookings that would otherwise be lost',
          'Reduce admin time managing reschedule requests',
          'Professional, frictionless experience for clients',
        ],
        useCases: [
          'Consultant managing a high volume of client meetings',
          'Service business handling last-minute schedule changes',
          'SaaS company managing recurring check-in meetings',
        ],
      },
      {
        id: 'no-show-recovery-flow',
        title: 'No-show Recovery Flow',
        slug: 'no-show-recovery-flow',
        shortDescription:
          'Automatically follow up with no-shows and recover the booking.',
        description:
          'An automated recovery sequence triggered when a client misses their appointment — sending a no-show acknowledgement, offering a rebooking link, and following up until the slot is recovered or the contact is disqualified.',
        features: [
          'Automatic no-show detection and trigger',
          'Rebooking offer with available time slots',
          'Multi-step follow-up if no response',
          'Disqualification flow for repeated no-shows',
        ],
        benefits: [
          'Recover a significant percentage of missed bookings',
          'Avoid losing warm prospects due to a single missed call',
          'Fully automated without rep involvement',
        ],
        useCases: [
          'Sales team recovering no-show demo prospects',
          'Service business rebooking missed consultation slots',
          'Clinic following up with patients who missed appointments',
        ],
      },
      {
        id: 'multi-calendar-sync',
        title: 'Multi-calendar Sync',
        slug: 'multi-calendar-sync',
        shortDescription:
          'Keep multiple team calendars synchronized and prevent double-bookings.',
        description:
          'A multi-calendar synchronization system that aggregates availability across team members, platforms, and time zones — ensuring accurate booking availability and eliminating scheduling conflicts.',
        features: [
          'Cross-platform calendar sync (Google, Outlook, iCal)',
          'Team availability aggregation',
          'Time zone management for global teams',
          'Conflict detection and prevention',
        ],
        benefits: [
          'Eliminate double-bookings across your team',
          'Accurate availability for clients booking from any time zone',
          'Single source of truth for all scheduling',
        ],
        useCases: [
          'Distributed team managing shared client scheduling',
          'Agency coordinating availability across account managers',
          'Healthcare practice syncing multiple provider calendars',
        ],
      },
    ],
  },
]

export function getAllServices(): Service[] {
  return services
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

export function getSubServiceBySlug(
  serviceSlug: string,
  subServiceSlug: string
): SubService | undefined {
  const service = getServiceBySlug(serviceSlug)
  if (!service) return undefined
  return service.subServices.find((sub) => sub.slug === subServiceSlug)
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((service) => service.category === category)
}
