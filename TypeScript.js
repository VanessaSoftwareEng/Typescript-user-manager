var TipoUsuario;
(function (TipoUsuario) {
    TipoUsuario["ADMIN"] = "ADMIN";
    TipoUsuario["CLIENTE"] = "CLIENTE";
})(TipoUsuario || (TipoUsuario = {}));

var usuarios = [];

function agregarUsuario(nombre, correo, tipo) {
    var nuevoUsuario = {
        id: usuarios.length + 1,
        nombre: nombre,
        correo: correo,
        tipo: tipo
    };
    usuarios.push(nuevoUsuario);
    console.log("[INFO] Usuario ".concat(nombre, " agregado correctamente."));
}

function listarUsuarios() {
    console.log("\n--- LISTA DE USUARIOS ---");
    usuarios.forEach(function (usuario) {
        console.log("ID: ".concat(usuario.id, " | Nombre: ").concat(usuario.nombre, " | Rol: ").concat(usuario.tipo));
    });
}

agregarUsuario("Carlos Perez", "carlos@email.com", TipoUsuario.ADMIN);
agregarUsuario("Ana Lopez", "ana@email.com", TipoUsuario.CLIENTE);
listarUsuarios();
