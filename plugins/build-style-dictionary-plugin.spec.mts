import { describe, expect, it, vi } from 'vitest';
import { buildStyleDictionaryPlugin } from '@blackbaud/skyux-branding-builder';
import { tokenConfig } from '../src/tokens/token-config.mts';

vi.stubEnv('PACKAGEJSON_VERSION', undefined);

describe('build styles', () => {
  it('should generate the correct base, blackbaud, blackbaud-expressive, and modern styles', async () => {
    const plugin = buildStyleDictionaryPlugin(tokenConfig);
    const emitFileSpy = vi.fn();
    if (typeof plugin.generateBundle === 'function') {
      await (
        plugin.generateBundle as unknown as (this: {
          emitFile: typeof emitFileSpy;
        }) => Promise<void>
      ).call({
        emitFile: emitFileSpy,
      });
    }

    const baseResults = emitFileSpy.mock.calls.find(
      (call) => call[0]?.fileName === 'assets/scss/base.css',
    )?.[0];
    const blackbaudResults = emitFileSpy.mock.calls.find(
      (call) => call[0]?.fileName === 'assets/scss/blackbaud.css',
    )?.[0];

    const blackbaudExpressiveResults = emitFileSpy.mock.calls.find(
      (call) => call[0]?.fileName === 'assets/scss/blackbaud-expressive.css',
    )?.[0];

    expect(baseResults?.source).toMatchSnapshot();
    expect(blackbaudResults?.source).toMatchSnapshot();
    expect(blackbaudExpressiveResults?.source).toMatchSnapshot();
  });

  it('should generate the correct public API styles', async () => {
    const plugin = buildStyleDictionaryPlugin(tokenConfig);
    const emitFileSpy = vi.fn();
    if (typeof plugin.generateBundle === 'function') {
      await (
        plugin.generateBundle as unknown as (this: {
          emitFile: typeof emitFileSpy;
        }) => Promise<void>
      ).call({
        emitFile: emitFileSpy,
      });
    }

    const publicApiResults = emitFileSpy.mock.calls.find(
      (call) => call[0]?.fileName === 'bundles/public-api.css',
    )?.[0];

    expect(publicApiResults?.source).toMatchSnapshot();
  });
});
