import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = submitBtn.querySelector('span');
  const spinner = document.getElementById('spinner');
  const responseMessage = document.getElementById('response-message');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Set loading state
    submitBtn.disabled = true;
    btnText.textContent = 'Sending...';
    spinner.classList.remove('disabled');
    responseMessage.className = 'hidden';
    
    // Gather form data
    const formData = new FormData(form);
    
    try {
      // Send data to FastAPI backend
      const response = await fetch('http://127.0.0.1:8000/submit', {
        method: 'POST',
        body: formData,
      });
      
      const result = await response.json();
      
      if (response.ok) {
        responseMessage.textContent = 'Message sent successfully!';
        responseMessage.className = 'success';
        form.reset();
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      responseMessage.textContent = error.message || 'Error connecting to the server. Is the backend running?';
      responseMessage.className = 'error';
      console.error('Submission error:', error);
    } finally {
      // Reset loading state
      submitBtn.disabled = false;
      btnText.textContent = 'Send Message';
      spinner.classList.add('disabled');
    }
  });
});
