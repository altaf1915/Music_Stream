import mongoose from 'mongoose';

const withDefaultDatabase = (uri) => {
  if (uri.includes('/music')) return uri;
  if (uri.includes('?')) {
    const [base, query] = uri.split('?');
    return `${base.replace(/\/$/, '')}/music?${query}`;
  }
  return `${uri.replace(/\/$/, '')}/music`;
};

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is missing in .env file');
  }

  mongoose.connection.on('connected', () => console.log('Database connected'));
  await mongoose.connect(withDefaultDatabase(mongoUri));
};

export default connectDB;
