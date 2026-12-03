export function parsePolynomial(str) {
    const cleanStr = str.replace(/\s+/g, '');

    let a = 0, b = 0, c = 0;
    let isQuadratic = false;

    // Разбиваем строку на куски: "x^2", "+5x", "-2"
    const terms = cleanStr.match(/[+-]?[^+-]+/g);

    if (terms) {
        for (let term of terms) {
            if (term.includes('x^2')) {
                isQuadratic = true;
                const val = term.replace('x^2', '');
                if (val === '' || val === '+') a = 1;
                else if (val === '-') a = -1;
                else a = parseFloat(val);
            }
            else if (term.includes('x')) {
                // Если у нас уже есть x^2, значит этот x — это "b" (линейный член)
                // Если x^2 нет, значит этот x — это "a" (главный член)
                const val = term.replace('x', '');
                let coeff = 0;
                if (val === '' || val === '+') coeff = 1;
                else if (val === '-') coeff = -1;
                else coeff = parseFloat(val);

                if (isQuadratic) {
                    b = coeff;
                } else {
                    a = coeff; // Для линейной функции "x" - это "a"
                }
            }
            else {
                // Если это просто число
                const val = parseFloat(term);
                // Если это квадратичная функция, число - это свободный член "c"
                // Если линейная, число - это свободный член "b"
                if (isQuadratic) {
                    c = val;
                } else {
                    b = val; // Для линейной функции "2" - это "b"
                }
            }
        }
    }

    return { a, b, c, isQuadratic };
}


export function findIntersections(funcStr) {
    const { a, b, c, isQuadratic } = parsePolynomial(funcStr);
    const points = [];


    let A, B, C;

    if (isQuadratic) {

        A = a - 1;
        B = b;
        C = c;
    } else {

        A = -1;
        B = a;
        C = b;
    }


    if (A === 0) {

        if (B !== 0) {
            const x = -C / B;
            points.push({ x: Math.round(x * 1000) / 1000, y: Math.round(x * x * 1000) / 1000 });
        }
    } else {
        const D = B * B - 4 * A * C;

        if (D > 0) {

            const x1 = (-B + Math.sqrt(D)) / (2 * A);
            const x2 = (-B - Math.sqrt(D)) / (2 * A);
            points.push({ x: Math.round(x1 * 1000) / 1000, y: Math.round(x1 * x1 * 1000) / 1000 });
            points.push({ x: Math.round(x2 * 1000) / 1000, y: Math.round(x2 * x2 * 1000) / 1000 });
        } else if (D === 0) {

            const x = -B / (2 * A);
            points.push({ x: Math.round(x * 1000) / 1000, y: Math.round(x * x * 1000) / 1000 });
        }

    }

    return points;
}
