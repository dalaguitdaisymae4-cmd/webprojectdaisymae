// ==================== DESTINATIONS DATA ====================
const destinations = [
    {
        id: 1,
        title: "Donel's Beach Resort",
        location: "Tukuran, Zamboanga del Sur",
        description: "One of the most popular resorts in Tukuran known for wide beach, parties, and overnight stays. Perfect for groups and events with comfortable cottages and accommodations.",
        image: "130706612_185339296638378_3483605538633346759_n.jpg",
        badge: "Most Popular",
        rating: "4.2",
        features: ["Wide Beach", "Parties", "Overnight Stays", "Cottages", "Group Events"]
    },
    {
        id: 2,
        title: "Lantau Beach Resort",
        location: "Lower Bayao, Tukuran",
        description: "Located in Lower Bayao, this resort offers rooms, cottages, and cabanas. Perfect for family outings and beach camping with a 4.4 rating from visitors.",
        image: "612099757_1375108627746599_944654748891528575_n.jpg",
        badge: "Family Favorite",
        rating: "4.4",
        features: ["Rooms", "Cottages", "Cabanas", "Family Outings", "Beach Camping"]
    },
    {
        id: 3,
        title: "AJ Beach Resort",
        location: "Tukuran, Zamboanga del Sur",
        description: "A simple and peaceful beach resort perfect for relaxing and swimming. Less crowded compared to others, ideal for those seeking tranquility.",
        image: "484543478_1059168009583324_2420619362833055278_n.jpg",
        badge: "Peaceful Escape",
        rating: "4.3",
        features: ["Peaceful", "Swimming", "Relaxation", "Less Crowded", "Simple Accommodations"]
    },
    {
        id: 4,
        title: "Fantasea Beach Resort",
        location: "Tukuran, Zamboanga del Sur",
        description: "A nice beachfront location great for chill hangouts. Popular among locals for its relaxed atmosphere and beautiful sea views.",
        image: "474944155_932108155716169_6487299819148835700_n.jpg",
        badge: "Local Favorite",
        rating: "4.1",
        features: ["Beachfront", "Chill Hangouts", "Local Favorite", "Sea Views", "Relaxed Atmosphere"]
    },
    {
        id: 5,
        title: "Paradise Beach Resort Tukuran",
        location: "Bangus Bayao, Tukuran",
        description: "Located in Bangus Bayao, this resort offers a quiet and relaxing environment perfect for family bonding and creating unforgettable memories.",
        image: "473617558_595069836602992_872283938130205663_n.jpg",
        badge: "Top Rated",
        rating: "4.5",
        features: ["Quiet Environment", "Family Bonding", "Relaxing", "Scenic Views", "Accommodations"]
    },
    {
        id: 6,
        title: "Sea Breeze Beach Resort",
        location: "Tukuran, Zamboanga del Sur",
        description: "A simple beach resort good for day trips and picnics. An affordable option for those looking to enjoy the beach without breaking the bank.",
        image: "vHPJ3GRrIAIcalpjaSVoai6LOZfTDsxrOo3WtoKapglW0z8uixRzqWArAyUAElWKd9CDspsoPpV9RPKoow63O0qjlZ-Mdw6gTmv_ja-wunrCl3gb3gHq_ptSCoqLw-iBb5HAVyjDtOQGGgZ49fXgIeVFJd4iyGYlc1TRdnd5mG3ONgfewIgl9QjYpokHyTYW.jpg",
        badge: "Budget Friendly",
        rating: "4.3",
        features: ["Day Trips", "Picnics", "Affordable", "Simple", "Beach Access"]
    }
];

// ==================== TESTIMONIALS DATA (In-Memory Storage) ====================
let testimonials = [
    {
        id: 1,
        name: "Maria Santos",
        location: "Manila",
        message: "An unforgettable experience! The beaches are pristine and the people are incredibly welcoming. Definitely coming back!",
        rating: 5,
        date: "2024-12-15"
    },
    {
        id: 2,
        name: "John Reyes",
        location: "Cebu",
        message: "The natural beauty of Tukuran is unmatched. Perfect getaway from the city life. Highly recommended!",
        rating: 4,
        date: "2024-12-10"
    },
    {
        id: 3,
        name: "Sarah Lim",
        location: "Davao",
        message: "Amazing adventure and great food. The local guides were very knowledgeable and friendly.",
        rating: 5,
        date: "2024-12-05"
    }
];

let nextTestimonialId = 4;

