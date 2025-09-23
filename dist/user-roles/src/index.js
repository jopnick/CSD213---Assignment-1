export const adminUser = {
    id: "1234",
    name: "Eric",
    email: "eric@example.com",
    permissions: ["cats"]
};
export class GenericUserList {
    constructor() {
        this.userList = [];
    }
    add(item) {
        this.userList.push(item);
    }
    getAll() {
        return this.userList;
    }
    findById(id) {
        return this.userList.find(name => name === name);
    }
}
