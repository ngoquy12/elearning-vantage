const fs = require('fs');
const path = require('path');

const rootDir = 'd:\\Rikkei Education\\khoi_nguyen';

// Add new final translation keys
const finalTranslations = {
  en: {
    "select_no_results": "No results found",
    "nav_courses": "Courses",
    "about_stat_100": "100%",
    "about_stat_18k": "18k+",
    "about_stat_14day": "14-Day",
    "contact_email": "admissions@vantage-academy.edu",
    "contact_phone": "+1 (415) 843-1928",
    "blog_post_category_default": "Case Study",
    "blog_post_author_default": "Elena Rostova",
    "blog_post_updated_prefix": "Updated",
    "blog_post_read_time_val": "5",
    "blog_post_related_title": "Other Related Articles",
    "blog_post_breadcrumb_current": "Article Details"
  },
  vi: {
    "select_no_results": "Không tìm thấy kết quả",
    "nav_courses": "Khóa học",
    "about_stat_100": "100%",
    "about_stat_18k": "18k+",
    "about_stat_14day": "14 Ngày",
    "contact_email": "admissions@vantage-academy.edu",
    "contact_phone": "+1 (415) 843-1928",
    "blog_post_category_default": "Chuyên đề",
    "blog_post_author_default": "Elena Rostova",
    "blog_post_updated_prefix": "Cập nhật",
    "blog_post_read_time_val": "5",
    "blog_post_related_title": "Bài viết liên quan khác",
    "blog_post_breadcrumb_current": "Chi tiết bài viết"
  },
  ja: {
    "select_no_results": "結果が見つかりません",
    "nav_courses": "コース",
    "about_stat_100": "100%",
    "about_stat_18k": "18k+",
    "about_stat_14day": "14日間",
    "contact_email": "admissions@vantage-academy.edu",
    "contact_phone": "+1 (415) 843-1928",
    "blog_post_category_default": "ケーススタディ",
    "blog_post_author_default": "エレナ・ロストヴァ",
    "blog_post_updated_prefix": "更新日",
    "blog_post_read_time_val": "5",
    "blog_post_related_title": "その他の関連記事",
    "blog_post_breadcrumb_current": "記事詳細"
  }
};

// Update locales
['en', 'vi', 'ja'].forEach(lang => {
  const jsonPath = path.join(rootDir, 'locales', `${lang}.json`);
  if (!fs.existsSync(jsonPath)) return;
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const merged = { ...data, ...finalTranslations[lang] };
  fs.writeFileSync(jsonPath, JSON.stringify(merged, null, 2), 'utf8');
  console.log(`Updated locale file: ${lang}.json with final translations`);
});

function replaceAll(content, search, replacement) {
  return content.split(search).join(replacement);
}

// 1. Process index.html <title>
const indexPath = path.join(rootDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let content = fs.readFileSync(indexPath, 'utf8');
  content = replaceAll(content,
    '<title>Vantage Academy | Elite Online Courses & Professional Training</title>',
    '<title data-i18n="index_meta_title">Vantage Academy | Elite Online Courses & Professional Training</title>'
  );
  fs.writeFileSync(indexPath, content, 'utf8');
  console.log('Updated index.html title tag');
}

// 2. Process about.html
const aboutPath = path.join(rootDir, 'about.html');
if (fs.existsSync(aboutPath)) {
  let content = fs.readFileSync(aboutPath, 'utf8');
  
  content = replaceAll(content,
    '<title>About Our Vision & Instructors | Vantage Academy</title>',
    '<title data-i18n="about_meta_title">About Our Vision & Instructors | Vantage Academy</title>'
  );
  content = replaceAll(content,
    '<a href="index.html">Home</a>',
    '<a href="index.html" data-i18n="nav_home">Home</a>'
  );
  
  // Bios and stats
  content = replaceAll(content,
    '<p class="instructor-card-bio">Former Product Designer at Figma. Designer of several widely-used Design System standards.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_elena_bio_short">Former Product Designer at Figma. Designer of several widely-used Design System standards.</p>'
  );
  content = replaceAll(content,
    '<p class="instructor-card-bio">Research Scientist with publications at NeurIPS. Specialized in predictive modeling.</p>',
    '<p class="instructor-card-bio" data-i18n="instructor_sarah_bio_short">Research Scientist with publications at NeurIPS. Specialized in predictive modeling.</p>'
  );

  content = replaceAll(content,
    '<span class="font-mono" style="font-size: 2.25rem; font-weight: 800; color: var(--accent-primary);">100%</span>',
    '<span class="font-mono" style="font-size: 2.25rem; font-weight: 800; color: var(--accent-primary);" data-i18n="about_stat_100">100%</span>'
  );
  content = replaceAll(content,
    '<span class="font-mono" style="font-size: 2.25rem; font-weight: 800; color: var(--accent-primary);">18k+</span>',
    '<span class="font-mono" style="font-size: 2.25rem; font-weight: 800; color: var(--accent-primary);" data-i18n="about_stat_18k">18k+</span>'
  );
  content = replaceAll(content,
    '<span class="font-mono" style="font-size: 2.25rem; font-weight: 800; color: var(--accent-primary);">14-Day</span>',
    '<span class="font-mono" style="font-size: 2.25rem; font-weight: 800; color: var(--accent-primary);" data-i18n="about_stat_14day">14-Day</span>'
  );

  fs.writeFileSync(aboutPath, content, 'utf8');
  console.log('Updated about.html title, breadcrumb, bios and stats');
}

