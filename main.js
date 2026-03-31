// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNav = document.querySelector('.main-nav ul');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
}

// Borrow Modal Functions
function openBorrowModal(bookTitle, bookAuthor) {
    const modal = document.getElementById('borrowModal');
    const titleInput = document.getElementById('bookTitle');
    const authorInput = document.getElementById('bookAuthor');
    
    if (titleInput) titleInput.value = bookTitle;
    if (authorInput) authorInput.value = bookAuthor;
    if (modal) modal.style.display = 'block';
    
    // Set minimum date to today
    const dateInput = document.getElementById('returnDate');
    if (dateInput) {
        const today = new Date();
        const twoWeeksLater = new Date(today.getTime() + (14 * 24 * 60 * 60 * 1000));
        dateInput.min = twoWeeksLater.toISOString().split('T')[0];
        dateInput.value = twoWeeksLater.toISOString().split('T')[0];
    }
}

// Close Modal
const closeModal = document.querySelector('.close-modal');
const modal = document.getElementById('borrowModal');

if (closeModal) {
    closeModal.addEventListener('click', () => {
        if (modal) modal.style.display = 'none';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Borrow Form Submit
const borrowForm = document.getElementById('borrowForm');
if (borrowForm) {
    borrowForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const bookTitle = document.getElementById('bookTitle').value;
        const bookAuthor = document.getElementById('bookAuthor').value;
        const borrowerName = document.getElementById('borrowerName').value;
        const borrowerClass = document.getElementById('borrowerClass').value;
        const borrowerContact = document.getElementById('borrowerContact').value;
        const returnDate = document.getElementById('returnDate').value;
        
        // Simulate sending email to admin
        const emailSubject = `Kërkesë Huazimi: ${bookTitle}`;
        const emailBody = `
Kërkesë e re për huazim librash:

Libri: ${bookTitle}
Autori: ${bookAuthor}

Të dhënat e nxënësit:
Emri: ${borrowerName}
Klasa: ${borrowerClass}
Kontakti: ${borrowerContact}
Data e kthimit: ${returnDate}

---
Dërguar nga Website-i i Bibliotekës
        `;
        
        // In a real scenario, this would send to a server
        console.log('Email to admin:', emailSubject, emailBody);
        
        alert(`Faleminderit ${borrowerName}! Kërkesa juaj për huazimin e librit "${bookTitle}" u dërgua me sukses. Bibliotekarja do t'ju kontaktojë së shpejti.`);
        
        modal.style.display = 'none';
        borrowForm.reset();
    });
}

// Search Functionality
const searchInput = document.getElementById('searchInput');
const booksGrid = document.getElementById('booksGrid');
const noResults = document.getElementById('noResults');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const bookCards = document.querySelectorAll('.book-card');
        let visibleCount = 0;
        
        bookCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const author = card.querySelector('.author').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || author.includes(searchTerm)) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        if (noResults) {
            noResults.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    });
}

// Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-category');
        const bookCards = document.querySelectorAll('.book-card');
        let visibleCount = 0;
        
        bookCards.forEach(card => {
            if (category === 'all') {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                const categories = card.getAttribute('data-categories');
                if (categories && categories.includes(category)) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            }
        });
        
        if (noResults) {
            noResults.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    });
});

// Feedback Form
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('feedbackName').value;
        const book = document.getElementById('feedbackBook').value;
        const rating = document.querySelector('input[name="rating"]:checked')?.value;
        const text = document.getElementById('feedbackText').value;
        
        if (!rating) {
            alert('Ju lutem zgjidhni një vlerësim me yje.');
            return;
        }
        
        // Create new review element
        const reviewsList = document.getElementById('reviewsList');
        const newReview = document.createElement('article');
        newReview.className = 'review-card';
        newReview.style.animation = 'modalSlideIn 0.5s ease';
        
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
        const today = new Date().toLocaleDateString('sq-AL', { day: 'numeric', month: 'long', year: 'numeric' });
        
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                starsHtml += '<i class="fas fa-star"></i>';
            } else {
                starsHtml += '<i class="far fa-star"></i>';
            }
        }
        
        newReview.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">${initials}</div>
                    <div>
                        <h4>${name}</h4>
                        <span class="review-class">Nxënës</span>
                    </div>
                </div>
                <div class="review-rating">
                    ${starsHtml}
                </div>
            </div>
            <div class="review-book">
                <i class="fas fa-book"></i> ${book}
            </div>
            <p class="review-text">"${text}"</p>
            <span class="review-date">${today}</span>
        `;
        
        reviewsList.insertBefore(newReview, reviewsList.firstChild);
        
        alert('Faleminderit për vlerësimin tuaj! Komenti u shtua me sukses.');
        feedbackForm.reset();
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value;
        const surname = document.getElementById('contactSurname').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;
        
        const subjectText = {
            'huazim': 'Informacion për Huazim',
            'sugjerim': 'Sugjerim Libri',
            'ankese': 'Ankesë',
            'përgjithshme': 'Pyetje e Përgjithshme'
        };
        
        // Simulate sending email
        const emailSubject = `Mesazh nga Website: ${subjectText[subject]}`;
        const emailBody = `
Mesazh i ri nga website-i i bibliotekës:

Nga: ${name} ${surname}
Email: ${email}
Tema: ${subjectText[subject]}

Mesazhi:
${message}

---
Dërguar nga formulari i kontaktit
        `;
        
        console.log('Email to admin:', emailSubject, emailBody);
        
        alert(`Faleminderit ${name}! Mesazhi juaj u dërgua me sukses. Do t'ju përgjigjemi sa më shpejt të jetë e mundur.`);
        contactForm.reset();
    });
}

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('i');
        
        // Close all other answers
        document.querySelectorAll('.faq-answer').forEach(a => {
            if (a !== answer) {
                a.classList.remove('active');
                a.previousElementSibling.querySelector('i').style.transform = 'rotate(0deg)';
            }
        });
        
        // Toggle current answer
        answer.classList.toggle('active');
        if (answer.classList.contains('active')) {
            icon.style.transform = 'rotate(180deg)';
        } else {
            icon.style.transform = 'rotate(0deg)';
        }
    });
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('.main-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// Initialize animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.book-card, .author-card, .review-card, .rules-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

console.log('Biblioteka "Arif Halil Sulaj" - Website i inicializuar me sukses!');