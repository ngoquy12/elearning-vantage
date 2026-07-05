/**
 * Vantage Academy - Single Blog Post Interactions
 * Handles dynamic Table of Contents, Social Sharing, and Mock Comment Feedbacks.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTableOfContents();
  initSocialSharing();
  initComments();
});

/**
 * Auto-generates Table of Contents from H2/H3 headers
 */
function initTableOfContents() {
  const tocList = document.querySelector('.toc-list');
  const articleContent = document.querySelector('article.article-body');
  
  if (!tocList || !articleContent) return;

  const headings = articleContent.querySelectorAll('h2, h3');
  if (headings.length === 0) {
    const tocWidget = document.querySelector('.toc-sidebar-container');
    if (tocWidget) tocWidget.style.display = 'none';
    return;
  }

  // Clear existing items in TOC list
  tocList.innerHTML = '';

  const observerOptions = {
    root: null,
    rootMargin: '-100px 0px -60%',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        const correspondingLink = tocList.querySelector(`a[href="#${id}"]`);
        
        if (correspondingLink) {
          tocList.querySelectorAll('.toc-item-link').forEach(link => link.classList.remove('active'));
          correspondingLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  headings.forEach((heading, index) => {
    // Generate safe IDs if they don't exist
    if (!heading.getAttribute('id')) {
      const slug = heading.textContent
        .toLowerCase()
        .replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ\s]/g, '')
        .replace(/\s+/g, '-');
      heading.setAttribute('id', `heading-${slug}-${index}`);
    }

    const headingId = heading.getAttribute('id');
    const isSubHeading = heading.tagName.toLowerCase() === 'h3';

    // Create List Item
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${headingId}`;
    a.className = 'toc-item-link';
    if (isSubHeading) {
      a.classList.add('toc-item-sub');
    }
    a.textContent = heading.textContent;

    li.appendChild(a);
    tocList.appendChild(li);

    // Watch heading for scroll highlights
    observer.observe(heading);
  });
}

/**
 * Handles Social Share Buttons
 */
function initSocialSharing() {
  const shareButtons = document.querySelectorAll('.share-btn');
  const currentUrl = encodeURIComponent(window.location.href);
  const currentTitle = encodeURIComponent(document.title);

  shareButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const action = btn.getAttribute('data-action');
      
      if (action === 'share-fb') {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`, '_blank', 'width=600,height=400');
      } else if (action === 'share-twitter') {
        window.open(`https://twitter.com/intent/tweet?url=${currentUrl}&text=${currentTitle}`, '_blank', 'width=600,height=400');
      } else if (action === 'share-linkedin') {
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`, '_blank', 'width=600,height=400');
      } else if (action === 'copy-link') {
        e.preventDefault();
        navigator.clipboard.writeText(window.location.href)
          .then(() => {
            const originalHtml = btn.innerHTML;
            btn.innerHTML = `
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            `;
            btn.style.borderColor = 'var(--accent-primary)';
            btn.style.backgroundColor = 'var(--accent-light)';
            
            // Temporary tooltip alert
            const alertBox = document.createElement('div');
            alertBox.style.position = 'fixed';
            alertBox.style.bottom = '2rem';
            alertBox.style.right = '2rem';
            alertBox.style.backgroundColor = 'var(--bg-dark)';
            alertBox.style.color = 'var(--text-light)';
            alertBox.style.padding = '0.75rem 1.25rem';
            alertBox.style.borderRadius = 'var(--radius-sm)';
            alertBox.style.fontSize = '0.85rem';
            alertBox.style.boxShadow = 'var(--shadow-lg)';
            alertBox.style.zIndex = '9999';
            alertBox.textContent = (window.currentTranslations && window.currentTranslations["blog_post_copied_alert"]) || 'Đã sao chép liên kết bài viết!';
            document.body.appendChild(alertBox);

            setTimeout(() => {
              btn.innerHTML = originalHtml;
              btn.style.borderColor = '';
              btn.style.backgroundColor = '';
              alertBox.remove();
            }, 2000);
          })
          .catch(err => {
            console.error('Failed to copy text: ', err);
          });
      }
    });
  });
}

/**
 * Handles comments feed simulation
 */
function initComments() {
  const form = document.getElementById('comment-form');
  const list = document.getElementById('comment-list-container');
  const countBadge = document.getElementById('comment-count-badge');

  if (!form || !list) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('comment-author');
    const contentInput = document.getElementById('comment-body');

    if (!nameInput.value.trim() || !contentInput.value.trim()) return;

    // Build comment structure
    const authorName = nameInput.value.trim();
    const commentText = contentInput.value.trim();
    
    const justNowText = (window.currentTranslations && window.currentTranslations["comment_just_now"]) || "Vừa xong";
    const replyText = (window.currentTranslations && window.currentTranslations["comment_reply"]) || "Trả lời";
    
    const card = document.createElement('div');
    card.className = 'comment-card';
    card.style.animation = 'fadeIn 0.4s ease-out';
    card.innerHTML = `
      <img src="https://picsum.photos/seed/${encodeURIComponent(authorName)}/80/80" alt="${authorName}" class="comment-avatar">
      <div class="comment-content-box">
        <div class="comment-header">
          <span class="comment-author-name">${authorName}</span>
          <span class="comment-time">${justNowText}</span>
        </div>
        <p class="comment-text">${commentText}</p>
        <button class="comment-reply-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>
          ${replyText}
        </button>
      </div>
    `;

    // Prepend to list
    list.insertBefore(card, list.firstChild);

    // Reset fields
    nameInput.value = '';
    contentInput.value = '';

    // Update comments count roughly
    if (countBadge) {
      let currentCount = parseInt(countBadge.textContent) || 0;
      countBadge.textContent = currentCount + 1;
    }
  });
}

// Re-generate TOC on translation change
document.addEventListener('localeChanged', () => {
  initTableOfContents();
});
