import bcrypt from 'bcryptjs';

const password = 'admin123';
const saltRounds = 10;

bcrypt.hash(password, saltRounds).then(hash => {
  console.log('Password:', password);
  console.log('Hash:', hash);
  process.exit(0);
}).catch(err => {
  console.error('Error generating hash:', err);
  process.exit(1);
});
