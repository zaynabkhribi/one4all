// Crée le compte admin et des données d'exemple : npm run seed
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const MemberCard = require('./models/MemberCard');
const Event = require('./models/Event');
const Workshop = require('./models/Workshop');
const { createCardNumber } = require('./controllers/authController');

async function seed() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('ADMIN_EMAIL et ADMIN_PASSWORD manquants dans .env');

  await connectDB();

  if (!(await User.findOne({ email: ADMIN_EMAIL.toLowerCase() }))) {
    const admin = await User.create({ name: 'Admin One4All', email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' });
    await MemberCard.create({ user: admin._id, number: createCardNumber() });
    console.log('Compte admin créé');
  }

  if ((await Event.countDocuments()) === 0) {
    const inDays = (n) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);
    const events = await Event.create([
      { title: 'Workshop React', description: 'Composants, hooks et routage en pratique.', type: 'workshop', date: inDays(10), location: 'Salle A12', capacity: 30 },
      { title: 'Bootcamp MERN', description: 'Deux jours pour construire une application complète.', type: 'bootcamp', date: inDays(25), location: 'Amphi 2', capacity: 60 },
      { title: 'Congrès Tech et IA', description: 'Conférences et rencontres entre clubs.', type: 'congres', date: inDays(45), location: 'Polytechnique de Sousse', capacity: 200 },
    ]);
    await Workshop.create([
      { title: 'Découvrir useState et useEffect', speaker: 'Équipe web', startTime: '09:00', room: 'A12', event: events[0]._id },
      { title: 'Consommer une API avec Axios', speaker: 'Équipe web', startTime: '11:00', room: 'A12', event: events[0]._id },
    ]);
    console.log('Événements d’exemple créés');
  }
}

seed()
  .catch((error) => console.error(error.message))
  .finally(() => mongoose.disconnect());