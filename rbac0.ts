

export interface Role {
    name: string;
    permissions: string[];
}

export interface RBAC0 {
    roles: Role[];
}

export interface LoginUser extends RBAC0 {
    unauthorized: boolean;
    unauthorizedError: string;
    unauthorizedMessage: string;
    locked: boolean;
    lockedError: string;
    lockedMessage: string;
}