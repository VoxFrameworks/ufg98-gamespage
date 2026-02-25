// Function to fetch the JSON data and create the buttons
async function createDynamicButtons() {
    try {
        // Fetch the data from the local JSON file
        const response = await fetch('./htmls.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const htmlsData = await response.json(); // Parse the JSON data

        const container = document.getElementById('button-container');

        // Loop through the JSON array and create a button for each entry
        htmlsData.forEach(item => {
            // Create an anchor tag (<a>) to handle the link
            const link = document.createElement('a');
            link.href = item.directory; // Set the destination URL
            link.textContent = item.label; // Set the button text
            link.classList.add('button'); // Apply the CSS class for styling

            // Append the link/button to the container
            container.appendChild(link);
        });
    } catch (error) {
        console.error('Error fetching or processing JSON:', error);
    }
}

// Call the function to generate the buttons when the page loads
createDynamicButtons();
