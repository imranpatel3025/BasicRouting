import { AbstractControl, ValidationErrors } from "@angular/forms";
import { rejects } from "assert";
import { resolve } from "path";




export class IsEmailExist{
    static isEmailExistValidator(control : AbstractControl) : Promise<ValidationErrors | null>{
        let val = control.value as string;

        let promise = new Promise<ValidationErrors | null>((resolve, rejects) => {
            setTimeout(() => {
                if(val === 'jhon@gmail.com'){
                    resolve({
                        emailExistingError: `This email is already in use.`
                    })
                }else{
                        resolve(null)
                    }
            }, 500)
        })

        return promise
    }
} 