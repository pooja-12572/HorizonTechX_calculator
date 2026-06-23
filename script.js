class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.historyText = document.getElementById('history-text');
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.shouldResetDisplay = false;
        this.history = '0';
        this.init();
    }

    init() {
        this.attachEventListeners();
        this.setupKeyboardSupport();
    }

    attachEventListeners() {
        // Number buttons
        document.querySelectorAll('.btn-number').forEach(btn => {
            btn.addEventListener('click', () => this.handleNumber(btn.dataset.number));
        });

        // Operator buttons
        document.querySelectorAll('.btn-operator').forEach(btn => {
            btn.addEventListener('click', () => this.handleOperator(btn.dataset.operator));
        });

        // Equals button
        document.getElementById('equals').addEventListener('click', () => this.calculate());

        // Clear button
        document.getElementById('clear').addEventListener('click', () => this.clear());

        // Delete button
        document.getElementById('delete').addEventListener('click', () => this.deleteLastChar());
    }

    setupKeyboardSupport() {
        document.addEventListener('keydown', (e) => {
            // Numbers
            if (e.key >= '0' && e.key <= '9') {
                this.handleNumber(e.key);
            }
            // Decimal point
            else if (e.key === '.') {
                e.preventDefault();
                this.handleNumber('.');
            }
            // Operators
            else if (e.key === '+') {
                e.preventDefault();
                this.handleOperator('+');
            }
            else if (e.key === '-') {
                e.preventDefault();
                this.handleOperator('-');
            }
            else if (e.key === '*') {
                e.preventDefault();
                this.handleOperator('*');
            }
            else if (e.key === '/' || e.key === 'Divide') {
                e.preventDefault();
                this.handleOperator('/');
            }
            // Enter or Equals
            else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                this.calculate();
            }
            // Backspace
            else if (e.key === 'Backspace') {
                e.preventDefault();
                this.deleteLastChar();
            }
            // Escape for Clear
            else if (e.key === 'Escape') {
                e.preventDefault();
                this.clear();
            }
        });
    }

    handleNumber(num) {
        if (this.shouldResetDisplay) {
            this.currentValue = num === '.' ? '0.' : num;
            this.shouldResetDisplay = false;
        } else {
            // Prevent multiple decimal points
            if (num === '.' && this.currentValue.includes('.')) {
                return;
            }
            // Replace leading zero
            if (this.currentValue === '0' && num !== '.') {
                this.currentValue = num;
            } else {
                this.currentValue += num;
            }
        }
        this.updateDisplay();
    }

    handleOperator(op) {
        if (this.operation !== null && !this.shouldResetDisplay) {
            this.calculate();
        }
        this.previousValue = this.currentValue;
        this.operation = op;
        this.history = `${this.previousValue} ${this.getOperatorSymbol(op)}`;
        this.updateHistory();
        this.shouldResetDisplay = true;
    }

    calculate() {
        if (this.operation === null || this.shouldResetDisplay) {
            return;
        }

        let result;
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.currentValue = 'Error: Div by 0';
                    this.updateDisplay();
                    setTimeout(() => this.clear(), 2000);
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;

        this.history = `${prev} ${this.getOperatorSymbol(this.operation)} ${current} = ${result}`;
        this.updateHistory();
        this.currentValue = result.toString();
        this.operation = null;
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    deleteLastChar() {
        if (this.shouldResetDisplay) return;

        if (this.currentValue.length === 1) {
            this.currentValue = '0';
        } else {
            this.currentValue = this.currentValue.slice(0, -1);
        }
        this.updateDisplay();
    }

    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.shouldResetDisplay = false;
        this.history = '0';
        this.updateDisplay();
        this.updateHistory();
    }

    getOperatorSymbol(op) {
        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };
        return symbols[op] || op;
    }

    updateDisplay() {
        this.display.value = this.currentValue;
    }

    updateHistory() {
        this.historyText.textContent = this.history;
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});