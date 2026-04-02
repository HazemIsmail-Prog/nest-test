import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn() id: number;
    @Column() name_ar: string;
    @Column() name_en: string;
    @Column() username: string;
    @Column() department_id: number;
    @Column() title_id: number;
    @Column() shift_id: number;
    @Column() created_at: Date;
    @Column() updated_at: Date;
    @Column() deleted_at: Date;
    @Column() active: boolean;
    @Column() email: string;
    @Column() cid: string;
}
