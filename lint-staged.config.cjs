module.exports = {
  '*.ts': (filenames) => [
    `eslint --fix --max-warnings=0 ${filenames.join(' ')}`,
    'tsc --noEmit --project tsconfig.dev.json',
  ],
  '*.{js,cjs,mjs}': ['eslint --fix --max-warnings=0 --no-warn-ignored'],
  '*.{json,md,yml,yaml}': ['prettier --write'],
};
