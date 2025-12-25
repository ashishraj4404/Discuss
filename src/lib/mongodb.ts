import { MongoClient } from "mongodb";

const uri = `mongodb://localhost:27017/discuss`;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

// 👇 TELL TYPESCRIPT ABOUT THE GLOBAL VARIABLE
declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (!global._mongoClientPromise) {
  client = new MongoClient(uri, options);
  global._mongoClientPromise = client.connect();
}

clientPromise = global._mongoClientPromise;

export default clientPromise;
