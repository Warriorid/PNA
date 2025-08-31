function toggleTheme() {
    const body = document.getElementById('body-theme');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    const body = document.getElementById('body-theme');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeIcon.textContent = '☀️';
    } else {
        body.classList.remove('dark-theme');
        themeIcon.textContent = '🌙';
    }
}

window.onload = function() {
    loadSavedTheme();
    
    
    document.getElementById('theme-toggle').onclick = toggleTheme;
    let currentValue = '0';
    let storedValue = null;
    let selectedOperation = null;
    let shouldResetInput = false;

    const outputElement = document.getElementById("result");
    const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]');

    function updateDisplay() {
        outputElement.innerHTML = currentValue;
        adjustFontSize();
    }

    function adjustFontSize() {
        const displayWidth = outputElement.offsetWidth;
        const textWidth = outputElement.scrollWidth;
        
        if (textWidth > displayWidth) {
            const scaleFactor = displayWidth / textWidth;
            const newFontSize = Math.max(16, 24 * scaleFactor); 
            outputElement.style.fontSize = newFontSize + 'px';
        } else {
            outputElement.style.fontSize = '24px'; 
        }
    }

    function inputDigit(digit) {
        if (shouldResetInput) {
            currentValue = '0';
            shouldResetInput = false;
        }
        
        if (digit === '.' && currentValue.includes('.')) return;
        if (currentValue === '0' && digit !== '.') {
            currentValue = digit;
        } else {
            currentValue += digit;
        }
        updateDisplay();
    }

    // Функция факториала
    function factorial(n) {
        if (n < 0) return "Ошибка";
        if (n === 0 || n === 1) return 1;
        
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    function handleOperation(op) {
        if (storedValue === null) {
            storedValue = parseFloat(currentValue);
        } else if (!shouldResetInput) {
            calculate();
        }
        
        selectedOperation = op;
        shouldResetInput = true;
    }

    function calculate() {
        if (selectedOperation === null || storedValue === null) return;
        
        const inputValue = parseFloat(currentValue);
        let result;
        
        try {
            switch (selectedOperation) { 
                case '+':
                    result = storedValue + inputValue;
                    break;
                case '-':
                    result = storedValue - inputValue;
                    break;
                case '×':
                    result = storedValue * inputValue;
                    break;
                case '/':
                    if (inputValue === 0) {
                        throw new Error("Деление на ноль");
                    }
                    result = storedValue / inputValue;
                    break;
                default:
                    return;
            }

            outputElement.style.color = 'black';
            
            const hexColor = resultToHexColor(result);
            outputElement.style.color = hexColor;
            
            currentValue = formatNumber(result);
            storedValue = result;
            updateDisplay();
            shouldResetInput = true;

        } catch (error) {
            outputElement.innerHTML = "Ошибка";
            shouldResetInput = true;
        }
    }

    function formatNumber(num) {
        if (Math.abs(num) > 1e12 || (Math.abs(num) < 1e-6 && num !== 0)) {
            return num.toExponential(8).replace(/\.?0+e/, 'e');
        }
        
        return num.toString().replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
    }

    function resetCalculator() {
        currentValue = '0';
        storedValue = null;
        selectedOperation = null;
        shouldResetInput = false;
        outputElement.style.color = 'black';
        outputElement.style.fontSize = '24px';
        updateDisplay();
    }

    function resultToHexColor(number) {
        const clampedValue = Math.max(0, Math.min(number, 0xFFFFFF));
        const hexString = Math.round(clampedValue).toString(16).padStart(6, '0');
        return `#${hexString}`;
    }

    digitButtons.forEach(button => {
        button.onclick = function() {
            inputDigit(button.innerHTML);
        };
    });


    document.getElementById("btn_op_plus").onclick = function() {
        handleOperation('+');
    };
    
    document.getElementById("btn_op_minus").onclick = function() {
        handleOperation('-');
    };
    
    document.getElementById("btn_op_mult").onclick = function() { 
        handleOperation('×');
    };
    
    document.getElementById("btn_op_div").onclick = function() { 
        handleOperation('/');
    };
    
    document.getElementById("btn_op_sign").onclick = function() {
        currentValue = (-parseFloat(currentValue)).toString();
        updateDisplay();
    };
    
    document.getElementById("btn_op_sqrt").onclick = function() {
        const num = parseFloat(currentValue);
        if (num >= 0) {
            currentValue = formatNumber(Math.sqrt(num));
            updateDisplay();
        } else {
            outputElement.innerHTML = "Ошибка";
            resetCalculator();
        }
    };
    
    document.getElementById("btn_op_square").onclick = function() {
        const squared = Math.pow(parseFloat(currentValue), 2);
        currentValue = formatNumber(squared);
        updateDisplay();
    };
    
    // Изменяем функцию с reciprocal на факториал
    document.getElementById("btn_op_reciprocal").onclick = function() {
        const num = parseFloat(currentValue);
        
        // Проверяем, что число целое и в допустимом диапазоне
        if (Number.isInteger(num) && num >= 0 && num <= 170) {
            const factResult = factorial(num);
            currentValue = formatNumber(factResult);
            updateDisplay();
        } else {
            outputElement.innerHTML = "Ошибка";
            shouldResetInput = true;
        }
    };
    
    document.getElementById("btn_op_percent").onclick = function() {
        currentValue = formatNumber(parseFloat(currentValue) / 100);
        updateDisplay();
    };
    
    document.getElementById("btn_op_zeros").onclick = function() {
        if (shouldResetInput) {
            currentValue = '0';
            shouldResetInput = false;
        }
        if (currentValue != '0') {
            currentValue += '000';
            updateDisplay();
        }
    };
    
    document.getElementById("btn_op_backspace").onclick = function() {
        if (currentValue.length === 1) {
            currentValue = '0';
        } else {
            currentValue = currentValue.slice(0, -1);
        }
        updateDisplay();
    };
    
    document.getElementById("btn_op_clear").onclick = resetCalculator;
    
    document.getElementById("btn_op_equal").onclick = function() {
        if (selectedOperation && storedValue !== null) {
            calculate();
        }
    };

    window.addEventListener('resize', adjustFontSize);
};