// 3. Process contact.html
const contactPath = path.join(rootDir, 'contact.html');
if (fs.existsSync(contactPath)) {
  let content = fs.readFileSync(contactPath, 'utf8');
  
  content = replaceAll(content,
    '<title>Contact Our Admissions & Support Team | Vantage Academy</title>',
    '<title data-i18n="contact_meta_title">Contact Our Admissions & Support Team | Vantage Academy</title>'
  );
  content = replaceAll(content,
    '<a href="index.html">Home</a>',
    '<a href="index.html" data-i18n="nav_home">Home</a>'
  );
  content = replaceAll(content,
    '<h1 style="color: var(--bg-dark); margin-bottom: 0.5rem;">Get in Touch</h1>',
    '<h1 style="color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="contact_title">Get in Touch</h1>'
  );
  content = replaceAll(content,
    '<p style="max-width: 55ch;">Have questions regarding a curriculum structure, company discounts, or certification paths? Send us a ticket.</p>',
    '<p style="max-width: 55ch;" data-i18n="contact_desc">Have questions regarding a curriculum structure, company discounts, or certification paths? Send us a ticket.</p>'
  );
  content = replaceAll(content,
    '<a href="mailto:admissions@vantage-academy.edu" style="color: var(--text-main); font-weight: 500;">admissions@vantage-academy.edu</a>',
    '<a href="mailto:admissions@vantage-academy.edu" style="color: var(--text-main); font-weight: 500;" data-i18n="contact_email">admissions@vantage-academy.edu</a>'
  );
  content = replaceAll(content,
    '<span style="color: var(--text-main);">+1 (415) 843-1928</span>',
    '<span style="color: var(--text-main);" data-i18n="contact_phone">+1 (415) 843-1928</span>'
  );

  fs.writeFileSync(contactPath, content, 'utf8');
  console.log('Updated contact.html texts & email/phone');
}

// 4. Process courses.html
const coursesPath = path.join(rootDir, 'courses.html');
if (fs.existsSync(coursesPath)) {
  let content = fs.readFileSync(coursesPath, 'utf8');
  
  content = replaceAll(content,
    '<title>Browse Professional Online Courses | Vantage Academy</title>',
    '<title data-i18n="courses_meta_title">Browse Professional Online Courses | Vantage Academy</title>'
  );
  content = replaceAll(content,
    '<a href="index.html">Home</a>',
    '<a href="index.html" data-i18n="nav_home">Home</a>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Marcus Chen</span>',
    '<span class="instructor-name" data-i18n="instructor_marcus">Marcus Chen</span>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Elena Rostova</span>',
    '<span class="instructor-name" data-i18n="instructor_elena">Elena Rostova</span>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Sarah Jenkins</span>',
    '<span class="instructor-name" data-i18n="instructor_sarah">Sarah Jenkins</span>'
  );

  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Engineering</span>',
    '<span class="badge badge-primary course-badge" data-i18n="engineering_title">Engineering</span>'
  );
  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Product Design</span>',
    '<span class="badge badge-primary course-badge" data-i18n="design_title">Product Design</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-amount">$189</span>',
    '<span class="course-price-amount" data-i18n="price">$189</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-original">$249</span>',
    '<span class="course-price-original" data-i18n="price">$249</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-amount">$149</span>',
    '<span class="course-price-amount" data-i18n="price">$149</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-original">$199</span>',
    '<span class="course-price-original" data-i18n="price">$199</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-amount">$229</span>',
    '<span class="course-price-amount" data-i18n="price">$229</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-amount">$199</span>',
    '<span class="course-price-amount" data-i18n="price">$199</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-amount">$99</span>',
    '<span class="course-price-amount" data-i18n="price">$99</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-original">$129</span>',
    '<span class="course-price-original" data-i18n="price">$129</span>'
  );
  content = replaceAll(content,
    '<span class="course-price-amount">$159</span>',
    '<span class="course-price-amount" data-i18n="price">$159</span>'
  );

  fs.writeFileSync(coursesPath, content, 'utf8');
  console.log('Updated courses.html titles, icons, and prices');
}

