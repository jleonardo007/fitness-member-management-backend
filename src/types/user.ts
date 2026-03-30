export enum IdentificationType {
  DNI = 'dni',
  PASSPORT = 'passport',
  TAX_ID = 'taxId',
}

export enum SessionRevokeReason {
  LOGOUT = 'logout',
  SECURITY = 'security',
  TIMEOUT = 'timeout',
  SUSPICIOUS = 'suspicious',
  EXPIRED = 'expired',
  INVALID = 'invalid_token',
}

export enum UserRoles {
  ADMIN = 'admin',
  MANAGER = 'manager',
  MEMBER = 'member',
}
