const MESSAGE_DURATION = 3000;
const ERROR_MESSAGE = 'Something went wrong!';

/** Submit the contact form in the background and report the outcome inline. */
export function initContactForm() {
  const form = document.getElementById('form');
  const result = document.getElementById('result');
  const submitButton = form.querySelector('[type="submit"]');
  let clearTimer;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearTimeout(clearTimer);
    submitButton.disabled = true;
    result.textContent = 'Please wait...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const { message } = await response.json();
      result.textContent = message ?? (response.ok ? '' : ERROR_MESSAGE);

      // Keep what the visitor typed if sending failed, so they can try again
      if (response.ok) {
        form.reset();
        clearTimer = setTimeout(() => {
          result.textContent = '';
        }, MESSAGE_DURATION);
      }
    } catch (error) {
      console.error(error);
      result.textContent = ERROR_MESSAGE;
    } finally {
      submitButton.disabled = false;
    }
  });
}
