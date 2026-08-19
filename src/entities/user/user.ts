import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { ApiResponseProperty } from '@nestjs/swagger';


@Entity('users')
export class User {
    @ApiResponseProperty()
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ApiResponseProperty()
    @Column()
    name!: string;

    @ApiResponseProperty()
    @Column({
        unique: true,
    })
    email!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn()
    deletedAt!: Date | null;
}