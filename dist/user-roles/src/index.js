const adminBazUser = {
    id: '123',
    email: 'bazbot911@gmail.com',
    name: 'baz the kanglu',
    permissions: ["neko", "inu"]
};
const adminUser = {
    id: "1235",
    name: "Chris",
    email: "chris@example.com",
    permissions: ["neko", "inu"]
};
export class GenericUserList {
    constructor() {
        this.UserList = [];
    }
    add(item) {
        this.UserList.push(item);
    }
    getAll() {
        return this.UserList;
    }
    findById(id) {
        return this.UserList.find(name => name === name);
    }
}
