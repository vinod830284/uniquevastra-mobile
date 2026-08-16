# Node.js & Environment Setup

## Node.js Engine Compatibility

### Current Configuration Workaround
- **Issue**: The current environment runs Node.js `v25.2.1` (an odd-numbered release). React Native `0.87.0` requires an active LTS Node version (`^22.13.0 || ^24.3.0 || >= 26.0.0`), causing standard `yarn install` commands to fail due to engine restrictions.
- **Workaround**: We have added `ignore-engines true` in `.yarnrc` (or passing `--ignore-engines` during `yarn install`) to allow dependency installation on Node `25.x`.

### Future Node.js Upgrade Plan
When upgrading Node.js to an official supported LTS version (such as Node 22 or Node 24):
1. Switch to the target Node LTS version:
   ```bash
   nvm install 22
   nvm use 22
   ```
2. Remove `ignore-engines true` from [.yarnrc](file:///Users/vinodkumar/Desktop/uniquevastra/uniquevastra/.yarnrc) or delete `.yarnrc`.
3. Run `yarn install` normally to ensure strict engine validation.
