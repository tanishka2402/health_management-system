// import { Controller, Post, Body } from '@nestjs/common';
// import { AuthService } from './auth.service';

// @Controller('auth')
// export class AuthController {
//   constructor(private readonly authService: AuthService) {}

//   @Post('register')
//   register(@Body() body: { email: string; password: string }) {
//     return this.authService.register(body);
//   }
// }
import { Controller, Post, Body } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('register')
  register(@Body() body: any) {
    return {
      message: 'User registered successfully!',
      data: body,   // Just echo back the request for now
    };
  }
}
