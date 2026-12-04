import type { AngleMode } from '../types';

// Safe factorial helper
const factorial = (n: number): number => {
    if (n < 0 || n % 1 !== 0) {
        throw new Error("Invalid factorial: non-negative integer required");
    }
    if (n > 170) {
        throw new Error("Factorial overflow (max 170)");
    }
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};
(window as any).factorial = factorial;

// Helper to convert degrees to radians for trig functions
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const toDegrees = (radians: number) => (radians * 180) / Math.PI;

// Global active angle mode for calculations ('DEG' default)
let currentAngleMode: AngleMode = 'DEG';
export const setCalculatorAngleMode = (mode: AngleMode) => {
    currentAngleMode = mode;
};

// Expose trig functions that respect currentAngleMode (DEG or RAD)
(window as any).sin = (angle: number) => {
    if (currentAngleMode === 'DEG') {
        const normalized = ((angle % 360) + 360) % 360;
        if (normalized === 0 || normalized === 180) return 0;
        if (normalized === 90) return 1;
        if (normalized === 270) return -1;
    }
    const rad = currentAngleMode === 'DEG' ? toRadians(angle) : angle;
    return Math.sin(rad);
};
(window as any).cos = (angle: number) => {
    if (currentAngleMode === 'DEG') {
        const normalized = ((angle % 360) + 360) % 360;
        if (normalized === 90 || normalized === 270) return 0;
        if (normalized === 0) return 1;
        if (normalized === 180) return -1;
    }
    const rad = currentAngleMode === 'DEG' ? toRadians(angle) : angle;
    return Math.cos(rad);
};
(window as any).tan = (angle: number) => {
    if (currentAngleMode === 'DEG') {
        const normalized = ((angle % 180) + 180) % 180;
        if (normalized === 0) return 0;
        if (normalized === 45) return 1;
        if (normalized === 135) return -1;
    }
    const rad = currentAngleMode === 'DEG' ? toRadians(angle) : angle;
    const cosVal = Math.cos(rad);
    if (Math.abs(cosVal) < 1e-12) {
        throw new Error("Tangent undefined (division by zero)");
    }
    return Math.tan(rad);
};

(window as any).asin = (val: number) => {
    if (val < -1 || val > 1) {
        throw new Error("Input must be between -1 and 1");
    }
    const rad = Math.asin(val);
    if (currentAngleMode === 'DEG') {
        if (val === 0) return 0;
        if (val === 0.5) return 30;
        if (val === -0.5) return -30;
        if (val === 1) return 90;
        if (val === -1) return -90;
        return toDegrees(rad);
    }
    return rad;
};

(window as any).acos = (val: number) => {
    if (val < -1 || val > 1) {
        throw new Error("Input must be between -1 and 1");
    }
    const rad = Math.acos(val);
    if (currentAngleMode === 'DEG') {
        if (val === 1) return 0;
        if (val === 0.5) return 60;
        if (val === 0) return 90;
        if (val === -0.5) return 120;
        if (val === -1) return 180;
        return toDegrees(rad);
    }
    return rad;
};

(window as any).atan = (val: number) => {
    const rad = Math.atan(val);
    if (currentAngleMode === 'DEG') {
        if (val === 0) return 0;
        if (val === 1) return 45;
        if (val === -1) return -45;
        return toDegrees(rad);
    }
    return rad;
};

// Safe square root
const safeSqrt = (x: number): number => {
    if (x < 0) {
        throw new Error("Cannot calculate square root of negative");
    }
    return Math.sqrt(x);
};
(window as any).safeSqrt = safeSqrt;

// Safe natural and base-10 logarithms
const safeLn = (x: number): number => {
    if (x <= 0) {
        throw new Error("Logarithm undefined for ≤ 0");
    }
    return Math.log(x);
};
(window as any).safeLn = safeLn;

const safeLog = (x: number): number => {
    if (x <= 0) {
        throw new Error("Logarithm undefined for ≤ 0");
    }
    return Math.log10(x);
};
(window as any).safeLog = safeLog;

// Safe division function
const safeDiv = (a: number, b: number): number => {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
};
(window as any).safeDiv = safeDiv;

const nthRoot = (x: number, y: number): number => {
    if (y === 0) {
        throw new Error("Cannot divide by zero (root degree 0)");
    }
    if (x < 0 && y % 2 === 0) {
        throw new Error("Cannot calculate even root of negative");
    }
    if (x < 0) {
        return -Math.pow(Math.abs(x), 1 / y);
    }
    return Math.pow(x, 1 / y);
};
(window as any).nthRoot = nthRoot;
(window as any).y_nthRoot = (y: number) => (x: number) => nthRoot(x, y);