// ==================== DESTINATIONS FUNCTIONS ====================
function renderDestinations() {
    const grid = document.getElementById('places-grid');
    if (!grid) return;
    
    grid.innerHTML = destinations.map(place => `
        <div class="destination-card">
            <div class="card-image">
                <img src="${place.image}" alt="${place.title}" loading="lazy">
                <span class="card-badge">${place.badge}</span>
            </div>
            <div class="card-content">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <h3>${place.title}</h3>
                    <div class="rating">
                        <i class="fas fa-star" style="color: #fbbf24; font-size: 0.85rem;"></i>
                        <span style="font-weight: 600;">${place.rating}</span>
                    </div>
                </div>
                <div class="card-location">
                    <i class="fas fa-map-marker-alt"></i> ${place.location}
                </div>
                <p class="card-description">${place.description}</p>
                <div class="card-features">
                    ${place.features.map(f => `<span><i class="fas fa-check-circle"></i> ${f}</span>`).join('')}
                </div>
                <button class="card-btn" onclick="showDestinationInfo(${place.id})">
                    <i class="fas fa-info-circle"></i> Learn More
                </button>
            </div>
        </div>
    `).join('');
}

function showDestinationInfo(id) {
    const place = destinations.find(p => p.id === id);
    if (place) {
        alert(`📍 ${place.title}\n⭐ Rating: ${place.rating}/5\n\n${place.description}\n\n🏆 Features:\n${place.features.map(f => `✓ ${f}`).join('\n')}\n\nPlan your visit to Tukuran, Zamboanga del Sur! 🌊`);
    }
}

