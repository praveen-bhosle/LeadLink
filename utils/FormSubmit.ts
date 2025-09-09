export const FormSubmit = (e:React.FormEvent<HTMLFormElement> , fields : string[] )  : Record<string,string>  => {    
    e.preventDefault(); 
    const formData = new FormData(e.currentTarget);
    let responseObject : Record<string,string> = { }; 
    for(const field of fields) { 
        responseObject[field] =  formData.get(field)!.toString()! ; 
    }
    return responseObject ; 
}
