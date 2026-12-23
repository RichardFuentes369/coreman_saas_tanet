import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

const envFile = process.env.ENV_FILE
  ? path.resolve(process.cwd(), process.env.ENV_FILE)
  : path.resolve(process.cwd(), '.env');

if (fs.existsSync(envFile)) {
  dotenv.config({ path: envFile, quiet: true });
}

const required = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable ${name}`);
  return value;
};

let email = process.env.ADMIN_EMAIL;
let password = process.env.ADMIN_PASSWORD;
let generated = false;

if (!email) {
  const rl = createInterface({ input, output });
  email = (await rl.question('Email del administrador: ')).trim();
  if (!password) {
    password = (await rl.question('Contraseña (vacío = generar): ')).trim();
  }
  rl.close();
}

if (!email) throw new Error('Define ADMIN_EMAIL.');

if (!password) {
  password = crypto.randomBytes(18).toString('base64url');
  generated = true;
}

if (password.length < 12) {
  throw new Error('ADMIN_PASSWORD debe tener al menos 12 caracteres.');
}

const hash = await bcrypt.hash(password, 12);
const connection = await mysql.createConnection({
  host: required('DATABASEHOST'),
  port: Number(process.env.DATABASEPORT ?? 3306),
  user: required('DATABASEUSERNAME'),
  password: process.env.DATABASEPASSWORD ?? '',
  database: required('DATABASENAME'),
});

try {
  await connection.execute(
    `INSERT INTO mod_usuarios_admin (firstName, lastName, email, password, isActive)
     VALUES (?, ?, ?, ?, 1)
     ON DUPLICATE KEY UPDATE
       firstName = VALUES(firstName),
       lastName = VALUES(lastName),
       password = VALUES(password),
       isActive = 1`,
    [
      process.env.ADMIN_FIRST_NAME ?? 'Admin',
      process.env.ADMIN_LAST_NAME ?? 'Principal',
      email,
      hash,
    ],
  );

  const [[admin]] = await connection.execute(
    'SELECT id FROM mod_usuarios_admin WHERE email = ? LIMIT 1',
    [email],
  );

  console.log(`Administrador listo: ${email} (id ${admin.id})`);
  if (generated) {
    console.log('Contraseña generada (se muestra una sola vez):');
    console.log(password);
  }
} finally {
  await connection.end();
}
