enum TipoUsuario {
    ADMIN = "ADMIN",
    CLIENTE = "CLIENTE"
}

interface Usuario {
    id: number;
    nombre: string;
    correo: string;
    tipo: TipoUsuario;
}

let usuarios: Usuario[] = [];


function agregarUsuario(
    nombre: string,
    correo: string,
    tipo: TipoUsuario
): void {

    const nuevoUsuario: Usuario = {
        id: usuarios.length + 1,
        nombre: nombre,
        correo: correo,
        tipo: tipo
    };

    usuarios.push(nuevoUsuario);
    console.log(`[INFO] Usuario ${nombre} agregado correctamente.`);
}


function listarUsuarios(): void {
    console.log("\n--- LISTA DE USUARIOS ---");

    usuarios.forEach((usuario) => {
        console.log(`ID: ${usuario.id} | Nombre: ${usuario.nombre} | Rol: ${usuario.tipo}`);
    });
}

agregarUsuario("Carlos Perez", "carlos@email.com", TipoUsuario.ADMIN);
agregarUsuario("Ana Lopez", "ana@email.com", TipoUsuario.CLIENTE);

listarUsuarios();