document.addEventListener('DOMContentLoaded', () => {
    const pricingData = {
        1: { 1: 0.19, 2: 0.29, 10: 0.89, 30: 1.99 },
        2: { 1: 0.29, 2: 0.49, 10: 1.59, 30: 3.99 },
        3: { 1: 0.59, 2: 0.99, 10: 2.89, 30: 6.99 },
        4: { 1: 0.79, 2: 1.49, 10: 4.29, 30: 9.99 },
        5: { 1: 1.29, 2: 2.49, 10: 7.99, 30: 18.99 }
    };

    const calcCards = document.querySelectorAll('.calc-card');

    calcCards.forEach(card => {
        const serviceId = card.dataset.service;
        const slider = card.querySelector('.days-slider');
        const daysDisplay = card.querySelector('.days-val');
        const priceDisplay = card.querySelector('.price-val');

        if (!slider || !daysDisplay || !priceDisplay || !pricingData[serviceId]) return;

        slider.addEventListener('input', () => {
            const days = parseInt(slider.value);
            daysDisplay.textContent = days;

            const price = calculatePrice(serviceId, days);
            priceDisplay.textContent = `$${price}`;
        });
    });

    function calculatePrice(serviceId, days) {
        const tiers = pricingData[serviceId];
        const keys = Object.keys(tiers).map(Number).sort((a, b) => a - b);

        if (tiers[days]) return tiers[days].toFixed(2);

        let lower = keys[0];
        let upper = keys[keys.length - 1];

        for (let i = 0; i < keys.length - 1; i++) {
            if (days > keys[i] && days < keys[i+1]) {
                lower = keys[i];
                upper = keys[i+1];
                break;
            }
        }

        const lowerPrice = tiers[lower];
        const upperPrice = tiers[upper];

        // Linear interpolation
        const price = lowerPrice + (upperPrice - lowerPrice) * (days - lower) / (upper - lower);
        return price.toFixed(2);
    }
});
