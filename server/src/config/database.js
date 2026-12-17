import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("A variável MONGODB_URI não está configurada.");
  }

  await mongoose.connect(uri);
  console.log("Ligação ao MongoDB estabelecida.");
}
