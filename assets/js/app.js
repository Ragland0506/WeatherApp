/**
 * Horizon Weather Dashboard Engine Core
 * Handles mock API lookup maps, asynchronous timeouts, and runtime background class mutations.
 */
document.getElementById('searchForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const cityInput = document.getElementById('cityInput').value.trim();
    const spinner = document.getElementById('spinner');
    const errorBox = document.getElementById('errorBox');
    const resultCard = document.getElementById('weatherResultCard');

    // Reset component display configurations
    spinner.style.display = 'block';
    errorBox.style.display = 'none';
    resultCard.classList.add('d-none');
    document.body.className = ''; 

    try {
        // Simulating standard real-world API network latency paths
        await new Promise(resolve => setTimeout(resolve, 800));

        const mockDatabase = {
            "london": { name: "London, UK", temp: 15, cond: "Clouds", humidity: 82, wind: 4.1 },
            "new york": { name: "New York, US", temp: 22, cond: "Clear", humidity: 60, wind: 5.5 },
            "tokyo": { name: "Tokyo, JP", temp: 26, cond: "Rain", humidity: 90, wind: 3.2 },
            "madurai": { name: "Madurai, IN", temp: 34, cond: "Clear", humidity: 45, wind: 6.2 },
            "sydney": { name: "Sydney, AU", temp: 12, cond: "Snow", humidity: 75, wind: 7.0 }
        };

        const lookupKey = cityInput.toLowerCase();
        if (mockDatabase[lookupKey]) {
            const data = mockDatabase[lookupKey];
            
            // Populate textual data values to target view components
            document.getElementById('cityName').innerText = data.name;
            document.getElementById('weatherCondition').innerText = data.cond;
            document.getElementById('temperature').innerText = data.temp;
            document.getElementById('humidity').innerText = data.humidity;
            document.getElementById('windSpeed').innerText = data.wind;

            // Direct conditional style updates mapping context properties matching live metrics
            if (data.cond === 'Clear') document.body.classList.add('theme-clear');
            else if (data.cond === 'Clouds') document.body.classList.add('theme-clouds');
            else if (data.cond === 'Rain') document.body.classList.add('theme-rain');
            else if (data.cond === 'Snow') document.body.classList.add('theme-snow');

            resultCard.classList.remove('d-none');
        } else {
            throw new Error("Query target missing from available tracking files.");
        }
    } catch (error) {
        errorBox.style.display = 'block';
    } finally {
        spinner.style.display = 'none';
    }
});
