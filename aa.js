class persona{
    nombre; apellido; documento; edad; genero;
    constructor(nombre,apellido,documento,edad,genero){
        this.nombre=nombre
        this.apellido=apellido
        this.documento=documento
        this.edad=edad
        this.genero=genero
    }
}
class Usuario extends persona{
    nombUsu; contraseña; claveBan; tipodeCuent; id;
    constructor(nombre, apellido, documento, genero, edad, nombUsu, contraseña, claveBan, tipodeCuent, id,){
        this.nombre = nombre
        this.apellido = apellido
        this.documento = documento
        this.genero = genero
        this.edad= edad
        this.nombUsu = nombUsu
        this.contraseña = contraseña
        this.claveBan = claveBan
        this.tipodeCuent = tipodeCuent
        this.id= id
    }
}
class CuentaBan {
    CBU; alias; dinero; banco; email; id_cuenta;
    constructor (CBU, alias, dinero, banco, email, id_cuenta){
        this.CBU =  CBU
        this.alias = alias
        this.dinero = dinero
        this.banco = banco
        this.email = email
        this.id_cuenta = id_cuenta
    }

}