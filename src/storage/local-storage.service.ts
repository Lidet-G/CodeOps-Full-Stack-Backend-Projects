import { Injectable } from '@nestjs/common';
import { mkdir,writeFile,unlink,access } from 'node:fs/promises';
import { join,resolve,relative,isAbsolute,dirname } from 'node:path';
import { StorageService } from './storage.interface';
@Injectable() export class LocalStorageService implements StorageService {
 private readonly root=resolve(process.cwd(),'uploads');
 private safe(key:string){const target=resolve(this.root,key); const rel=relative(this.root,target); if(rel.startsWith('..')||isAbsolute(rel)) throw new Error('Invalid storage key'); return target;}
 async save(key:string,main:Buffer,thumbnail:Buffer){const mainPath=this.safe(key),thumbPath=this.safe(key.replace('.webp','-thumb.webp')); await mkdir(dirname(mainPath),{recursive:true}); try{await writeFile(mainPath,main);await writeFile(thumbPath,thumbnail);}catch(error){try{await unlink(mainPath);}catch{}try{await unlink(thumbPath);}catch{}throw error;}}
 async delete(key:string){for(const target of [this.safe(key),this.safe(key.replace('.webp','-thumb.webp'))]){try{await unlink(target);}catch{}}}
 async exists(key:string){try{await access(this.safe(key));return true;}catch{return false;}}
}
