
export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination?: {
        current_page: number;
        last_page: number;
        total: number;
    };
}
