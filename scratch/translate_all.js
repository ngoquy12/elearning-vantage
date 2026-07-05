const fs = require('fs');
const path = require('path');

const rootDir = 'd:\\Rikkei Education\\khoi_nguyen';

// 1. Merge missing translation keys in all three JSON files
const extraKeys = {
  en: {
    "contact_error_name": "Please enter your name.",
    "contact_error_email_empty": "Please enter your email.",
    "contact_error_email_invalid": "Please enter a valid email address.",
    "contact_error_message": "Please write a message description.",
    "contact_submitting": "Submitting ticket...",
    "contact_success_title": "Ticket Received Successfully",
    "contact_success_desc": "We have dispatched your inquiry to our admissions office. An advisor will contact you within 12 business hours.",
    "contact_success_btn": "Submit Another Inquiry",
    
    "checkout_error_name": "Please input your full name.",
    "checkout_error_email": "Please input a valid email.",
    "checkout_error_card": "Card number must be 16 numeric digits.",
    "checkout_error_expiry": "Use format MM/YY.",
    "checkout_error_cvc": "Must be 3 or 4 digits.",
    "checkout_authorizing": "Authorizing Secure Transaction...",
    "checkout_success_title": "Enrollment Successful",
    "checkout_success_desc_prefix": "Welcome to Vantage Academy. We have emailed your access invitation credentials to",
    "checkout_reference": "Transaction Reference ID",
    "checkout_explore_more": "Explore More Programs",
    "checkout_title_breadcrumb": "Checkout",
    "checkout_self_paced": "Self-Paced Curriculum",

    "course_detail_desc": "Master performance caching, server components, server action transactions, security configurations, and advanced routing strategies required to ship and scale production-grade Next.js web applications.",
    "course_detail_instructor_label": "Instructor:",
    "course_detail_hours_val": "32 Hours Content",
    "instructor_marcus": "Marcus Chen",
    "instructor_elena": "Elena Rostova",
    "instructor_sarah": "Sarah Jenkins",
    "instructor_alistair": "Dr. Alistair Vance"
  },
  vi: {
    "contact_error_name": "Vui lòng nhập tên của bạn.",
    "contact_error_email_empty": "Vui lòng nhập địa chỉ email của bạn.",
    "contact_error_email_invalid": "Vui lòng nhập đúng định dạng email.",
    "contact_error_message": "Vui lòng nhập chi tiết nội dung liên hệ.",
    "contact_submitting": "Đang gửi yêu cầu...",
    "contact_success_title": "Gửi yêu cầu thành công",
    "contact_success_desc": "Chúng tôi đã chuyển yêu cầu của bạn đến bộ phận tuyển sinh. Tư vấn viên sẽ liên hệ lại trong vòng 12 giờ làm việc.",
    "contact_success_btn": "Gửi yêu cầu khác",
    
    "checkout_error_name": "Vui lòng nhập họ tên của bạn.",
    "checkout_error_email": "Vui lòng nhập địa chỉ email hợp lệ.",
    "checkout_error_card": "Số thẻ phải chứa đúng 16 chữ số.",
    "checkout_error_expiry": "Sử dụng định dạng MM/YY.",
    "checkout_error_cvc": "CVC gồm 3 hoặc 4 chữ số.",
    "checkout_authorizing": "Đang xác thực giao dịch bảo mật...",
    "checkout_success_title": "Đăng ký khóa học thành công",
    "checkout_success_desc_prefix": "Chào mừng bạn đến với Vantage Academy. Chúng tôi đã gửi thông tin truy cập qua email",
    "checkout_reference": "Mã tham chiếu giao dịch",
    "checkout_explore_more": "Khám phá thêm khóa học",
    "checkout_title_breadcrumb": "Thanh toán",
    "checkout_self_paced": "Chương trình tự học",

    "course_detail_desc": "Làm chủ bộ nhớ đệm hiệu năng cao, server components, các giao dịch server action, cấu hình bảo mật và chiến lược định tuyến nâng cao cần thiết để triển khai và mở rộng quy mô ứng dụng Next.js sản phẩm lớn.",
    "course_detail_instructor_label": "Giảng viên:",
    "course_detail_hours_val": "32 Giờ nội dung",
    "instructor_marcus": "Marcus Chen",
    "instructor_elena": "Elena Rostova",
    "instructor_sarah": "Sarah Jenkins",
    "instructor_alistair": "Tiến sĩ Alistair Vance"
  },
  ja: {
    "contact_error_name": "名前を入力してください。",
    "contact_error_email_empty": "メールアドレスを入力してください。",
    "contact_error_email_invalid": "有効なメールアドレスを入力してください。",
    "contact_error_message": "お問い合わせ内容の詳細を入力してください。",
    "contact_submitting": "チケットを送信中...",
    "contact_success_title": "チケットが正常に受信されました",
    "contact_success_desc": "お問い合わせ内容を入学管理事務局に転送しました。12営業時間以内にアドバイザーからご連絡いたします。",
    "contact_success_btn": "別のお問い合わせを送信する",
    
    "checkout_error_name": "フルネームを入力してください。",
    "checkout_error_email": "有効なメールアドレスを入力してください。",
    "checkout_error_card": "カード番号は16桁の数字である必要があります。",
    "checkout_error_expiry": "MM/YYの形式で入力してください。",
    "checkout_error_cvc": "3桁または4桁の数字を入力してください。",
    "checkout_authorizing": "安全な取引を承認しています...",
    "checkout_success_title": "受講登録が完了しました",
    "checkout_success_desc_prefix": "Vantage Academyへようこそ。アクセス招待の資格情報を次のメールに送信しました：",
    "checkout_reference": "取引リファレンスID",
    "checkout_explore_more": "他のプログラムを探索する",
    "checkout_title_breadcrumb": "チェックアウト",
    "checkout_self_paced": "セルフペースカリキュラム",

    "course_detail_desc": "大規模な本番Next.js Webアプリケーションのデプロイとスケーリングに必要な、高パフォーマンスのキャッシュ、サーバーコンポーネント、サーバーアクション、セキュリティ構成、高度なルーティング戦略を習得します。",
    "course_detail_instructor_label": "講師：",
    "course_detail_hours_val": "32時間のコンテンツ",
    "instructor_marcus": "マーカス・チェン",
    "instructor_elena": "エレーナ・ロストヴァ",
    "instructor_sarah": "サラ・ジェンキンス",
    "instructor_alistair": "アリスター・ヴァンス博士"
  }
};

// Update JSON files
['en', 'vi', 'ja'].forEach(lang => {
  const jsonPath = path.join(rootDir, 'locales', `${lang}.json`);
  if (!fs.existsSync(jsonPath)) {
    console.error(`Locale file does not exist: ${jsonPath}`);
    return;
  }
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const merged = { ...data, ...extraKeys[lang] };
  
  // Clean up any double-escaped HTML or newlines
  if (merged["contact_office_addr"]) {
    merged["contact_office_addr"] = merged["contact_office_addr"].replace(/\\n/g, '\n').replace(/\n/g, '<br>');
  }

  fs.writeFileSync(jsonPath, JSON.stringify(merged, null, 2), 'utf8');
  console.log(`Updated locale file: ${lang}.json`);
});

// Helper for exact replacement of a single occurrence or verify warning
function replaceExactly(content, search, replacement, filename) {
  if (!content.includes(search)) {
    console.warn(`[WARNING] Target string not found in ${filename}:\n  "${search.substring(0, 80)}"`);
    return content;
  }
  return content.replace(search, replacement);
}

