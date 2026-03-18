import { Injectable } from '@nestjs/common';
import { MockStoreService } from '../../data/mock-store.service';

@Injectable()
export class SyncService {
  constructor(private readonly store: MockStoreService) {}

  getSummary() {
    return this.store.getSyncSummary();
  }

  recordFailure(reason: string) {
    return this.store.recordSyncFailure(reason);
  }
}
