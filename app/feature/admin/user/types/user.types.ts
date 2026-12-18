export type Status = 'Active' | 'Inactive' | 'Blocked';
export type User = { id: string;
    name: string;
    role: 'Client';
    phone: string;
    email: string;
    status: Status;
    joined: string;
    color: string 
};
