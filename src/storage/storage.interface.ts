export const STORAGE_SERVICE='STORAGE_SERVICE';
export interface StoredImage { key:string; thumbnailKey:string; mimeType:'image/webp'; width:number; height:number; thumbnailWidth:number; thumbnailHeight:number; }
export interface StorageService { save(key:string,main:Buffer,thumbnail:Buffer):Promise<void>; delete(key:string):Promise<void>; exists(key:string):Promise<boolean>; }
