const fs = require('fs');
const path = require('path');

const rootDir = 'd:\\Rikkei Education\\khoi_nguyen';

// Extra keys for missing short bios and descriptive texts
const extraKeys = {
  en: {
    "blog_popular_desc1": "Start your programming journey from scratch. This article outlines details on choosing a language, algorithmic thinking, and practice methods to build a solid career.",
    "testimonials_badge": "Testimonials",
    "instructor_marcus_bio_short": "Former Staff Engineer at Netflix. Specialized in high-performance browser rendering engines.",
    "instructor_elena_bio_short": "Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics.",
    "instructor_sarah_bio_short": "Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines.",
    "instructor_alistair_bio": "Principal Engineer specializing in high-throughput data pipes and partition resilience."
  },
  vi: {
    "blog_popular_desc1": "Bắt đầu hành trình lập trình từ con số 0. Bài viết này phác thảo chi tiết các bước chọn ngôn ngữ, phương pháp tư duy thuật toán và cách thực hành để xây dựng sự nghiệp vững vàng.",
    "testimonials_badge": "Đánh giá của học viên",
    "instructor_marcus_bio_short": "Cựu Kỹ sư tại Netflix. Chuyên sâu về công cụ dựng hình trình duyệt hiệu năng cao.",
    "instructor_elena_bio_short": "Nhà thiết kế giao diện chính tại Figma và Stripe. Đam mê công thái học trực quan.",
    "instructor_sarah_bio_short": "Nhà khoa học nghiên cứu có nhiều ấn phẩm tại NeurIPS. Chuyên về tối ưu hệ thống AI.",
    "instructor_alistair_bio": "Kỹ sư trưởng chuyên về các đường truyền dữ liệu lưu lượng lớn và khả năng phục hồi phân mảnh hệ thống."
  },
  ja: {
    "blog_popular_desc1": "プログラミングの旅をゼロから始めましょう。この記事では、言語の選択、アルゴリズム的思考法、および確固たるキャリアを築くための実践方法について詳しく説明します。",
    "testimonials_badge": "受講生の声",
    "instructor_marcus_bio_short": "元Netflixのシニアエンジニア。高性能ブラウザレンダリングエンジンのスペシャリスト。",
    "instructor_elena_bio_short": "FigmaとStripeの主要なインターフェースを設計したデザイナー。触覚人間工学に情熱を注ぐ。",
    "instructor_sarah_bio_short": "NeurIPSで論文を発表している研究科学者。予測モデリングパイプラインを専門とする。",
    "instructor_alistair_bio": "高スループットのデータパイプとパーティションの回復力を専門とするプリンシパルエンジニア。"
  }
};

// Update JSON files first
['en', 'vi', 'ja'].forEach(lang => {
  const jsonPath = path.join(rootDir, 'locales', `${lang}.json`);
  if (!fs.existsSync(jsonPath)) return;
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const merged = { ...data, ...extraKeys[lang] };
  fs.writeFileSync(jsonPath, JSON.stringify(merged, null, 2), 'utf8');
  console.log(`Updated locale file: ${lang}.json with remaining bio & blog keys`);
});

function replaceAll(content, search, replacement) {
  return content.split(search).join(replacement);
}

