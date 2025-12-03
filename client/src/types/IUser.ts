export interface UserRequest {
    name: string
    companyName: string
    companyNumber: string
    address: string
    password: string
    phone: string
    email: string
    logo?: string
    isAdmin: boolean
};

export interface UserResponse {
    _id: string
    name: string
    companyName: string
    companyNumber: string
    address: string
    phone: string
    email: string
    logo?: string
    isAdmin: boolean
};
