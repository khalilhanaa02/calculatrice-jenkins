
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Bienvenue dans la calculatrice API - Version 2.0');
});

app.get('/:operation/:a/:b', (req, res) => {
    const a = Number(req.params.a);
    const b = Number(req.params.b);
    const operation = req.params.operation;

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return res.status(400).json({
            error: 'Invalid numbers'
        });
    }

    let result;

    switch (operation) {
        case 'add':
            result = a + b;
            break;

        case 'subtract':
            result = a - b;
            break;

        case 'multiply':
            result = a * b;
            break;

        case 'divide':
            if (b === 0) {
                return res.status(400).json({
                    error: 'Division by zero'
                });
            }
            result = a / b;
            break;

        default:
            return res.status(404).json({
                error: 'Unknown operation'
            });
    }

    res.json({ result });
});

module.exports = app;
