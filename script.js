document.addEventListener('DOMContentLoaded', () => {
    const distanceInput = document.getElementById('distance');
    const timeInput = document.getElementById('time');
    const speedMsDisplay = document.getElementById('speedMs');
    const errorMsg = document.getElementById('errorMsg');
    const calcBtn = document.getElementById('calcBtn');
    const clearBtn = document.getElementById('clearBtn');
    const presetButtons = document.querySelectorAll('.preset-btn');

    // Ātrās distances pogas
    presetButtons.forEach(button => {
        button.addEventListener('click', () => {
            distanceInput.value = button.getAttribute('data-dist');
            errorMsg.textContent = '';
            timeInput.focus();
        });
    });

    // Pārvērš gan komatus, gan punktus skaitlī
    function parseNumber(value) {
        if (!value) return NaN;
        const normalized = value.trim().replace(',', '.');
        return Number(normalized);
    }

    // Galvenais aprēķins: v = s / t
    function calculateSpeed() {
        const distance = parseNumber(distanceInput.value);
        const time = parseNumber(timeInput.value);

        if (!Number.isFinite(distance) || !Number.isFinite(time) || distance <= 0 || time <= 0) {
            speedMsDisplay.textContent = '0.00 m/s';
            errorMsg.textContent = 'Lūdzu, ievadi derīgus skaitļus (lielākus par 0)!';
            return;
        }

        errorMsg.textContent = '';

        const speedMs = distance / time;
        speedMsDisplay.textContent = speedMs.toFixed(2) + ' m/s';
    }

    // Notīra laiku un atgriež rezultātu uz 0.00 m/s
    function clearFields() {
        timeInput.value = '';
        speedMsDisplay.textContent = '0.00 m/s';
        errorMsg.textContent = '';
        timeInput.focus();
    }

    calcBtn.addEventListener('click', calculateSpeed);
    clearBtn.addEventListener('click', clearFields);

    // Aprēķina, nospiežot Enter taustiņu
    [distanceInput, timeInput].forEach(input => {
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                calculateSpeed();
            }
        });
    });
});
