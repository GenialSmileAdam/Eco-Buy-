const mongoose = require("mongoose");

const normalizeMongoUri = (mongoUri) => {
  if (!mongoUri.startsWith("mongodb+srv://")) return mongoUri;

  const scheme = "mongodb+srv://";
  const withoutScheme = mongoUri.slice(scheme.length);
  const slashIndex = withoutScheme.search(/[/?#]/);
  const authority =
    slashIndex === -1 ? withoutScheme : withoutScheme.slice(0, slashIndex);
  const rest = slashIndex === -1 ? "" : withoutScheme.slice(slashIndex);
  const authSeparator = authority.lastIndexOf("@");
  const authPart =
    authSeparator === -1 ? "" : authority.slice(0, authSeparator + 1);
  const hostPart =
    authSeparator === -1 ? authority : authority.slice(authSeparator + 1);
  const normalizedHost = hostPart.replace(/:\d+$/, "");

  if (normalizedHost !== hostPart) {
    console.warn(
      "Removed port number from mongodb+srv URI. Atlas SRV connection strings should not include ports."
    );
  }

  return `${scheme}${authPart}${normalizedHost}${rest}`;
};

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing from the environment");
  }

  const connection = await mongoose.connect(normalizeMongoUri(mongoUri));
  console.log(`MongoDB connected: ${connection.connection.host}`);
};

module.exports = connectDB;
