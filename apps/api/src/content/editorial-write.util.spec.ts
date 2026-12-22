import { isEditorialWriteEnabled } from './editorial-write.util';

describe('isEditorialWriteEnabled', () => {
  it('allows write outside production', () => {
    expect(isEditorialWriteEnabled({ NODE_ENV: 'development' })).toBe(true);
    expect(isEditorialWriteEnabled({ NODE_ENV: 'test' })).toBe(true);
    expect(isEditorialWriteEnabled({})).toBe(true);
  });

  it('blocks write in production without flag', () => {
    expect(isEditorialWriteEnabled({ NODE_ENV: 'production' })).toBe(false);
    expect(isEditorialWriteEnabled({ NODE_ENV: 'production', ADMIN_WRITE_ENABLED: 'false' })).toBe(
      false,
    );
  });

  it('allows write in production when ADMIN_WRITE_ENABLED is true', () => {
    expect(
      isEditorialWriteEnabled({ NODE_ENV: 'production', ADMIN_WRITE_ENABLED: 'true' }),
    ).toBe(true);
  });
});