import { Injectable } from '@nestjs/common';

@Injectable()
export class SlowService {
  async waitFor(milliseconds = 1000): Promise<{ message: string; waitedMilliseconds: number }> {
    await new Promise((resolve) => setTimeout(resolve, milliseconds));
    return { message: 'Slow service completed', waitedMilliseconds: milliseconds };
  }
}
