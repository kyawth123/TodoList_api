import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { 
    createTodoSchema, updateTodoSchema,
    type CreateTodoDto, type UpdateTodoDto 
} from './todos.schema.js';
import { TodosService } from './todos.service.js';

@Controller('todos')
export class TodosController {

    constructor(private todoService: TodosService) {}

    @Get()
    findAll(){
        return this.todoService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id : string){
        return this.todoService.findOne(Number(id));
    }

    @Post()
    create(@Body({schema: createTodoSchema}) data: CreateTodoDto) {
        return this.todoService.create(data);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body({schema: updateTodoSchema}) data: UpdateTodoDto){
        return this.todoService.update(Number(id), data);
    }

    @Delete(':id')
    delete(@Param('id') id: string){
        return this.todoService.delete(Number(id));
    }
}