// 2. Localize index.html
const indexPath = path.join(rootDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let content = fs.readFileSync(indexPath, 'utf8');
  
  content = replaceExactly(content, 
    '<a href="courses.html" class="btn btn-primary">Browse Curriculums</a>',
    '<a href="courses.html" class="btn btn-primary" data-i18n="btn_browse_curriculums">Browse Curriculums</a>',
    'index.html'
  );
  content = replaceExactly(content,
    '<a href="about.html" class="btn btn-secondary">Meet Instructors</a>',
    '<a href="about.html" class="btn btn-secondary" data-i18n="btn_meet_instructors">Meet Instructors</a>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span style="font-weight: 700; color: var(--bg-dark); font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.05em;">Student Dashboard</span>',
    '<span style="font-weight: 700; color: var(--bg-dark); font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.05em;" data-i18n="student_dashboard">Student Dashboard</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span style="font-size: 0.8rem; color: var(--accent-primary); font-weight: 600; display: flex; align-items: center; gap: 0.25rem;">\n                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"></circle></svg>\n                Live Session</span>',
    '<span style="font-size: 0.8rem; color: var(--accent-primary); font-weight: 600; display: flex; align-items: center; gap: 0.25rem;">\n                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"></circle></svg>\n                <span data-i18n="live_session">Live Session</span></span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span style="color: var(--text-main); font-weight: 500;">Next.js Enterprise Architecture</span>\n                  <span style="color: var(--text-muted);">74% Done</span>',
    '<span style="color: var(--text-main); font-weight: 500;" data-i18n="nextjs_title">Next.js Enterprise Architecture</span>\n                  <span style="color: var(--text-muted);" data-i18n="index_dashboard_done_74">74% Done</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span style="color: var(--text-main); font-weight: 500;">Visual Design & Spatial UI</span>\n                  <span style="color: var(--text-muted);">48% Done</span>',
    '<span style="color: var(--text-main); font-weight: 500;" data-i18n="design_foundations_title">Visual Design & Spatial UI</span>\n                  <span style="color: var(--text-muted);" data-i18n="index_dashboard_done_48">48% Done</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="font-mono" style="font-size: 1.5rem; font-weight: 700; color: var(--bg-dark);">128</div>\n                  <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Hours Coded</div>',
    '<div class="font-mono" style="font-size: 1.5rem; font-weight: 700; color: var(--bg-dark);" data-i18n="hours_coded_val">128</div>\n                  <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;" data-i18n="hours_coded">Hours Coded</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="font-mono" style="font-size: 1.5rem; font-weight: 700; color: var(--bg-dark);">08</div>\n                  <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Builds Submitted</div>',
    '<div class="font-mono" style="font-size: 1.5rem; font-weight: 700; color: var(--bg-dark);" data-i18n="builds_submitted_val">08</div>\n                  <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;" data-i18n="builds_submitted">Builds Submitted</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div style="font-size: 0.85rem; font-weight: 700; color: var(--bg-dark);">Job Placement</div>\n              <div style="font-size: 0.75rem; color: var(--text-muted);">94.8% Success Rate</div>',
    '<div style="font-size: 0.85rem; font-weight: 700; color: var(--bg-dark);" data-i18n="placement_rate">Job Placement</div>\n              <div style="font-size: 0.75rem; color: var(--text-muted);" data-i18n="placement_success">94.8% Success Rate</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div style="font-size: 0.85rem; font-weight: 700; color: var(--bg-dark);">Top Instructors</div>\n              <div style="font-size: 0.75rem; color: var(--text-muted);">Senior FAANG Engineers</div>',
    '<div style="font-size: 0.85rem; font-weight: 700; color: var(--bg-dark);" data-i18n="top_instructors">Top Instructors</div>\n              <div style="font-size: 0.75rem; color: var(--text-muted);" data-i18n="faang_engineers">Senior FAANG Engineers</div>',
    'index.html'
  );
  
  // stats-bar
  content = replaceExactly(content,
    '<div class="stats-number">18k+</div>\n              <div class="stats-label">Active Alumni</div>',
    '<div class="stats-number" data-i18n="index_stats_alumni_val">18k+</div>\n              <div class="stats-label" data-i18n="active_alumni">Active Alumni</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="stats-number">48</div>\n              <div class="stats-label">Curated Programs</div>',
    '<div class="stats-number" data-i18n="index_stats_programs_val">48</div>\n              <div class="stats-label" data-i18n="curated_programs">Curated Programs</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="stats-number">4.92</div>\n              <div class="stats-label">Average Score</div>',
    '<div class="stats-number" data-i18n="index_stats_score_val">4.92</div>\n              <div class="stats-label" data-i18n="average_score">Average Score</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="stats-number">100%</div>\n              <div class="stats-label">Career Autonomy</div>',
    '<div class="stats-number" data-i18n="index_stats_autonomy_val">100%</div>\n              <div class="stats-label" data-i18n="career_autonomy">Career Autonomy</div>',
    'index.html'
  );

  // Core Domains
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Core Domains</div>\n          <h2>Specialized Tracks</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;">Explore courses curated into distinct cognitive and professional specializations.</p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="core_domains">Core Domains</div>\n          <h2 data-i18n="specialized_tracks">Specialized Tracks</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="tracks_desc">Explore courses curated into distinct cognitive and professional specializations.</p>',
    'index.html'
  );
  
  content = replaceExactly(content,
    '<h3>Engineering</h3>\n              <span class="track-count">14 Core Courses</span>',
    '<h3 data-i18n="engineering_title">Engineering</h3>\n              <span class="track-count" data-i18n="engineering_courses">14 Core Courses</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<h3>Product Design</h3>\n              <span class="track-count">11 Core Courses</span>',
    '<h3 data-i18n="design_title">Product Design</h3>\n              <span class="track-count" data-i18n="design_courses">11 Core Courses</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<h3>AI & Analytics</h3>\n              <span class="track-count">9 Core Courses</span>',
    '<h3 data-i18n="ai_title">AI & Analytics</h3>\n              <span class="track-count" data-i18n="ai_courses">9 Core Courses</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<h3>Leadership</h3>\n              <span class="track-count">8 Core Courses</span>',
    '<h3 data-i18n="leadership_title">Leadership</h3>\n              <span class="track-count" data-i18n="leadership_courses">8 Core Courses</span>',
    'index.html'
  );

  // Trending Curriculums
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Trending Curriculums</div>\n          <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 2rem;">\n            <div>\n              <h2>Our Featured Programs</h2>\n              <p style="max-width: 60ch; margin-top: 0.5rem;">Explore intensive curriculums designed to solve real-world industrial complexities.</p>\n            </div>\n            <a href="courses.html" class="btn btn-secondary">View All Courses</a>\n          </div>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="trending_curriculums">Trending Curriculums</div>\n          <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 2rem;">\n            <div>\n              <h2 data-i18n="featured_programs">Our Featured Programs</h2>\n              <p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="featured_programs_desc">Explore intensive curriculums designed to solve real-world industrial complexities.</p>\n            </div>\n            <a href="courses.html" class="btn btn-secondary" data-i18n="view_all_courses">View All Courses</a>\n          </div>',
    'index.html'
  );

  // Cards badges & metadata & details
  content = replaceExactly(content,
    '<span class="badge badge-primary course-badge">Engineering</span>',
    '<span class="badge badge-primary course-badge" data-i18n="engineering_title">Engineering</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span class="badge badge-primary course-badge">Product Design</span>',
    '<span class="badge badge-primary course-badge" data-i18n="design_title">Product Design</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span class="badge badge-primary course-badge">AI & Analytics</span>',
    '<span class="badge badge-primary course-badge" data-i18n="ai_title">AI & Analytics</span>',
    'index.html'
  );

  content = replaceExactly(content,
    '32 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  8 Modules',
    '<span data-i18n="course_32_hours">32 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_8_modules">8 Modules</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '26 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  6 Modules',
    '<span data-i18n="course_26_hours">26 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_6_modules">6 Modules</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '38 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  10 Modules',
    '<span data-i18n="course_38_hours">38 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_10_modules">10 Modules</span>',
    'index.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">Next.js Enterprise Architecture</a>',
    '<a href="course-detail.html" data-i18n="nextjs_title">Next.js Enterprise Architecture</a>',
    'index.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Master robust structures, API routing, server state, performance caching strategies, and security configuration for massive production codebases.</p>',
    '<p class="course-desc" data-i18n="nextjs_desc">Master robust structures, API routing, server state, performance caching strategies, and security configuration for massive production codebases.</p>',
    'index.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">UI Design Foundations & Spatial Logic</a>',
    '<a href="course-detail.html" data-i18n="design_foundations_title">UI Design Foundations & Spatial Logic</a>',
    'index.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Dive deep into typographic hierarchies, calibrated color palettes, interactive states, bento layout grids, and premium motion systems.</p>',
    '<p class="course-desc" data-i18n="design_foundations_desc">Dive deep into typographic hierarchies, calibrated color palettes, interactive states, bento layout grids, and premium motion systems.</p>',
    'index.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">Advanced Machine Learning Pipelines</a>',
    '<a href="course-detail.html" data-i18n="ml_pipelines_title">Advanced Machine Learning Pipelines</a>',
    'index.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Deploy production-ready ML and DL systems. Understand CI/CD for models, feature stores, drift monitoring, and resource optimization.</p>',
    '<p class="course-desc" data-i18n="ml_pipelines_desc">Deploy production-ready ML and DL systems. Understand CI/CD for models, feature stores, drift monitoring, and resource optimization.</p>',
    'index.html'
  );

  // Instructors
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">World-Class Mentors</div>\n          <h2>Taught by Industry Executives</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;">Learn directly from leaders who have engineered products and infrastructure used by millions.</p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="about_faculty_badge">World-Class Mentors</div>\n          <h2 data-i18n="instructor_title">Taught by Industry Executives</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="instructor_desc">Learn directly from leaders who have engineered products and infrastructure used by millions.</p>',
    'index.html'
  );
  content = replaceExactly(content,
    '<h4>Marcus Chen</h4>\n              <div class="instructor-role">Principal Systems Architect</div>\n              <p class="instructor-bio">Former Staff Engineer at Netflix and Google. Specialized in high-performance distributed networking and browser runtime architecture.</p>',
    '<h4 data-i18n="instructor_marcus">Marcus Chen</h4>\n              <div class="instructor-role" data-i18n="instructor_marcus_role">Principal Systems Architect</div>\n              <p class="instructor-bio" data-i18n="instructor_marcus_bio">Former Staff Engineer at Netflix and Google. Specialized in high-performance distributed networking and browser runtime architecture.</p>',
    'index.html'
  );
  content = replaceExactly(content,
    '<h4>Elena Rostova</h4>\n              <div class="instructor-role">VP of Product Design</div>\n              <p class="instructor-bio">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics and micro-animation systems.</p>',
    '<h4 data-i18n="instructor_elena">Elena Rostova</h4>\n              <div class="instructor-role" data-i18n="instructor_elena_role">VP of Product Design</div>\n              <p class="instructor-bio" data-i18n="instructor_elena_bio">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics and micro-animation systems.</p>',
    'index.html'
  );
  content = replaceExactly(content,
    '<h4>Sarah Jenkins</h4>\n              <div class="instructor-role">Director of AI Research</div>\n              <p class="instructor-bio">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines and machine learning infrastructure optimization.</p>',
    '<h4 data-i18n="instructor_sarah">Sarah Jenkins</h4>\n              <div class="instructor-role" data-i18n="instructor_sarah_role">Director of AI Research</div>\n              <p class="instructor-bio" data-i18n="instructor_sarah_bio">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines and machine learning infrastructure optimization.</p>',
    'index.html'
  );

  // Testimonials
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Testimonials</div>\n          <h2>Alumni Achievement</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;">See how Vantage Academy has reshaped professional paths and technical horizons.</p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="faq_badge">Testimonials</div>\n          <h2 data-i18n="alumni_achievement">Alumni Achievement</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="alumni_desc">See how Vantage Academy has reshaped professional paths and technical horizons.</p>',
    'index.html'
  );
  content = replaceExactly(content,
    '<p class="testimonial-quote">"The Enterprise Next.js course completely transformed how our engineering team builds software. Marcus Chen breaks down complex server actions and rendering rules in a way that generic YouTube tutorials simply cannot."</p>\n              <div class="testimonial-author">Devon Vance</div>\n              <div class="testimonial-role">Staff Engineer at Shopify</div>',
    '<p class="testimonial-quote" data-i18n="testimonial_devon_quote">"The Enterprise Next.js course completely transformed how our engineering team builds software. Marcus Chen breaks down complex server actions and rendering rules in a way that generic YouTube tutorials simply cannot."</p>\n              <div class="testimonial-author" data-i18n="testimonial_devon_author">Devon Vance</div>\n              <div class="testimonial-role" data-i18n="testimonial_devon_role">Staff Engineer at Shopify</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<p class="testimonial-quote">"I thought I understood layout grids and design consistency until I took Elena\'s visual design class. The emphasis on spatial arithmetic, micro-interactions, and accessibility standards changed how I present mockups."</p>\n              <div class="testimonial-author">Elena Rostova</div>\n              <div class="testimonial-role">Product Designer at Vercel</div>',
    '<p class="testimonial-quote" data-i18n="testimonial_elena_quote">"I thought I understood layout grids and design consistency until I took Elena\'s visual design class. The emphasis on spatial arithmetic, micro-interactions, and accessibility standards changed how I present mockups."</p>\n              <div class="testimonial-author" data-i18n="testimonial_elena_author">Elena Rostova</div>\n              <div class="testimonial-role" data-i18n="testimonial_elena_role">Product Designer at Vercel</div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<p class="testimonial-quote">"The Machine Learning pipelines course saved us months of scaling errors. Managing training queues, models validation, and drift tracking are taught as strict engineering rules, not just notebook experiments."</p>\n              <div class="testimonial-author">Dr. Alistair Vance</div>\n              <div class="testimonial-role">Director of AI at Stripe</div>',
    '<p class="testimonial-quote" data-i18n="testimonial_alistair_quote">"The Machine Learning pipelines course saved us months of scaling errors. Managing training queues, models validation, and drift tracking are taught as strict engineering rules, not just notebook experiments."</p>\n              <div class="testimonial-author" data-i18n="testimonial_alistair_author">Dr. Alistair Vance</div>\n              <div class="testimonial-role" data-i18n="testimonial_alistair_role">Director of AI at Stripe</div>',
    'index.html'
  );

  // FAQ
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">FAQ</div>\n          <h2>Frequently Asked Questions</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;">Answers to common questions regarding our curriculum and platform.</p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="faq_badge">FAQ</div>\n          <h2 data-i18n="faq_title">Frequently Asked Questions</h2>\n          <p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="faq_desc">Answers to common questions regarding our curriculum and platform.</p>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span class="accordion-title">Do Vantage Academy courses offer completion certificates?</span>',
    '<span class="accordion-title" data-i18n="faq_q1">Do Vantage Academy courses offer completion certificates?</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="accordion-content-inner">\n                      <p>Yes, every course includes a verified digital certificate that you can download, verify, and link directly to your professional profiles like LinkedIn.</p>\n                    </div>',
    '<div class="accordion-content-inner">\n                      <p data-i18n="faq_a1">Yes, every course includes a verified digital certificate that you can download, verify, and link directly to your professional profiles like LinkedIn.</p>\n                    </div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span class="accordion-title">Can I request a refund if I\'m not satisfied?</span>',
    '<span class="accordion-title" data-i18n="faq_q2">Can I request a refund if I\'m not satisfied?</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="accordion-content-inner">\n                      <p>Absolutely. We offer a 14-day, no-questions-asked refund policy for all of our courses, provided you have not completed more than 20% of the material.</p>\n                    </div>',
    '<div class="accordion-content-inner">\n                      <p data-i18n="faq_a2">Absolutely. We offer a 14-day, no-questions-asked refund policy for all of our courses, provided you have not completed more than 20% of the material.</p>\n                    </div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span class="accordion-title">Are the courses self-paced or scheduled?</span>',
    '<span class="accordion-title" data-i18n="faq_q3">Are the courses self-paced or scheduled?</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="accordion-content-inner">\n                      <p>All of our standard curriculum courses are 100% self-paced. You gain lifetime access to all learning content and updates immediately upon purchase.</p>\n                    </div>',
    '<div class="accordion-content-inner">\n                      <p data-i18n="faq_a3">All of our standard curriculum courses are 100% self-paced. You gain lifetime access to all learning content and updates immediately upon purchase.</p>\n                    </div>',
    'index.html'
  );
  content = replaceExactly(content,
    '<span class="accordion-title">Is there mentorship or live support?</span>',
    '<span class="accordion-title" data-i18n="faq_q4">Is there mentorship or live support?</span>',
    'index.html'
  );
  content = replaceExactly(content,
    '<div class="accordion-content-inner">\n                      <p>Yes, every student gains access to our private Discord community where instructors host weekly office hours and peer-review student project submissions.</p>\n                    </div>',
    '<div class="accordion-content-inner">\n                      <p data-i18n="faq_a4">Yes, every student gains access to our private Discord community where instructors host weekly office hours and peer-review student project submissions.</p>\n                    </div>',
    'index.html'
  );

  // Newsletter
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Curated Insights</div>\n          <h2>Join the Vantage Dispatch</h2>\n          <p style="max-width: 60ch; margin: 0.5rem auto 2.5rem auto;">Deep-dives on systems engineering, spatial UI paradigms, and AI workflow automation. Sent once a fortnight. No marketing fluff.</p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="newsletter_badge">Curated Insights</div>\n          <h2 data-i18n="newsletter_title">Join the Vantage Dispatch</h2>\n          <p style="max-width: 60ch; margin: 0.5rem auto 2.5rem auto;" data-i18n="newsletter_desc">Deep-dives on systems engineering, spatial UI paradigms, and AI workflow automation. Sent once a fortnight. No marketing fluff.</p>',
    'index.html'
  );
  content = replaceExactly(content,
    '<input type="email" class="form-input" placeholder="Enter your corporate email" style="background-color: var(--bg-primary); border-color: var(--border-light);" required>',
    '<input type="email" class="form-input" placeholder="Enter your corporate email" data-i18n-placeholder="newsletter_placeholder" style="background-color: var(--bg-primary); border-color: var(--border-light);" required>',
    'index.html'
  );
  content = replaceExactly(content,
    '<button type="submit" class="btn btn-primary">Subscribe</button>',
    '<button type="submit" class="btn btn-primary" data-i18n="newsletter_btn">Subscribe</button>',
    'index.html'
  );

  fs.writeFileSync(indexPath, content, 'utf8');
  console.log('Successfully updated index.html');
}