// 1. Process index.html
const indexPath = path.join(rootDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let content = fs.readFileSync(indexPath, 'utf8');
  
  // Category cards
  content = replaceAll(content, 
    '<h3 class="category-title">Engineering</h3>',
    '<h3 class="category-title" data-i18n="engineering_title">Engineering</h3>'
  );
  content = replaceAll(content,
    '<span class="category-count">14 Core Courses</span>',
    '<span class="category-count" data-i18n="engineering_courses">14 Core Courses</span>'
  );
  content = replaceAll(content,
    '<h3 class="category-title">Product Design</h3>',
    '<h3 class="category-title" data-i18n="design_title">Product Design</h3>'
  );
  content = replaceAll(content,
    '<span class="category-count">11 Core Courses</span>',
    '<span class="category-count" data-i18n="design_courses">11 Core Courses</span>'
  );
  content = replaceAll(content,
    '<h3 class="category-title">AI & Analytics</h3>',
    '<h3 class="category-title" data-i18n="ai_title">AI & Analytics</h3>'
  );
  content = replaceAll(content,
    '<span class="category-count">9 Core Courses</span>',
    '<span class="category-count" data-i18n="ai_courses">9 Core Courses</span>'
  );
  content = replaceAll(content,
    '<h3 class="category-title">Leadership</h3>',
    '<h3 class="category-title" data-i18n="leadership_title">Leadership</h3>'
  );
  content = replaceAll(content,
    '<span class="category-count">8 Core Courses</span>',
    '<span class="category-count" data-i18n="leadership_courses">8 Core Courses</span>'
  );

  // Trending Curriculums / Featured Programs
  content = replaceAll(content,
    '<div class="badge badge-secondary" style="margin-bottom: 1rem;">Trending Curriculums</div>',
    '<div class="badge badge-secondary" style="margin-bottom: 1rem;" data-i18n="trending_curriculums">Trending Curriculums</div>'
  );
  content = replaceAll(content,
    '<h2>Our Featured Programs</h2>',
    '<h2 data-i18n="featured_programs">Our Featured Programs</h2>'
  );
  content = replaceAll(content,
    '<p style="max-width: 60ch; margin-top: 0.5rem;">Explore intensive curriculums designed to solve real-world industrial complexities.</p>',
    '<p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="featured_programs_desc">Explore intensive curriculums designed to solve real-world industrial complexities.</p>'
  );
  content = replaceAll(content,
    '<a href="courses.html" class="btn btn-secondary" style="margin-bottom: 0.5rem;">View All Courses</a>',
    '<a href="courses.html" class="btn btn-secondary" style="margin-bottom: 0.5rem;" data-i18n="view_all_courses">View All Courses</a>'
  );

  // Mentors / Faculty in index.html
  content = replaceAll(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">World-Class Mentors</div>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="about_faculty_badge">World-Class Mentors</div>'
  );
  content = replaceAll(content,
    '<h2>Taught by Industry Executives</h2>',
    '<h2 data-i18n="instructor_title">Taught by Industry Executives</h2>'
  );
  content = replaceAll(content,
    '<p style="max-width: 60ch; margin: 0.5rem auto 0 auto;">Learn directly from leaders who have engineered products and infrastructure used by millions.</p>',
    '<p style="max-width: 60ch; margin: 0.5rem auto 0 auto;" data-i18n="instructor_desc">Learn directly from leaders who have engineered products and infrastructure used by millions.</p>'
  );
  content = replaceAll(content,
    '<h3 class="instructor-card-title">Marcus Chen</h3>',
    '<h3 class="instructor-card-title" data-i18n="instructor_marcus">Marcus Chen</h3>'
  );
  content = replaceAll(content,
    '<div class="instructor-card-role">Principal Systems Architect</div>',
    '<div class="instructor-card-role" data-i18n="instructor_marcus_role">Principal Systems Architect</div>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Former Staff Engineer at Netflix and Google. Specialized in high-performance distributed networking and browser runtime architecture.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_marcus_bio">Former Staff Engineer at Netflix and Google. Specialized in high-performance distributed networking and browser runtime architecture.</p>'
  );
  content = replaceAll(content,
    '<h3 class="instructor-card-title">Elena Rostova</h3>',
    '<h3 class="instructor-card-title" data-i18n="instructor_elena">Elena Rostova</h3>'
  );
  content = replaceAll(content,
    '<div class="instructor-card-role">VP of Product Design</div>',
    '<div class="instructor-card-role" data-i18n="instructor_elena_role">VP of Product Design</div>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics and micro-animation systems.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_elena_bio">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics and micro-animation systems.</p>'
  );
  content = replaceAll(content,
    '<h3 class="instructor-card-title">Sarah Jenkins</h3>',
    '<h3 class="instructor-card-title" data-i18n="instructor_sarah">Sarah Jenkins</h3>'
  );
  content = replaceAll(content,
    '<div class="instructor-card-role">Director of AI Research</div>',
    '<div class="instructor-card-role" data-i18n="instructor_sarah_role">Director of AI Research</div>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines and machine learning infrastructure optimization.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_sarah_bio">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines and machine learning infrastructure optimization.</p>'
  );

  // Testimonials in index.html
  content = replaceAll(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Testimonials</div>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="testimonials_badge">Testimonials</div>'
  );
  content = replaceAll(content,
    '<h2>Alumni Achievement</h2>',
    '<h2 data-i18n="alumni_achievement">Alumni Achievement</h2>'
  );
  content = replaceAll(content,
    '<p style="max-width: 60ch; margin-top: 0.5rem;">See how Vantage Academy has reshaped professional paths and technical horizons.</p>',
    '<p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="alumni_desc">See how Vantage Academy has reshaped professional paths and technical horizons.</p>'
  );
  content = replaceAll(content,
    '"The Enterprise Next.js course completely transformed how our engineering team builds software. Marcus Chen breaks down complex server actions and rendering rules in a way that generic YouTube tutorials simply cannot."',
    '<span data-i18n="testimonial_devon_quote">"The Enterprise Next.js course completely transformed how our engineering team builds software. Marcus Chen breaks down complex server actions and rendering rules in a way that generic YouTube tutorials simply cannot."</span>'
  );
  content = replaceAll(content,
    '<div class="testimonial-author-name">Devon Vance</div>',
    '<div class="testimonial-author-name" data-i18n="testimonial_devon_author">Devon Vance</div>'
  );
  content = replaceAll(content,
    '<div class="testimonial-author-role">Staff Engineer at Shopify</div>',
    '<div class="testimonial-author-role" data-i18n="testimonial_devon_role">Staff Engineer at Shopify</div>'
  );
  content = replaceAll(content,
    '"I thought I understood layout grids and design consistency until I took Elena\'s visual design class. The emphasis on spatial arithmetic, micro-interactions, and accessibility standards changed how I present mockups."',
    '<span data-i18n="testimonial_elena_quote">"I thought I understood layout grids and design consistency until I took Elena\'s visual design class. The emphasis on spatial arithmetic, micro-interactions, and accessibility standards changed how I present mockups."</span>'
  );
  content = replaceAll(content,
    '<div class="testimonial-author-name">Elena Rostova</div>',
    '<div class="testimonial-author-name" data-i18n="testimonial_elena_author">Elena Rostova</div>'
  );
  content = replaceAll(content,
    '<div class="testimonial-author-role">Product Designer at Vercel</div>',
    '<div class="testimonial-author-role" data-i18n="testimonial_elena_role">Product Designer at Vercel</div>'
  );
  content = replaceAll(content,
    '"The Machine Learning pipelines course saved us months of scaling errors. Managing training queues, models validation, and drift tracking are taught as strict engineering rules, not just notebook experiments."',
    '<span data-i18n="testimonial_alistair_quote">"The Machine Learning pipelines course saved us months of scaling errors. Managing training queues, models validation, and drift tracking are taught as strict engineering rules, not just notebook experiments."</span>'
  );
  content = replaceAll(content,
    '<div class="testimonial-author-name">Dr. Alistair Vance</div>',
    '<div class="testimonial-author-name" data-i18n="testimonial_alistair_author">Dr. Alistair Vance</div>'
  );
  content = replaceAll(content,
    '<div class="testimonial-author-role">Director of AI at Stripe</div>',
    '<div class="testimonial-author-role" data-i18n="testimonial_alistair_role">Director of AI at Stripe</div>'
  );

  // FAQ in index.html
  content = replaceAll(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">FAQ</div>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="faq_badge">FAQ</div>'
  );
  content = replaceAll(content,
    '<h2>Frequently Asked Questions</h2>',
    '<h2 data-i18n="faq_title">Frequently Asked Questions</h2>'
  );
  content = replaceAll(content,
    '<p style="max-width: 60ch; margin: 0.5rem auto 0 auto;">Answers to common questions regarding our curriculum and platform.</p>',
    '<p style="max-width: 60ch; margin: 0.5rem auto 0 auto;" data-i18n="faq_desc">Answers to common questions regarding our curriculum and platform.</p>'
  );
  
  content = replaceAll(content,
    'Yes, every course includes a verified digital certificate that you can download, verify, and link directly to your professional profiles like LinkedIn.',
    '<span data-i18n="faq_a1">Yes, every course includes a verified digital certificate that you can download, verify, and link directly to your professional profiles like LinkedIn.</span>'
  );
  content = replaceAll(content,
    'Absolutely. We offer a 14-day, no-questions-asked refund policy for all of our courses, provided you have not completed more than 20% of the material.',
    '<span data-i18n="faq_a2">Absolutely. We offer a 14-day, no-questions-asked refund policy for all of our courses, provided you have not completed more than 20% of the material.</span>'
  );
  content = replaceAll(content,
    'All of our standard curriculum courses are 100% self-paced. You gain lifetime access to all learning content and updates immediately upon purchase.',
    '<span data-i18n="faq_a3">All of our standard curriculum courses are 100% self-paced. You gain lifetime access to all learning content and updates immediately upon purchase.</span>'
  );
  content = replaceAll(content,
    'Yes, every student gains access to our private Discord community where instructors host weekly office hours and peer-review student project submissions.',
    '<span data-i18n="faq_a4">Yes, every student gains access to our private Discord community where instructors host weekly office hours and peer-review student project submissions.</span>'
  );

  // Newsletter in index.html
  content = replaceAll(content,
    '<div class="badge badge-primary">Curated Insights</div>',
    '<div class="badge badge-primary" data-i18n="newsletter_badge">Curated Insights</div>'
  );
  content = replaceAll(content,
    '<h2>Join the Vantage Dispatch</h2>',
    '<h2 data-i18n="newsletter_title">Join the Vantage Dispatch</h2>'
  );
  content = replaceAll(content,
    'Deep-dives on systems engineering, spatial UI paradigms, and AI workflow automation. Sent once a fortnight. No marketing fluff.',
    '<span data-i18n="newsletter_desc">Deep-dives on systems engineering, spatial UI paradigms, and AI workflow automation. Sent once a fortnight. No marketing fluff.</span>'
  );
  content = replaceAll(content,
    'data-i18n="newsletter_placeholder"',
    'data-i18n-placeholder="newsletter_placeholder"'
  );
  content = replaceAll(content,
    '<button type="submit" class="btn btn-primary" data-i18n="newsletter_btn">Subscribe</button>',
    '<button type="submit" class="btn btn-primary" data-i18n="newsletter_btn">Subscribe</button>'
  );

  fs.writeFileSync(indexPath, content, 'utf8');
  console.log('Processed index.html successfully!');
}

