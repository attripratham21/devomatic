
"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  Search,
  CalendarDays,
  Clock3,
  BookOpen,
  Menu,
  X,
} from "lucide-react";

// SAME DEVOMATIC HEADER — NO NEW HEADER FILE

function BlogHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <Link
        href="/"
        className="brand brand-logo"
        onClick={closeMenu}
        aria-label="Devomatic home"
      >
        <Image
          src="/images/devomatic-logo.webp"
          alt="Devomatic"
          width={225}
          height={36}
          priority
        />
      </Link>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <Link href="/services" onClick={closeMenu}>Services</Link>
        <Link href="/products" onClick={closeMenu}>Products</Link>
        <Link href="/industries" onClick={closeMenu}>Industries</Link>
        <Link href="/portfolio" onClick={closeMenu}>Work</Link>
        <Link href="/pricing" onClick={closeMenu}>Pricing</Link>
        <Link href="/about" onClick={closeMenu}>About</Link>
        <Link href="/blog" onClick={closeMenu}>Journal</Link>
        <Link href="/contact" onClick={closeMenu}>Contact</Link>
      </nav>

      <Link className="nav-cta" href="/contact">
        Let's talk <ArrowUpRight size={15} />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}


const articles = [
  {
    slug: "why-small-business-needs-professional-website",
    category: "WEB DEVELOPMENT",
    date: "30 December 2026",
    readTime: "7 min read",
    title: "Why Every Small Business Needs a Professional Website in 2027",
    intro:
      "A professional website is no longer just an online brochure. It is a digital foundation that helps small businesses establish credibility, reach customers and generate enquiries around the clock.",
    sections: [
      {
        heading: "Your website is your digital first impression",
        paragraphs: [
          "Before contacting a business, customers often search for it online. They want to understand what the business offers, where it operates and whether it looks trustworthy.",
          "A well-designed website gives visitors a clear introduction to your services, experience, contact details and business identity. A poorly maintained website, or no website at all, can make potential customers hesitate.",
          "Social media profiles are useful, but they do not replace a website that you own and control."
        ]
      },
      {
        heading: "How a website helps your business grow",
        paragraphs: [
          "A professional website can support several parts of your business. It can explain your services, answer common questions, collect enquiries and direct visitors towards booking or purchasing.",
          "For example, a clinic can display its services and appointment information. A real estate agency can showcase properties. A local service provider can display its work, service areas and enquiry form.",
          "The important point is to design the website around what customers need to do, rather than simply adding attractive visuals."
        ]
      },
      {
        heading: "Build trust with clear information",
        paragraphs: [
          "Your website should clearly display your business name, services, contact information and relevant business details. Add genuine testimonials only when you have permission to use them.",
          "Use real project photographs, accurate service descriptions and a consistent visual identity. Avoid exaggerated claims and fabricated reviews.",
          "A professional website should make it easy for a visitor to understand why they should contact your business."
        ]
      },
      {
        heading: "SEO helps customers discover your business",
        paragraphs: [
          "Search engine optimisation helps search engines understand your website and its relevance to user searches.",
          "Start with descriptive page titles, useful meta descriptions, readable URLs, mobile-friendly layouts and content that answers customer questions.",
          "Create separate service pages for your major offerings. A single homepage trying to rank for every service is rarely a good content strategy.",
          "Local businesses should also maintain accurate business information on their Google Business Profile."
        ]
      },
      {
        heading: "Mobile performance and speed matter",
        paragraphs: [
          "Many visitors will open your website on a smartphone. Navigation, text, forms and buttons must work properly on smaller screens.",
          "Compress images, avoid unnecessary scripts and test your pages on real devices. A visually impressive website that loads slowly or has broken forms is not doing its job.",
          "Performance, accessibility and usability should be part of the development process from the beginning."
        ]
      },
      {
        heading: "What should a small business website include?",
        paragraphs: [
          "A useful starting structure includes a homepage, about page, services page, contact page and privacy policy where applicable.",
          "Depending on your business, you may also need appointment booking, lead forms, customer portals, payment integration, product catalogues or a content section.",
          "Start with the features that solve real customer problems. Add complexity only when it has a clear business purpose."
        ]
      },
      {
        heading: "Final thoughts",
        paragraphs: [
          "A website cannot guarantee sales, rankings or business growth on its own. It needs useful content, a clear offer, effective marketing and a reliable customer experience.",
          "However, a well-built website gives your business a foundation that you can improve and grow over time.",
          "At Devomatic, we build modern business websites and digital solutions designed around practical business requirements."
        ]
      }
    ],
    faqs: [
      ["How much does a small business website cost?", "The cost depends on the number of pages, design requirements, integrations and ongoing support. Request a project-specific estimate rather than relying on a single fixed price."],
      ["Does every small business need a website?", "Not every business needs a complex website, but most can benefit from an owned online presence that explains services and makes contacting the business easy."],
      ["Can a website help generate leads?", "Yes. Clear service pages, useful calls to action, enquiry forms and relevant search visibility can help turn visitors into potential customers."]
    ]
  },
  {
    slug: "ai-automation-for-small-business",
    category: "AI & AUTOMATION",
    date: "30 December 2026",
    readTime: "8 min read",
    title: "AI Automation for Small Businesses: What Should You Automate First?",
    intro:
      "AI automation can help small businesses reduce repetitive work, respond faster and organise operations. The best starting point is not the most complicated AI tool. It is the task that repeatedly wastes time and can be automated safely.",
    sections: [
      {
        heading: "What is AI automation?",
        paragraphs: [
          "AI automation combines software workflows with artificial intelligence to perform or assist with tasks that would otherwise require manual work.",
          "Traditional automation follows predefined rules. AI-powered systems can also classify information, understand natural-language requests, summarise content and assist with decisions.",
          "AI does not make every process better. A poorly designed workflow can simply automate mistakes faster."
        ]
      },
      {
        heading: "Start with repetitive customer enquiries",
        paragraphs: [
          "Businesses often answer the same questions about services, pricing, availability and operating hours.",
          "A properly configured chatbot can answer approved frequently asked questions, collect contact details and route complex enquiries to a human team member.",
          "It should clearly identify itself as an automated assistant and avoid inventing answers, especially for financial, legal or healthcare questions."
        ]
      },
      {
        heading: "Automate lead capture and follow-ups",
        paragraphs: [
          "Enquiries can arrive through websites, email, social media and messaging applications. When these are handled manually, some leads may be missed.",
          "A workflow can capture enquiry details, categorise the request, notify the appropriate person and create a follow-up task.",
          "For example, a website enquiry form could automatically send a confirmation message and notify the sales team."
        ]
      },
      {
        heading: "Use automation for document and data handling",
        paragraphs: [
          "Businesses frequently process forms, invoices, applications and other documents. Automation can help extract information, organise records and flag missing fields.",
          "Human review should remain in place when errors could create financial, legal or operational consequences.",
          "Sensitive customer information should only be processed through systems with appropriate security, access controls and data-handling arrangements."
        ]
      },
      {
        heading: "Improve internal reporting",
        paragraphs: [
          "Managers often spend time collecting information from different spreadsheets and systems.",
          "Automated reports can bring together relevant figures, highlight changes and provide a consistent summary for review.",
          "The quality of the report depends on the accuracy of its source data. Always validate important metrics before making decisions."
        ]
      },
      {
        heading: "How to choose the first process to automate",
        paragraphs: [
          "List the tasks your team repeats every week. Estimate how much time each task consumes and how frequently errors occur.",
          "Choose a task with clear inputs, predictable steps and measurable results. Avoid starting with a process that requires complex judgement or handles high-risk decisions.",
          "Build a small pilot, measure the results and improve the workflow before expanding it."
        ]
      },
      {
        heading: "Common AI automation mistakes",
        paragraphs: [
          "Buying tools before understanding the problem is a common mistake. Another is automating a broken process without fixing its underlying issues.",
          "Businesses should also consider data privacy, access permissions, reliability, maintenance costs and human oversight.",
          "AI automation should support employees and improve operations, not create an unmonitored system that nobody understands."
        ]
      },
      {
        heading: "Final thoughts",
        paragraphs: [
          "The most valuable automation is often practical and relatively small. Start with a real operational bottleneck, define a measurable outcome and test the solution.",
          "Devomatic helps businesses explore custom software, AI-powered workflows and digital systems that support everyday operations."
        ]
      }
    ],
    faqs: [
      ["Is AI automation expensive for small businesses?", "Costs vary depending on workflow complexity, integrations, usage and maintenance. A focused workflow can be a more sensible starting point than a large custom AI platform."],
      ["Can AI automation replace employees?", "It can reduce repetitive tasks, but human oversight remains important for customer relationships, complex decisions and sensitive operations."],
      ["What should a business automate first?", "Start with repetitive, measurable and low-risk tasks such as enquiry routing, reminders, routine reporting or basic information organisation."]
    ]
  },
  {
    slug: "custom-crm-vs-ready-made-crm",
    category: "BUSINESS SOFTWARE",
    date: "30 December 2026",
    readTime: "8 min read",
    title: "Custom CRM vs Ready-Made CRM: Which Is Better for Your Business?",
    intro:
      "Choosing between a custom CRM and ready-made CRM software is an important business decision. The right option depends on your workflows, budget, integrations, scalability and the amount of flexibility your team actually needs.",
    sections: [
      {
        heading: "What does a CRM system do?",
        paragraphs: [
          "Customer Relationship Management software helps businesses organise customer information, track interactions, manage sales pipelines and coordinate follow-ups.",
          "A CRM can provide a central place for customer records, communication history, tasks and sales opportunities.",
          "Without a structured system, information can become scattered across spreadsheets, inboxes and individual employees' devices."
        ]
      },
      {
        heading: "What is a ready-made CRM?",
        paragraphs: [
          "A ready-made CRM is a product built for a broad range of businesses. It usually includes standard features such as contact management, sales pipelines, reporting and task tracking.",
          "Its main advantage is that businesses can often start using it quickly without commissioning a full software development project.",
          "However, businesses may need to adjust their processes to fit the product's available features."
        ]
      },
      {
        heading: "What is a custom CRM?",
        paragraphs: [
          "A custom CRM is developed around the workflows and requirements of a particular organisation.",
          "It can include tailored dashboards, approval processes, user roles, integrations and reporting structures.",
          "This flexibility can be valuable when standard products cannot support essential business operations efficiently.",
          "Custom development also brings responsibility for maintenance, security, hosting, updates and ongoing technical support."
        ]
      },
      {
        heading: "Cost and implementation",
        paragraphs: [
          "Ready-made CRM products generally have subscription pricing. The total cost may increase with the number of users, advanced features, integrations and storage.",
          "Custom CRM development usually requires a larger initial investment, followed by hosting, maintenance and support expenses.",
          "Do not compare only the initial price. Compare the total cost of ownership over the period you expect to use the system."
        ]
      },
      {
        heading: "Flexibility and integrations",
        paragraphs: [
          "A ready-made CRM may already connect to common email, marketing and productivity platforms.",
          "Custom software can be designed around specific integrations and internal workflows, but every integration needs development, testing and maintenance.",
          "Before choosing, list the systems your team currently uses and identify which connections are essential."
        ]
      },
      {
        heading: "Security and access control",
        paragraphs: [
          "Customer information needs appropriate protection regardless of which CRM approach you choose.",
          "Review user permissions, authentication, backups, audit logs, data retention and the provider's security documentation.",
          "For custom software, these requirements must be planned and implemented deliberately rather than treated as optional extras."
        ]
      },
      {
        heading: "When should you choose each option?",
        paragraphs: [
          "Choose a ready-made CRM when your requirements are standard, you need to start quickly and the available features fit your processes.",
          "Consider a custom CRM when your workflows are distinctive, integrations are essential or limitations in existing software create measurable operational problems.",
          "A hybrid approach may also work: start with an established CRM and build selected integrations or internal tools around it."
        ]
      },
      {
        heading: "Final thoughts",
        paragraphs: [
          "Custom software is not automatically better, and ready-made software is not automatically cheaper in the long run. The right decision depends on how well the system supports your actual business processes.",
          "Document your requirements, compare total costs and test the software with the people who will use it.",
          "Devomatic develops custom software, CRM portals and business-focused digital solutions based on practical operational needs."
        ]
      }
    ],
    faqs: [
      ["Is custom CRM better than ready-made CRM?", "Not necessarily. Custom CRM offers more flexibility, while ready-made CRM can be faster and less expensive to implement. Choose based on your requirements."],
      ["How long does custom CRM development take?", "Timelines depend on scope, integrations, security requirements and testing. A focused first version can be planned before adding advanced features."],
      ["Can a custom CRM integrate with existing software?", "Yes, when the other system provides a suitable API or integration method. Compatibility and ongoing maintenance should be assessed first."]
    ]
  }
];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();

    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(term) ||
        article.category.toLowerCase().includes(term) ||
        article.intro.toLowerCase().includes(term)
    );
  }, [search]);

  const article = articles.find((item) => item.slug === selected);

  // ARTICLE DETAIL PAGE
  if (article) {
    return (
      <>
        <BlogHeader />

        <main className="journal-static">
          <div className="journal-static-wrap">
            <button
              className="journal-back"
              onClick={() => setSelected(null)}
            >
              <ArrowLeft size={16} /> Back to Journal
            </button>

            <span className="journal-category">{article.category}</span>

            <h1>{article.title}</h1>

            <p className="journal-intro">{article.intro}</p>

            <div className="journal-meta">
              <span>
                <CalendarDays size={15} /> {article.date}
              </span>

              <span>
                <Clock3 size={15} /> {article.readTime}
              </span>
            </div>

            <div className="journal-body">
              {article.sections.map((section, index) => (
                <section key={section.heading}>
                  <span className="journal-section-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2>{section.heading}</h2>

                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}

              <section>
                <h2>Frequently asked questions</h2>

                {article.faqs.map(([question, answer]) => (
                  <div className="journal-faq" key={question}>
                    <h3>{question}</h3>
                    <p>{answer}</p>
                  </div>
                ))}
              </section>
            </div>

            <div className="journal-cta">
              <span>HAVE A PROJECT IN MIND?</span>

              <h2>
                Let's build something that works for your business.
              </h2>

              <Link href="/contact">
                Talk to Devomatic <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  // JOURNAL LISTING PAGE
  return (
    <>
      <BlogHeader />

      <main className="journal-static">
        <div className="journal-static-wrap">
          <span className="journal-eyebrow">
            IDEAS / INSIGHTS / TECHNOLOGY
          </span>

          <h1>
            Devomatic <em>Journal.</em>
          </h1>

          <p className="journal-intro">
            Practical insights on websites, custom software, AI automation and
            the technology helping businesses work smarter.
          </p>

          <div className="journal-search">
            <Search size={18} />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search articles..."
            />
          </div>

          <div className="journal-grid">
            {filtered.map((item) => (
              <article className="journal-card" key={item.slug}>
                <div className="journal-card-top">
                  <span>{item.category}</span>
                  <BookOpen size={20} />
                </div>

                <div className="journal-card-content">
                  <div className="journal-meta">
                    <span>
                      <CalendarDays size={14} /> {item.date}
                    </span>

                    <span>
                      <Clock3 size={14} /> {item.readTime}
                    </span>
                  </div>

                  <h2>{item.title}</h2>

                  <p>{item.intro}</p>

                  <button onClick={() => setSelected(item.slug)}>
                    Read article <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="journal-empty">
              No articles match your search.
            </p>
          )}

          <div className="journal-bottom-cta">
            <h2>Have a business challenge?</h2>

            <p>Let's find the right technology to solve it.</p>

            <Link href="/contact">
              Contact Devomatic <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
