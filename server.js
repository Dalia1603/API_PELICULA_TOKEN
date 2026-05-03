import express from 'express'
import fs from 'fs'
import path from 'path'
import peliculasRoutes from './routes/peliculas.routes.js'
import db from './models/db.js'
import './models/pelicula.model.js'
import authRoutes from './routes/auth.routes.js'

const port = 3000

const logger = (req, res, next) => {
    const log = (`${new Date().toLocaleString()} - ${req.method} en ${req.url} \n`);
    const ruta = path.join(import.meta.dirname, 'log.txt');
    fs.writeFileSync(ruta, log, { flag: 'a' });
    next();
};

const validarApiKey = (req, res, next) => {
    const apiKey = req.query.key;
    if (apiKey === '12345') {
        next();
    } else {
        res.status(403).send('Acceso Prohibido: API Key invalida');
    }
};

const app = express()

app.use(express.json())
app.use(logger)
app.use(validarApiKey)
app.use('/auth', authRoutes)
app.use('/peliculas', peliculasRoutes)

await db.sync()

app.listen(port, () => {
    console.log('Servicio iniciado en puerto', port)
})