// 2. Process about.html
const aboutPath = path.join(rootDir, 'about.html');
if (fs.existsSync(aboutPath)) {
  let content = fs.readFileSync(aboutPath, 'utf8');
  
  content = replaceAll(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Our Mission</div>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="about_mission_badge">Our Mission</div>'
  );
  content = replaceAll(content,
    '<h1 style="color: var(--bg-dark); margin-bottom: 1.5rem;">Engineered for Professional Authority</h1>',
    '<h1 style="color: var(--bg-dark); margin-bottom: 1.5rem;" data-i18n="about_mission_title">Engineered for Professional Authority</h1>'
  );
  content = replaceAll(content,
    'Vantage Academy was founded with a singular conviction: online technology education should match the rigor of elite software companies. We do not sell superficial certificates or promise effortless paths.',
    '<span data-i18n="about_mission_desc1">Vantage Academy was founded with a singular conviction: online technology education should match the rigor of elite software companies. We do not sell superficial certificates or promise effortless paths.</span>'
  );
  content = replaceAll(content,
    'Instead, we compile concentrated architectures, logical layouts, and raw systems strategies into structured learning paths. Our curricula are curated, recorded, and regularly updated by principal engineers and product designers who actively build systems in the industry.',
    '<span data-i18n="about_mission_desc2">Instead, we compile concentrated architectures, logical layouts, and raw systems strategies into structured learning paths. Our curricula are curated, recorded, and regularly updated by principal engineers and product designers who actively build systems in the industry.</span>'
  );

  content = replaceAll(content,
    '<p style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted); margin-top: 0.25rem;">Expert-Led</p>',
    '<p style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted); margin-top: 0.25rem;" data-i18n="about_stat_expert_led">Expert-Led</p>'
  );
  content = replaceAll(content,
    '<p style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted); margin-top: 0.25rem;">Alumni Globally</p>',
    '<p style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted); margin-top: 0.25rem;" data-i18n="about_stat_alumni">Alumni Globally</p>'
  );
  content = replaceAll(content,
    '<p style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted); margin-top: 0.25rem;">Refund Window</p>',
    '<p style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted); margin-top: 0.25rem;" data-i18n="about_stat_refund">Refund Window</p>'
  );

  content = replaceAll(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Foundational Pillars</div>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="about_pillars_badge">Foundational Pillars</div>'
  );
  content = replaceAll(content,
    '<h2>Our Core Values</h2>',
    '<h2 data-i18n="about_pillars_title">Our Core Values</h2>'
  );

  content = replaceAll(content,
    '<h3 style="margin-bottom: 0.75rem; font-size: 1.25rem; color: var(--bg-dark);">No Surface-level Content</h3>',
    '<h3 style="margin-bottom: 0.75rem; font-size: 1.25rem; color: var(--bg-dark);" data-i18n="about_pillar1_title">No Surface-level Content</h3>'
  );
  content = replaceAll(content,
    'We skip generic syntax lessons. Every module focuses on real-world engineering limitations, performance boundaries, and scaling bottlenecks.',
    '<span data-i18n="about_pillar1_desc">We skip generic syntax lessons. Every module focuses on real-world engineering limitations, performance boundaries, and scaling bottlenecks.</span>'
  );
  content = replaceAll(content,
    '<h3 style="margin-bottom: 0.75rem; font-size: 1.25rem; color: var(--bg-dark);">Project-First Pedagogy</h3>',
    '<h3 style="margin-bottom: 0.75rem; font-size: 1.25rem; color: var(--bg-dark);" data-i18n="about_pillar2_title">Project-First Pedagogy</h3>'
  );
  content = replaceAll(content,
    'Students learn by writing actual production-grade codebase systems, implementing automated testing hooks, and submitting code reviews.',
    '<span data-i18n="about_pillar2_desc">Students learn by writing actual production-grade codebase systems, implementing automated testing hooks, and submitting code reviews.</span>'
  );
  content = replaceAll(content,
    '<h3 style="margin-bottom: 0.75rem; font-size: 1.25rem; color: var(--bg-dark);">Lifetime Access Philosophy</h3>',
    '<h3 style="margin-bottom: 0.75rem; font-size: 1.25rem; color: var(--bg-dark);" data-i18n="about_pillar3_title">Lifetime Access Philosophy</h3>'
  );
  content = replaceAll(content,
    'Technological standards evolve constantly. We provide free lifetime curriculum updates for all purchased courses to keep your skills current.',
    '<span data-i18n="about_pillar3_desc">Technological standards evolve constantly. We provide free lifetime curriculum updates for all purchased courses to keep your skills current.</span>'
  );

  content = replaceAll(content,
    '<div class="badge badge-secondary" style="margin-bottom: 1rem;">Meet the Faculty</div>',
    '<div class="badge badge-secondary" style="margin-bottom: 1rem;" data-i18n="about_faculty_badge">Meet the Faculty</div>'
  );
  content = replaceAll(content,
    '<h2>Taught by Industry Executives</h2>',
    '<h2 data-i18n="about_faculty_title">Taught by Industry Executives</h2>'
  );
  content = replaceAll(content,
    '<p style="max-width: 60ch; margin: 0.5rem auto 0 auto;">Our instructors are active principal engineers, design vice presidents, and research directors.</p>',
    '<p style="max-width: 60ch; margin: 0.5rem auto 0 auto;" data-i18n="about_faculty_desc">Our instructors are active principal engineers, design vice presidents, and research directors.</p>'
  );

  content = replaceAll(content,
    '<h3 class="instructor-card-title">Marcus Chen</h3>',
    '<h3 class="instructor-card-title" data-i18n="instructor_marcus">Marcus Chen</h3>'
  );
  content = replaceAll(content,
    '<div class="instructor-card-role">Principal Systems Architect</div>',
    '<div class="instructor-card-role" data-i18n="instructor_marcus_role">Principal Systems Architect</div>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Former Staff Engineer at Netflix. Specialized in high-performance browser rendering engines.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_marcus_bio_short">Former Staff Engineer at Netflix. Specialized in high-performance browser rendering engines.</p>'
  );

  content = replaceAll(content,
    '<h3 class="instructor-card-title">Elena Rostova</h3>',
    '<h3 class="instructor-card-title" data-i18n="instructor_elena">Elena Rostova</h3>'
  );
  content = replaceAll(content,
    '<div class="instructor-card-role">VP of Product Design</div>',
    '<div class="instructor-card-role" data-i18n="instructor_elena_role">VP of Product Design</div>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_elena_bio_short">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics.</p>'
  );

  content = replaceAll(content,
    '<h3 class="instructor-card-title">Sarah Jenkins</h3>',
    '<h3 class="instructor-card-title" data-i18n="instructor_sarah">Sarah Jenkins</h3>'
  );
  content = replaceAll(content,
    '<div class="instructor-card-role">Director of AI Research</div>',
    '<div class="instructor-card-role" data-i18n="instructor_sarah_role">Director of AI Research</div>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_sarah_bio_short">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines.</p>'
  );

  content = replaceAll(content,
    '<h3 class="instructor-card-title">Dr. Alistair Vance</h3>',
    '<h3 class="instructor-card-title" data-i18n="instructor_alistair">Dr. Alistair Vance</h3>'
  );
  content = replaceAll(content,
    '<div class="instructor-card-role">Distributed Systems Architect</div>',
    '<div class="instructor-card-role" data-i18n="instructor_alistair_role">Distributed Systems Architect</div>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Principal Engineer specializing in high-throughput data pipes and partition resilience.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_alistair_bio">Principal Engineer specializing in high-throughput data pipes and partition resilience.</p>'
  );

  fs.writeFileSync(aboutPath, content, 'utf8');
  console.log('Processed about.html successfully!');
}

