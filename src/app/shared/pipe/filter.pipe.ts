import { Pipe, PipeTransform } from "@angular/core";
import { iplayer } from "../model/player";




@Pipe({
    name:'filter'
})





export class filterpipe implements PipeTransform{
    transform(value: iplayer[], serarchvalue : string) :iplayer[] {
      

        if(!value){
            return []
        }if(!serarchvalue){
            return value
        }

        let filtervalue=value.filter(obj =>(obj.name.toLowerCase().includes(serarchvalue.toLowerCase())))
    //    let filtervalue=value.filter(obj =>(obj.name.toLowerCase().toUpperCase()).startsWith(serarchvalue))

        return filtervalue
    }
    
}