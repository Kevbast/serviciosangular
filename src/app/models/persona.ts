export class Persona{
    //PARA REALIZAR EL BINDING AUTOMÁTICO
    //LAS PROPIEDADES DEBEN LLAMARSE COMO EL JSON

    constructor(
        public IdPersona:number,
        public Nombre:string,
        public Email:string,
        public Edad:number,
    ){}
}