// 3. Localize about.html
const aboutPath = path.join(rootDir, 'about.html');
if (fs.existsSync(aboutPath)) {
  let content = fs.readFileSync(aboutPath, 'utf8');

  content = replaceExactly(content,
    '<span class="breadcrumbs-current">About</span>',
    '<span class="breadcrumbs-current" data-i18n="about_breadcrumb">About</span>',
    'about.html'
  );
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Our Mission</div>\n          <h1 style="color: var(--bg-dark); margin-bottom: 1.5rem;">Engineered for Professional Authority</h1>\n          <p style="font-size: 1.15rem; line-height: 1.6; margin-bottom: 1.25rem;">\n            Vantage Academy was founded with a singular conviction: online technology education should match the rigor of elite software companies. We do not sell superficial certificates or promise effortless paths.\n          </p>\n          <p style="color: var(--text-muted); line-height: 1.6; margin-bottom: 2rem;">\n            Instead, we compile concentrated architectures, logical layouts, and raw systems strategies into structured learning paths. Our curricula are curated, recorded, and regularly updated by principal engineers and product designers who actively build systems in the industry.\n          </p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="about_mission_badge">Our Mission</div>\n          <h1 style="color: var(--bg-dark); margin-bottom: 1.5rem;" data-i18n="about_mission_title">Engineered for Professional Authority</h1>\n          <p style="font-size: 1.15rem; line-height: 1.6; margin-bottom: 1.25rem;" data-i18n="about_mission_desc1">\n            Vantage Academy was founded with a conviction that online technology education should match the rigor of elite software companies. We do not sell superficial certificates or promise effortless paths.\n          </p>\n          <p style="color: var(--text-muted); line-height: 1.6; margin-bottom: 2rem;" data-i18n="about_mission_desc2">\n            Instead, we compile concentrated architectures, logical layouts, and raw systems strategies into structured learning paths. Our curricula are curated, recorded, and regularly updated by principal engineers and product designers who actively build systems in the industry.\n          </p>',
    'about.html'
  );
  
  content = replaceExactly(content,
    '<div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Expert-Led</div>',
    '<div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;" data-i18n="about_stat_expert_led">Expert-Led</div>',
    'about.html'
  );
  content = replaceExactly(content,
    '<div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Alumni Globally</div>',
    '<div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;" data-i18n="about_stat_alumni">Alumni Globally</div>',
    'about.html'
  );
  content = replaceExactly(content,
    '<div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Refund Window</div>',
    '<div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;" data-i18n="about_stat_refund">Refund Window</div>',
    'about.html'
  );

  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Foundational Pillars</div>\n        <h2>Our Core Values</h2>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="about_pillars_badge">Foundational Pillars</div>\n        <h2 data-i18n="about_pillars_title">Our Core Values</h2>',
    'about.html'
  );
  
  content = replaceExactly(content,
    '<h3 style="font-size: 1.2rem; color: var(--bg-dark); margin-bottom: 0.5rem;">No Surface-level Content</h3>\n            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">\n              We skip generic syntax lessons. Every module focuses on real-world engineering limitations, performance boundaries, and scaling bottlenecks.\n            </p>',
    '<h3 style="font-size: 1.2rem; color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="about_pillar1_title">No Surface-level Content</h3>\n            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;" data-i18n="about_pillar1_desc">\n              We skip generic syntax lessons. Every module focuses on real-world engineering limitations, performance boundaries, and scaling bottlenecks.\n            </p>',
    'about.html'
  );
  content = replaceExactly(content,
    '<h3 style="font-size: 1.2rem; color: var(--bg-dark); margin-bottom: 0.5rem;">Project-First Pedagogy</h3>\n            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">\n              Students learn by writing actual production-grade codebase systems, implementing automated testing hooks, and submitting code reviews.\n            </p>',
    '<h3 style="font-size: 1.2rem; color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="about_pillar2_title">Project-First Pedagogy</h3>\n            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;" data-i18n="about_pillar2_desc">\n              Students learn by writing actual production-grade codebase systems, implementing automated testing hooks, and submitting code reviews.\n            </p>',
    'about.html'
  );
  content = replaceExactly(content,
    '<h3 style="font-size: 1.2rem; color: var(--bg-dark); margin-bottom: 0.5rem;">Lifetime Access Philosophy</h3>\n            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">\n              Technological standards evolve constantly. We provide free lifetime curriculum updates for all purchased courses to keep your skills current.\n            </p>',
    '<h3 style="font-size: 1.2rem; color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="about_pillar3_title">Lifetime Access Philosophy</h3>\n            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;" data-i18n="about_pillar3_desc">\n              Technological standards evolve constantly. We provide free lifetime curriculum updates for all purchased courses to keep your skills current.\n            </p>',
    'about.html'
  );

  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Meet the Faculty</div>\n        <h2>Taught by Industry Executives</h2>\n        <p style="max-width: 60ch; margin-top: 0.5rem;">Our instructors are active principal engineers, design vice presidents, and research directors.</p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="about_faculty_badge">Meet the Faculty</div>\n        <h2 data-i18n="about_faculty_title">Taught by Industry Executives</h2>\n        <p style="max-width: 60ch; margin-top: 0.5rem;" data-i18n="about_faculty_desc">Our instructors are active principal engineers, design vice presidents, and research directors.</p>',
    'about.html'
  );

  content = replaceExactly(content,
    '<h4>Marcus Chen</h4>\n            <div class="instructor-role">Principal Systems Architect</div>\n            <p class="instructor-bio">Former Staff Engineer at Netflix and Google. Specialized in high-performance distributed networking and browser runtime architecture.</p>',
    '<h4 data-i18n="instructor_marcus">Marcus Chen</h4>\n            <div class="instructor-role" data-i18n="instructor_marcus_role">Principal Systems Architect</div>\n            <p class="instructor-bio" data-i18n="instructor_marcus_bio">Former Staff Engineer at Netflix and Google. Specialized in high-performance distributed networking and browser runtime architecture.</p>',
    'about.html'
  );
  content = replaceExactly(content,
    '<h4>Elena Rostova</h4>\n            <div class="instructor-role">VP of Product Design</div>\n            <p class="instructor-bio">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics and micro-animation systems.</p>',
    '<h4 data-i18n="instructor_elena">Elena Rostova</h4>\n            <div class="instructor-role" data-i18n="instructor_elena_role">VP of Product Design</div>\n            <p class="instructor-bio" data-i18n="instructor_elena_bio">Designer who designed core interfaces at Figma and Stripe. Passionate about tactile ergonomics and micro-animation systems.</p>',
    'about.html'
  );
  content = replaceExactly(content,
    '<h4>Sarah Jenkins</h4>\n            <div class="instructor-role">Director of AI Research</div>\n            <p class="instructor-bio">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines and machine learning infrastructure optimization.</p>',
    '<h4 data-i18n="instructor_sarah">Sarah Jenkins</h4>\n            <div class="instructor-role" data-i18n="instructor_sarah_role">Director of AI Research</div>\n            <p class="instructor-bio" data-i18n="instructor_sarah_bio">Research Scientist with publications at NeurIPS. Specialized in predictive modelling pipelines and machine learning infrastructure optimization.</p>',
    'about.html'
  );
  content = replaceExactly(content,
    '<h4>Dr. Alistair Vance</h4>\n            <div class="instructor-role">Distributed Systems Architect</div>\n            <p class="instructor-bio">Principal Engineer specializing in high-throughput data pipes and partition resilience.</p>',
    '<h4 data-i18n="instructor_alistair">Dr. Alistair Vance</h4>\n            <div class="instructor-role" data-i18n="instructor_alistair_role">Distributed Systems Architect</div>\n            <p class="instructor-bio" data-i18n="instructor_alistair_bio">Principal Engineer specializing in high-throughput data pipes and partition resilience.</p>',
    'about.html'
  );

  fs.writeFileSync(aboutPath, content, 'utf8');
  console.log('Successfully updated about.html');
}

