export interface TaskRequest {
    user: string
    description: string
    isCompleted: boolean
};

export interface TaskResponse {
    _id: string
    user: string
    description: string
    isCompleted: boolean
};