// 3. Process contact.html
const contactPath = path.join(rootDir, 'contact.html');
if (fs.existsSync(contactPath)) {
  let content = fs.readFileSync(contactPath, 'utf8');
  
  content = replaceAll(content,
    '<span class="badge badge-primary" style="margin-bottom: 1rem;">Direct Inquiry</span>',
    '<span class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="contact_badge">Direct Inquiry</span>'
  );
  content = replaceAll(content,
    '<label for="contact-subject" class="form-label">Topic</label>',
    '<label for="contact-subject" class="form-label" data-i18n="contact_label_topic">Topic</label>'
  );
  content = replaceAll(content,
    '<option value="admissions">Course Admissions & Curriculums</option>\n                    <option value="enterprise">Corporate & Team Licensing</option>\n                    <option value="support">Technical Student Support</option>\n                    <option value="other">General Inquiries</option>',
    '<option value="admissions" data-i18n="contact_topic_option1">Course Admissions & Curriculums</option>\n                    <option value="enterprise" data-i18n="contact_topic_option2">Corporate & Team Licensing</option>\n                    <option value="support" data-i18n="contact_topic_option3">Technical Student Support</option>\n                    <option value="other" data-i18n="contact_topic_option4">General Inquiries</option>'
  );
  content = replaceAll(content,
    '<button type="submit" class="btn btn-primary btn-full" id="submit-btn">Send Ticket</button>',
    '<button type="submit" class="btn btn-primary btn-full" id="submit-btn" data-i18n="contact_btn_send">Send Ticket</button>'
  );
  content = replaceAll(content,
    '<h3 style="color: var(--bg-dark); margin-bottom: 1rem; font-size: 1.25rem;">Admissions Office</h3>',
    '<h3 style="color: var(--bg-dark); margin-bottom: 1rem; font-size: 1.25rem;" data-i18n="contact_office_title">Admissions Office</h3>'
  );
  content = replaceAll(content,
    'Vantage Learning Systems Inc.<br>\n                100 Pine Street, Suite 1200<br>\n                San Francisco, CA 94111',
    '<span data-i18n="contact_office_desc">Vantage Learning Systems Inc.</span><br><span data-i18n-html="contact_office_addr">100 Pine Street, Suite 1200<br>San Francisco, CA 94111</span>'
  );
  content = replaceAll(content,
    '<h3 style="color: var(--bg-dark); margin-bottom: 1rem; font-size: 1.25rem;">Spatial Coordinates</h3>',
    '<h3 style="color: var(--bg-dark); margin-bottom: 1rem; font-size: 1.25rem;" data-i18n="contact_coordinates_title">Spatial Coordinates</h3>'
  );

  fs.writeFileSync(contactPath, content, 'utf8');
  console.log('Processed contact.html successfully!');
}

// 4. Process checkout.html
const checkoutPath = path.join(rootDir, 'checkout.html');
if (fs.existsSync(checkoutPath)) {
  let content = fs.readFileSync(checkoutPath, 'utf8');
  
  content = replaceAll(content,
    '<h3 style="color: var(--bg-dark); margin-bottom: 0.5rem; font-size: 1.5rem;">Enrollment Successful</h3>',
    '<h3 style="color: var(--bg-dark); margin-bottom: 0.5rem; font-size: 1.5rem;">${(window.currentTranslations && window.currentTranslations[\'checkout_success_title\']) || \'Enrollment Successful\'}</h3>'
  );
  content = replaceAll(content,
    'Welcome to Vantage Academy. We have emailed your access invitation credentials to',
    '${(window.currentTranslations && window.currentTranslations[\'checkout_success_desc_prefix\']) || \'Welcome to Vantage Academy. We have emailed your access invitation credentials to\'}'
  );
  content = replaceAll(content,
    'Transaction Reference ID:',
    '${(window.currentTranslations && window.currentTranslations[\'checkout_reference\']) || \'Transaction Reference ID\'}:'
  );
  content = replaceAll(content,
    '<a href="courses.html" class="btn btn-primary btn-sm">Explore More Programs</a>',
    '<a href="courses.html" class="btn btn-primary btn-sm">${(window.currentTranslations && window.currentTranslations[\'checkout_explore_more\']) || \'Explore More Programs\'}</a>'
  );

  fs.writeFileSync(checkoutPath, content, 'utf8');
  console.log('Processed checkout.html successfully!');
}

