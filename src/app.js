const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

console.log('Starting app...');
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connexion à la base de données
console.log('Calling connectDB...');
connectDB();

// Fichiers de routes
const userRoutes = require('./routes/userRoutes');
const groupRoutes = require('./routes/groupRoutes');
const eventRoutes = require('./routes/eventRoutes');
const threadRoutes = require('./routes/threadRoutes');
const shoppingRoutes = require('./routes/shoppingRoutes');
const carpoolRoutes = require('./routes/carpoolRoutes');
const albumRoutes = require('./routes/albumRoutes');
const pollRoutes = require('./routes/pollRoutes');
const ticketRoutes = require('./routes/ticketRoutes');

// Montage des routeurs
app.use('/api/users', userRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/threads', threadRoutes);
app.use('/api/shopping', shoppingRoutes);
app.use('/api/carpools', carpoolRoutes);
app.use('/api/albums', albumRoutes);
app.use('/api/polls', pollRoutes);
app.use('/api/tickets', ticketRoutes);

// Route par défaut
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
console.log('Attempting to listen on port:', PORT);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
