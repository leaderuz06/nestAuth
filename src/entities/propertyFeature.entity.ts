import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Property } from "./property.entity";


@Entity()
export class PropertyFeature {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    badrooms: number

    @Column()
    bathrooms: number

    @Column()
    parkingSpots: number

    @Column()
    area: number

    @Column()
    hasBalconie: boolean

    @Column()
    hasSwimmingPool: boolean
    
    @Column()
    hasGarden: boolean

    @OneToOne(()=> Property, (property) => property.propertyFeature)
    @JoinColumn()
    property: Property
}