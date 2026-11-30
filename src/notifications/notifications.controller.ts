import { Body, Controller, HttpCode, Param, ParseUUIDPipe, Post, Sse } from '@nestjs/common';
import { IsEmail } from 'class-validator';
import { interval, map } from 'rxjs';
import { Public } from '../auth/decorators/public.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../users/role.enum';
import { EventsGateway } from './events.gateway';
import { NotificationsService } from './notifications.service';

class StartDropDto {
  @IsEmail()
  customerEmail!: string;
}
@Controller()
export class NotificationsController {
  constructor(private readonly events: EventsGateway, private readonly service: NotificationsService) {}

  @Public()
  @Sse('notifications/events/stream')
  stream() {
    return interval(5000).pipe(map(tick => ({
      data: { tick: tick + 1, connections: this.events.connectionCount(), timestamp: new Date().toISOString() },
    })));
  }

  @Roles(Role.ADMIN, Role.STYLIST)
  @Post('collections/:id/drop')
  @HttpCode(200)
  start(@Param('id', ParseUUIDPipe) id: string, @Body() dto: StartDropDto) {
    return this.service.startDrop(id, dto.customerEmail);
  }
}
