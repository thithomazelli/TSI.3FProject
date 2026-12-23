import { readFileSync, readdirSync } from 'fs';
import { join, sep } from 'path';

const APP_FOLDER = join(__dirname, '..');
const ALLOWED_FOLDER = join('core', 'data', 'supabase') + sep;

describe('architecture', () => {
  it('imports supabase-js only inside the supabase data folder', () => {
    const offenders = readdirSync(APP_FOLDER, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.ts') && !file.startsWith(ALLOWED_FOLDER))
      .filter((file) => /from '@supabase\//.test(readFileSync(join(APP_FOLDER, file), 'utf8')));
    expect(offenders).toEqual([]);
  });
});
