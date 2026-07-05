const fs = require('fs');
const path = require('path');

const rootDir = 'd:\\Rikkei Education\\khoi_nguyen';

// Add new aria_home_logo translations
const extraAria = {
  en: {
    "aria_home_logo": "Vantage Academy Home"
  },
  vi: {
    "aria_home_logo": "Trang chủ Vantage Academy"
  },
  ja: {
    "aria_home_logo": "Vantage Academy ホーム"
  }
};

['en', 'vi', 'ja'].forEach(lang => {
  const jsonPath = path.join(rootDir, 'locales', `${lang}.json`);
  if (!fs.existsSync(jsonPath)) return;
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const merged = { ...data, ...extraAria[lang] };
  fs.writeFileSync(jsonPath, JSON.stringify(merged, null, 2), 'utf8');
  console.log(`Updated locale file: ${lang}.json with aria_home_logo`);
});

function replaceAll(content, search, replacement) {
  return content.split(search).join(replacement);
}

// 1. Process index.html alt & aria
const indexPath = path.join(rootDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let content = fs.readFileSync(indexPath, 'utf8');

  // Logo & Nav
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Main Navigation"',
    'id="main-nav" aria-label="Main Navigation" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu" data-i18n-aria-label="aria_menu_btn"'
  );

  // Alts in index.html
  content = replaceAll(content,
    'alt="Enterprise Architecture Code Snippet Layout"',
    'alt="Enterprise Architecture Code Snippet Layout" data-i18n-alt="index_alt_nextjs"'
  );
  content = replaceAll(content,
    'alt="Marcus Chen Profile"',
    'alt="Marcus Chen Profile" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="UI/UX wireframes and prototype visual"',
    'alt="UI/UX wireframes and prototype visual" data-i18n-alt="index_alt_design"'
  );
  content = replaceAll(content,
    'alt="Elena Rostova Profile"',
    'alt="Elena Rostova Profile" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Deep learning network diagram visual"',
    'alt="Deep learning network diagram visual" data-i18n-alt="index_alt_ai"'
  );
  content = replaceAll(content,
    'alt="Sarah Jenkins Profile"',
    'alt="Sarah Jenkins Profile" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Marcus Chen Profile Portrait"',
    'alt="Marcus Chen Profile Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Elena Rostova Profile Portrait"',
    'alt="Elena Rostova Profile Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Sarah Jenkins Profile Portrait"',
    'alt="Sarah Jenkins Profile Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Devon Vance Profile"',
    'alt="Devon Vance Profile" data-i18n-alt="blog_post_alt_author"'
  );
  content = replaceAll(content,
    'alt="Elena Vance Profile"',
    'alt="Elena Vance Profile" data-i18n-alt="blog_post_alt_author"'
  );
  content = replaceAll(content,
    'alt="Alistair Vance Profile"',
    'alt="Alistair Vance Profile" data-i18n-alt="blog_post_alt_author"'
  );

  // Social alts / arias
  content = replaceAll(content,
    'aria-label="LinkedIn Profile"',
    'aria-label="LinkedIn Profile" data-i18n-aria-label="aria_linkedin"'
  );
  content = replaceAll(content,
    'aria-label="Github Profile"',
    'aria-label="Github Profile" data-i18n-aria-label="aria_github"'
  );
  content = replaceAll(content,
    'aria-label="Twitter Profile"',
    'aria-label="Twitter Profile" data-i18n-aria-label="aria_twitter"'
  );

  // Testimonial controls
  content = replaceAll(content,
    'aria-label="Previous testimonials"',
    'aria-label="Previous testimonials" data-i18n-aria-label="aria_prev_testimonials"'
  );
  content = replaceAll(content,
    'aria-label="Next testimonials"',
    'aria-label="Next testimonials" data-i18n-aria-label="aria_next_testimonials"'
  );

  // Newsletter
  content = replaceAll(content,
    'aria-label="Email address"',
    'aria-label="Email address" data-i18n-aria-label="contact_label_email"'
  );

  fs.writeFileSync(indexPath, content, 'utf8');
  console.log('Processed index.html attributes');
}

