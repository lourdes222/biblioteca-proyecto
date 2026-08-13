let libros=[];
const btnGuardar= document.getElementById("btnGuardar");
btnGuardar.addEventListener("click", function(){
    const titulo= document.getElementById("inputTitulo").value;
    const autor= document.getElementById("inputAutor").value;
    const isbn= document.getElementById("inputISBN").value;
    if(titulo==="" || autor==="" || isbn===""){
        alert("Por favor, completa todos los campos.");
        return;
    }
    const nuevoLibro={
        titulo:titulo,
        autor:autor,
        isbn:isbn,
    };
    listaLibros.push(nuevoLibro);
    mostrarLibros();

    document.getElementById("inputTitulo").value = "";
    document.getElementById("inputAutor").value = "";
    document.getElementById("inputISBN").value = "";
})
function mostrarLibros(){
    const cuerpoTabla= document.getElementById("cuerpoTabla")
    cuerpoTabla.innerHTML="";

    listaLibros.forEarch(libro=>{
        let fila= document.createElement("tr");
        fila.innerHTML = `
            <td>${libro.titulo}</td>
            <td>${libro.autor}</td>
            <td>${libro.isbn}</td>
        `;
        
        cuerpoTabla.appendChild(fila);
    })
}