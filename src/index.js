'use strict';
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8091;
app.use(express.json());

// K8s health probes
app.get('/actuator/health',       (_, res) => res.json({ status: 'UP' }));
app.get('/actuator/health/live',  (_, res) => res.json({ status: 'UP' }));
app.get('/actuator/health/ready', (_, res) => res.json({ status: 'UP' }));

// Domain routes
app.get('/portfolios', (req, res) => res.json({ status: 'ok', path: '/portfolios' }));
app.post('/portfolios', (req, res) => res.json({ status: 'ok', path: '/portfolios' }));
app.get('/portfolios/:id', (req, res) => res.json({ status: 'ok', path: '/portfolios/:id' }));
app.get('/portfolios/:id/summary', (req, res) => res.json({ status: 'ok', path: '/portfolios/:id/summary' }));
app.get('/portfolios/:id/positions', (req, res) => res.json({ status: 'ok', path: '/portfolios/:id/positions' }));

app.listen(PORT, () => console.log('portfolio-service listening on port ' + PORT));