// 2. Process about.html
const aboutPath = path.join(rootDir, 'about.html');
if (fs.existsSync(aboutPath)) {
  let content = fs.readFileSync(aboutPath, 'utf8');
  
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Main Navigation"',
    'id="main-nav" aria-label="Main Navigation" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu" data-i18n-aria-label="aria_menu_btn"'
  );
  content = replaceAll(content,
    'aria-label="Breadcrumb"',
    'aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"'
  );

  content = replaceAll(content,
    'alt="Marcus Chen Portrait"',
    'alt="Marcus Chen Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Elena Rostova Portrait"',
    'alt="Elena Rostova Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Sarah Jenkins Portrait"',
    'alt="Sarah Jenkins Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Dr. Alistair Vance Portrait"',
    'alt="Dr. Alistair Vance Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );

  content = replaceAll(content,
    'aria-label="LinkedIn Profile"',
    'aria-label="LinkedIn Profile" data-i18n-aria-label="aria_linkedin"'
  );

  fs.writeFileSync(aboutPath, content, 'utf8');
  console.log('Processed about.html attributes');
}

// 3. Process contact.html
const contactPath = path.join(rootDir, 'contact.html');
if (fs.existsSync(contactPath)) {
  let content = fs.readFileSync(contactPath, 'utf8');
  
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Main Navigation"',
    'id="main-nav" aria-label="Main Navigation" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu" data-i18n-aria-label="aria_menu_btn"'
  );
  content = replaceAll(content,
    'aria-label="Breadcrumb"',
    'aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"'
  );

  fs.writeFileSync(contactPath, content, 'utf8');
  console.log('Processed contact.html attributes');
}

// 4. Process courses.html
const coursesPath = path.join(rootDir, 'courses.html');
if (fs.existsSync(coursesPath)) {
  let content = fs.readFileSync(coursesPath, 'utf8');
  
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Main Navigation"',
    'id="main-nav" aria-label="Main Navigation" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu" data-i18n-aria-label="aria_menu_btn"'
  );
  content = replaceAll(content,
    'aria-label="Breadcrumb"',
    'aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"'
  );

  content = replaceAll(content,
    'alt="Code lines layout representing corporate scale application"',
    'alt="Code lines layout representing corporate scale application" data-i18n-alt="index_alt_nextjs"'
  );
  content = replaceAll(content,
    'alt="Marcus Chen Profile"',
    'alt="Marcus Chen Profile" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Visual representation of UI layout elements and shadows"',
    'alt="Visual representation of UI layout elements and shadows" data-i18n-alt="index_alt_design"'
  );
  content = replaceAll(content,
    'alt="Elena Rostova Profile"',
    'alt="Elena Rostova Profile" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Abstract rendering of deep learning nodes"',
    'alt="Abstract rendering of deep learning nodes" data-i18n-alt="index_alt_ai"'
  );
  content = replaceAll(content,
    'alt="Sarah Jenkins Profile"',
    'alt="Sarah Jenkins Profile" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Flowcharts showing system components design"',
    'alt="Flowcharts showing system components design" data-i18n-alt="index_alt_systems"'
  );
  content = replaceAll(content,
    'alt="Curves indicating smooth animation transitions"',
    'alt="Curves indicating smooth animation transitions" data-i18n-alt="index_alt_motion"'
  );
  content = replaceAll(content,
    'alt="A whiteboard layout representing roadmapping"',
    'alt="A whiteboard layout representing roadmapping" data-i18n-alt="index_alt_lead"'
  );

  fs.writeFileSync(coursesPath, content, 'utf8');
  console.log('Processed courses.html attributes');
}

