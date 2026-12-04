/**
 * Calculator Error Prevention and Button Validation Service
 *
 * Rules:
 * 1. No double operators (++, **, //, ×÷). A new operator replaces the last one.
 * 2. No operator at the start, except "-". Disable +, ×, ÷, x^y, %, x! when expression is empty or "0".
 * 3. Only one decimal point per number. Disable "." if the current number already has one.
 * 4. No leading zeros (007). Typing a digit after a lone "0" replaces it.
 * 5. Disable ")" if there is no unmatched "(", or if the last character is an operator or "(".
 * 6. Disable operators (except "-") right after "(".
 * 7. Disable x! and % unless the last character is a number or ")".
 * 8. Auto-insert × for implicit multiplication (e.g. 2( , 2π, )(, 3sin).
 * 9. Disable "=" if the expression is empty, ends with an operator, or has unmatched parentheses.
 * 10. Handle math errors without crashing. Show a short message and clear on next button press.
 * 11. Limit numbers to 15 digits and handle Infinity/NaN.
 * 12. After pressing "=", typing a number starts new calculation; typing operator continues from result.
 * 13. Disable MR/MC when memory is empty, and M+/M- when display shows an error or is empty.
 * 14. Disable backspace when display is empty or "0".
 */

export const getDisabledButtons = (
    expression: string,
    memory: number = 0,
    isError: boolean = false,
    result: string = '',
    justCalculated: boolean = false
): Set<string> => {
    const disabled = new Set<string>();

    // Rule 13: Disable MR/MC when memory is empty
    if (memory === 0) {
        disabled.add('MC');
        disabled.add('MR');
    }

    // Rule 13: Disable M+/M- when display shows an error or is empty
    const displayEmpty = !expression && !result;
    if (isError || displayEmpty) {
        disabled.add('M+');
        disabled.add('M-');
    }

    // Rule 14: Disable backspace (C) when display is empty or "0"
    if ((!expression || expression === '0') && !result) {
        disabled.add('C');
    }

    // When an error is actively displayed, disable "="
    if (isError) {
        disabled.add('=');
        return disabled;
    }

    const trimmed = expression.trim();
    const len = trimmed.length;
    const isEmpty = len === 0;
    const isZero = trimmed === '0';
    const lastChar = len > 0 ? trimmed[len - 1] : '';

    // Count parentheses
    const openParens = (trimmed.match(/\(/g) || []).length;
    const closeParens = (trimmed.match(/\)/g) || []).length;
    const unmatchedParens = openParens - closeParens;

    const isOperator = (ch: string) => ['+', '-', '*', '/', '^'].includes(ch);
    const isLastOperator = isOperator(lastChar);
    const isLastOpenParen = lastChar === '(';
    const isLastCloseParen = lastChar === ')';
    const isLastDot = lastChar === '.';
    const isLastDigit = /[0-9]/.test(lastChar);
    const isLastConstant = lastChar === 'π' || lastChar === 'e';

    // Current number segment (digits and optional dot at end of expression)
    const currentNumMatch = trimmed.match(/([0-9.]+)$/);
    const currentNumber = currentNumMatch ? currentNumMatch[1] : '';
    const hasDecimal = currentNumber.includes('.');
    const digitCount = (currentNumber.replace(/\./g, '')).length;

    // Rule 2: No operator at start except "-".
    // Disable +, ×, ÷, x^y, %, x!, y√x when expression is empty or "0"
    if (isEmpty || isZero) {
        disabled.add('+');
        disabled.add('*');
        disabled.add('/');
        disabled.add('^');
        disabled.add('%');
        disabled.add('!');
        disabled.add('_yroot_(');
    }

    // Rule 3: Only one decimal point per number. Disable "." if current number already has one
    if (hasDecimal || isLastCloseParen || isLastConstant || lastChar === '%' || lastChar === '!') {
        disabled.add('.');
    }

    // Rule 4: No leading zeros (007).
    // If the current number is a lone "0", disable "0" to prevent "00"
    if (currentNumber === '0') {
        disabled.add('0');
    }

    // Rule 5: Disable ")" if no unmatched "(", or if last character is an operator or "("
    if (unmatchedParens <= 0 || isLastOperator || isLastOpenParen || isLastDot || isEmpty) {
        disabled.add(')');
    }

    // Rule 6: Disable operators (except "-") right after "("
    if (isLastOpenParen) {
        disabled.add('+');
        disabled.add('*');
        disabled.add('/');
        disabled.add('^');
        disabled.add('%');
        disabled.add('!');
        disabled.add('_yroot_(');
    }

    // Rule 7: Disable x! and % unless the last character is a number or ")"
    if (!isLastDigit && !isLastConstant && !isLastCloseParen) {
        disabled.add('!');
        disabled.add('%');
    }

    // Rule 9: Disable "=" if expression is empty, ends with an operator, or has unmatched parentheses
    if (
        isEmpty ||
        isLastOperator ||
        isLastOpenParen ||
        isLastDot ||
        unmatchedParens !== 0 ||
        trimmed.endsWith('_yroot_(')
    ) {
        disabled.add('=');
    }

    // Rule 11: Limit numbers to 15 digits
    if (digitCount >= 15) {
        for (let d = 0; d <= 9; d++) {
            disabled.add(d.toString());
        }
    }

    // If last character is a lone decimal point (e.g. "5."), disable functions or operators until digit is provided
    if (isLastDot) {
        disabled.add('+');
        disabled.add('-');
        disabled.add('*');
        disabled.add('/');
        disabled.add('^');
        disabled.add('!');
        disabled.add('%');
        disabled.add(')');
        disabled.add('_yroot_(');
        disabled.add('sin(');
        disabled.add('cos(');
        disabled.add('tan(');
        disabled.add('ln(');
        disabled.add('log(');
        disabled.add('asin(');
        disabled.add('acos(');
        disabled.add('atan(');
        disabled.add('√(');
        disabled.add('π');
        disabled.add('e');
        disabled.add('(');
    }

    // y√x requires a preceding valid operand (number or closing parenthesis)
    if (isEmpty || isZero || isLastOperator || isLastOpenParen || isLastDot) {
        disabled.add('_yroot_(');
    }

    return disabled;
};
