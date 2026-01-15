import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Users {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  password: string;

  @Column({unique: true})
  email: string;

  @Column()
  role: string
}


// {
//     "id": "number",
//     "name": "string",
//     "type": "string",
//     "quantity": "string",
//     "pricePerUnit": "number",
//     "hasImage": "number"
// }