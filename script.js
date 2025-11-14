document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button');
    let currentInput = '';
    let operator = null;
    let firstOperand = null;
    let waitingForSecondOperand = false;

    // Función principal para manejar los clics de los botones
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.textContent;

            if (button.classList.contains('number')) {
                inputNumber(value);
            } else if (button.classList.contains('operator')) {
                handleOperator(value);
            } else if (button.classList.contains('equals')) {
                calculate();
            } else if (button.classList.contains('clear')) {
                clearDisplay(button.id);
            }
            
            updateDisplay();
        });
    });

    // 1. Manejo de entrada de números y coma
    function inputNumber(value) {
        
        if (value === ',') {
            if (!currentInput.includes(',')) {
                currentInput += value;
            }
            return;
        }

        
        if (waitingForSecondOperand === true) {
            currentInput = value;
            waitingForSecondOperand = false;
        } else {
            
            currentInput = currentInput === '0' ? value : currentInput + value;
        }
    }

    // 2. Manejo de operadores (+, -, ×, ÷)
    function handleOperator(nextOperator) {
        const inputValue = parseFloat(currentInput.replace(',', '.')); 

        if (operator && waitingForSecondOperand) {
            operator = nextOperator; 
            return;
        }

        if (firstOperand === null) {
            firstOperand = inputValue;
        } else if (operator) {
            const result = performCalculation[operator](firstOperand, inputValue);
            currentInput = String(result).replace('.', ',');
            firstOperand = result;
        }

        waitingForSecondOperand = true;
        operator = nextOperator;
    }

    // 3. Objeto con las funciones de cálculo
    const performCalculation = {
        '+': (a, b) => a + b,
        '-': (a, b) => a - b,
        '×': (a, b) => a * b,
        '÷': (a, b) => a / b,
        '%': (a, b) => a * (b / 100) 
    };

    // 4. Cálculo final (=)
    function calculate() {
        if (!operator || waitingForSecondOperand) return;

        const secondOperand = parseFloat(currentInput.replace(',', '.'));
        const result = performCalculation[operator](firstOperand, secondOperand);
        
        currentInput = String(result).replace('.', ',');
        operator = null;
        firstOperand = null;
        waitingForSecondOperand = true; 
    }

    
    function clearDisplay(id) {
        if (id === 'c') {
            currentInput = '0';
            firstOperand = null;
            operator = null;
            waitingForSecondOperand = false;
        } else if (id === 'ce') {
            currentInput = '0'; 
        }
    }

    
    function updateDisplay() {
        display.value = currentInput;
    }
});