document.addEventListener('DOMContentLoaded', () => {
    
    setTimeout(() => {
        const initialReveals = document.querySelectorAll('#home .reveal');
        initialReveals.forEach((el, index) => { setTimeout(() => { el.classList.add('active'); }, index * 200); });
    }, 100);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal:not(#home .reveal)').forEach(el => { observer.observe(el); });

    const contactForm = document.getElementById('contactForm');
    const responseMsg = document.getElementById('responseMsg');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...'; submitBtn.style.opacity = '0.7'; submitBtn.disabled = true;

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('http://localhost:5005/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (result.success) {
                    responseMsg.style.color = '#4CAF50'; 
                    responseMsg.innerText = "Message sent successfully. I will be in touch.";
                    contactForm.reset(); 
                } else {
                    responseMsg.style.color = '#F44336'; 
                    responseMsg.innerText = "Transmission failed. Please try again.";
                }
            } catch (error) {
                console.error('API Error:', error);
                responseMsg.style.color = '#F44336';
                responseMsg.innerText = "Network error. Is the server running?";
            } finally {
                submitBtn.innerText = originalBtnText; submitBtn.style.opacity = '1'; submitBtn.disabled = false;
            }
        });
    }
});