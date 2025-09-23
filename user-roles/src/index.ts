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

const adminBazUser: IAdmin = {
    id: '123',
    email: 'bazbot911@gmail.com',
    name: 'baz the kanglu',
    permissions: ["neko", "inu"]
}
const adminUser: IAdmin = {
    id: "1235",
    name: "Chris",
    email: "chris@example.com",
    permissions: ["neko", "inu"]
}

export class GenericUserList<T extends IUser> {
    private UserList: T[] = []
    add(item: T) {
       this.UserList.push(item);
    }
    getAll(): T[] {
        return this.UserList
    }
    findById(id: string): T | undefined {
        return this.UserList.find(name => name === name);
    }
}
