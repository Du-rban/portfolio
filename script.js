const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const backendMessage = document.getElementById('backend-message');
if (backendMessage) {
  fetch('/api/hello')
    .then(response => response.json())
    .then(data => {
      backendMessage.textContent = data.message || 'Connected';
    })
    .catch(() => {
      backendMessage.textContent = 'Unable to reach backend.';
    });
}

const projectGrid = document.getElementById('project-grid');
const projectLoading = document.getElementById('project-loading');
if (projectGrid && projectLoading) {
  fetch('/api/projects')
    .then(response => response.json())
    .then(data => {
      projectGrid.innerHTML = '';
      const projects = data.projects || [];

      if (projects.length === 0) {
        projectGrid.innerHTML = '<p>No projects available yet.</p>';
      } else {
        projects.forEach(project => {
          const card = document.createElement('article');
          card.className = 'project-card';
          card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <span class="tag">${project.tag}</span>
          `;
          projectGrid.appendChild(card);
        });
      }

      projectLoading.style.display = 'none';
    })
    .catch(() => {
      projectLoading.textContent = 'Unable to load projects from backend.';
    });
}

const contactForm = document.getElementById('contact-form');
const formResponse = document.getElementById('form-response');
if (contactForm && formResponse) {
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();

    const payload = {
      name: contactForm.name.value.trim(),
      email: contactForm.email.value.trim(),
      message: contactForm.message.value.trim(),
    };

    formResponse.textContent = 'Sending...';
    formResponse.className = 'form-response sending';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to send message.');
      }

      formResponse.textContent = data.message;
      formResponse.className = 'form-response success';
      contactForm.reset();
    } catch (error) {
      formResponse.textContent = error.message;
      formResponse.className = 'form-response error';
    }
  });
}

const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});