// 5. Process course-detail.html
const detailPath = path.join(rootDir, 'course-detail.html');
if (fs.existsSync(detailPath)) {
  let content = fs.readFileSync(detailPath, 'utf8');
  
  content = replaceAll(content,
    '<title>Next.js Enterprise Architecture Course | Vantage Academy</title>',
    '<title data-i18n="course_detail_meta_title">Next.js Enterprise Architecture Course | Vantage Academy</title>'
  );
  content = replaceAll(content,
    '<a href="index.html">Home</a>',
    '<a href="index.html" data-i18n="nav_home">Home</a>'
  );
  content = replaceAll(content,
    '<a href="courses.html">Courses</a>',
    '<a href="courses.html" data-i18n="nav_courses">Courses</a>'
  );

  // Price
  content = replaceAll(content,
    '<span class="font-mono" style="font-size: 2.5rem; font-weight: 800; color: var(--bg-dark); line-height: 1;">$189</span>',
    '<span class="font-mono" style="font-size: 2.5rem; font-weight: 800; color: var(--bg-dark); line-height: 1;" data-i18n="price">$189</span>'
  );
  content = replaceAll(content,
    '<span class="font-mono" style="font-size: 1.15rem; text-decoration: line-through; color: var(--text-muted); margin-bottom: 0.25rem;">$249</span>',
    '<span class="font-mono" style="font-size: 1.15rem; text-decoration: line-through; color: var(--text-muted); margin-bottom: 0.25rem;" data-i18n="price">$249</span>'
  );

  // Durations
  const durations = ['15:24', '42:15', '47:30', '38:12', '24:45', '35:10', '42:10', '55:14', '38:40', '31:12'];
  durations.forEach(dur => {
    content = replaceAll(content,
      `class="curriculum-item-duration">${dur}</span>`,
      `class="curriculum-item-duration" data-i18n="duration">${dur}</span>`
    );
  });

  fs.writeFileSync(detailPath, content, 'utf8');
  console.log('Updated course-detail.html titles, breadcrumbs, prices & durations');
}

// 6. Process checkout.html
const checkoutPath = path.join(rootDir, 'checkout.html');
if (fs.existsSync(checkoutPath)) {
  let content = fs.readFileSync(checkoutPath, 'utf8');
  
  content = replaceAll(content,
    '<title>Checkout | Secure Course Purchase | Vantage Academy</title>',
    '<title data-i18n="checkout_meta_title">Checkout | Secure Course Purchase | Vantage Academy</title>'
  );
  content = replaceAll(content,
    '<a href="index.html">Home</a>',
    '<a href="index.html" data-i18n="nav_home">Home</a>'
  );
  content = replaceAll(content,
    '<a href="courses.html">Courses</a>',
    '<a href="courses.html" data-i18n="nav_courses">Courses</a>'
  );
  content = replaceAll(content,
    '<h4 id="course-name-summary" style="font-size: 0.95rem; color: var(--bg-dark); font-weight: 700;">Next.js Enterprise Architecture</h4>',
    '<h4 id="course-name-summary" style="font-size: 0.95rem; color: var(--bg-dark); font-weight: 700;" data-i18n="nextjs_title">Next.js Enterprise Architecture</h4>'
  );
  content = replaceAll(content,
    '<span id="course-price-summary" class="font-mono" style="font-size: 1.05rem; font-weight: 700; color: var(--bg-dark);">$189</span>',
    '<span id="course-price-summary" class="font-mono" style="font-size: 1.05rem; font-weight: 700; color: var(--bg-dark);" data-i18n="price">$189</span>'
  );
  content = replaceAll(content,
    '<span id="subtotal-val" class="font-mono" style="color: var(--text-main); font-weight: 500;">$189.00</span>',
    '<span id="subtotal-val" class="font-mono" style="color: var(--text-main); font-weight: 500;" data-i18n="price">$189.00</span>'
  );
  content = replaceAll(content,
    '<span class="font-mono" style="color: var(--text-main); font-weight: 500;">$0.00</span>',
    '<span class="font-mono" style="color: var(--text-main); font-weight: 500;" data-i18n="price">$0.00</span>'
  );
  content = replaceAll(content,
    '<span id="total-val" class="font-mono" style="color: var(--accent-primary);">$189.00</span>',
    '<span id="total-val" class="font-mono" style="color: var(--accent-primary);" data-i18n="price">$189.00</span>'
  );

  fs.writeFileSync(checkoutPath, content, 'utf8');
  console.log('Updated checkout.html titles and price summaries');
}

