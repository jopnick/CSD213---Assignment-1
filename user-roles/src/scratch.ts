import { IAdmin, IProfessor, IStudent, GenericUserList, IUser } from "./index.js"


const user: IUser = {
    id: "67",
    email: "67@example.com",
    name: "Six-Seven",
}

const user2: IAdmin = {
    id: "349573209708934570",
    email: "johnpork@example.com",
    name: "John Pork",
    permissions: ["Pork"]
}

const user3: IProfessor = {
    id: "31812625",
    email: "mvl@example.com",
    name: "Mvl", 
    department: "IT" 
}

const user4: IStudent = {
    id: "24041113",
    email: "24041113@saultcollege.ca",
    name: "Brent",
    major: "Computer Programming",
    gpa: 0.1 // =(
}

const user5 = {
    id: "41",
    email: "jet2holiday@example.com",
    name: "J2H",
}

const userList = new GenericUserList();
userList.add(user);
userList.add(user2);
userList.add(user3);
userList.add(user4);
userList.add(user5);