import { BeforeInsert, Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Property } from "./property.entity";
import { IsOptional } from "class-validator";
import { Role } from "src/auth/enum/role.enum";



@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    firstName: string

    @Column()
    lastName: string

    @Column({unique: true})
    email: string

    @Column({nullable: true})
    @IsOptional()
    avatarUrl?: string

    @CreateDateColumn()
    createdAt: Date

    @Column()
    password: string

    @Column({type: 'enum', enum: Role, default: Role.USER})
    role: Role

    // @Column({nullable: true})
    // hashedRefreshToken: string | null
    @Column({ type: 'text', nullable: true })
    hashedRefreshToken: string | null;


    @OneToMany(() => Property, (property) => property.user)
    properties: Property[]

    @ManyToMany(() => Property, (property) => property.likedBy)
    @JoinTable({name: 'user_liked_properties'})
    likedProperties: Property[]

}