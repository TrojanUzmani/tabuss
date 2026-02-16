import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const run = (command, args, cwd = process.cwd()) => {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
};

run('npm', ['run', 'build']);

if (!existsSync(join(process.cwd(), 'android'))) {
  console.log('Android projesi bulunamadı. İlk kurulum yapılıyor...');
  run('npx', ['cap', 'add', 'android']);
}

run('npx', ['cap', 'sync', 'android']);

const androidDir = join(process.cwd(), 'android');
const gradleCommand = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
run(gradleCommand, ['assembleDebug'], androidDir);

console.log('\n✅ APK üretildi: android/app/build/outputs/apk/debug/app-debug.apk');
