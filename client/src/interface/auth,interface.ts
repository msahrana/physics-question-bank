import { TeacherVerificationStatus, UserRole } from '@/types';

export interface ICredentialRegister {
    name: string;
    email: string;
    password: string;
    class: 'SSC' | 'HSC';
    student: {
        contactNumber: string;
    };
}

export interface ICredentialLogin {
    email: string;
    password: string;
}

export interface ICredentialVerifyOTP {
    email: string;
    otp: string;
}

// Authentication user
export interface IUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    image: string | null;
}

// Student profile
export interface IStudentProfile {
    id: string;
    name: string | null;
    email: string | null;
    classLevel: string | null;
    institution: string | null;
    board: string | null;
    academicYear: string | null;
    contactNumber: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
}

// Complete user information
export interface IUserDetails {
    // Keep your existing properties
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    role: UserRole;
    status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
    needPasswordChange: boolean;
    imageUrl: string;
    imagePublicId: string;
    deletedAt: string | null;
    createdAt: string;
    updatedAt: string;
    student: IStudentProfile | null;

    // Add this property if your API returns it directly on the user
    teacherVerificationStatus: TeacherVerificationStatus | null;
}

// Get all users response
export interface IGetAllUsersResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: IUserDetails[];
}

// Authentication response
export interface IAuthResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: IUser;
}
