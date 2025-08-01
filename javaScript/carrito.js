var overlay = document.getElementById("overlay");
var procesoPago2 = document.getElementById("procesoPago2")
var btnPagar = document.getElementById("botonPagar")

btnPagar.addEventListener("click", function () {
    
    
    overlay.style.display = "block";
    procesoPago2.style.display = "block";
    
    
  });


  document.getElementById("cardNumber").addEventListener("input", function(event) {
    const inputValue = event.target.value.replace(/\D/g, ''); // Eliminar caracteres no numéricos
    const formattedValue = formatCreditCardNumber(inputValue); // Formatear el número de tarjeta
    event.target.value = formattedValue;
  });
  
  function formatCreditCardNumber(value) {
    const chunkedValue = value.match(/.{1,4}/g); // Dividir el valor en conjuntos de cuatro dígitos
    return chunkedValue ? chunkedValue.join('-') : ''; // Agregar guiones y unir los conjuntos
  }
  
  document.getElementById("creditCardForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que el formulario se envíe automáticamente
  
    // Obtener los valores de los campos
   
    const cardNumber = document.getElementById("cardNumber").value.replace(/-/g, ''); // Eliminar guiones
  
    // Verificar si se ha ingresado un número de tarjeta
    if (cardNumber.trim() === "") {
      alert("Por favor, ingrese el número de tarjeta de crédito.");
      return; // Detener la ejecución de la función
    }
  
    // Verificar si el número de tarjeta tiene exactamente 16 dígitos
    if (cardNumber.length !== 16) {
      alert("El número de tarjeta debe contener exactamente 16 dígitos.");
      return; // Detener la ejecución de la función
    }
  
    // Verificar si el número de tarjeta es válido (solo números)
    if (!/^\d+$/.test(cardNumber)) {
      alert("El número de tarjeta de crédito solo puede contener números.");
      return; // Detener la ejecución de la función
    }
  
    // Verificar si el número de tarjeta coincide con el formato esperado según el tipo seleccionado
    // Aquí puedes agregar tus propias validaciones según los patrones de cada tipo de tarjeta
  
    // Si todas las validaciones pasan, puedes enviar el formulario o realizar otras acciones aquí
    alert("El pago se proceso con éxito! Gracias por comprar en TECNOPLUS :)");
  });

 // Script para generar el PDF //

    // Variable global para el número de boleta
    let numeroBoleta = 1;
    // Función para generar el PDF
    function generarPDF() {
         // Obtener la fecha y hora actual del sistema
    const fecha = new Date();
    const fechaFormateada = `${fecha.getDate()<10?"0"+fecha.getDate():fecha.getDate()}/${fecha.getMonth() + 1<10?"0"+(fecha.getMonth() + 1):fecha.getMonth() + 1}/${fecha.getFullYear()}`;
    // Obtener los minutos y agregar un cero si es menor a 10
const minutosFormateados = (fecha.getMinutes() < 10 ? '0' : '') + fecha.getMinutes();

// Formatear la hora con los minutos ajustados
// Obtener la hora y agregar un cero si es menor a 10
const horaFormateada = ((fecha.getHours() % 12 || 12) < 10 ? '0' : '') + (fecha.getHours() % 12 || 12) + ':' + (fecha.getMinutes() < 10 ? '0' : '') + fecha.getMinutes() + ' ' + (fecha.getHours() >= 12 ? 'PM' : 'AM');

    
       // Formatear el número de boleta con ceros a la izquierda
       const numeroBoletaFormateado = ('00000' + numeroBoleta).slice(-5);

// Incrementar el número de boleta para la próxima generación
numeroBoleta++;
        // Contenido HTML de la boleta de venta
        const contenidoHTML = `
            
            <div class="caja">
            <h1 class="center">TECNOPLUS S.A.C</h1>
            <h3 class="center">Lo último en tecnología a precios insuperables</h3>
            <h2 class="center">Boleta de Venta</h2>
            

            <!-- Información del Cliente -->
            <table>
                <tr>
                    <th colspan="4">Información del Cliente</th>
                </tr>
                <tr>
                    <td>Cliente:</td>
                    <td colspan="3">Josue Aarom Moreno Martinez</td>
                </tr>
              
                <tr>
                    <td>Ciudad:</td>
                    <td colspan="3">Lima</td>
                </tr>
                <tr>
                    <td>Teléfono:</td>
                    <td colspan="3">(+51) 975471220</td>
                </tr>
                <tr>
                    <td>Email:</td>
                    <td colspan="3">equipodesarrolloweb@cibertec.edu.pe</td>
                </tr>
                <tr>
                    <td>Método de Pago:</td>
                    <td colspan="3">MASTERCARD xxxx-xxxx-xxxx-x789</td>
                </tr>
               
            </table>

            <!-- Detalle de la Venta -->
            <table>
                <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Precio Unitario</th>
                    <th>Total</th>
                </tr>
                <tr>
                    <td>01</td>
                    <td class="t1">Audífono Gamer C/Microf Razer</td>
                    <td>2</td>
                    <td class="right">S/. 699.00</td>
                    <td class="right">S/. 1398.00</td>
                </tr>
                <tr>
                    <td>02</td>
                    <td class="t1">Laptop Asus VivoBook 14</td>
                    <td>1</td>
                    <td class="right">S/. 4149.00</td>
                    <td class="right">S/. 4149.00</td>
                </tr>
                <tr>
                    <td>03</td>
                    <td class="t1">Cámara Web Logitech C920s</td>
                    <td>3</td>
                    <td class="right">S/. 359.00</td>
                    <td class="right">S/. 1077.00</td>
                </tr>
                <!-- Fila vacía con altura mínima --> 
            </table>

            <!-- Totales -->
            <table>
                <tr>
                    <td colspan="4" class="right">Total:</td>
                    <td class="right">S/. 6624.00</td>
                </tr>
                <tr>
                    <td colspan="4" class="right">I.G.V. (18%):</td>
                    <td class="right">S/. 1192.32</td>
                </tr>
                <tr>
                    <td colspan="4" class="right">Total Final:</td>
                    <td class="right">S/. 7816.32</td>
                </tr>
            </table>
            <footer class="pie1">
            <h3 style="font-size:20px ;">Tecnoplus S.A.C</h3>
            <p style="font-size:18px ;"><strong>RUC:</strong> 12345678901</p>
            <p style="font-size:18px ;"><strong>Teléfono:</strong> +51 999-999-991 | +51 999-999-992 | 01 555-5552</p>
            <p style="font-size:18px ;"><strong>Dirección:</strong> Av. Carlos Izaguirre 283, Independencia 15311, Lima, Perú</p>
            <p style="font-size:18px ;"><strong>Correo:</strong> contacto@tecnoplus.com.pe | ventascorporativos@tecnoplus.com.pe</p>
            <p id="f" >Fecha: ${fechaFormateada}</p>
                <p id="h" >Hora: ${horaFormateada}</p>
                <p id="nbole" >Nro de Boleta: ${numeroBoletaFormateado}</p>
            </footer>
            </div>
            
        `;

        // Convertir el contenido a PDF
        html2pdf().from(contenidoHTML).save();
    }

    // Obtener el botón
    const btnGenerarPDF = document.getElementById('btn-generar-pdf');

    // Agregar un evento de clic al botón
    btnGenerarPDF.addEventListener('click', function () {
        generarPDF();
        
    });


    
/*hacer zoom a los botones */

function zoomBtns(n){
    document.getElementsByClassName("btnsII").item(n).style.transform="scale(1.05,1.05)"
    document.getElementsByClassName("btnsII").item(n).style.transition="all 1s"
    }
    
    function regresarBtns(n){
      document.getElementsByClassName("btnsII").item(n).style.transform="scale(1,1)"
    document.getElementsByClassName("btnsII").item(n).style.transition="all 1s"
    }