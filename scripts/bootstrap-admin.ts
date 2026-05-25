import { bootstrapConfiguredAdmin } from "../src/lib/auth";

bootstrapConfiguredAdmin()
  .then((user) => {
    console.log(`Bootstrapped admin profile for ${user.email}.`);
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
