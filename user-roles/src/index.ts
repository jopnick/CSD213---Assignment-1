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

export const adminUser: IAdmin = {
    id: "1234",
    name: "Eric",
    email: "eric@example.com",
    permissions: ["cats"]
}

export class GenericUserList<T extends IUser> {
    private userList: T[] = []
    add(item: T) {
        this.userList.push(item)
    }
    getAll(): T[] {
        return this.userList;
    }
    findById(id: string): T | undefined {
        return this.userList.find(name => name === name);
    }
}