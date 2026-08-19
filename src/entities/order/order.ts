import { ApiResponseProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../user/user";
import { OrderItem } from "./order_item";

@Entity('orders')
export class Order {
    @ApiResponseProperty()
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ApiResponseProperty()
    @Column({ name: 'id_user' })
    idUser!: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'id_user' })
    user!: User;

    @OneToMany(() => OrderItem, (item) => item.order)
    items!: OrderItem[];

    @ApiResponseProperty()
    @Column({
        type: 'numeric',
        precision: 10,
        scale: 2,
    })
    total!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn()
    deletedAt!: Date | null;
}