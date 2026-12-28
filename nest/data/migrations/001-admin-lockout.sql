-- 001-admin-lockout.sql
--
-- Añade las columnas de bloqueo por intentos fallidos a mod_usuarios_admin.
-- Idempotente: se puede ejecutar varias veces sin error.
-- Se aplica automáticamente al crear una BD nueva y con `npm run db:migrate`.

SET @schema := DATABASE();

SET @has_failed_attempts := (
  SELECT COUNT(*)
  FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = @schema
    AND TABLE_NAME = 'mod_usuarios_admin'
    AND COLUMN_NAME = 'failedLoginAttempts'
);

SET @sql := IF(
  @has_failed_attempts = 0,
  'ALTER TABLE `mod_usuarios_admin` ADD COLUMN `failedLoginAttempts` int(11) NOT NULL DEFAULT 0',
  'DO 0'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @has_locked_until := (
  SELECT COUNT(*)
  FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = @schema
    AND TABLE_NAME = 'mod_usuarios_admin'
    AND COLUMN_NAME = 'lockedUntil'
);

SET @sql := IF(
  @has_locked_until = 0,
  'ALTER TABLE `mod_usuarios_admin` ADD COLUMN `lockedUntil` timestamp NULL DEFAULT NULL',
  'DO 0'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
