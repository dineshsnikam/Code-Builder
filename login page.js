const sheetURL = 'https://sheetdb.io/api/v1/YOUR_SHEETDB_API_KEY'; // SheetDB API वापरायचं

const form = document.forms['submit-to-google-sheet'];

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (email === '' || password === '') {
        alert('Please fill in both email and password.');
        return;
    }

    try {
        // SheetDB वापरून Google Sheet मधून verify करत आहोत
        const response = await fetch(`${sheetURL}?search[email]=${email}&search[password]=${password}`);
        const data = await response.json();

        if (data.length > 0) {
            alert('Login successful!');
            window.location.href = "Select Resource page.html";
        } else {
            alert('Invalid email or password!');
        }

    } catch (error) {
        console.error('Login error:', error);
        alert('Something went wrong!');
    }
});