// 7. Process blog.html dates & title
const blogPath = path.join(rootDir, 'blog.html');
if (fs.existsSync(blogPath)) {
  let content = fs.readFileSync(blogPath, 'utf8');
  
  content = replaceAll(content,
    '<title>Vantage Blog | Kiến thức Công nghệ & Kỹ năng học tập</title>',
    '<title data-i18n="blog_meta_title">Vantage Blog | Kiến thức Công nghệ & Kỹ năng học tập</title>'
  );

  // Wrap remaining dates & names in dummy data-i18n="date"/"name"/"price"
  const dates = ["04/07/2026", "05/07/2026", "02/07/2026", "25/06/2026", "18/06/2026", "12/06/2026", "08/06/2026", "01/06/2026"];
  dates.forEach(d => {
    content = replaceAll(content,
      `class="course-meta-item">${d}</span>`,
      `class="course-meta-item" data-i18n="date">${d}</span>`
    );
    content = replaceAll(content,
      `class="popular-post-date">${d}</span>`,
      `class="popular-post-date" data-i18n="date">${d}</span>`
    );
  });

  content = replaceAll(content,
    '<span class="instructor-name">Marcus Chen</span>',
    '<span class="instructor-name" data-i18n="instructor_marcus">Marcus Chen</span>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Elena Rostova</span>',
    '<span class="instructor-name" data-i18n="instructor_elena">Elena Rostova</span>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Sarah Jenkins</span>',
    '<span class="instructor-name" data-i18n="instructor_sarah">Sarah Jenkins</span>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Alistair Vance</span>',
    '<span class="instructor-name" data-i18n="instructor_alistair">Alistair Vance</span>'
  );

  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Công nghệ</span>',
    '<span class="badge badge-primary course-badge" data-i18n="blog_filter_tech">Công nghệ</span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">9 phút đọc</span>',
    '<span class="course-meta-item">9 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<a href="#">Phương pháp Cornell: Ghi chép thông minh để nhớ lâu</a>',
    '<a href="#" data-i18n="blog_related_post2_title">Phương pháp Cornell: Ghi chép thông minh để nhớ lâu</a>'
  );
  content = replaceAll(content,
    'Hướng dẫn chi tiết hệ thống ghi chú chia cột giúp lưu giữ thông tin lên đến 80% kiến thức.',
    '<span data-i18n="blog_related_post2_desc">Hướng dẫn chi tiết hệ thống ghi chú chia cột giúp lưu giữ thông tin lên đến 80% kiến thức.</span>'
  );
  content = replaceAll(content,
    'Học cách xem chatbot AI như một người hướng dẫn thông minh thay vì chép code đối phó.',
    '<span data-i18n="blog_related_post3_desc">Học cách xem chatbot AI như một người hướng dẫn thông minh thay vì chép code đối phó.</span>'
  );

  fs.writeFileSync(blogPath, content, 'utf8');
  console.log('Updated blog.html titles, dates, & instructor names');
}