// 5. Process course-detail.html
const detailPath = path.join(rootDir, 'course-detail.html');
if (fs.existsSync(detailPath)) {
  let content = fs.readFileSync(detailPath, 'utf8');
  
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Main Navigation"',
    'id="main-nav" aria-label="Main Navigation" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu" data-i18n-aria-label="aria_menu_btn"'
  );
  content = replaceAll(content,
    'aria-label="Breadcrumb"',
    'aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"'
  );

  content = replaceAll(content,
    'alt="Marcus Chen Profile"',
    'alt="Marcus Chen Profile" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Marcus Chen Portrait"',
    'alt="Marcus Chen Portrait" data-i18n-alt="blog_post_alt_instructor"'
  );

  content = replaceAll(content,
    'aria-label="LinkedIn Profile"',
    'aria-label="LinkedIn Profile" data-i18n-aria-label="aria_linkedin"'
  );
  content = replaceAll(content,
    'aria-label="Github Profile"',
    'aria-label="Github Profile" data-i18n-aria-label="aria_github"'
  );

  fs.writeFileSync(detailPath, content, 'utf8');
  console.log('Processed course-detail.html attributes');
}

// 6. Process checkout.html
const checkoutPath = path.join(rootDir, 'checkout.html');
if (fs.existsSync(checkoutPath)) {
  let content = fs.readFileSync(checkoutPath, 'utf8');
  
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Main Navigation"',
    'id="main-nav" aria-label="Main Navigation" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle Menu" data-i18n-aria-label="aria_menu_btn"'
  );
  content = replaceAll(content,
    'aria-label="Breadcrumb"',
    'aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"'
  );

  fs.writeFileSync(checkoutPath, content, 'utf8');
  console.log('Processed checkout.html attributes');
}

// 7. Process blog.html
const blogPath = path.join(rootDir, 'blog.html');
if (fs.existsSync(blogPath)) {
  let content = fs.readFileSync(blogPath, 'utf8');
  
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Menu điều hướng"',
    'id="main-nav" aria-label="Menu điều hướng" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Mở Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Mở Menu" data-i18n-aria-label="aria_menu_btn"'
  );
  content = replaceAll(content,
    'aria-label="Breadcrumb"',
    'aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"'
  );

  content = replaceAll(content,
    'alt="Lộ trình học lập trình chi tiết cho người mới bắt đầu"',
    'alt="Lộ trình học lập trình chi tiết cho người mới bắt đầu" data-i18n-alt="blog_popular_title1"'
  );
  content = replaceAll(content,
    'alt="Marcus Chen"',
    'alt="Marcus Chen" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Hình ảnh người học online tập trung cùng laptop"',
    'alt="Hình ảnh người học online tập trung cùng laptop" data-i18n-alt="blog_post1_title"'
  );
  content = replaceAll(content,
    'alt="Elena Rostova"',
    'alt="Elena Rostova" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Chọn lựa lộ trình học tập và phát triển nghề nghiệp"',
    'alt="Chọn lựa lộ trình học tập và phát triển nghề nghiệp" data-i18n-alt="blog_post2_title"'
  );
  content = replaceAll(content,
    'alt="Sarah Jenkins"',
    'alt="Sarah Jenkins" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Học máy và mô hình giáo dục thông minh"',
    'alt="Học máy và mô hình giáo dục thông minh" data-i18n-alt="blog_post3_title"'
  );
  content = replaceAll(content,
    'alt="Alistair Vance"',
    'alt="Alistair Vance" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Giao diện thiết kế không gian thông minh"',
    'alt="Giao diện thiết kế không gian thông minh" data-i18n-alt="blog_post4_title"'
  );
  content = replaceAll(content,
    'alt="Lộ trình học lập trình"',
    'alt="Lộ trình học lập trình" data-i18n-alt="blog_popular_title1"'
  );
  content = replaceAll(content,
    'alt="5 phương pháp học online"',
    'alt="5 phương pháp học online" data-i18n-alt="blog_popular_title2"'
  );
  content = replaceAll(content,
    'alt="Cách chọn khóa học phù hợp mục tiêu nghề nghiệp"',
    'alt="Cách chọn khóa học phù hợp mục tiêu nghề nghiệp" data-i18n-alt="blog_popular_title3"'
  );
  content = replaceAll(content,
    'alt="Tăng cường hiệu suất làm việc và học tập"',
    'alt="Tăng cường hiệu suất làm việc và học tập" data-i18n-alt="blog_related_post1_title"'
  );
  content = replaceAll(content,
    'alt="Phương pháp ghi chép hiệu quả khoa học"',
    'alt="Phương pháp ghi chép hiệu quả khoa học" data-i18n-alt="blog_related_post2_title"'
  );
  content = replaceAll(content,
    'alt="Sử dụng chatbot AI trong học tập"',
    'alt="Sử dụng chatbot AI trong học tập" data-i18n-alt="blog_related_post3_title"'
  );

  fs.writeFileSync(blogPath, content, 'utf8');
  console.log('Processed blog.html attributes');
}

