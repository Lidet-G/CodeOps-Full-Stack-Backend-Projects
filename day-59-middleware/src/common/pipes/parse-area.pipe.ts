import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

export const AREAS = ['Bole', 'Kazanchis', 'Piassa', 'Mexico'] as const;
export type Area = typeof AREAS[number];

@Injectable()
export class ParseAreaPipe implements PipeTransform<string | undefined, Area | undefined> {
  transform(value: string | undefined, metadata: ArgumentMetadata): Area | undefined {
    if (value === undefined || value === '') return undefined;
    const normalised = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
    if (!AREAS.includes(normalised as Area)) {
      throw new BadRequestException(`${metadata.data ?? 'area'} must be one of: ${AREAS.join(', ')}`);
    }
    return normalised as Area;
  }
}