export const evaluateExpression = (expr: string, angleMode?: AngleMode): string => {
    if (!expr) return '';
    const previousMode = currentAngleMode;
    if (angleMode) {
        currentAngleMode = angleMode;
    }
    try {
        // 1. Sanitize and replace custom notations
        let sanitizedExpr = expr
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/\^/g, '**')
            .replace(/√\(/g, 'safeSqrt(')
            .replace(/ln\(/g, 'safeLn(')
            .replace(/log\(/g, 'safeLog(')
            .replace(/exp\(/g, 'Math.exp(')
            .replace(/(\d+\.?\d*)!/g, 'factorial($1)')
            .replace(/(\d+\.?\d*)%/g, '($1/100)');

        // Check for direct division by literal zero: e.g. /0 or /0.0
        if (/\/0(?![0-9.])/g.test(sanitizedExpr) || /\/\(0\)/g.test(sanitizedExpr)) {
            return "Cannot divide by zero";
        }

        // Custom parser for y√x (y_yroot_(x)) infix notation
        const tag = '_yroot_(';
        while (sanitizedExpr.includes(tag)) {
            const tagIndex = sanitizedExpr.indexOf(tag);
            
            // Find Y operand (before the tag)
            const yOperandEndIndex = tagIndex;
            let yOperandStartIndex = -1;

            const charBeforeTag = sanitizedExpr[yOperandEndIndex - 1];

            if (charBeforeTag === ')') {
                let balance = 1;
                yOperandStartIndex = yOperandEndIndex - 2;
                while (yOperandStartIndex >= 0) {
                    const char = sanitizedExpr[yOperandStartIndex];
                    if (char === ')') balance++;
                    else if (char === '(') balance--;
                    if (balance === 0) break;
                    yOperandStartIndex--;
                }
                if (yOperandStartIndex < 0) return 'Error: Mismatched parentheses';
            } else {
                let tempIndex = yOperandEndIndex - 1;
                while (tempIndex >= 0) {
                    const char = sanitizedExpr[tempIndex];
                    if (!/[a-zA-Z0-9\._]/.test(char)) {
                        break;
                    }
                    tempIndex--;
                }
                yOperandStartIndex = tempIndex + 1;
            }

            if (yOperandStartIndex < 0) return 'Error: Invalid root';

            const prefix = sanitizedExpr.substring(0, yOperandStartIndex);
            const yOperand = sanitizedExpr.substring(yOperandStartIndex, yOperandEndIndex);
            
            // Find X operand (content inside parentheses)
            const xOperandStartIndex = tagIndex + tag.length;
            let balance = 1;
            let xOperandEndIndex = -1;

            for (let i = xOperandStartIndex; i < sanitizedExpr.length; i++) {
                if (sanitizedExpr[i] === '(') balance++;
                if (sanitizedExpr[i] === ')') balance--;
                if (balance === 0) {
                    xOperandEndIndex = i;
                    break;
                }
            }

            let xOperand, suffix;
            if (xOperandEndIndex === -1) {
                xOperand = sanitizedExpr.substring(xOperandStartIndex);
                suffix = '';
            } else {
                xOperand = sanitizedExpr.substring(xOperandStartIndex, xOperandEndIndex);
                suffix = sanitizedExpr.substring(xOperandEndIndex + 1);
            }
            
            sanitizedExpr = `${prefix}y_nthRoot(${yOperand})(${xOperand})${suffix}`;
        }

        // 2. Validate function calls
        const forbidden = /[a-zA-Z_][a-zA-Z0-9_.]*[ \t]*\(/g;
        const allowedFunctions = [
            'Math.',
            'factorial(',
            'sin(',
            'cos(',
            'tan(',
            'asin(',
            'acos(',
            'atan(',
            'safeSqrt(',
            'safeLn(',
            'safeLog(',
            'safeDiv(',
            'nthRoot(',
            'y_nthRoot('
        ];
        let match;
        while ((match = forbidden.exec(sanitizedExpr)) !== null) {
            const func = match[0];
            if (!allowedFunctions.some(allowed => func.startsWith(allowed))) {
                console.error(`Forbidden function call: ${func}`);
                return 'Invalid expression';
            }
        }

        // 3. Evaluate expression safely
        const result = new Function('return ' + sanitizedExpr)();

        // 4. Handle non-finite results (Rule 10, Rule 11)
        if (typeof result !== 'number' || isNaN(result)) {
            if (sanitizedExpr.includes('/')) {
                return 'Cannot divide by zero';
            }
            return 'Undefined';
        }

        if (!isFinite(result)) {
            if (sanitizedExpr.includes('/')) {
                return 'Cannot divide by zero';
            }
            return 'Overflow';
        }

        // 5. Format result: limit to 15 digits precision (Rule 11)
        return String(Number(result.toPrecision(15)));

    } catch (error: any) {
        if (error && error.message) {
            return error.message;
        }
        return 'Calculation Error';
    } finally {
        if (angleMode) {
            currentAngleMode = previousMode;
        }
    }
};

/**
 * Returns a faint calculation preview if the expression is valid, complete, and contains an operation.
 * Returns empty string if incomplete, invalid, or an error would occur. Never returns error messages.
 */
export const getExpressionPreview = (expr: string, angleMode?: AngleMode): string => {
    if (!expr) return '';
    const trimmed = expr.trim();
    if (trimmed.length === 0) return '';

    // If it's just a single number (optional negative or decimal), no need to preview
    if (/^-?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
        return '';
    }

    // Must not end with an operator, open parenthesis, decimal point, or root prefix
    const lastChar = trimmed[trimmed.length - 1];
    if (['+', '-', '*', '/', '^', '(', '.'].includes(lastChar)) {
        return '';
    }
    if (trimmed.endsWith('_yroot_(')) {
        return '';
    }

    // Check balanced parentheses
    const openParens = (trimmed.match(/\(/g) || []).length;
    const closeParens = (trimmed.match(/\)/g) || []).length;
    if (openParens !== closeParens) {
        return '';
    }

    try {
        const evalResult = evaluateExpression(trimmed, angleMode);
        if (!evalResult) return '';

        // Check if evalResult is an error
        const isError =
            evalResult.startsWith('Cannot') ||
            evalResult.startsWith('Invalid') ||
            evalResult.startsWith('Input') ||
            evalResult.startsWith('Logarithm') ||
            evalResult.startsWith('Tangent') ||
            evalResult.startsWith('Factorial') ||
            evalResult.startsWith('Error') ||
            evalResult.startsWith('Calculation') ||
            evalResult === 'Overflow' ||
            evalResult === 'Undefined';

        if (isError) {
            return '';
        }

        // Must be a valid numeric string result
        if (isNaN(Number(evalResult))) {
            return '';
        }

        return evalResult;
    } catch {
        return '';
    }
};