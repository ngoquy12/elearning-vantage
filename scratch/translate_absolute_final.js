const fs = require('fs');
const path = require('path');

const rootDir = 'd:\\Rikkei Education\\khoi_nguyen';

// Add new final translation keys
const extraTranslations = {
  en: {
    "contact_address": "100 Pine Street, Suite 1200<br>San Francisco, CA 94111"
  },
  vi: {
    "contact_address": "100 Đường Pine, Suite 1200<br>San Francisco, CA 94111"
  },
  ja: {
    "contact_address": "100 パイン通り, スイート 1200<br>サンフランシスコ, CA 94111"
  }
};

// Update locales
['en', 'vi', 'ja'].forEach(lang => {
  const jsonPath = path.join(rootDir, 'locales', `${lang}.json`);
  if (!fs.existsSync(jsonPath)) return;
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const merged = { ...data, ...extraTranslations[lang] };
  fs.writeFileSync(jsonPath, JSON.stringify(merged, null, 2), 'utf8');
});

function replaceAll(content, search, replacement) {
  return content.split(search).join(replacement);
}

// 1. index.html instructors and prices
const indexPath = path.join(rootDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let content = fs.readFileSync(indexPath, 'utf8');
  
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

  fs.writeFileSync(indexPath, content, 'utf8');
  console.log('Fixed index.html instructor names and prices');
}

// 2. contact.html office address
const contactPath = path.join(rootDir, 'contact.html');
if (fs.existsSync(contactPath)) {
  let content = fs.readFileSync(contactPath, 'utf8');
  
  content = replaceAll(content,
    '<span class="contact_office_addr">100 Pine Street, Suite 1200<br>San Francisco, CA 94111</span>',
    '<span class="contact_office_addr" data-i18n="contact_address" data-i18n-html="true">100 Pine Street, Suite 1200<br>San Francisco, CA 94111</span>'
  );

  fs.writeFileSync(contactPath, content, 'utf8');
  console.log('Fixed contact.html office address');
}

// 3. course-detail.html first duration
const detailPath = path.join(rootDir, 'course-detail.html');
if (fs.existsSync(detailPath)) {
  let content = fs.readFileSync(detailPath, 'utf8');
  
  content = replaceAll(content,
    '<span class="curriculum-item-duration">15:24 <span data-i18n="course_detail_mins">mins</span></span>',
    '<span class="curriculum-item-duration" data-i18n="duration">15:24</span> <span class="curriculum-item-duration-label" data-i18n="course_detail_mins">mins</span>'
  );

  fs.writeFileSync(detailPath, content, 'utf8');
  console.log('Fixed course-detail.html first duration');
}

// 4. blog.html & blog-post.html read times, bullets, comment counter
const blogPath = path.join(rootDir, 'blog.html');
if (fs.existsSync(blogPath)) {
  let content = fs.readFileSync(blogPath, 'utf8');
  
  content = replaceAll(content,
    '<span class="course-meta-item">10 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>',
    '<span class="course-meta-item"><span data-i18n="blog_read_time_10">10</span> <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">6 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>',
    '<span class="course-meta-item"><span data-i18n="blog_read_time_6">6</span> <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">8 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>',
    '<span class="course-meta-item"><span data-i18n="blog_read_time_8">8</span> <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">7 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>',
    '<span class="course-meta-item"><span data-i18n="blog_read_time_7">7</span> <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">5 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>',
    '<span class="course-meta-item"><span data-i18n="blog_read_time_5">5</span> <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  content = replaceAll(content,
    '<span class="course-meta-item">9 <span data-i18n="blog_read_time_suffix">phút đọc</span></span>',
    '<span class="course-meta-item"><span data-i18n="blog_read_time_9">9</span> <span data-i18n="blog_read_time_suffix">phút đọc</span></span>'
  );
  
  content = replaceAll(content,
    '<span class="course-meta-item">&bull;</span>',
    '<span class="course-meta-item" data-i18n="bullet">&bull;</span>'
  );
  content = replaceAll(content,
    '<label for="newsletter-email" class="form-label" style="display:none;">Email</label>',
    '<label for="newsletter-email" class="form-label" style="display:none;" data-i18n="contact_label_email">Email</label>'
  );

  fs.writeFileSync(blogPath, content, 'utf8');
  console.log('Fixed blog.html meta items');
}

const postPath = path.join(rootDir, 'blog-post.html');
if (fs.existsSync(postPath)) {
  let content = fs.readFileSync(postPath, 'utf8');
  
  content = replaceAll(content,
    '<span id="comment-count-badge">0</span>',
    '<span id="comment-count-badge" data-i18n="comment_count">0</span>'
  );
  content = replaceAll(content,
    '&bull;',
    '<span data-i18n="bullet">&bull;</span>'
  );
  content = replaceAll(content,
    '<label for="comment-email-hidden" class="form-label">Email</label>',
    '<label for="comment-email-hidden" class="form-label" data-i18n="contact_label_email">Email</label>'
  );

  fs.writeFileSync(postPath, content, 'utf8');
  console.log('Fixed blog-post.html comment tag and bullets');
}
