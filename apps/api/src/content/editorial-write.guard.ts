import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { isEditorialWriteEnabled } from './editorial-write.util';

@Injectable()
export class EditorialWriteGuard implements CanActivate {
  canActivate(_context: ExecutionContext): boolean {
    if (isEditorialWriteEnabled()) {
      return true;
    }
    throw new ForbiddenException(
      'Editorial write is disabled. Set ADMIN_WRITE_ENABLED=true in production or use a non-production environment.',
    );
  }
}