// ==================== TESTIMONIAL FUNCTIONS ====================
function renderTestimonials() {
    const container = document.querySelector('.testimonials-slider');
    if (!container) return;
    
    if (testimonials.length === 0) {
        container.innerHTML = `
            <div class="empty-testimonials">
                <i class="fas fa-comment-dots"></i>
                <p>No testimonials yet. Be the first to share your experience!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-card" data-id="${testimonial.id}">
            <div class="testimonial-rating">
                ${generateStars(testimonial.rating)}
            </div>
            <div class="quote-icon">
                <i class="fas fa-quote-left"></i>
            </div>
            <p>${escapeHtml(testimonial.message)}</p>
            <div class="testimonial-author">
                <i class="fas fa-user-circle"></i>
                <div>
                    <h4>${escapeHtml(testimonial.name)}</h4>
                    <span>${escapeHtml(testimonial.location)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function initTestimonialForm() {
    const form = document.getElementById('testimonialForm');
    const feedback = document.getElementById('testimonialFeedback');
    const starElements = document.querySelectorAll('.star-rating i');
    const ratingInput = document.getElementById('testimonialRating');
    let currentRating = 0;
    
    if (!starElements.length) return;
    
    function highlightStars(rating) {
        starElements.forEach((star, index) => {
            if (index < rating) {
                star.className = 'fas fa-star';
                star.style.color = '#fbbf24';
            } else {
                star.className = 'far fa-star';
                star.style.color = '#d1d5db';
            }
        });
    }
    
    starElements.forEach(star => {
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            highlightStars(rating);
        });
        
        star.addEventListener('mouseleave', function() {
            highlightStars(currentRating);
        });
        
        star.addEventListener('click', function() {
            currentRating = parseInt(this.getAttribute('data-rating'));
            ratingInput.value = currentRating;
            highlightStars(currentRating);
        });
    });
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('testimonialName').value.trim();
            const location = document.getElementById('testimonialLocation').value.trim();
            const message = document.getElementById('testimonialMessage').value.trim();
            const rating = parseInt(ratingInput.value);
            
            if (!name || !location || !message) {
                feedback.innerHTML = '<span style="color: #ef4444;">❌ Please fill in all fields.</span>';
                return;
            }
            
            if (rating === 0) {
                feedback.innerHTML = '<span style="color: #ef4444;">❌ Please select a rating.</span>';
                return;
            }
            
            const newTestimonial = {
                id: nextTestimonialId++,
                name: name,
                location: location,
                message: message,
                rating: rating,
                date: new Date().toISOString().split('T')[0]
            };
            
            testimonials.unshift(newTestimonial);
            renderTestimonials();
            
            feedback.innerHTML = '<span style="color: #10b981;">✓ Thank you for sharing your experience!</span>';
            
            form.reset();
            currentRating = 0;
            ratingInput.value = 0;
            highlightStars(0);
            
            setTimeout(() => {
                feedback.innerHTML = '';
            }, 5000);
        });
    }
}

// ==================== NAVIGATION FUNCTIONS ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) link.classList.add('active');
        });
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(link.getAttribute('href').substring(1));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                if (navMenu) navMenu.classList.remove('active');
            }
        });
    });
    
    if (hamburger) {
        hamburger.addEventListener('click', () => navMenu.classList.toggle('active'));
    }
}

// ==================== HERO VIDEO FUNCTIONS ====================
function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    if (video) {
        video.play().catch(e => console.log('Video autoplay failed:', e));
    }
}

// ==================== CONTACT FORM FUNCTIONS ====================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMsg').value.trim();
            
            if (!name || !email || !message) {
                feedback.innerHTML = '❌ Please fill in all fields.';
                feedback.style.color = '#ef4444';
                return;
            }
            
            if (!email.includes('@') || !email.includes('.')) {
                feedback.innerHTML = '❌ Please enter a valid email address.';
                feedback.style.color = '#ef4444';
                return;
            }
            
            feedback.innerHTML = '✓ Thank you! We\'ll get back to you soon.';
            feedback.style.color = '#10b981';
            form.reset();
            
            setTimeout(() => feedback.innerHTML = '', 5000);
        });
    }
}

// ==================== CHATBOT FUNCTIONS ====================
function initChatbot() {
    const widget = document.getElementById('chatbotWidget');
    const header = document.getElementById('chatbotHeader');
    const toggleBtn = document.getElementById('chatbotToggleBtn');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSendBtn');
    const messages = document.getElementById('chatMessages');
    
    function toggle() {
        widget.classList.toggle('collapsed');
    }
    
    if (header) {
        header.addEventListener('click', (e) => {
            if (e.target !== toggleBtn && e.target !== toggleBtn.querySelector('i')) {
                toggle();
            }
        });
    }
    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggle();
        });
    }
    
    function addMessage(text, isUser = false) {
        const div = document.createElement('div');
        div.className = isUser ? 'user-message' : 'bot-message';
        div.innerHTML = isUser ? text : `🏖️ ${text}`;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }
    
    function getResponse(msg) {
        const lower = msg.toLowerCase();
        
        if (lower.includes('donel')) return "Donel's Beach Resort is one of the most popular resorts in Tukuran! Features wide beach, parties, overnight stays, and cottages. Rating: 4.2/5! 🎉";
        if (lower.includes('lantau')) return "Lantau Beach Resort is located in Lower Bayao with a 4.4 rating! Perfect for family outings and beach camping! 🏕️";
        if (lower.includes('aj')) return "AJ Beach Resort is a peaceful beach resort with a 4.3 rating. Less crowded, perfect for relaxing and swimming! 🏊‍♂️";
        if (lower.includes('fantasea')) return "Fantasea Beach Resort features a nice beachfront location great for chill hangouts. Popular among locals! 🌅";
        if (lower.includes('paradise')) return "Paradise Beach Resort is located in Bangus Bayao with a 4.5 rating! Quiet and relaxing environment perfect for family bonding! 🏝️";
        if (lower.includes('sea breeze')) return "Sea Breeze Beach Resort is an affordable option with a 4.3 rating. Great for day trips and picnics! 💰";
        if (lower.includes('hello') || lower.includes('hi')) return "Hello! Welcome to Tukuran, Zamboanga del Sur! I'm your tourist assistant. Ask me about our 6 beach resorts! 🌊";
        if (lower.includes('entrance') || lower.includes('fee') || lower.includes('price')) return "Entrance fees vary by resort. Most charge ₱50-₱150. Cottages range from ₱300-₱1000. Contact us for specific rates! 💵";
        if (lower.includes('activity')) return "Enjoy swimming, beach volleyball, kayaking, camping, bonfires, and local food tasting! 🏄‍♂️";
        if (lower.includes('food')) return "Try fresh seafood, grilled fish, kinilaw, and local delicacies at the resorts! 🍤";
        if (lower.includes('accommodation') || lower.includes('stay')) return "All resorts offer accommodations from basic cottages to rooms. Rates start from ₱500/night! 🏨";
        if (lower.includes('best time')) return "Best time to visit is December to May during dry season for perfect beach weather! ☀️";
        return "I'd love to help! Ask me about Donel's, Lantau, AJ, Fantasea, Paradise, Sea Breeze resorts, entrance fees, activities, or accommodations! 🏖️";
    }
    
    function send() {
        const text = input.value.trim();
        if (!text) return;
        addMessage(text, true);
        input.value = '';
        setTimeout(() => addMessage(getResponse(text), false), 500);
    }
    
    if (sendBtn) sendBtn.addEventListener('click', send);
    if (input) input.addEventListener('keypress', (e) => e.key === 'Enter' && send());
}

// ==================== BOOKING MODAL FUNCTIONS ====================
function initBookingModal() {
    const modal = document.getElementById('bookingModal');
    const bookBtn = document.getElementById('bookNowBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const form = document.getElementById('bookingForm');
    const newBtn = document.getElementById('newBookingBtn');
    const adults = document.getElementById('adults');
    const seniors = document.getElementById('seniors');
    const children = document.getElementById('children');
    const tourGuide = document.getElementById('tourGuide');
    const totalDisplay = document.getElementById('totalPriceDisplay');
    const formContainer = document.getElementById('bookingFormContainer');
    const confirmContainer = document.getElementById('confirmationContainer');
    const confirmDetails = document.getElementById('confirmationDetails');
    
    function calcTotal() {
        const adultPrice = 600;
        const seniorPrice = 400;
        const childPrice = 300;
        const guidePrice = parseInt(tourGuide?.value) || 0;
        const total = (parseInt(adults?.value) || 0) * adultPrice +
                     (parseInt(seniors?.value) || 0) * seniorPrice +
                     (parseInt(children?.value) || 0) * childPrice + guidePrice;
        if (totalDisplay) totalDisplay.innerHTML = `Total Amount: ₱${total.toLocaleString()}`;
        return total;
    }
    
    adults?.addEventListener('input', calcTotal);
    seniors?.addEventListener('input', calcTotal);
    children?.addEventListener('input', calcTotal);
    tourGuide?.addEventListener('change', calcTotal);
    
    function openModal() {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            if (formContainer) formContainer.style.display = 'block';
            if (confirmContainer) confirmContainer.style.display = 'none';
            if (form) form.reset();
            if (adults) adults.value = '0';
            if (seniors) seniors.value = '0';
            if (children) children.value = '0';
            if (tourGuide) tourGuide.value = '0';
            calcTotal();
        }
    }
    
    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
    
    if (bookBtn) bookBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => e.target === modal && closeModal());
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('fullName')?.value;
            const email = document.getElementById('email')?.value;
            const phone = document.getElementById('phone')?.value;
            const date = document.getElementById('visitDate')?.value;
            
            if (!name || !email || !phone || !date) {
                alert('Please fill in all fields.');
                return;
            }
            
            const ref = 'TUK-' + Math.random().toString(36).substr(2, 6).toUpperCase();
            if (confirmDetails) {
                confirmDetails.innerHTML = `
                    <p><strong>Reference:</strong> ${ref}</p>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Phone:</strong> ${phone}</p>
                    <p><strong>Date:</strong> ${date}</p>
                    <hr>
                    <p><strong>Adults:</strong> ${adults?.value || 0}</p>
                    <p><strong>Seniors:</strong> ${seniors?.value || 0}</p>
                    <p><strong>Children:</strong> ${children?.value || 0}</p>
                    <p><strong>Total:</strong> ${totalDisplay?.innerText}</p>
                `;
            }
            if (formContainer) formContainer.style.display = 'none';
            if (confirmContainer) confirmContainer.style.display = 'block';
        });
    }
    
    if (newBtn) {
        newBtn.addEventListener('click', () => {
            if (formContainer) formContainer.style.display = 'block';
            if (confirmContainer) confirmContainer.style.display = 'none';
            if (form) form.reset();
            if (adults) adults.value = '0';
            if (seniors) seniors.value = '0';
            if (children) children.value = '0';
            calcTotal();
        });
    }
    
    document.addEventListener('keydown', (e) => e.key === 'Escape' && modal?.classList.contains('active') && closeModal());
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.feature-card, .destination-card, .testimonial-card, .highlight-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(el);
    });
}

// ==================== INITIALIZE ALL ====================
document.addEventListener('DOMContentLoaded', () => {
    renderDestinations();
    initNavigation();
    initHeroVideo();
    initContactForm();
    initChatbot();
    initBookingModal();
    initScrollAnimations();
    renderTestimonials();
    initTestimonialForm();
    window.showDestinationInfo = showDestinationInfo;
});