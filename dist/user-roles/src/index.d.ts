export interface IUser {
    id: string;
    email: string;
    name: string;
}
export interface IStudent extends IUser {
    major: string;
    gpa: number;
}
export interface IAdmin extends IUser {
    permissions: string[];
}
export interface IProfessor extends IUser {
    department: string;
}
export declare class GenericUserList<T extends IUser> {
    private UserList;
    add(item: T): void;
    getAll(): T[];
    findById(id: string): T | undefined;
}
