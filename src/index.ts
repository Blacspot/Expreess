
import express from 'express';
import { getPool } from './db/config.js'
import todoRoutes from './router/todo.routes.js';
import dotenv from 'dotenv';
    
const app = express();

app.use(express.json());


dotenv.config();

const PORT = process.env.PORT || 8081;

app.get('/', (req, res) => {
  res.send('Hello , server is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

todoRoutes(app);


getPool()
    .then(() => console.log("Database connected"))
    .catch((err: any) => console.log("Database connection failed: ", err));
