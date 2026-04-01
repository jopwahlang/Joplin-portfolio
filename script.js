document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. SMOOTH SCROLL REVEAL ANIMATIONS
    // ==========================================
    
    // Trigger the initial load animations for the Hero section
    setTimeout(() => {
        const initialReveals = document.querySelectorAll('#home .reveal');
        initialReveals.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, index * 200);
        });
    }, 100);

    // Setup the Intersection Observer for scrolling down the page
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Attach observer to all reveal elements outside the hero section
    document.querySelectorAll('.reveal:not(#home .reveal)').forEach(el => {
        observer.observe(el);
    });

    // ==========================================
    // 2. BACKEND API FORM TRANSMISSION (PRODUCTION READY)
    // ==========================================
    
    const contactForm = document.getElementById('contactForm');
    const responseMsg = document.getElementById('responseMsg');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Stop default browser reload
            
            // UI Feedback: Indicate transmission is in progress
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.style.opacity = '0.7';
            submitBtn.disabled = true;

            // Package the payload
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            try {
                // PRODUCTION UPDATE: Using relative URL so it works on Render
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                // Handle the server's response
                if (result.success) {
                    responseMsg.style.color = '#4CAF50'; // Green
                    responseMsg.innerText = "Message sent successfully. I will be in touch.";
                    contactForm.reset(); 
                } else {
                    responseMsg.style.color = '#F44336'; // Red
                    responseMsg.innerText = "Transmission failed. Please try again.";
                }
            } catch (error) {
                console.error('API Error:', error);
                responseMsg.style.color = '#F44336';
                responseMsg.innerText = "Network error. Is the server running?";
            } finally {
                // Restore button state
                submitBtn.innerText = originalBtnText;
                submitBtn.style.opacity = '1';
                submitBtn.disabled = false;
            }
        });
    }
});