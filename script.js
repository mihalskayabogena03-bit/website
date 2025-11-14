const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let current = "";
let operator = "";
let previous = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        // Очистка
        if (value === "AC") {
            current = "";
            previous = "";
            operator = "";
            display.value = "";
            return;
        }

        // Плюс/минус
        if (value === "±") {
            current = String(-parseFloat(current || 0));
            display.value = current;
            return;
        }

        // Нажали на оператор
        if (["+", "-", "*", "/"].includes(value)) {
            if (current === "") return;
            operator = value;
            previous = current;
            current = "";
            return;
        }

        // Равно
        if (value === "=") {
            if (previous === "" || current === "" || operator === "") return;

            const a = parseFloat(previous);
            const b = parseFloat(current);

            let result = 0;
            switch (operator) {
                case "+": result = a + b; break;
                case "-": result = a - b; break;
                case "*": result = a * b; break;
                case "/": result = b !== 0 ? a / b : "Ошибка"; break;
            }

            display.value = result;
            current = String(result);
            previous = "";
            operator = "";
            return;
        }

        // Числа и точка
        if (value === "." && current.includes(".")) return;

        current += value;
        display.value = current;
    });
});