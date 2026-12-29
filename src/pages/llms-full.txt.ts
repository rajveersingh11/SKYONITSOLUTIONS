import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { SERVICES } from '../data/services';
import { BLOG_POSTS } from '../data/blog';

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# SKYON IT SOLUTIONS — Full Knowledge Graph & FAQ Reference',
    '',
    `> ${SITE.description}`,
    '',
    '## Company Identity & Leadership',
    `- Brand Name: SKYON IT SOLUTIONS (also known as SKYON, Skyon IT)`,
    `- Website: ${SITE.url}/`,
    `- Email: ${SITE.email}`,
    `- Phone / WhatsApp: ${SITE.phone}`,
    `- WhatsApp Direct: ${SITE.whatsappUrl}`,
    `- Location: Rajasthan, India (serving India, United States, United Kingdom, UAE, and global clients)`,
    `- Languages: English, Hindi`,
    '- Leadership:',
    '  - Rajveer Singh Shekhawat — Co-founder & Managing Director (https://www.linkedin.com/in/rajveer-singh-shekhawat-403a5824a/)',
    '  - Rajat Kumar — Co-founder (https://www.linkedin.com/in/rajat-kumarofficial/)',
    `- LinkedIn: ${SITE.linkedinUrl}`,
    `- Instagram: ${SITE.instagramUrl}`,
    `- Clutch: ${SITE.clutchUrl}`,
    '',
    '## Services & Frequently Asked Questions',
    '',
  ];

  for (const service of SERVICES) {
    lines.push(`### ${service.title} (${SITE.url}/services/${service.slug}/)`);
    lines.push(`- Summary: ${service.description}`);
    lines.push(`- Overview: ${service.longDescription}`);
    if (service.keyMetrics?.length) {
      lines.push('- Key Metrics:');
      for (const m of service.keyMetrics) {
        lines.push(`  - ${m.value} ${m.label}: ${m.context}`);
      }
    }
    if (service.deliverables?.length) {
      lines.push('- Deliverables:');
      for (const d of service.deliverables) {
        lines.push(`  - ${d.title}: ${d.description}`);
      }
    }
    if (service.faqs?.length) {
      lines.push('- FAQs:');
      for (const faq of service.faqs) {
        lines.push(`  - Q: ${faq.question}`);
        lines.push(`    A: ${faq.answer}`);
      }
    }
    lines.push('');
  }

  lines.push('## Engineering & SEO Guides (with Direct Answers & FAQs)');
  lines.push('');

  for (const post of BLOG_POSTS) {
    lines.push(`### ${post.title} (${SITE.url}/blog/${post.slug}/)`);
    lines.push(`- Category: ${post.category} | Published: ${post.publishedDate}${post.modifiedDate ? ` | Updated: ${post.modifiedDate}` : ''}`);
    lines.push(`- Direct Summary: ${post.summary}`);
    if (post.sections?.length) {
      lines.push('- Key Topics:');
      for (const sec of post.sections) {
        lines.push(`  - ${sec.heading}`);
      }
    }
    if (post.faqs?.length) {
      lines.push('- FAQs:');
      for (const faq of post.faqs) {
        lines.push(`  - Q: ${faq.question}`);
        lines.push(`    A: ${faq.answer}`);
      }
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
