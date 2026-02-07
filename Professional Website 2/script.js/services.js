// Wait until the DOM content is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Services page loaded.');

    const serviceItems = document.querySelectorAll('ul li');

    // === 1. Highlight services on hover ===
    serviceItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.backgroundColor = '#e3f2fd';
            item.style.cursor = 'pointer';
            item.style.transition = 'background-color 0.3s ease';
        });

        item.addEventListener('mouseleave', () => {
            item.style.backgroundColor = '';
        });
    });

    // === 2. Add a search bar to filter services ===
    const searchBox = document.createElement('input');
    searchBox.type = 'text';
    searchBox.placeholder = 'Search for a service...';
    searchBox.style.display = 'block';
    searchBox.style.marginBottom = '15px';
    searchBox.style.padding = '8px';
    searchBox.style.width = '60%';
    searchBox.style.maxWidth = '400px';
    searchBox.style.border = '1px solid #ccc';
    searchBox.style.borderRadius = '4px';

    // Insert search bar before the <ul>
    const servicesList = document.querySelector('ul');
    servicesList.parentNode.insertBefore(searchBox, servicesList);

    // === 3. Filter services dynamically ===
    searchBox.addEventListener('input', () => {
        const searchTerm = searchBox.value.toLowerCase();

        serviceItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });

    // === 4. Optional: Click event feedback ===
    serviceItems.forEach(item => {
        item.addEventListener('click', () => {
            alert(`You selected: ${item.textContent}`);
        });
    });
});