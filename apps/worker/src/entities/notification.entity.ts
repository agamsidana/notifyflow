import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


export enum NotifcationStatus {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    RETRYING = 'RETRYING',
    SENT = 'SENT',
    FAILED = 'FAILED',
}

@Entity({name:'notifications'})
export class NotificationEntity{

    @PrimaryGeneratedColumn('uuid')
    id!:string;

    @Column()
    to!:string;

    @Column()
    subject!:string;

    @Column({type:'text'})
    body!:string;

    @Column({
        type:'enum',
        enum:NotifcationStatus,
        default:NotifcationStatus.PENDING
    })
    status!:NotifcationStatus;

    @CreateDateColumn()
    createdAt!:Date;

    @UpdateDateColumn()
    updatedAt!:Date;

}