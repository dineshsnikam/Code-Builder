const scriptURL = 'https://script.google.com/macros/s/AKfycbzlm17pF8cEzXbgJsbZ4l1e8hOhbE1Q8qWPGkz1cEy2ShZ-dSt_o1exM0kiVK0tmhYd/exec';
const form = document.forms['submit-to-google-sheet'];

form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Automatically set current date and time
    const now = new Date();
    const today = now.toISOString().split('T')[0];      // yyyy-mm-dd
    const time = now.toTimeString().split(' ')[0];       // hh:mm:ss

    document.getElementById('date').value = today;
    document.getElementById('time').value = time;

    // Submit data to Google Sheet
    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
        .then(response => {
            alert('Registration Successful!');
            form.reset(); // Clear form after success
        })
        .catch(error => {
            console.error('Error!', error.message);
            alert('Something went wrong. Please try again.');
        });
});
