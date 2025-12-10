import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PropertyType } from './schema/property-type.schema';

@Injectable()
export class PropertyTypeSeeder implements OnModuleInit {
  constructor(
    @InjectModel(PropertyType.name)
    private propertyTypeModel: Model<PropertyType>,
  ) {}

  async onModuleInit() {
    await this.seedPropertyTypes();
  }

  private async seedPropertyTypes() {
    const defaultPropertyTypes = [
      'apartment',
      'house',
      'villa',
      'condo',
      'townhouse',
      'duplex',
      'studio',
      'penthouse',
      'bungalow',
      'cottage',
      'mansion',
      'farmhouse',
      'loft',
      'office',
      'shop',
      'warehouse',
      'land',
      'building',
    ];

    for (const typeName of defaultPropertyTypes) {
      const existingType = await this.propertyTypeModel.findOne({
        name: typeName.toLowerCase(),
      });

      if (!existingType) {
        await this.propertyTypeModel.create({
          name: typeName.toLowerCase(),
        });
        console.log(`Seeded property type: ${typeName}`);
      }
    }
  }
}
