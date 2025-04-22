export interface UserRequest {
    name: string
    businessName: string
    password: string
    phone: string
    email: string
    logo?: string
    isAdmin: boolean
};

export interface UserResponse {
    _id: string
    name: string
    businessName: string
    phone: string
    email: string
    logo?: string
    isAdmin: boolean
};
