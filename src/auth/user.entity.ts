import { Exclude } from 'class-transformer'
import { Task } from 'src/tasks/task-entity'
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ type: 'varchar', length: 20, unique: true })
  username: string

  @Column({ type: 'varchar', length: 60 })
  @Exclude()
  password: string

  @OneToMany(
    (_type) => Task,
    (task) => task.user,
    { eager: true }
  )
  tasks: Task[]
}
