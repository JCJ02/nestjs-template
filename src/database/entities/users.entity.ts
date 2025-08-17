import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToOne, ManyToOne, JoinColumn } from 'typeorm';
import { Accounts } from './accounts.entity';
import { Roles } from './roles.entity';

@Entity({ name: 'users' })
export class Users {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100, nullable: false })
    firstname: string;

    @Column({ length: 100, nullable: false })
    lastname: string;

    @Column({ unique: true, nullable: false })
    email: string;

    @ManyToOne(() => Roles, (roles) => roles.users)
    @JoinColumn({ name: 'role_id' })
    role: Roles;

    @OneToOne(() => Accounts, (accounts) => accounts.users)
    accounts: Accounts;

    @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @UpdateDateColumn({ nullable: true })
    updatedAt?: Date;

    @DeleteDateColumn({ nullable: true })
    deletedAt?: Date;
}
