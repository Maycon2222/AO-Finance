import { app } from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`Finora API running on http://localhost:${env.port}`);
});
