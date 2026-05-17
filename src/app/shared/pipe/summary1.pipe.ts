import { Pipe, PipeTransform } from "@angular/core";




@Pipe({
    name:'somep'
})



export class somepipe implements PipeTransform{
    transform(value: string, limit :number=50) {

        return value.substring(0, limit)+'...'
       
    }

}