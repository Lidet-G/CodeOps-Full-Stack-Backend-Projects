import { ArrayMinSize, IsArray, IsInt, IsString, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
class OrderLineDto { @IsString() name:string; @IsInt() @Min(1) quantity:number; @IsInt() @Min(1) priceSantim:number; }
export class CreateOrderDto { @IsInt() @Min(1) restaurantId:number; @IsString() restaurantName:string; @IsString() area:string; @IsArray() @ArrayMinSize(1) @ValidateNested({each:true}) @Type(()=>OrderLineDto) lines:OrderLineDto[]; }
