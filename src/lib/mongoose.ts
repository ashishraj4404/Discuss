import mongoose from "mongoose";

const connectDb = async () => {
  // console.log("DB Connected")
  try {
    // const conn = await mongoose.connect(`mongodb://localhost:27017/chai`, {
    //   useNewUrlParser: true,
    // });
    const conn = await mongoose.connect(`mongodb://localhost:27017/discuss`);
    // console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.log(error);
  }
}
export default connectDb;