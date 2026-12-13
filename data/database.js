import { MongoClient } from 'mongodb';

const clusterAddress = process.env.MONGODB_CLUSTER_ADDRESS;
const dbUser = process.env.MONGODB_USERNAME;
const dbPassword = process.env.MONGODB_PASSWORD;
const dbName = process.env.MONGODB_DB_NAME;

const missingConfig = Object.entries({
  MONGODB_CLUSTER_ADDRESS: clusterAddress,
  MONGODB_USERNAME: dbUser,
  MONGODB_PASSWORD: dbPassword,
  MONGODB_DB_NAME: dbName,
}).find(([, value]) => !value);

if (missingConfig) {
  throw new Error(`Missing required environment variable: ${missingConfig[0]}`);
}

const uri = `mongodb+srv://${encodeURIComponent(dbUser)}:${encodeURIComponent(dbPassword)}@${clusterAddress}/?retryWrites=true&w=majority`;
const client = new MongoClient(uri);

console.log('Trying to connect to db');

await client.connect();
await client.db(dbName).command({ ping: 1 });
console.log('Connected successfully to server');

const database = client.db(dbName);

export default database;
