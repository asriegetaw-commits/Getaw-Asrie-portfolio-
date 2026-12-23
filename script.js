// Smooth Scrolling for Action Buttons & Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* Developer Information Modal */
const developerInfoBtn = document.getElementById('developerInfoBtn');
const developerInfoModal = document.getElementById('developerInfoModal');
const closeDeveloperInfo = document.getElementById('closeDeveloperInfo');

function openDeveloperInfo() {
    if (!developerInfoModal) return;
    developerInfoModal.classList.add('is-open');
    developerInfoModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeDeveloperInfo?.focus();
}

function closeDeveloperInformation() {
    if (!developerInfoModal) return;
    developerInfoModal.classList.remove('is-open');
    developerInfoModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    developerInfoBtn?.focus();
}

developerInfoBtn?.addEventListener('click', openDeveloperInfo);
closeDeveloperInfo?.addEventListener('click', closeDeveloperInformation);

developerInfoModal?.querySelectorAll('[data-close-developer]').forEach(element => {
    element.addEventListener('click', closeDeveloperInformation);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && developerInfoModal?.classList.contains('is-open')) {
        closeDeveloperInformation();
    }
});
