export interface IUser {
    id: string;
    email: string;
    name: string;
}
export interface IAdmin extends IUser {
    permissions: string[];
}
export interface IStudent extends IUser {
    major: string;
    gpa: number;
}
export interface IProfessor extends IUser {
    department: string;
}
export declare const adminUser: IAdmin;
export declare class GenericUserList<T extends IUser> {
    private userList;
    add(item: T): void;
    getAll(): T[];
    findById(id: string): T | undefined;
}