// 4. Localize contact.html
const contactPath = path.join(rootDir, 'contact.html');
if (fs.existsSync(contactPath)) {
  let content = fs.readFileSync(contactPath, 'utf8');

  content = replaceExactly(content,
    '<span class="breadcrumbs-current">Contact</span>',
    '<span class="breadcrumbs-current" data-i18n="contact_breadcrumb">Contact</span>',
    'contact.html'
  );
  content = replaceExactly(content,
    '<div class="badge badge-primary" style="margin-bottom: 1rem;">Direct Inquiry</div>\n          <h1 style="color: var(--bg-dark); margin-bottom: 1rem;">Get in Touch</h1>\n          <p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 2rem;">\n            Have questions regarding a curriculum structure, company discounts, or certification paths? Send us a ticket.\n          </p>',
    '<div class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="contact_badge">Direct Inquiry</div>\n          <h1 style="color: var(--bg-dark); margin-bottom: 1rem;" data-i18n="contact_title">Get in Touch</h1>\n          <p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 2rem;" data-i18n="contact_desc">\n            Have questions regarding a curriculum structure, company discounts, or certification paths? Send us a ticket.\n          </p>',
    'contact.html'
  );
  
  // labels
  content = replaceExactly(content,
    '<label for="contact-name" class="form-label">Full Name</label>',
    '<label for="contact-name" class="form-label" data-i18n="contact_label_name">Full Name</label>',
    'contact.html'
  );
  content = replaceExactly(content,
    '<label for="contact-email" class="form-label">Corporate Email</label>',
    '<label for="contact-email" class="form-label" data-i18n="contact_label_email">Corporate Email</label>',
    'contact.html'
  );
  content = replaceExactly(content,
    '<label for="contact-topic" class="form-label">Topic</label>',
    '<label for="contact-topic" class="form-label" data-i18n="contact_label_topic">Topic</label>',
    'contact.html'
  );
  content = replaceExactly(content,
    '<label for="contact-message" class="form-label">Detailed Message</label>',
    '<label for="contact-message" class="form-label" data-i18n="contact_label_message">Detailed Message</label>',
    'contact.html'
  );

  // inputs placeholder
  content = replaceExactly(content,
    '<input type="text" id="contact-name" class="form-input" placeholder="e.g. Elena Rostova" required>',
    '<input type="text" id="contact-name" class="form-input" placeholder="e.g. Elena Rostova" data-i18n-placeholder="contact_placeholder_name" required>',
    'contact.html'
  );
  content = replaceExactly(content,
    '<input type="email" id="contact-email" class="form-input" placeholder="elena@company.com" required>',
    '<input type="email" id="contact-email" class="form-input" placeholder="elena@company.com" data-i18n-placeholder="contact_placeholder_email" required>',
    'contact.html'
  );
  content = replaceExactly(content,
    '<textarea id="contact-message" class="form-textarea" placeholder="Explain your inquiry in detail..." required></textarea>',
    '<textarea id="contact-message" class="form-textarea" placeholder="Explain your inquiry in detail..." data-i18n-placeholder="contact_placeholder_message" required></textarea>',
    'contact.html'
  );

  // options
  content = replaceExactly(content,
    '<option value="admissions">Course Admissions & Curriculums</option>\n              <option value="licensing">Corporate & Team Licensing</option>\n              <option value="support">Technical Student Support</option>\n              <option value="general">General Inquiries</option>',
    '<option value="admissions" data-i18n="contact_topic_option1">Course Admissions & Curriculums</option>\n              <option value="licensing" data-i18n="contact_topic_option2">Corporate & Team Licensing</option>\n              <option value="support" data-i18n="contact_topic_option3">Technical Student Support</option>\n              <option value="general" data-i18n="contact_topic_option4">General Inquiries</option>',
    'contact.html'
  );

  // button
  content = replaceExactly(content,
    '<button type="submit" class="btn btn-primary" id="submit-btn">Send Ticket</button>',
    '<button type="submit" class="btn btn-primary" id="submit-btn" data-i18n="contact_btn_send">Send Ticket</button>',
    'contact.html'
  );

  // sidebar info
  content = replaceExactly(content,
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 0.5rem;">Admissions Office</h3>\n            <p style="font-weight: 600; font-size: 0.95rem; color: var(--text-main); margin-bottom: 0.25rem;">Vantage Learning Systems Inc.</p>\n            <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.5rem;">\n              100 Pine Street, Suite 1200<br>\n              San Francisco, CA 94111\n            </p>',
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="contact_office_title">Admissions Office</h3>\n            <p style="font-weight: 600; font-size: 0.95rem; color: var(--text-main); margin-bottom: 0.25rem;" data-i18n="contact_office_desc">Vantage Learning Systems Inc.</p>\n            <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.5rem;" data-i18n-html="contact_office_addr">\n              100 Pine Street, Suite 1200<br>\n              San Francisco, CA 94111\n            </p>',
    'contact.html'
  );
  content = replaceExactly(content,
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 0.5rem;">Spatial Coordinates</h3>',
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="contact_coordinates_title">Spatial Coordinates</h3>',
    'contact.html'
  );

  // Validation JS updates to use localized strings
  content = replaceExactly(content,
    "nameError.textContent = 'Please enter your name.';",
    "nameError.textContent = (window.currentTranslations && window.currentTranslations['contact_error_name']) || 'Please enter your name.';",
    'contact.html'
  );
  content = replaceExactly(content,
    "emailError.textContent = 'Please enter your email.';",
    "emailError.textContent = (window.currentTranslations && window.currentTranslations['contact_error_email_empty']) || 'Please enter your email.';",
    'contact.html'
  );
  content = replaceExactly(content,
    "emailError.textContent = 'Please enter a valid email address.';",
    "emailError.textContent = (window.currentTranslations && window.currentTranslations['contact_error_email_invalid']) || 'Please enter a valid email address.';",
    'contact.html'
  );
  content = replaceExactly(content,
    "messageError.textContent = 'Please write a message description.';",
    "messageError.textContent = (window.currentTranslations && window.currentTranslations['contact_error_message']) || 'Please write a message description.';",
    'contact.html'
  );
  content = replaceExactly(content,
    "<span>Submitting ticket...</span>",
    "<span>${(window.currentTranslations && window.currentTranslations['contact_submitting']) || 'Submitting ticket...'}</span>",
    'contact.html'
  );
  content = replaceExactly(content,
    `<h3 style="color: var(--bg-dark); margin-bottom: 0.5rem;">Ticket Received Successfully</h3>\n                  <p style="color: var(--text-muted); font-size: 0.95rem; max-width: 40ch; margin: 0 auto;">\n                    We have dispatched your inquiry to our admissions office. An advisor will contact you within 12 business hours.\n                  </p>\n                </div>\n                <button class="btn btn-secondary btn-sm" onclick="window.location.reload();">Submit Another Inquiry</button>`,
    `<h3 style="color: var(--bg-dark); margin-bottom: 0.5rem;">\${(window.currentTranslations && window.currentTranslations['contact_success_title']) || 'Ticket Received Successfully'}</h3>\n                  <p style="color: var(--text-muted); font-size: 0.95rem; max-width: 40ch; margin: 0 auto;">\n                    \${(window.currentTranslations && window.currentTranslations['contact_success_desc']) || 'We have dispatched your inquiry to our admissions office. An advisor will contact you within 12 business hours.'}\n                  </p>\n                </div>\n                <button class="btn btn-secondary btn-sm" onclick="window.location.reload();">\${(window.currentTranslations && window.currentTranslations['contact_success_btn']) || 'Submit Another Inquiry'}</button>`,
    'contact.html'
  );

  fs.writeFileSync(contactPath, content, 'utf8');
  console.log('Successfully updated contact.html');
}

