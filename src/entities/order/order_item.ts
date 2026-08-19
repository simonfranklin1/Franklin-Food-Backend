import { ApiResponseProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Product } from "../products/product";
import { Order } from "./order";

@Entity('order_items')
export class OrderItem {
    @ApiResponseProperty()
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ApiResponseProperty()
    @Column({ name: 'id_product' })
    idProduct!: string;

    @ManyToOne(() => Product)
    @JoinColumn({ name: 'id_product' })
    product!: Product;

    @ApiResponseProperty()
    @Column({ name: 'id_order' })
    idOrder!: string;

    @ManyToOne(() => Order)
    @JoinColumn({ name: 'id_order' })
    order!: Order;

    @ApiResponseProperty()
    @Column({
        name: 'quantity',
        type: 'integer'
    })
    quantity!: number;

    @ApiResponseProperty()
    @Column({
        type: 'numeric',
        precision: 10,
        scale: 2,
    })
    unitPrice!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn()
    deletedAt!: Date | null;
}