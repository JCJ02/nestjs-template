import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Users } from "./users.entity";

@Entity({ name: 'roles' })
export class Roles {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ length: 100 })
    role_name: string

    @Column({ length: 100, nullable: true })
    role_description?: string

    @OneToMany(() => Users, (users) => users.role)
    users: Users[];

    @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @UpdateDateColumn({ nullable: true })
    updatedAt?: Date;

    @DeleteDateColumn({ nullable: true })
    deletedAt?: Date;
}