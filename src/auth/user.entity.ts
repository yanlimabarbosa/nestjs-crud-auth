import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({ type: 'varchar', length: 20, unique: true })
    username: string

    @Column({ type: 'varchar', length: 60 })
    password: string
}