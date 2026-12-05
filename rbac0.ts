

export interface Role {
    name: string;
    permissions: string[];
}

export interface RBAC0 {
    roles: Role[];
}

export interface LoginUser extends RBAC0 {
    isUnauthorized: boolean;
    unauthorizedError: string;
    unauthorizedMessage: string;
    isLocked: boolean;
    lockedError: string;
    lockedMessage: string;
}