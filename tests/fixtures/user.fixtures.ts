import { UserRoles, IdentificationType } from '../../src/types';

/**
 * Generates a unique numeric string for identifiers
 */
const uniqueNumber = () => {
  return Number(`${Date.now()}${Math.floor(Math.random() * 1000)}`);
};

/**
 * Generates a unique email
 */
const uniqueEmail = (prefix: string) => {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}@test.com`;
};

/**
 * Base factory (internal use)
 */
const baseUserFactory = (role: UserRoles, overrides: Partial<any> = {}) => {
  const unique = uniqueNumber();

  return {
    email: uniqueEmail(role.toLowerCase()),
    password: 'Test1234!',
    firstName: 'Test',
    lastName: 'User',
    role,
    identificationType: IdentificationType.DNI,
    identificationNumber: `${unique}`,
    ...overrides,
  };
};

/**
 * Manager factory
 */
export const managerFactory = (overrides: Partial<any> = {}) => {
  return baseUserFactory(UserRoles.MANAGER, {
    password: 'Manager1234!',
    firstName: 'Manager',
    ...overrides,
  });
};

/**
 * Member factory
 */
export const memberFactory = (overrides: Partial<any> = {}) => {
  return baseUserFactory(UserRoles.MEMBER, {
    password: 'Member1234!',
    firstName: 'Member',
    ...overrides,
  });
};