// 5. Localize checkout.html
const checkoutPath = path.join(rootDir, 'checkout.html');
if (fs.existsSync(checkoutPath)) {
  let content = fs.readFileSync(checkoutPath, 'utf8');

  content = replaceExactly(content,
    '<span class="breadcrumbs-current">Checkout</span>',
    '<span class="breadcrumbs-current" data-i18n="checkout_title_breadcrumb">Checkout</span>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<h1 style="color: var(--bg-dark); margin-bottom: 0.5rem;">Secure Checkout</h1>\n          <p style="max-width: 60ch;">Complete your course registration. Input your student details and payment credentials.</p>',
    '<h1 style="color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="checkout_sec_title">Secure Checkout</h1>\n          <p style="max-width: 60ch;" data-i18n="checkout_sec_desc">Complete your course registration. Input your student details and payment credentials.</p>',
    'checkout.html'
  );
  
  content = replaceExactly(content,
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em;">1. Student Profile</h3>',
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em;" data-i18n="checkout_student_profile">1. Student Profile</h3>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<label for="student-name" class="form-label">Full Name</label>',
    '<label for="student-name" class="form-label" data-i18n="checkout_label_fullname">Full Name</label>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<input type="text" id="student-name" class="form-input" placeholder="Elena Rostova" required>',
    '<input type="text" id="student-name" class="form-input" placeholder="Elena Rostova" data-i18n-placeholder="checkout_placeholder_name" required>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<label for="student-email" class="form-label">Corporate Email</label>',
    '<label for="student-email" class="form-label" data-i18n="checkout_label_email">Corporate Email</label>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<input type="email" id="student-email" class="form-input" placeholder="elena@company.com" required>',
    '<input type="email" id="student-email" class="form-input" placeholder="elena@company.com" data-i18n-placeholder="checkout_placeholder_email" required>',
    'checkout.html'
  );
  
  content = replaceExactly(content,
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em;">2. Payment Method</h3>',
    '<h3 style="font-size: 1.15rem; color: var(--bg-dark); margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em;" data-i18n="checkout_payment_method">2. Payment Method</h3>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<label for="card-number" class="form-label">Card Number</label>',
    '<label for="card-number" class="form-label" data-i18n="checkout_label_cardnumber">Card Number</label>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<input type="text" id="card-number" class="form-input" placeholder="4111 2222 3333 4444" style="width: 100%; padding-left: 2.75rem;" required>',
    '<input type="text" id="card-number" class="form-input" placeholder="4111 2222 3333 4444" data-i18n-placeholder="checkout_placeholder_card" style="width: 100%; padding-left: 2.75rem;" required>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<label for="card-expiry" class="form-label">Expiration Date</label>',
    '<label for="card-expiry" class="form-label" data-i18n="checkout_label_expiry">Expiration Date</label>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<input type="text" id="card-expiry" class="form-input" placeholder="MM/YY" required>',
    '<input type="text" id="card-expiry" class="form-input" placeholder="MM/YY" data-i18n-placeholder="checkout_placeholder_expiry" required>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<label for="card-cvc" class="form-label">CVC Code</label>',
    '<label for="card-cvc" class="form-label" data-i18n="checkout_label_cvc">CVC Code</label>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<input type="text" id="card-cvc" class="form-input" placeholder="123" required>',
    '<input type="text" id="card-cvc" class="form-input" placeholder="123" data-i18n-placeholder="checkout_placeholder_cvc" required>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<button type="submit" class="btn btn-primary btn-full" id="complete-order-btn">Complete Secure Enrollment</button>',
    '<button type="submit" class="btn btn-primary btn-full" id="complete-order-btn" data-i18n="checkout_btn_complete">Complete Secure Enrollment</button>',
    'checkout.html'
  );

  content = replaceExactly(content,
    '<h3 style="font-size: 1rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem;">Order Summary</h3>',
    '<h3 style="font-size: 1rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem;" data-i18n="checkout_summary_title">Order Summary</h3>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<span style="font-size: 0.8rem; color: var(--text-muted);">Self-Paced Curriculum</span>',
    '<span style="font-size: 0.8rem; color: var(--text-muted);" data-i18n="checkout_course_type">Self-Paced Curriculum</span>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<span style="color: var(--text-muted);">Subtotal</span>',
    '<span style="color: var(--text-muted);" data-i18n="checkout_subtotal">Subtotal</span>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<span style="color: var(--text-muted);">Taxes & Fees</span>',
    '<span style="color: var(--text-muted);" data-i18n="checkout_taxes">Taxes & Fees</span>',
    'checkout.html'
  );
  content = replaceExactly(content,
    '<span style="color: var(--bg-dark);">Total Amount</span>',
    '<span style="color: var(--bg-dark);" data-i18n="checkout_total">Total Amount</span>',
    'checkout.html'
  );

  // JS validation strings in checkout.html
  content = replaceExactly(content,
    "nameError.textContent = 'Please input your full name.';",
    "nameError.textContent = (window.currentTranslations && window.currentTranslations['checkout_error_name']) || 'Please input your full name.';",
    'checkout.html'
  );
  content = replaceExactly(content,
    "emailError.textContent = 'Please input a valid email.';",
    "emailError.textContent = (window.currentTranslations && window.currentTranslations['checkout_error_email']) || 'Please input a valid email.';",
    'checkout.html'
  );
  content = replaceExactly(content,
    "cardError.textContent = 'Card number must be 16 numeric digits.';",
    "cardError.textContent = (window.currentTranslations && window.currentTranslations['checkout_error_card']) || 'Card number must be 16 numeric digits.';",
    'checkout.html'
  );
  content = replaceExactly(content,
    "expiryError.textContent = 'Use format MM/YY.';",
    "expiryError.textContent = (window.currentTranslations && window.currentTranslations['checkout_error_expiry']) || 'Use format MM/YY.';",
    'checkout.html'
  );
  content = replaceExactly(content,
    "cvcError.textContent = 'Must be 3 or 4 digits.';",
    "cvcError.textContent = (window.currentTranslations && window.currentTranslations['checkout_error_cvc']) || 'Must be 3 or 4 digits.';",
    'checkout.html'
  );
  content = replaceExactly(content,
    "<span>Authorizing Secure Transaction...</span>",
    "<span>\${(window.currentTranslations && window.currentTranslations['checkout_authorizing']) || 'Authorizing Secure Transaction...'}</span>",
    'checkout.html'
  );
  
  // Success state render
  content = replaceExactly(content,
    `<h3>Enrollment Successful</h3>\n                  <p style="color: var(--text-muted); font-size: 0.95rem; max-width: 45ch; margin: 0 auto; line-height: 1.6;">\n                    Welcome to Vantage Academy. We have emailed your access invitation credentials to <strong>\${emailInput.value.trim()}</strong>. \n                  </p>\n                </div>\n                <div style="background-color: var(--bg-primary); border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1rem 1.5rem; font-size: 0.85rem; color: var(--text-main); font-weight: 500;">\n                  Transaction Reference ID: VA-\${Math.floor(100000 + Math.random() * 900000)}\n                </div>\n                <a href="courses.html" class="btn btn-primary btn-sm">Explore More Programs</a>`,
    `<h3>\${(window.currentTranslations && window.currentTranslations['checkout_success_title']) || 'Enrollment Successful'}</h3>\n                  <p style="color: var(--text-muted); font-size: 0.95rem; max-width: 45ch; margin: 0 auto; line-height: 1.6;">\n                    \${(window.currentTranslations && window.currentTranslations['checkout_success_desc_prefix']) || 'Welcome to Vantage Academy. We have emailed your access invitation credentials to'} <strong>\${emailInput.value.trim()}</strong>. \n                  </p>\n                </div>\n                <div style="background-color: var(--bg-primary); border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1rem 1.5rem; font-size: 0.85rem; color: var(--text-main); font-weight: 500;">\n                  \${(window.currentTranslations && window.currentTranslations['checkout_reference']) || 'Transaction Reference ID'}: VA-\${Math.floor(100000 + Math.random() * 900000)}\n                </div>\n                <a href="courses.html" class="btn btn-primary btn-sm">\${(window.currentTranslations && window.currentTranslations['checkout_explore_more']) || 'Explore More Programs'}</a>`,
    'checkout.html'
  );

  // Multi-lingual course name mapping logic in script
  const originalCourseData = `      const courseData = {
        'nextjs-architecture': { name: 'Next.js Enterprise Architecture', price: 189 },
        'ui-spatial-design': { name: 'UI Design Foundations & Spatial Logic', price: 149 },
        'machine-learning': { name: 'Advanced Machine Learning Pipelines', price: 229 },
        'system-design': { name: 'Systems Design & High Availability', price: 199 },
        'framer-motion': { name: 'Framer Motion & Fluid Interactions', price: 99 },
        'product-management': { name: 'Technical Product Management Blueprint', price: 159 }
      };`;

  const updatedCourseData = `      const getCourseName = (key, defaultName) => {
        return (window.currentTranslations && window.currentTranslations[key]) || defaultName;
      };

      const getCourseData = () => ({
        'nextjs-architecture': { name: getCourseName('nextjs_title', 'Next.js Enterprise Architecture'), price: 189 },
        'ui-spatial-design': { name: getCourseName('design_foundations_title', 'UI Design Foundations & Spatial Logic'), price: 149 },
        'machine-learning': { name: getCourseName('ml_pipelines_title', 'Advanced Machine Learning Pipelines'), price: 229 },
        'system-design': { name: getCourseName('course_systems_title', 'Systems Design & High Availability'), price: 199 },
        'framer-motion': { name: getCourseName('course_framer_title', 'Framer Motion & Fluid Interactions'), price: 99 },
        'product-management': { name: getCourseName('course_pm_title', 'Technical Product Management Blueprint'), price: 159 }
      });`;

  content = replaceExactly(content, originalCourseData, updatedCourseData, 'checkout.html');

  // Let's replace the render block that uses courseData
  const originalRenderBlock = `      if (courseParam && courseData[courseParam]) {
        const item = courseData[courseParam];
        courseNameSummary.textContent = item.name;
        coursePriceSummary.textContent = \`$\${item.price}\`;
        subtotalVal.textContent = \`$\${item.price}.00\`;
        totalVal.textContent = \`$\${item.price}.00\`;
      }`;

  const updatedRenderBlock = `      const renderSummary = () => {
        const data = getCourseData();
        const param = courseParam && data[courseParam] ? courseParam : 'nextjs-architecture';
        const item = data[param];
        courseNameSummary.textContent = item.name;
        coursePriceSummary.textContent = \`$\${item.price}\`;
        subtotalVal.textContent = \`$\${item.price}.00\`;
        totalVal.textContent = \`$\${item.price}.00\`;
      };
      
      renderSummary();
      document.addEventListener('localeChanged', renderSummary);`;

  content = replaceExactly(content, originalRenderBlock, updatedRenderBlock, 'checkout.html');

  fs.writeFileSync(checkoutPath, content, 'utf8');
  console.log('Successfully updated checkout.html');
}

