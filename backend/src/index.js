import express from 'express';

import authRoutes from "./routes/auth.route.js"

const app = express();

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send("Hello");
});

app.listen(5000, () => {
    console.log("Server is running on Port 5000");
})