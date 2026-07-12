function convertTemperature() {

    const temperature = parseFloat(document.getElementById('temperature').value);
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    

    document.getElementById('error').style.display = 'none';
    document.getElementById('resultText').textContent = 'Enter a temperature and click convert';

    if (isNaN(temperature)) {
        showError('Please enter a valid number for temperature');
        return;
    }
 
    if ((fromUnit === 'celsius' && temperature < -273.15) ||
        (fromUnit === 'fahrenheit' && temperature < -459.67) ||
        (fromUnit === 'kelvin' && temperature < 0)) {
        showError('Temperature cannot be below absolute zero');
        return;
    }
    
    let result;
    let resultUnit;
    
    let celsius;
    switch (fromUnit) {
        case 'celsius':
            celsius = temperature;
            break;
        case 'fahrenheit':
            celsius = (temperature - 32) * 5/9;
            break;
        case 'kelvin':
            celsius = temperature - 273.15;
            break;
    }
    
    switch (toUnit) {
        case 'celsius':
            result = celsius;
            resultUnit = '°C';
            break;
        case 'fahrenheit':
            result = (celsius * 9/5) + 32;
            resultUnit = '°F';
            break;
        case 'kelvin':
            result = celsius + 273.15;
            resultUnit = 'K';
            break;
    }
    
    // Round to 2 decimal places
    result = Math.round(result * 100) / 100;
    
    // Display result
    const originalTemp = Math.round(temperature * 100) / 100;
    const fromUnitSymbol = getUnitSymbol(fromUnit);
    const resultText = `${originalTemp} ${fromUnitSymbol} = ${result} ${resultUnit}`;
    document.getElementById('resultText').textContent = resultText;
}

function getUnitSymbol(unit) {
    switch (unit) {
        case 'celsius':
            return '°C';
        case 'fahrenheit':
            return '°F';
        case 'kelvin':
            return 'K';
    }
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    const errorText = document.getElementById('errorText');
    errorText.textContent = message;
    errorDiv.style.display = 'block';
}

// Allow Enter key to trigger conversion
document.getElementById('temperature').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        convertTemperature();
    }
});

// Clear error when user starts typing
document.getElementById('temperature').addEventListener('input', function() {
    document.getElementById('error').style.display = 'none';
});