// 6. Localize courses.html
const coursesPath = path.join(rootDir, 'courses.html');
if (fs.existsSync(coursesPath)) {
  let content = fs.readFileSync(coursesPath, 'utf8');

  content = replaceExactly(content,
    '<span class="breadcrumbs-current">Courses</span>',
    '<span class="breadcrumbs-current" data-i18n="courses_breadcrumb">Courses</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<h1 style="color: var(--bg-dark); margin-bottom: 0.5rem;">Academy Programs</h1>\n          <p style="max-width: 60ch;">Refine your technical expertise. Browse our catalog of highly concentrated, expert-led professional curricula.</p>',
    '<h1 style="color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="courses_catalog_title">Academy Programs</h1>\n          <p style="max-width: 60ch;" data-i18n="courses_catalog_desc">Refine your technical expertise. Browse our catalog of highly concentrated, expert-led professional curricula.</p>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<label for="search-input" class="form-label">Search Curriculum</label>\n            <input type="text" id="search-input" class="form-input" placeholder="e.g. Next.js, Architecture, Rust">',
    '<label for="search-input" class="form-label" data-i18n="courses_label_search">Search Curriculum</label>\n            <input type="text" id="search-input" class="form-input" placeholder="e.g. Next.js, Architecture, Rust" data-i18n-placeholder="courses_placeholder_search">',
    'courses.html'
  );
  content = replaceExactly(content,
    '<label for="category-select" class="form-label">Domain</label>\n            <select id="category-select" class="form-select">\n              <option value="all">All Domains</option>\n              <option value="engineering">Engineering</option>\n              <option value="design">Product Design</option>\n              <option value="ai">AI & Analytics</option>\n              <option value="leadership">Leadership</option>\n            </select>',
    '<label for="category-select" class="form-label" data-i18n="courses_label_domain">Domain</label>\n            <select id="category-select" class="form-select">\n              <option value="all" data-i18n="courses_domain_all">All Domains</option>\n              <option value="engineering" data-i18n="engineering_title">Engineering</option>\n              <option value="design" data-i18n="design_title">Product Design</option>\n              <option value="ai" data-i18n="ai_title">AI & Analytics</option>\n              <option value="leadership" data-i18n="leadership_title">Leadership</option>\n            </select>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<label for="sort-select" class="form-label">Sort By</label>\n            <select id="sort-select" class="form-select">\n              <option value="featured">Featured First</option>\n              <option value="price-asc">Price: Low to High</option>\n              <option value="price-desc">Price: High to Low</option>\n              <option value="title-asc">Title: A to Z</option>\n            </select>',
    '<label for="sort-select" class="form-label" data-i18n="courses_label_sort">Sort By</label>\n            <select id="sort-select" class="form-select">\n              <option value="featured" data-i18n="courses_sort_featured">Featured First</option>\n              <option value="price-asc" data-i18n="courses_sort_price_asc">Price: Low to High</option>\n              <option value="price-desc" data-i18n="courses_sort_price_desc">Price: High to Low</option>\n              <option value="title-asc" data-i18n="courses_sort_title_asc">Title: A to Z</option>\n            </select>',
    'courses.html'
  );

  // Cards badges & text
  content = replaceExactly(content,
    '<span class="badge badge-primary course-badge">Engineering</span>',
    '<span class="badge badge-primary course-badge" data-i18n="engineering_title">Engineering</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<span class="badge badge-primary course-badge">Product Design</span>',
    '<span class="badge badge-primary course-badge" data-i18n="design_title">Product Design</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<span class="badge badge-primary course-badge">AI & Analytics</span>',
    '<span class="badge badge-primary course-badge" data-i18n="ai_title">AI & Analytics</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<span class="badge badge-primary course-badge">Leadership</span>',
    '<span class="badge badge-primary course-badge" data-i18n="leadership_title">Leadership</span>',
    'courses.html'
  );

  // Module hours & meta
  content = replaceExactly(content,
    '32 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  8 Modules',
    '<span data-i18n="course_32_hours">32 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_8_modules">8 Modules</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '26 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  6 Modules',
    '<span data-i18n="course_26_hours">26 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_6_modules">6 Modules</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '38 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  10 Modules',
    '<span data-i18n="course_38_hours">38 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_10_modules">10 Modules</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '28 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  7 Modules',
    '<span data-i18n="course_28_hours">28 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_7_modules">7 Modules</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '18 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  5 Modules',
    '<span data-i18n="course_18_hours">18 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_5_modules">5 Modules</span>',
    'courses.html'
  );
  content = replaceExactly(content,
    '22 Hours\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  6 Modules',
    '<span data-i18n="course_22_hours">22 Hours</span>\n                </div>\n                <div class="course-meta-item">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>\n                  <span data-i18n="course_6_modules">6 Modules</span>',
    'courses.html'
  );

  // Cards titles and desc
  content = replaceExactly(content,
    '<a href="course-detail.html">Next.js Enterprise Architecture</a>',
    '<a href="course-detail.html" data-i18n="nextjs_title">Next.js Enterprise Architecture</a>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Master robust structures, API routing, server state, performance caching strategies, and security configuration for massive production codebases.</p>',
    '<p class="course-desc" data-i18n="nextjs_desc">Master robust structures, API routing, server state, performance caching strategies, and security configuration for massive production codebases.</p>',
    'courses.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">UI Design Foundations & Spatial Logic</a>',
    '<a href="course-detail.html" data-i18n="design_foundations_title">UI Design Foundations & Spatial Logic</a>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Dive deep into typographic hierarchies, calibrated color palettes, interactive states, bento layout grids, and premium motion systems.</p>',
    '<p class="course-desc" data-i18n="design_foundations_desc">Dive deep into typographic hierarchies, calibrated color palettes, interactive states, bento layout grids, and premium motion systems.</p>',
    'courses.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">Advanced Machine Learning Pipelines</a>',
    '<a href="course-detail.html" data-i18n="ml_pipelines_title">Advanced Machine Learning Pipelines</a>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Deploy production-ready ML and DL systems. Understand CI/CD for models, feature stores, drift monitoring, and resource optimization.</p>',
    '<p class="course-desc" data-i18n="ml_pipelines_desc">Deploy production-ready ML and DL systems. Understand CI/CD for models, feature stores, drift monitoring, and resource optimization.</p>',
    'courses.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">Systems Design & High Availability</a>',
    '<a href="course-detail.html" data-i18n="course_systems_title">Systems Design & High Availability</a>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Master load balancers, caching replication systems, partition strategies, consensus databases, and API gateways for enterprise scales.</p>',
    '<p class="course-desc" data-i18n="course_systems_desc">Master load balancers, caching replication systems, partition strategies, consensus databases, and API gateways for enterprise scales.</p>',
    'courses.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">Framer Motion & Fluid Interactions</a>',
    '<a href="course-detail.html" data-i18n="course_framer_title">Framer Motion & Fluid Interactions</a>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Breathe life into static applications. Master spring physics, scroll animations, layoutId transitions, and responsive gesture handlers.</p>',
    '<p class="course-desc" data-i18n="course_framer_desc">Breathe life into static applications. Master spring physics, scroll animations, layoutId transitions, and responsive gesture handlers.</p>',
    'courses.html'
  );

  content = replaceExactly(content,
    '<a href="course-detail.html">Technical Product Management Blueprint</a>',
    '<a href="course-detail.html" data-i18n="course_pm_title">Technical Product Management Blueprint</a>',
    'courses.html'
  );
  content = replaceExactly(content,
    '<p class="course-desc">Bridge the gap between business strategy and system architecture. Master PRDs, technical roadmaps, telemetry design, and sprint metrics.</p>',
    '<p class="course-desc" data-i18n="course_pm_desc">Bridge the gap between business strategy and system architecture. Master PRDs, technical roadmaps, telemetry design, and sprint metrics.</p>',
    'courses.html'
  );

  // Empty state
  content = replaceExactly(content,
    '<h3 style="color: var(--bg-dark); margin-bottom: 0.5rem;">No Curriculums Found</h3>\n          <p style="max-width: 45ch; margin: 0 auto 1.5rem auto;">Adjust your keywords or selected domain filters to find matching courses.</p>\n          <button class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset All Filters</button>',
    '<h3 style="color: var(--bg-dark); margin-bottom: 0.5rem;" data-i18n="courses_empty_title">No Curriculums Found</h3>\n          <p style="max-width: 45ch; margin: 0 auto 1.5rem auto;" data-i18n="courses_empty_desc">Adjust your keywords or selected domain filters to find matching courses.</p>\n          <button class="btn btn-secondary btn-sm" id="reset-filters-btn" data-i18n="courses_btn_reset">Reset All Filters</button>',
    'courses.html'
  );

  // Localized title & description search implementation in script
  content = replaceExactly(content,
    "const title = card.getAttribute('data-title').toLowerCase();",
    "const title = card.querySelector('.course-title a').textContent.toLowerCase();",
    'courses.html'
  );

  fs.writeFileSync(coursesPath, content, 'utf8');
  console.log('Successfully updated courses.html');
}

