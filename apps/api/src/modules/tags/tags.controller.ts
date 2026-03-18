import { Controller, Get } from '@nestjs/common';
import { MockStoreService } from '../../data/mock-store.service';

@Controller('tags')
export class TagsController {
  constructor(private readonly store: MockStoreService) {}

  @Get()
  getTags() {
    return this.store.getTags();
  }
}