// 8. Process blog-post.html
const postPath = path.join(rootDir, 'blog-post.html');
if (fs.existsSync(postPath)) {
  let content = fs.readFileSync(postPath, 'utf8');
  
  content = replaceAll(content,
    'class="logo" aria-label="Vantage Academy Home"',
    'class="logo" aria-label="Vantage Academy Home" data-i18n-aria-label="aria_home_logo"'
  );
  content = replaceAll(content,
    'id="main-nav" aria-label="Menu điều hướng"',
    'id="main-nav" aria-label="Menu điều hướng" data-i18n-aria-label="aria_nav"'
  );
  content = replaceAll(content,
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Mở Menu"',
    'class="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="Mở Menu" data-i18n-aria-label="aria_menu_btn"'
  );
  content = replaceAll(content,
    'aria-label="Breadcrumb"',
    'aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"'
  );

  content = replaceAll(content,
    'alt="Avatar Giảng viên"',
    'alt="Avatar Giảng viên" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Ảnh minh họa bài viết chi tiết"',
    'alt="Ảnh minh họa bài viết chi tiết" data-i18n-alt="blog_post_alt_post"'
  );
  content = replaceAll(content,
    'alt="Ảnh tác giả mẫu"',
    'alt="Ảnh tác giả mẫu" data-i18n-alt="blog_post_alt_author"'
  );
  content = replaceAll(content,
    'alt="Ảnh minh họa bài viết liên quan 1"',
    'alt="Ảnh minh họa bài viết liên quan 1" data-i18n-alt="blog_post_alt_related"'
  );
  content = replaceAll(content,
    'alt="Avatar tác giả"',
    'alt="Avatar tác giả" data-i18n-alt="blog_post_alt_instructor"'
  );
  content = replaceAll(content,
    'alt="Ảnh minh họa bài viết liên quan 2"',
    'alt="Ảnh minh họa bài viết liên quan 2" data-i18n-alt="blog_post_alt_related"'
  );
  content = replaceAll(content,
    'alt="Ảnh minh họa bài viết liên quan 3"',
    'alt="Ảnh minh họa bài viết liên quan 3" data-i18n-alt="blog_post_alt_related"'
  );

  content = replaceAll(content,
    'aria-label="Facebook"',
    'aria-label="Facebook" data-i18n-aria-label="aria_facebook"'
  );
  content = replaceAll(content,
    'aria-label="Twitter/X"',
    'aria-label="Twitter/X" data-i18n-aria-label="aria_twitter"'
  );
  content = replaceAll(content,
    'aria-label="LinkedIn"',
    'aria-label="LinkedIn" data-i18n-aria-label="aria_linkedin"'
  );
  content = replaceAll(content,
    'aria-label="Sao chép đường dẫn"',
    'aria-label="Sao chép đường dẫn" data-i18n-aria-label="aria_copy_link"'
  );

  fs.writeFileSync(postPath, content, 'utf8');
  console.log('Processed blog-post.html attributes');
}

console.log('--- ALL ALT & ARIA ATTRIBUTES TRANSLATED ---');
