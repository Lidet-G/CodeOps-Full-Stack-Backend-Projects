import { ArgumentMetadata, ValidationPipe } from '@nestjs/common';

export class ApiValidationPipe extends ValidationPipe {
  private readonly queryPipe: ValidationPipe;

  constructor() {
    super({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: false },
      stopAtFirstError: false,
      disableErrorMessages: false,
    });

    // The lecture's convention: reject unknown fields on writes, strip them on queries.
    this.queryPipe = new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: { enableImplicitConversion: false },
      stopAtFirstError: false,
      disableErrorMessages: false,
    });
  }

  async transform(value: unknown, metadata: ArgumentMetadata): Promise<any> {
    if (metadata.type === 'query') {
      return this.queryPipe.transform(value, metadata);
    }
    return super.transform(value, metadata);
  }
}
