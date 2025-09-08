import { describe, test, expect } from '@jest/globals';
import { IAdmin, IProfessor, IStudent, GenericUserList, IUser } from '../src'

describe('GenericUserList', () => {
  test('stores and retrieves admins', () => {
    const list = new GenericUserList<IAdmin>();
    const admin: IAdmin = {
      id: '1',
      name: 'Alice',
      email: 'alice@example.com',
      permissions: ['read', 'write']
    };
    list.add(admin);
    expect(list.getAll()).toContain(admin);
  });

  test('stores and retrieves professors', () => {
    const list = new GenericUserList<IProfessor>();
    const prof: IProfessor = {
      id: '2',
      name: 'Bob',
      email: 'bob@example.com',
      department: 'Computer Science'
    };
    list.add(prof);
    expect(list.findById('2')).toEqual(prof);
  });

  test('stores and retrieves students', () => {
    const list = new GenericUserList<IStudent>();
    const student: IStudent = {
      id: '3',
      name: 'Charlie',
      email: 'charlie@example.com',
      major: 'Mathematics',
      gpa: 3.8
    };
    list.add(student);
    expect(list.getAll()[0].gpa).toBe(3.8);
  });
  test('stores any IUser', () => {
    const list = new GenericUserList();
    const student: IStudent = {
      id: '3',
      name: 'Charlie',
      email: 'charlie@example.com',
      major: 'Mathematics',
      gpa: 3.8
    };
    list.add(student);
     const prof: IProfessor = {
      id: '2',
      name: 'Bob',
      email: 'bob@example.com',
      department: 'Computer Science'
    };
    list.add(prof);
    const admin: IAdmin = {
      id: '1',
      name: 'Alice',
      email: 'alice@example.com',
      permissions: ['read', 'write']
    };
    list.add(admin);
    const user: IUser = {
      id: '11',
      name: 'Alice Abstract',
      email: 'abstract@example.com',
    }
    list.add(user)
    expect(list.getAll().length).toBe(4);
  });
});