import { Controller, Get, Post } from '@nestjs/common';

@Controller('users')
export class ShiftsController {
    @Post()
    createShift(): string {
        return 'This action creates shifts';
    }

    @Post()
    allocateShift(): string {
        return 'This action allocates shift to a soldier';
    }

    @Get()
    findShiftById(): string {
        return 'This action returns shifts by id';
    }
}