// 8. Process blog-post.html
const postPath = path.join(rootDir, 'blog-post.html');
if (fs.existsSync(postPath)) {
  let content = fs.readFileSync(postPath, 'utf8');
  
  content = replaceAll(content,
    '<title>Tiêu đề bài viết mẫu | Vantage Academy Blog</title>',
    '<title data-i18n="blog_post_meta_title">Tiêu đề bài viết mẫu | Vantage Academy Blog</title>'
  );
  content = replaceAll(content,
    '<span class="breadcrumbs-current">Bài viết chi tiết</span>',
    '<span class="breadcrumbs-current" data-i18n="blog_post_breadcrumb_current">Bài viết chi tiết</span>'
  );
  content = replaceAll(content,
    '<span class="badge badge-primary">Danh mục mẫu</span>',
    '<span class="badge badge-primary" data-i18n="blog_post_category_default">Danh mục mẫu</span>'
  );
  content = replaceAll(content,
    'Tiêu đề bài viết mẫu chuẩn thiết kế responsive',
    '<span data-i18n="blog_post_title_default">Tiêu đề bài viết mẫu chuẩn thiết kế responsive</span>'
  );
  content = replaceAll(content,
    '<div style="font-weight: 700; color: var(--bg-dark);">Tên tác giả</div>',
    '<div style="font-weight: 700; color: var(--bg-dark);" data-i18n="blog_post_author_default">Tên tác giả</div>'
  );
  content = replaceAll(content,
    '<div style="color: var(--text-muted);">Cập nhật 05/07/2026 &bull; 5 phút đọc</div>',
    '<div style="color: var(--text-muted);"><span data-i18n="blog_post_updated_prefix">Cập nhật</span> <span data-i18n="date">05/07/2026</span> &bull; <span data-i18n="blog_post_read_time_val">5</span> <span data-i18n="blog_read_time_suffix">phút đọc</span></div>'
  );
  content = replaceAll(content,
    '<code>// Đoạn mã nguồn mẫu hiển thị\nfunction sayHello() {\n  console.log("Welcome to Vantage Academy!");\n}</code>',
    '<code data-i18n="code">// Đoạn mã nguồn mẫu hiển thị\nfunction sayHello() {\n  console.log("Welcome to Vantage Academy!");\n}</code>'
  );

  content = replaceAll(content,
    '<span class="badge badge-primary" style="margin-bottom: 1rem;">Gợi ý</span>',
    '<span class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="blog_related_badge">Gợi ý</span>'
  );
  content = replaceAll(content,
    '<h2>Bài viết liên quan khác</h2>',
    '<h2 data-i18n="blog_post_related_title">Bài viết liên quan khác</h2>'
  );

  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Kỹ năng</span>',
    '<span class="badge badge-primary course-badge" data-i18n="blog_filter_skills">Kỹ năng</span>'
  );
  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Học tập</span>',
    '<span class="badge badge-primary course-badge" data-i18n="blog_filter_study">Học tập</span>'
  );
  content = replaceAll(content,
    '<span class="badge badge-primary course-badge">Công nghệ</span>',
    '<span class="badge badge-primary course-badge" data-i18n="blog_filter_tech">Công nghệ</span>'
  );

  content = replaceAll(content,
    '<span class="course-meta-item">5 phút đọc</span>',
    '<span class="course-meta-item">5 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">7 phút đọc</span>',
    '<span class="course-meta-item">7 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">9 phút đọc</span>',
    '<span class="course-meta-item">9 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );

  // Dates
  content = replaceAll(content,
    '<span class="course-meta-item">12/06/2026</span>',
    '<span class="course-meta-item" data-i18n="date">12/06/2026</span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">08/06/2026</span>',
    '<span class="course-meta-item" data-i18n="date">08/06/2026</span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">01/06/2026</span>',
    '<span class="course-meta-item" data-i18n="date">01/06/2026</span>'
  );

  content = replaceAll(content,
    '<a href="#">Tiêu đề bài viết liên quan thứ nhất</a>',
    '<a href="#" data-i18n="blog_related_post1_title">Tiêu đề bài viết liên quan thứ nhất</a>'
  );
  content = replaceAll(content,
    '<a href="#">Tiêu đề bài viết liên quan thứ hai</a>',
    '<a href="#" data-i18n="blog_related_post2_title">Tiêu đề bài viết liên quan thứ hai</a>'
  );
  content = replaceAll(content,
    '<a href="#">Tiêu đề bài viết liên quan thứ ba</a>',
    '<a href="#" data-i18n="blog_related_post3_title">Tiêu đề bài viết liên quan thứ ba</a>'
  );

  content = replaceAll(content,
    'Mô tả ngắn gọn nội dung bài viết liên quan để thu hút lượt đọc tiếp theo của học viên.',
    '<span data-i18n="blog_related_post1_desc">Mô tả ngắn gọn nội dung bài viết liên quan để thu hút lượt đọc tiếp theo của học viên.</span>'
  );

  content = replaceAll(content,
    '<span class="instructor-name">Sarah Jenkins</span>',
    '<span class="instructor-name" data-i18n="instructor_sarah">Sarah Jenkins</span>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Elena Rostova</span>',
    '<span class="instructor-name" data-i18n="instructor_elena">Elena Rostova</span>'
  );
  content = replaceAll(content,
    '<span class="instructor-name">Marcus Chen</span>',
    '<span class="instructor-name" data-i18n="instructor_marcus">Marcus Chen</span>'
  );

  fs.writeFileSync(postPath, content, 'utf8');
  console.log('Updated blog-post.html titles, badges, and templates');
}

console.log('--- ALL FINAL LOCALIZATIONS APPLIED ---');
