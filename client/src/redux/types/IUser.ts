export interface UserRequest {
    name: string
    password: string
    phone: string
    email: string
    logo?: string
    isAdmin: boolean
};

export interface UserResponse {
    _id: string
    name: string
    phone: string
    email: string
    logo?: string
    isAdmin: boolean
};
