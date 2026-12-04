
import { evaluateExpression } from './calculatorService';
import type { AngleMode } from '../types';

interface DataPoint {
    x: number;
    [key: string]: number | null;
}

export const generateGraphData = (
    funcStrings: string[],
    xMin: number,
    xMax: number,
    steps: number,
    angleMode: AngleMode = 'DEG'
): DataPoint[] => {
    const data: DataPoint[] = [];
    const stepSize = (xMax - xMin) / steps;

    for (let i = 0; i <= steps; i++) {
        const x = xMin + i * stepSize;
        const dataPoint: DataPoint = { x };

        funcStrings.forEach((funcStr, index) => {
            if (funcStr.trim() === '') {
                dataPoint[`y${index}`] = null;
                return;
            }
            // Replace 'x' with its numeric value, ensuring it handles negative numbers correctly.
            const exprWithX = funcStr.replace(/x/g, `(${x})`);
            
            const yStr = evaluateExpression(exprWithX, angleMode);
            const y = yStr === 'Error' || yStr === '' || isNaN(parseFloat(yStr)) ? null : parseFloat(yStr);

            dataPoint[`y${index}`] = y;
        });
        
        data.push(dataPoint);
    }
    return data;
};
