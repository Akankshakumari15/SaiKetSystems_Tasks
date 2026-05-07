 const form = document.getElementById('contactForm');
        const status = document.getElementById('form-status');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            // Simple Animation and Feedback logic
            status.style.color = "#1171ba";
            status.innerText = "Processing your request...";

            setTimeout(() => {
                status.style.color = "#27ae60";
                status.innerText = `Thank you, ${name}! We've received your message and will reply to ${email} shortly.`;
                form.reset();
            }, 1500);
        });