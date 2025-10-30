const env = [
  "DB_NAME",
  "JWT_SECRET",
  "PORT",
  "MONGO_DB_URI_DEV"
];

const validateEnv = () => {
  env.forEach((e) => {
    if (!process.env[e]) {
      throw new Error(`${e} is missing for the env file`);
    }
  });
};

export default validateEnv;