// 5. Process blog.html
const blogPath = path.join(rootDir, 'blog.html');
if (fs.existsSync(blogPath)) {
  let content = fs.readFileSync(blogPath, 'utf8');
  
  // Breadcrumbs & elements
  content = replaceAll(content,
    '<a href="index.html">Trang chủ</a>',
    '<a href="index.html" data-i18n="nav_home">Home</a>'
  );
  content = replaceAll(content,
    '<span class="breadcrumbs-current">Blog</span>',
    '<span class="breadcrumbs-current" data-i18n="blog_breadcrumb">Blog</span>'
  );
  content = replaceAll(content,
    '<span class="badge badge-secondary" style="position: absolute; top: 1.5rem; left: 1.5rem; z-index: 2;">Nổi bật</span>',
    '<span class="badge badge-secondary" style="position: absolute; top: 1.5rem; left: 1.5rem; z-index: 2;" data-i18n="blog_badge_featured">Featured</span>'
  );
  content = replaceAll(content,
    '<span class="badge badge-primary">Công nghệ</span>',
    '<span class="badge badge-primary" data-i18n="blog_filter_tech">Technology</span>'
  );
  content = replaceAll(content,
    '10 phút đọc',
    '10 <span data-i18n="blog_read_time_suffix">min read</span>'
  );
  content = replaceAll(content,
    '6 phút đọc',
    '6 <span data-i18n="blog_read_time_suffix">min read</span>'
  );
  content = replaceAll(content,
    '8 phút đọc',
    '8 <span data-i18n="blog_read_time_suffix">min read</span>'
  );
  content = replaceAll(content,
    '7 phút đọc',
    '7 <span data-i18n="blog_read_time_suffix">min read</span>'
  );
  content = replaceAll(content,
    '5 phút đọc',
    '5 <span data-i18n="blog_read_time_suffix">min read</span>'
  );

  content = replaceAll(content,
    '<a href="blog/lo-trinh-hoc-lap-trinh-cho-nguoi-moi-bat-dau.html">Lộ trình học lập trình cho người mới bắt đầu</a>',
    '<a href="blog/lo-trinh-hoc-lap-trinh-cho-nguoi-moi-bat-dau.html" data-i18n="blog_popular_title1">Programming Roadmap for Beginners</a>'
  );
  content = replaceAll(content,
    '<p class="featured-excerpt">\n              Bắt đầu hành trình lập trình từ con số 0. Bài viết này phác thảo chi tiết các bước chọn ngôn ngữ, phương pháp tư duy thuật toán và cách thực hành để xây dựng sự nghiệp vững vàng.\n            </p>',
    '<p class="featured-excerpt" data-i18n="blog_popular_desc1">\n              Bắt đầu hành trình lập trình từ con số 0. Bài viết này phác thảo chi tiết các bước chọn ngôn ngữ, phương pháp tư duy thuật toán và cách thực hành để xây dựng sự nghiệp vững vàng.\n            </p>'
  );
  content = replaceAll(content,
    '<a href="blog/lo-trinh-hoc-lap-trinh-cho-nguoi-moi-bat-dau.html" class="btn btn-primary btn-sm">Đọc tiếp &rarr;</a>',
    '<a href="blog/lo-trinh-hoc-lap-trinh-cho-nguoi-moi-bat-dau.html" class="btn btn-primary btn-sm" data-i18n="blog_btn_read_more">Read More &rarr;</a>'
  );

  // Filter tabs
  content = replaceAll(content,
    '<button class="category-filter-btn active" data-category="all">Tất cả bài viết</button>',
    '<button class="category-filter-btn active" data-category="all" data-i18n="blog_filter_all">All Articles</button>'
  );
  content = replaceAll(content,
    '<button class="category-filter-btn" data-category="hoc-tap">Học tập hiệu quả</button>',
    '<button class="category-filter-btn" data-category="hoc-tap" data-i18n="blog_filter_study">Effective Learning</button>'
  );
  content = replaceAll(content,
    '<button class="category-filter-btn" data-category="cong-nghe">Công nghệ</button>',
    '<button class="category-filter-btn" data-category="cong-nghe" data-i18n="blog_filter_tech">Technology</button>'
  );
  content = replaceAll(content,
    '<button class="category-filter-btn" data-category="ky-nang">Kỹ năng mềm</button>',
    '<button class="category-filter-btn" data-category="ky-nang" data-i18n="blog_filter_skills">Soft Skills</button>'
  );
  content = replaceAll(content,
    '<button class="category-filter-btn" data-category="tin-tuc">Tin tức khóa học</button>',
    '<button class="category-filter-btn" data-category="tin-tuc" data-i18n="blog_filter_news">Course News</button>'
  );

  // Grid posts
  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Học tập hiệu quả</span>',
    '<span class="badge badge-primary course-badge" data-i18n="blog_filter_study">Học tập hiệu quả</span>'
  );
  content = replaceAll(content,
    '<a href="blog/5-phuong-phap-hoc-online-hieu-qua.html">5 phương pháp học online hiệu quả</a>',
    '<a href="blog/5-phuong-phap-hoc-online-hieu-qua.html" data-i18n="blog_post1_title">5 phương pháp học online hiệu quả</a>'
  );
  content = replaceAll(content,
    'Học trực tuyến đòi hỏi tính kỷ luật cao. Khám phá 5 kỹ thuật tối ưu hóa không gian, thời gian và sự tập trung để đạt kết quả xuất sắc.',
    '<span data-i18n="blog_post1_desc">Học trực tuyến đòi hỏi tính kỷ luật cao. Khám phá 5 kỹ thuật tối ưu hóa không gian, thời gian và sự tập trung để đạt kết quả xuất sắc.</span>'
  );

  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Kỹ năng mềm</span>',
    '<span class="badge badge-primary course-badge" data-i18n="blog_filter_skills">Kỹ năng mềm</span>'
  );
  content = replaceAll(content,
    '<a href="blog/cach-chon-khoa-hoc-phu-hop-voi-muc-tieu-nghe-nghiep.html">Cách chọn khóa học phù hợp với mục tiêu nghề nghiệp</a>',
    '<a href="blog/cach-chon-khoa-hoc-phu-hop-voi-muc-tieu-nghe-nghiep.html" data-i18n="blog_post2_title">Cách chọn khóa học phù hợp với mục tiêu nghề nghiệp</a>'
  );
  content = replaceAll(content,
    'Lựa chọn chương trình học thông minh dựa trên kỹ năng hiện có, nhu cầu thị trường và lộ trình thăng tiến mong muốn của bạn.',
    '<span data-i18n="blog_post2_desc">Lựa chọn chương trình học thông minh dựa trên kỹ năng hiện có, nhu cầu thị trường và lộ trình thăng tiến mong muốn của bạn.</span>'
  );

  content = replaceAll(content,
    '<a href="#">Xu hướng phát triển EdTech nổi bật năm 2026</a>',
    '<a href="#" data-i18n="blog_post3_title">Xu hướng phát triển EdTech nổi bật năm 2026</a>'
  );
  content = replaceAll(content,
    'Trí tuệ nhân tạo tạo sinh đang cá nhân hóa trải nghiệm học tập như thế nào? Tìm hiểu các công cụ học tập tương lai.',
    '<span data-i18n="blog_post3_desc">Trí tuệ nhân tạo tạo sinh đang cá nhân hóa trải nghiệm học tập như thế nào? Tìm hiểu các công cụ học tập tương lai.</span>'
  );

  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Tin tức khóa học</span>',
    '<span class="badge badge-primary course-badge" data-i18n="blog_filter_news">Tin tức khóa học</span>'
  );
  content = replaceAll(content,
    '<a href="#">Ra mắt chương trình đào tạo thiết kế Spatial UI</a>',
    '<a href="#" data-i18n="blog_post4_title">Ra mắt chương trình đào tạo thiết kế Spatial UI</a>'
  );
  content = replaceAll(content,
    'Khóa học mới nhất nghiên cứu nguyên lý bố cục không gian, thị giác 3D cho các thiết bị kính thông minh thế hệ mới.',
    '<span data-i18n="blog_post4_desc">Khóa học mới nhất nghiên cứu nguyên lý bố cục không gian, thị giác 3D cho các thiết bị kính thông minh thế hệ mới.</span>'
  );

  content = replaceAll(content,
    '<button class="btn btn-secondary" id="load-more-btn">Xem thêm bài viết</button>',
    '<button class="btn btn-secondary" id="load-more-btn" data-i18n="blog_btn_load_more">Xem thêm bài viết</button>'
  );

  // Sidebar widgets
  content = replaceAll(content,
    '<h3 class="widget-title">Tìm kiếm</h3>',
    '<h3 class="widget-title" data-i18n="blog_widget_search">Tìm kiếm</h3>'
  );
  content = replaceAll(content,
    '<input type="text" class="search-widget-input" id="search-input" placeholder="Tìm bài viết...">',
    '<input type="text" class="search-widget-input" id="search-input" placeholder="Tìm bài viết..." data-i18n-placeholder="blog_placeholder_search">'
  );
  content = replaceAll(content,
    '<h3 class="widget-title">Bài viết tiêu biểu</h3>',
    '<h3 class="widget-title" data-i18n="blog_widget_popular">Bài viết tiêu biểu</h3>'
  );
  content = replaceAll(content,
    '<h4 class="popular-post-title">Lộ trình học lập trình cho người mới bắt đầu</h4>',
    '<h4 class="popular-post-title" data-i18n="blog_popular_title1">Lộ trình học lập trình cho người mới bắt đầu</h4>'
  );
  content = replaceAll(content,
    '<h4 class="popular-post-title">5 phương pháp học online hiệu quả tối ưu</h4>',
    '<h4 class="popular-post-title" data-i18n="blog_popular_title2">5 phương pháp học online hiệu quả tối ưu</h4>'
  );
  content = replaceAll(content,
    '<h4 class="popular-post-title">Cách chọn khóa học phù hợp với mục tiêu nghề nghiệp</h4>',
    '<h4 class="popular-post-title" data-i18n="blog_popular_title3">Cách chọn khóa học phù hợp với mục tiêu nghề nghiệp</h4>'
  );

  content = replaceAll(content,
    '<h3 class="widget-title">Từ khóa</h3>',
    '<h3 class="widget-title" data-i18n="blog_widget_tags">Từ khóa</h3>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link active" data-tag="all">Tất cả</a>',
    '<a href="#" class="tag-cloud-link active" data-tag="all" data-i18n="blog_tag_all">Tất cả</a>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link" data-tag="study">Học tập</a>',
    '<a href="#" class="tag-cloud-link" data-tag="study" data-i18n="blog_tag_study">Học tập</a>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link" data-tag="tips">Mẹo học</a>',
    '<a href="#" class="tag-cloud-link" data-tag="tips" data-i18n="blog_tag_tips">Mẹo học</a>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link" data-tag="online">Online</a>',
    '<a href="#" class="tag-cloud-link" data-tag="online" data-i18n="blog_tag_online">Online</a>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link" data-tag="career">Nghề nghiệp</a>',
    '<a href="#" class="tag-cloud-link" data-tag="career" data-i18n="blog_tag_career">Nghề nghiệp</a>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link" data-tag="skills">Kỹ năng</a>',
    '<a href="#" class="tag-cloud-link" data-tag="skills" data-i18n="blog_tag_skills">Kỹ năng</a>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link" data-tag="technology">Công nghệ</a>',
    '<a href="#" class="tag-cloud-link" data-tag="technology" data-i18n="blog_tag_technology">Công nghệ</a>'
  );
  content = replaceAll(content,
    '<a href="#" class="tag-cloud-link" data-tag="ui">Thiết kế</a>',
    '<a href="#" class="tag-cloud-link" data-tag="ui" data-i18n="blog_tag_ui">Thiết kế</a>'
  );

  content = replaceAll(content,
    '<h3 class="widget-title">Bản tin học thuật</h3>',
    '<h3 class="widget-title" data-i18n="blog_widget_newsletter">Bản tin học thuật</h3>'
  );
  content = replaceAll(content,
    'Nhận bài viết phân tích công nghệ và ưu đãi các khóa học mới nhất trực tiếp vào hộp thư của bạn hàng tuần.',
    '<span data-i18n="blog_widget_newsletter_desc">Nhận bài viết phân tích công nghệ và ưu đãi các khóa học mới nhất trực tiếp vào hộp thư của bạn hàng tuần.</span>'
  );
  content = replaceAll(content,
    '<input type="email" class="form-input" id="newsletter-email" placeholder="Địa chỉ email của bạn..." style="font-size: 0.85rem; padding: 0.75rem 1rem;" required>',
    '<input type="email" class="form-input" id="newsletter-email" placeholder="Địa chỉ email của bạn..." data-i18n-placeholder="blog_placeholder_email" style="font-size: 0.85rem; padding: 0.75rem 1rem;" required>'
  );
  content = replaceAll(content,
    '<button type="submit" class="btn btn-primary btn-sm btn-full" id="newsletter-submit-btn">Đăng ký nhận tin</button>',
    '<button type="submit" class="btn btn-primary btn-sm btn-full" id="newsletter-submit-btn" data-i18n="blog_widget_newsletter_btn">Đăng ký nhận tin</button>'
  );

  // Recommended bottom
  content = replaceAll(content,
    '<span class="badge badge-primary" style="margin-bottom: 1rem;">Gợi ý cho bạn</span>',
    '<span class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="blog_related_badge">Gợi ý cho bạn</span>'
  );
  content = replaceAll(content,
    '<h2>Bài viết bạn có thể quan tâm</h2>',
    '<h2 data-i18n="blog_related_title">Bài viết bạn có thể quan tâm</h2>'
  );

  content = replaceAll(content,
    '<a href="#">Bí quyết quản lý thời gian khi vừa học vừa làm</a>',
    '<a href="#" data-i18n="blog_related_post1_title">Bí quyết quản lý thời gian khi vừa học vừa làm</a>'
  );
  content = replaceAll(content,
    'Cân bằng cuộc sống bận rộn nhờ phương pháp Time-Blocking và quy tắc 2 phút đơn giản.',
    '<span data-i18n="blog_related_post1_desc">Cân bằng cuộc sống bận rộn nhờ phương pháp Time-Blocking và quy tắc 2 phút đơn giản.</span>'
  );

  content = replaceAll(content,
    '<a href="#">Cornell Method: Ghi chú thông minh để nhớ lâu hơn</a>',
    '<a href="#" data-i18n="blog_related_post2_title">Cornell Method: Ghi chú thông minh để nhớ lâu hơn</a>'
  );
  content = replaceAll(content,
    'Hướng dẫn chi tiết hệ thống ghi chú theo cột giúp giữ lại tới 80% kiến thức học tập.',
    '<span data-i18n="blog_related_post2_desc">Hướng dẫn chi tiết hệ thống ghi chú theo cột giúp giữ lại tới 80% kiến thức học tập.</span>'
  );

  content = replaceAll(content,
    '<a href="#">Cách viết prompt AI để giải bài tập lập trình hiệu quả</a>',
    '<a href="#" data-i18n="blog_related_post3_title">Cách viết prompt AI để giải bài tập lập trình hiệu quả</a>'
  );
  content = replaceAll(content,
    'Học cách coi chatbot AI như một người hướng dẫn thông minh thay vì chép code đối phó.',
    '<span data-i18n="blog_related_post3_desc">Học cách coi chatbot AI như một người hướng dẫn thông minh thay vì chép code đối phó.</span>'
  );

  fs.writeFileSync(blogPath, content, 'utf8');
  console.log('Processed blog.html successfully!');
}

