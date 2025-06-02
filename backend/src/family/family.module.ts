import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FamilyService } from './family.service';
import { FamilyController } from './family.controller';
import { Family } from './entities/family.entity';
import { Child } from './entities/child.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Family, Child])],
  controllers: [FamilyController],
  providers: [FamilyService],
})
export class FamilyModule {}
