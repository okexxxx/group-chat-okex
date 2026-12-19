import * as fs from 'fs';

// Funny because it treats a chaotic group chat like a Netflix show you can just quit.
const reply = "This group chat has more plot twists than a Netflix series, and I'm canceling my subscription.";
const target = '/output/entry.txt';
const fallback = './entry.txt';

try {
  fs.writeFileSync(target, reply);
  console.log(`Written to ${target}`);
} catch {
  fs.writeFileSync(fallback, reply);
  console.log(`Written to ${fallback}`);
}
