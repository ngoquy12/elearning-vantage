const fs = require('fs');
const path = require('path');

const rootDir = 'd:\\Rikkei Education\\khoi_nguyen';

// 1. Fix contact.html office address
const contactPath = path.join(rootDir, 'contact.html');
if (fs.existsSync(contactPath)) {
  let content = fs.readFileSync(contactPath, 'utf8');
  content = content.replace(
    /data-i18n-html="contact_office_addr"/g,
    'data-i18n="contact_address" data-i18n-html="true"'
  );
  fs.writeFileSync(contactPath, content, 'utf8');
  console.log('Fixed contact.html address html attributes');
}

// 2. Fix course-detail.html duration previews
const detailPath = path.join(rootDir, 'course-detail.html');
if (fs.existsSync(detailPath)) {
  let content = fs.readFileSync(detailPath, 'utf8');
  // Match things like <span class="curriculum-item-duration">15:24 <span data-i18n="course_detail_preview_tag">(Preview)</span></span>
  content = content.replace(
    /<span class="curriculum-item-duration">(\d{2}:\d{2})\s*<span data-i18n="course_detail_preview_tag">([^<]+)<\/span><\/span>/g,
    '<span class="curriculum-item-duration"><span data-i18n="duration">$1</span> <span data-i18n="course_detail_preview_tag">$2</span></span>'
  );
  fs.writeFileSync(detailPath, content, 'utf8');
  console.log('Fixed course-detail.html durations');
}

// 3. Fix blog.html min read times
const blogPath = path.join(rootDir, 'blog.html');
if (fs.existsSync(blogPath)) {
  let content = fs.readFileSync(blogPath, 'utf8');
  // Replace: 10 <span data-i18n="blog_read_time_suffix">min read</span>
  content = content.replace(
    /(\d+)\s*<span data-i18n="blog_read_time_suffix">min read<\/span>/g,
    '<span data-i18n="blog_read_time_$1">$1</span> <span data-i18n="blog_read_time_suffix">min read</span>'
  );
  // Also any 10 <span data-i18n="blog_read_time_suffix">phút đọc</span>
  content = content.replace(
    /(\d+)\s*<span data-i18n="blog_read_time_suffix">phút đọc<\/span>/g,
    '<span data-i18n="blog_read_time_$1">$1</span> <span data-i18n="blog_read_time_suffix">phút đọc</span>'
  );
  fs.writeFileSync(blogPath, content, 'utf8');
  console.log('Fixed blog.html read times');
}

// 4. Fix blog-post.html read times
const postPath = path.join(rootDir, 'blog-post.html');
if (fs.existsSync(postPath)) {
  let content = fs.readFileSync(postPath, 'utf8');
  // Replace: 5 <span data-i18n="blog_read_time_suffix">phút đọc</span>
  content = content.replace(
    /(\d+)\s*<span data-i18n="blog_read_time_suffix">phút đọc<\/span>/g,
    '<span data-i18n="blog_read_time_$1">$1</span> <span data-i18n="blog_read_time_suffix">phút đọc</span>'
  );
  content = content.replace(
    /(\d+)\s*<span data-i18n="blog_read_time_suffix">min read<\/span>/g,
    '<span data-i18n="blog_read_time_$1">$1</span> <span data-i18n="blog_read_time_suffix">min read</span>'
  );
  fs.writeFileSync(postPath, content, 'utf8');
  console.log('Fixed blog-post.html read times');
}

console.log('--- REGEX REPLACEMENTS COMPLETED ---');
