const form = document.getElementById('inquiryFormspree');
const statusP = document.getElementById('status');

// Replace with your Formspree endpoint:
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID';

function showStatus(message, isError = false) {
    statusP.className = isError ? 'error' : 'success';
    statusP.textContent = message;
    statusP.classList.remove('hidden');
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fd = new FormData(form);

    const payload = {
        name: fd.get('name'),
        email: fd.get('email'),
        subject: fd.get('subject'),
        message: fd.get('message')
    };

    try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            showStatus('Inquiry sent! Thank you.');
            form.reset();
        } else {
            let text = await res.text();
            showStatus('Failed to send. Server returned: ' + res.status + ' — ' + text, true);
        }
    } catch (err) {
        showStatus('Network error: ' + err.message, true);
    }
});
