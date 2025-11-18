// Car filtering functionality
document.addEventListener('DOMContentLoaded', () => {
    const categoryFilter = document.getElementById('category');
    const priceFilter = document.getElementById('price');
    const transmissionFilter = document.getElementById('transmission');
    const carsContainer = document.getElementById('cars-container');
    const carCards = carsContainer.querySelectorAll('.car-card');

    function filterCars() {
        const categoryValue = categoryFilter.value;
        const priceValue = priceFilter.value;
        const transmissionValue = transmissionFilter.value;

        carCards.forEach(card => {
            const category = card.dataset.category;
            const price = card.dataset.price;
            const transmission = card.dataset.transmission;

            const categoryMatch = !categoryValue || category === categoryValue;
            const priceMatch = !priceValue || price === priceValue;
            const transmissionMatch = !transmissionValue || transmission === transmissionValue;

            if (categoryMatch && priceMatch && transmissionMatch) {
                gsap.to(card, { duration: 0.3, scale: 1, opacity: 1, display: 'block', ease: 'power2.out' });
            } else {
                gsap.to(card, { duration: 0.3, scale: 0.8, opacity: 0, display: 'none', ease: 'power2.out' });
            }
        });
    }

    categoryFilter.addEventListener('change', filterCars);
    priceFilter.addEventListener('change', filterCars);
    transmissionFilter.addEventListener('change', filterCars);

    // Initial animation for car cards
    gsap.from('.car-card', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });
});