// 7. Localize course-detail.html
const detailPath = path.join(rootDir, 'course-detail.html');
if (fs.existsSync(detailPath)) {
  let content = fs.readFileSync(detailPath, 'utf8');

  content = replaceExactly(content,
    '<span class="breadcrumbs-current">Next.js Enterprise Architecture</span>',
    '<span class="breadcrumbs-current" data-i18n="course_detail_breadcrumb_detail">Next.js Enterprise Architecture</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<span class="badge badge-primary" style="margin-bottom: 1rem;">Engineering Track</span>',
    '<span class="badge badge-primary" style="margin-bottom: 1rem;" data-i18n="course_detail_badge">Engineering Track</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<h1 style="color: var(--bg-dark); margin-bottom: 1rem;">Next.js Enterprise Architecture</h1>',
    '<h1 style="color: var(--bg-dark); margin-bottom: 1rem;" data-i18n="nextjs_title">Next.js Enterprise Architecture</h1>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 1.5rem;">\n                Master performance caching, server components, server action transactions, security configurations, and advanced routing strategies required to ship and scale production-grade Next.js web applications.\n              </p>',
    '<p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 1.5rem;" data-i18n="course_detail_desc">\n                Master performance caching, server components, server action transactions, security configurations, and advanced routing strategies required to ship and scale production-grade Next.js web applications.\n              </p>',
    'course-detail.html'
  );

  content = replaceExactly(content,
    '<span style="color: var(--text-main);">Instructor: <strong>Marcus Chen</strong></span>',
    '<span style="color: var(--text-main);"><span data-i18n="course_detail_instructor_label">Instructor:</span> <strong data-i18n="instructor_marcus">Marcus Chen</strong></span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<span>32 Hours Content</span>',
    '<span data-i18n="course_detail_hours_val">32 Hours Content</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<span>English (Captions Available)</span>',
    '<span data-i18n="course_detail_captions">English (Captions Available)</span>',
    'course-detail.html'
  );

  // Tabs buttons
  content = replaceExactly(content,
    '<button class="tabs-btn active" role="tab" aria-selected="true" aria-controls="curriculum-tab" id="tab-curriculum">Curriculum</button>\n                <button class="tabs-btn" role="tab" aria-selected="false" aria-controls="overview-tab" id="tab-overview">Overview</button>\n                <button class="tabs-btn" role="tab" aria-selected="false" aria-controls="instructor-tab" id="tab-instructor">Instructor</button>',
    '<button class="tabs-btn active" role="tab" aria-selected="true" aria-controls="curriculum-tab" id="tab-curriculum" data-i18n="course_detail_tab_curriculum">Curriculum</button>\n                <button class="tabs-btn" role="tab" aria-selected="false" aria-controls="overview-tab" id="tab-overview" data-i18n="course_detail_tab_overview">Overview</button>\n                <button class="tabs-btn" role="tab" aria-selected="false" aria-controls="instructor-tab" id="tab-instructor" data-i18n="course_detail_tab_instructor">Instructor</button>',
    'course-detail.html'
  );

  // Module titles and meta
  content = replaceExactly(content,
    '<span class="accordion-title">Module 1: Server and Client Runtimes</span>\n                      <div class="curriculum-meta">\n                        <span>3 Lectures</span>\n                        <span>1hr 45m</span>\n                      </div>',
    '<span class="accordion-title" data-i18n="course_detail_m1_title">Module 1: Server and Client Runtimes</span>\n                      <div class="curriculum-meta">\n                        <span data-i18n="course_detail_m1_lectures">3 Lectures</span>\n                        <span data-i18n="course_detail_m1_duration">1hr 45m</span>\n                      </div>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '1.1 Course Blueprint & Setup\n                            </span>\n                            <span class="curriculum-item-duration">15:24 (Preview)</span>',
    '<span data-i18n="course_detail_m1_l1">1.1 Course Blueprint & Setup</span>\n                            </span>\n                            <span class="curriculum-item-duration">15:24 <span data-i18n="course_detail_preview_tag">(Preview)</span></span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '1.2 React Server Component (RSC) Paradigm',
    '<span data-i18n="course_detail_m1_l2">1.2 React Server Component (RSC) Paradigm</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '1.3 Hydration Bridges & Boundary Isolation',
    '<span data-i18n="course_detail_m1_l3">1.3 Hydration Bridges & Boundary Isolation</span>',
    'course-detail.html'
  );

  content = replaceExactly(content,
    '<span class="accordion-title">Module 2: Advanced Routing & Layout Logic</span>\n                      <div class="curriculum-meta">\n                        <span>4 Lectures</span>\n                        <span>2hr 20m</span>\n                      </div>',
    '<span class="accordion-title" data-i18n="course_detail_m2_title">Module 2: Advanced Routing & Layout Logic</span>\n                      <div class="curriculum-meta">\n                        <span data-i18n="course_detail_m2_lectures">4 Lectures</span>\n                        <span data-i18n="course_detail_m2_duration">2hr 20m</span>\n                      </div>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '2.1 Parallel and Intercepting Route Structures',
    '<span data-i18n="course_detail_m2_l1">2.1 Parallel and Intercepting Route Structures</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '2.2 Dynamic Breadcrumbs & Segment Tokens',
    '<span data-i18n="course_detail_m2_l2">2.2 Dynamic Breadcrumbs & Segment Tokens</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '2.3 Loading skeletons and error templates',
    '<span data-i18n="course_detail_m2_l3">2.3 Loading skeletons and error templates</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '2.4 Router cache and navigation prefetching',
    '<span data-i18n="course_detail_m2_l4">2.4 Router cache and navigation prefetching</span>',
    'course-detail.html'
  );

  content = replaceExactly(content,
    '<span class="accordion-title">Module 3: Caching, ISR, and Data Architecture</span>\n                      <div class="curriculum-meta">\n                        <span>3 Lectures</span>\n                        <span>2hr 05m</span>\n                      </div>',
    '<span class="accordion-title" data-i18n="course_detail_m3_title">Module 3: Caching, ISR, and Data Architecture</span>\n                      <div class="curriculum-meta">\n                        <span data-i18n="course_detail_m3_lectures">3 Lectures</span>\n                        <span data-i18n="course_detail_m3_duration">2hr 05m</span>\n                      </div>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '3.1 The 4 Next.js Caches: Request Memoization, Data Cache, Full Route Cache, Router Cache',
    '<span data-i18n="course_detail_m3_l1">3.1 The 4 Next.js Caches: Request Memoization, Data Cache, Full Route Cache, Router Cache</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '3.2 On-Demand ISR and Tag Revalidation',
    '<span data-i18n="course_detail_m3_l2">3.2 On-Demand ISR and Tag Revalidation</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '3.3 Streaming layout chunks with Suspense',
    '<span data-i18n="course_detail_m3_l3">3.3 Streaming layout chunks with Suspense</span>',
    'course-detail.html'
  );

  // Overview content
  content = replaceExactly(content,
    '<h3 style="margin-bottom: 0.75rem;">Description</h3>\n                    <p>\n                      Next.js is the leading framework for building modern React web interfaces. However, scaling it in enterprise settings requires a solid grasp of server-side layout trees, performance caching strategies, network optimizations, and data mutations.\n                    </p>',
    '<h3 style="margin-bottom: 0.75rem;" data-i18n="course_detail_desc_title">Description</h3>\n                    <p data-i18n="course_detail_desc_p1">\n                      Next.js is the leading framework for building modern React web interfaces. However, scaling it in enterprise settings requires a solid grasp of server-side layout trees, performance caching strategies, network optimizations, and data mutations.\n                    </p>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<h3 style="margin-bottom: 0.75rem;">What you will learn</h3>',
    '<h3 style="margin-bottom: 0.75rem;" data-i18n="course_detail_learn_title">What you will learn</h3>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    'Construct layout trees that minimize hydration delays.',
    '<span data-i18n="course_detail_learn1">Construct layout trees that minimize hydration delays.</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    'Configure tags and path revalidations for live caching controls.',
    '<span data-i18n="course_detail_learn2">Configure tags and path revalidations for live caching controls.</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    'Implement parallel route panels and overlay interceptors for modal dashboards.',
    '<span data-i18n="course_detail_learn3">Implement parallel route panels and overlay interceptors for modal dashboards.</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    'Secure transaction actions against CSRF and injection risks.',
    '<span data-i18n="course_detail_learn4">Secure transaction actions against CSRF and injection risks.</span>',
    'course-detail.html'
  );

  // Instructor profile
  content = replaceExactly(content,
    '<h3 style="margin-bottom: 0.25rem;">Marcus Chen</h3>\n                    <div style="font-size: 0.9rem; color: var(--accent-primary); font-weight: 600; text-transform: uppercase; margin-bottom: 1rem;">Principal Systems Architect</div>\n                    <p style="margin-bottom: 1.5rem;">\n                      Marcus has spent over 15 years developing high-availability services and browser engines at tech giants like Netflix and Google. He is a frequent contributor to open-source systems frameworks and speaks regularly at engineering conferences.\n                    </p>',
    '<h3 style="margin-bottom: 0.25rem;" data-i18n="instructor_marcus">Marcus Chen</h3>\n                    <div style="font-size: 0.9rem; color: var(--accent-primary); font-weight: 600; text-transform: uppercase; margin-bottom: 1rem;" data-i18n="instructor_marcus_role">Principal Systems Architect</div>\n                    <p style="margin-bottom: 1.5rem;" data-i18n="course_detail_instructor_bio_long">\n                      Marcus has spent over 15 years developing high-availability services and browser engines at tech giants like Netflix and Google. He is a frequent contributor to open-source systems frameworks and speaks regularly at engineering conferences.\n                    </p>',
    'course-detail.html'
  );

  // Sidebar pricing
  content = replaceExactly(content,
    '<span style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted);">Total Tuition</span>',
    '<span style="font-size: 0.85rem; text-transform: uppercase; font-weight: 600; color: var(--text-muted);" data-i18n="course_detail_tuition_label">Total Tuition</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<a href="checkout.html?course=nextjs-architecture" class="btn btn-primary btn-full">Purchase Enrollment</a>',
    '<a href="checkout.html?course=nextjs-architecture" class="btn btn-primary btn-full" data-i18n="course_detail_btn_purchase">Purchase Enrollment</a>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<span style="font-size: 0.75rem; text-align: center; color: var(--text-muted); display: block;">14-Day Money-Back Guarantee</span>',
    '<span style="font-size: 0.75rem; text-align: center; color: var(--text-muted); display: block;" data-i18n="course_detail_guarantee">14-Day Money-Back Guarantee</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '<h4 style="font-size: 0.9rem; text-transform: uppercase; color: var(--bg-dark); margin-bottom: 1rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem;">Program Includes</h4>',
    '<h4 style="font-size: 0.9rem; text-transform: uppercase; color: var(--bg-dark); margin-bottom: 1rem; border-bottom: 1px solid var(--border-light); padding-bottom: 0.5rem;" data-i18n="course_detail_includes_title">Program Includes</h4>',
    'course-detail.html'
  );

  content = replaceExactly(content,
    'Full Lifetime Access',
    '<span data-i18n="course_detail_inc1">Full Lifetime Access</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    '32 hours HD Video',
    '<span data-i18n="course_detail_inc2">32 hours HD Video</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    'Downloadable Source Code',
    '<span data-i18n="course_detail_inc3">Downloadable Source Code</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    'Verified Digital Certificate',
    '<span data-i18n="course_detail_inc4">Verified Digital Certificate</span>',
    'course-detail.html'
  );
  content = replaceExactly(content,
    'Private Alumni Discord',
    '<span data-i18n="course_detail_inc5">Private Alumni Discord</span>',
    'course-detail.html'
  );

  fs.writeFileSync(detailPath, content, 'utf8');
  console.log('Successfully updated course-detail.html');
}

console.log('--- Translation update complete ---');
