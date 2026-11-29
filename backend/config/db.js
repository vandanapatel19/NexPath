import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(`${process.env.MONGODB_URI}/career` || "mongodb://localhost:27017/ai-career-coach");
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    const database = mongoose.connection.db;
    const resumesCollection = database.collection("resumes");
    const collections = await database
      .listCollections({ name: resumesCollection.collectionName }, { nameOnly: true })
      .toArray();

    if (collections.length > 0) {
      const indexes = await resumesCollection.indexes();
      const legacyUniqueUserIndexes = indexes.filter(
        (index) =>
          index.unique &&
          index.key.userId === 1 &&
          Object.keys(index.key).length === 1
      );

      for (const index of legacyUniqueUserIndexes) {
        await resumesCollection.dropIndex(index.name);
        console.log(`Removed legacy unique resume index: ${index.name}`);
      }
    }
  } catch (error) {
    console.error(`MongoDB startup error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
