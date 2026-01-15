import { Injectable } from '@nestjs/common';

export type User = any;

@Injectable()
export class UsersService {
    private readonly users = [
        {
            Id: 1,
            username: 'ud',
            password: '24',
            email: 'ud@gmail.com',
            role: 'commander'
        },
        {
            userId: 2,
            username: 'brk',
            password: '200',
            email: 'brk@gmail.com',
            role: 'soldier'
        },
    ];

    async findOne(username: string): Promise<User | undefined> {
        return this.users.find(user => user.username === username);
    }
}