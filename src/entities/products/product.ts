import { ApiResponseProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('products')
export class Product {
    @ApiResponseProperty()
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ApiResponseProperty()
    @Column()
    name!: string;

    @ApiResponseProperty()
    @Column({
        unique: true
    })
    sku!: string;

    @ApiResponseProperty()
    @Column({
        type: 'numeric',
        precision: 10,
        scale: 2,
    })
    price!: number;

    @ApiResponseProperty()
    @Column()
    stock!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn()
    deletedAt!: Date | null;
}