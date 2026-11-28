import {
    ICredentialLogin,
    ICredentialRegister,
    ICredentialVerifyOTP,
    IGetAllUsersResponse,
} from '@/interface';

import apiClient from '@/lib/apiClient';

export function userRegistration(payload: ICredentialRegister) {
    return apiClient('/auth/register', {
        method: 'POST',
        body: payload,
    });
}

export function userLogin(payload: ICredentialLogin) {
    return apiClient('/auth/login', {
        method: 'POST',
        body: payload,
    });
}

export function verifyAccount(payload: ICredentialVerifyOTP) {
    return apiClient('/auth/verify-email', {
        method: 'POST',
        body: payload,
    });
}

export function userLogout() {
    return apiClient('/auth/logout', {
        method: 'POST',
    });
}

export function getMe() {
    return apiClient('/auth/me');
}

export function googleOAuth(payload: { idToken: string }) {
    return apiClient('/auth/google', {
        method: 'POST',
        body: payload,
    });
}

export function getAllUsers() {
    return apiClient<IGetAllUsersResponse>('/auth/all-users');
}
