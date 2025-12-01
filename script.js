// Basic interactions: year, resume download, contact form simple handler
document.addEventListener('DOMContentLoaded', function () {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Resume link: if your resume filename differs, update path in index.html or this script.
  const resumeAnchor = document.getElementById('resumeLink');
  if (resumeAnchor) {
    // If the resume PDF is uploaded alongside the site, it will open directly.
    resumeAnchor.href = '/Yash_Professional_Resume.pdf';
  }

  // Download resume CTA
  const dlBtn = document.getElementById('downloadResume');
  if (dlBtn) dlBtn.addEventListener('click', () => {
    const url = '/Yash_Professional_Resume.pdf';
    // open in new tab
    window.open(url, '_blank');
  });

  // Contact form (client side): show success message in UI
  const contactForm = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  const clearBtn = document.getElementById('clearBtn');

  if (contactForm && sendBtn) {
    sendBtn.addEventListener('click', () => {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill all fields before sending.');
        return;
      }

      // client-only demo: print to console (replace with API call)
      console.log('Contact message:', { name, email, message });
      sendBtn.textContent = 'Sent ✓';
      sendBtn.disabled = true;
      setTimeout(() => {
        sendBtn.textContent = 'Send Message';
        sendBtn.disabled = false;
        contactForm.reset();
        alert('Message prepared locally. To actually receive messages, connect this form to a backend or form service (Formspree, Getform, Netlify Forms, etc.).');
      }, 900);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      const form = document.getElementById('contactForm');
      form.reset();
    });
  }
});
