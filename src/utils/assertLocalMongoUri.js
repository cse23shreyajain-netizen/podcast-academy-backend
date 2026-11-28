const assertLocalMongoUri = (uri) => {
  if (!uri) throw new Error("MONGO_URI is missing");

  let parsed;
  try {
    parsed = new URL(uri);
  } catch {
    throw new Error("MONGO_URI must be a valid local MongoDB URI before seeding");
  }

  const localHosts = ["localhost", "127.0.0.1", "::1", "[::1]"];
  if (parsed.protocol !== "mongodb:" || !localHosts.includes(parsed.hostname.toLowerCase())) {
    throw new Error("Seeding is restricted to a local MongoDB instance");
  }
};

module.exports = assertLocalMongoUri;