// 6. Process blog-post.html
const postPath = path.join(rootDir, 'blog-post.html');
if (fs.existsSync(postPath)) {
  let content = fs.readFileSync(postPath, 'utf8');
  
  content = replaceAll(content,
    '<a href="index.html">Trang chủ</a>',
    '<a href="index.html" data-i18n="nav_home">Home</a>'
  );
  content = replaceAll(content,
    '<a href="blog.html">Blog</a>',
    '<a href="blog.html" data-i18n="blog_breadcrumb">Blog</a>'
  );
  content = replaceAll(content,
    '<span class="breadcrumbs-current">Chi tiết bài viết</span>',
    '<span class="breadcrumbs-current" data-i18n="blog_post_breadcrumb_current">Chi tiết bài viết</span>'
  );

  content = replaceAll(content,
    '<h4 class="toc-title">Mục lục bài viết</h4>',
    '<h4 class="toc-title" data-i18n="blog_post_toc_title">Mục lục bài viết</h4>'
  );
  content = replaceAll(content,
    '<li style="color: var(--text-muted); font-size: 0.8rem;">Đang tải mục lục...</li>',
    '<li style="color: var(--text-muted); font-size: 0.8rem;" data-i18n="blog_post_toc_loading">Đang tải mục lục...</li>'
  );

  content = replaceAll(content,
    'Đây là nội dung đoạn mở đầu của bài viết mẫu. Cấu trúc bài viết được tối ưu hóa cho trải nghiệm đọc trên mọi thiết bị và tích hợp sẵn chuẩn SEO thẻ Heading H2, H3.',
    '<span data-i18n="blog_post_p1">Đây là nội dung đoạn mở đầu của bài viết mẫu. Cấu trúc bài viết được tối ưu hóa cho trải nghiệm đọc trên mọi thiết bị và tích hợp sẵn chuẩn SEO thẻ Heading H2, H3.</span>'
  );
  content = replaceAll(content,
    '<h2>1. Tiêu đề H2 đầu tiên của bài viết</h2>',
    '<h2 data-i18n="blog_post_h2_1">1. Tiêu đề H2 đầu tiên của bài viết</h2>'
  );
  content = replaceAll(content,
    'Nội dung chi tiết bổ trợ cho tiêu đề chính H2. Người đọc sẽ dễ dàng theo dõi nhờ thanh mục lục tự động hiển thị trạng thái cuộn trang ở bên trái màn hình máy tính.',
    '<span data-i18n="blog_post_p2">Nội dung chi tiết bổ trợ cho tiêu đề chính H2. Người đọc sẽ dễ dàng theo dõi nhờ thanh mục lục tự động hiển thị trạng thái cuộn trang ở bên trái màn hình máy tính.</span>'
  );
  content = replaceAll(content,
    '<h3>1.1. Tiêu đề con cấp 2 H3</h3>',
    '<h3 data-i18n="blog_post_h3_1">1.1. Tiêu đề con cấp 2 H3</h3>'
  );
  content = replaceAll(content,
    'Đây là đoạn văn mẫu dưới tiêu đề phụ H3. Lớp thụt đầu dòng trong mục lục giúp phân biệt rõ ràng vị trí của các thẻ tiêu đề con.',
    '<span data-i18n="blog_post_p3">Đây là đoạn văn mẫu dưới tiêu đề phụ H3. Lớp thụt đầu dòng trong mục lục giúp phân biệt rõ ràng vị trí của các thẻ tiêu đề con.</span>'
  );
  content = replaceAll(content,
    '<h2>2. Sử dụng Blockquote và thẻ Code minh họa</h2>',
    '<h2 data-i18n="blog_post_h2_2">2. Sử dụng Blockquote và thẻ Code minh họa</h2>'
  );
  content = replaceAll(content,
    'Đoạn văn giới thiệu về các định dạng khối văn bản đặc biệt nhằm nhấn mạnh các ý kiến chuyên gia hoặc trích dẫn kỹ thuật quan trọng trong bài viết.',
    '<span data-i18n="blog_post_p4">Đoạn văn giới thiệu về các định dạng khối văn bản đặc biệt nhằm nhấn mạnh các ý kiến chuyên gia hoặc trích dẫn kỹ thuật quan trọng trong bài viết.</span>'
  );
  content = replaceAll(content,
    '<blockquote>\n                "Đây là khối trích dẫn (blockquote) nổi bật dùng để nhấn mạnh các phát ngôn, ý tưởng cốt lõi hoặc câu nói đắt giá trong bài viết."\n              </blockquote>',
    '<blockquote data-i18n="blog_post_quote">\n                "Đây là khối trích dẫn (blockquote) nổi bật dùng để nhấn mạnh các phát ngôn, ý tưởng cốt lõi hoặc câu nói đắt giá trong bài viết."\n              </blockquote>'
  );
  content = replaceAll(content,
    'Phía dưới là một khối định dạng mã nguồn (code block) mẫu hiển thị đoạn mã lập trình rõ ràng với kiểu chữ monospace:',
    '<span data-i18n="blog_post_p5">Phía dưới là một khối định dạng mã nguồn (code block) mẫu hiển thị đoạn mã lập trình rõ ràng với kiểu chữ monospace:</span>'
  );

  content = replaceAll(content,
    '<span class="social-share-label">Chia sẻ bài viết:</span>',
    '<span class="social-share-label" data-i18n="blog_post_share">Chia sẻ bài viết:</span>'
  );

  content = replaceAll(content,
    '<h4 style="margin-bottom: 0.25rem;">Tên tác giả bài viết</h4>',
    '<h4 style="margin-bottom: 0.25rem;" data-i18n="blog_post_author_title">Tên tác giả bài viết</h4>'
  );
  content = replaceAll(content,
    '<div style="font-size: 0.8rem; color: var(--accent-primary); font-weight: 600; text-transform: uppercase; margin-bottom: 0.75rem;">Chức vụ/Vai trò giảng viên</div>',
    '<div style="font-size: 0.8rem; color: var(--accent-primary); font-weight: 600; text-transform: uppercase; margin-bottom: 0.75rem;" data-i18n="blog_post_author_role">Chức vụ/Vai trò giảng viên</div>'
  );
  content = replaceAll(content,
    'Mô tả tóm tắt kinh nghiệm làm việc và thành tích thực chiến của giảng viên/tác giả nhằm nâng cao uy tín chuyên môn đối với người đọc.',
    '<span data-i18n="blog_post_author_bio">Mô tả tóm tắt kinh nghiệm làm việc và thành tích thực chiến của giảng viên/tác giả nhằm nâng cao uy tín chuyên môn đối với người đọc.</span>'
  );

  content = replaceAll(content,
    '<span class="nav-post-label">&larr; Bài viết trước</span>',
    '<span class="nav-post-label" data-i18n="blog_post_prev_label">&larr; Bài viết trước</span>'
  );
  content = replaceAll(content,
    '<span class="nav-post-title">Tiêu đề bài viết trước đó</span>',
    '<span class="nav-post-title" data-i18n="blog_post_prev_title">Tiêu đề bài viết trước đó</span>'
  );
  content = replaceAll(content,
    '<span class="nav-post-label">Bài viết tiếp theo &rarr;</span>',
    '<span class="nav-post-label" data-i18n="blog_post_next_label">Bài viết tiếp theo &rarr;</span>'
  );
  content = replaceAll(content,
    '<span class="nav-post-title">Tiêu đề bài viết kế tiếp</span>',
    '<span class="nav-post-title" data-i18n="blog_post_next_title">Tiêu đề bài viết kế tiếp</span>'
  );

  content = replaceAll(content,
    'Thảo luận (<span id="comment-count-badge">0</span>)',
    '<span data-i18n="blog_post_comments_title">Thảo luận</span> (<span id="comment-count-badge">0</span>)'
  );
  content = replaceAll(content,
    '<label for="comment-author" class="form-label">Tên của bạn</label>',
    '<label for="comment-author" class="form-label" data-i18n="blog_post_comments_label_name">Tên của bạn</label>'
  );
  content = replaceAll(content,
    '<input type="text" id="comment-author" class="form-input" placeholder="Nhập tên..." required>',
    '<input type="text" id="comment-author" class="form-input" placeholder="Nhập tên..." data-i18n-placeholder="blog_post_comments_placeholder_name" required>'
  );
  content = replaceAll(content,
    '<label for="comment-body" class="form-label">Nội dung bình luận</label>',
    '<label for="comment-body" class="form-label" data-i18n="blog_post_comments_label_body">Nội dung bình luận</label>'
  );
  content = replaceAll(content,
    '<textarea id="comment-body" class="form-textarea" placeholder="Chia sẻ suy nghĩ của bạn..." style="min-height: 80px;" required></textarea>',
    '<textarea id="comment-body" class="form-textarea" placeholder="Chia sẻ suy nghĩ của bạn..." data-i18n-placeholder="blog_post_comments_placeholder_body" style="min-height: 80px;" required></textarea>'
  );
  content = replaceAll(content,
    '<button type="submit" class="btn btn-primary btn-sm" style="align-self: flex-start;">Gửi bình luận</button>',
    '<button type="submit" class="btn btn-primary btn-sm" style="align-self: flex-start;" data-i18n="blog_post_comments_btn_send">Gửi bình luận</button>'
  );
  content = replaceAll(content,
    'Chưa có thảo luận nào. Hãy là người đầu tiên chia sẻ ý kiến!',
    '<span data-i18n="blog_post_comments_empty">Chưa có thảo luận nào. Hãy là người đầu tiên chia sẻ ý kiến!</span>'
  );

  fs.writeFileSync(postPath, content, 'utf8');
  console.log('Processed blog-post.html successfully!');
}

console.log('--- ALL REMAINING STRINGS TRANSLATED ---');
