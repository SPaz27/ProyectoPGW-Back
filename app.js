// .\app.js
import express from 'express'
import bodyParser from 'body-parser';
import cors from 'cors';

import categoriaRoutes from './src/routes/categoria.routes.js'

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use('/api/categorias', categoriaRoutes);

app.get('/', (req, resp) => {
  return resp.json({ message: "HEALTHY", code: 200 })
})

export default app;