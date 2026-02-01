import { BaseFacade } from '@/core/facade/base.facade';
import { authService } from '@/modules/auth/services/auth.service';
import type { AuthRequestDto, AuthResponseDto } from '@/modules/auth/types/auth.dto';

export class AuthFacade extends BaseFacade {
    async login(credentials: AuthRequestDto): Promise<AuthResponseDto> {
        return authService.login(credentials);
    }

    async logout(): Promise<void> {
        return authService.logout();
    }

    // Expose other methods if needed or handle them transparently
}

export const authFacade = new AuthFacade();
