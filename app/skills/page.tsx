'use client';

import { useState } from 'react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('seo');

  const marketingCategories = [
    {
      id: 'seo',
      name: 'SEO & Analytics',
      icon: 'ri-line-chart-line',
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 'content',
      name: 'Content Strategy',
      icon: 'ri-pen-nib-line',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'social',
      name: 'Paid & Organic Social',
      icon: 'ri-share-line',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 'btl',
      name: 'Brand & Outreach',
      icon: 'ri-user-voice-line',
      color: 'from-orange-500 to-red-500',
    }
  ];

  const digitalMarketingSkills = {
    seo: [
      ['International SEO', 'Zegal', 'Adapted search strategy for Hong Kong, Singapore, the UK, Australia and New Zealand. Monthly organic traffic rose from 13,000 to 18,900 visitors.'],
      ['Technical audits', 'Zegal', 'Checked crawlability and Core Web Vitals with Screaming Frog, Ahrefs, Lighthouse and PageSpeed Insights. Site health improved from 80% to 99%.'],
      ['Keyword research', 'Zegal', 'Grouped related searches and identified gaps in competitor coverage. The site ranked for 32,400 keywords, up from 28,000.'],
      ['Local SEO', 'Lalpurja Nepal', 'Updated Google Business Profile and optimized local search visibility alongside campaigns for 16 properties.'],
    ],
    content: [
      ['Copywriting & scripts', 'Changan Deepal', 'Wrote advertising scripts, taglines, social posts and WhatsApp promotions for electric vehicles.'],
      ['Editorial strategy', 'Happy Mountain Nepal', 'Guided writers on search intent for articles and landing pages, then reorganized site content during a redesign.'],
      ['Creative direction', 'Lalpurja Nepal', 'Led four writers and worked with editors and presenters on scripts for company and executive channels.'],
      ['AI-assisted production', 'Creative projects', 'Researched topics, drafted scripts and produced promotional flyers, campaign images and videos using tools including Canva and Veo 3.'],
    ],
    social: [
      ['Meta lead campaigns', 'BernHardt College', 'Designed a two-stage admissions campaign that brought in 51+ form leads at under US$1 each in June and July 2026.'],
      ['Performance analysis', 'BernHardt College', 'Used viewing data to prioritize Reels. Instagram views rose from 9,200 to over 70,000 across the first two reporting periods.'],
      ['Audience development', 'SOMTU VMAG', 'Revived the student video magazine and grew its following organically from 136 to 640 in two months.'],
      ['Recruitment campaigns', 'Lalpurja Nepal', 'Ran recruitment campaigns that supported 172 successful hires, separate from property advertising.'],
    ],
    btl: [
      ['Event activation', 'Changan Deepal', 'Coordinated Flying Car promotions at the NADA Auto Show for an audience of over 10,000 visitors.'],
      ['SMS marketing', 'Changan Deepal', 'Tracked delivery for national campaigns targeting over 80,000 recipients. The delivery rate was 83%.'],
      ['Production coordination', 'Changan Deepal', 'Coordinated talent, vendors and production crews for photo and video shoots.'],
      ['Stakeholder management', 'SOMTU', 'Worked with faculty and the University of Barcelona on the launch of a postgraduate diploma in sustainable business management.'],
    ],
  };

  const notableAchievements = [
    { metric: "45%", label: "Organic Traffic Growth" },
    { metric: "1,000+", label: "Property Inquiries" },
    { metric: "32,400+", label: "Organic Keywords" },
    { metric: "6,730+", label: "High-Quality Backlinks" },
    { metric: "10,000+", label: "Auto Show Visitors" },
    { metric: "80,000+", label: "SMS Recipients" }
  ];

  return (
    <div className="min-h-screen bg-navy text-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-3">Expertise</p>
          <h1 className="font-heading text-5xl lg:text-6xl font-bold mb-4">Skills & Capabilities</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            More than four years of work in search, paid media and content across education, technology, real estate and automotive brands.
          </p>
        </div>

        {/* Quick Achievement Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {notableAchievements.map((achievement, index) => (
            <div key={index} className="text-center p-4 bg-navy-light/50 rounded-2xl border border-white/8 hover:border-white/20 transition-all duration-300">
              <div className="text-2xl font-bold text-blue-400">
                {achievement.metric}
              </div>
              <div className="text-xs text-gray-400 mt-1 leading-tight">
                {achievement.label}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Skill Categories */}
        <div className="rounded-2xl border border-white/8 bg-navy-light/50 p-8 mb-12 backdrop-blur-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {marketingCategories.map((category) => (
              <button
                key={category.id}
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`p-4 rounded-2xl transition-all duration-500 transform hover:scale-105 ${
                  activeCategory === category.id 
                    ? `bg-gradient-to-br ${category.color} text-white shadow-lg shadow-blue-500/20 scale-105`
                    : 'bg-navy-light/30 text-gray-400 hover:text-white hover:bg-navy-light/50 border border-white/5'
                }`}
              >
                <i className={`${category.icon} text-2xl mb-2 block`}></i>
                <span className="font-semibold text-sm">{category.name}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2" aria-live="polite">
            {digitalMarketingSkills[activeCategory as keyof typeof digitalMarketingSkills].map(([name, company, example]) => (
              <article key={name} className="rounded-xl border border-white/10 p-5">
                <p className="text-sm text-blue-300">{company}</p>
                <h2 className="my-2 text-xl font-semibold">{name}</h2>
                <p className="leading-relaxed text-gray-300">{example}</p>
              </article>
            ))}
          </div>
        </div>
        <h2 className="mb-8 text-center text-3xl font-bold">Tools & platforms</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            ['Search & analytics', 'GA4, Search Console, Ahrefs, Semrush, Ubersuggest, Screaming Frog, Lighthouse, PageSpeed Insights'],
            ['Campaigns & reporting', 'Meta Ads Manager, Meta Business Suite, Google Ads, HubSpot, Mailchimp, Excel'],
            ['Creative production', 'Canva, ChatGPT, Copilot, Nano Banana, Veo 3'],
            ['Web development', 'WordPress, Vercel, Codex'],
          ].map(([name, tools]) => (
            <section key={name} className="border-t border-white/10 pt-4">
              <h3 className="font-semibold text-blue-300">{name}</h3>
              <p className="mt-2 text-gray-300">{tools}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
