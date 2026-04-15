import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  
  // ¡CORTA Y PEGA AQUÍ TU LISTA DE 50 PRODUCTOS!
  public products: Product[] = [
    // --- ELECTRONICS (13 productos) ---
    { id: 1, title: 'Auriculares Inalámbricos Pro', price: 199, category: 'Electronics', image: 'https://images.unsplash.com/photo-1572569979132-b4f10c9ec185?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEF1cmljdWxhcmVzJTIwSW5hbCVDMyVBMW1icmljb3MlMjBQcm98ZW58MHx8MHx8fDA%3D' },
    { id: 2, title: 'Smartwatch Serie 5', price: 299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1617043983671-adaadcaa2460?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U21hcnR3YXRjaHxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 3, title: 'Cámara Mirrorless 4K', price: 850, category: 'Electronics', image: 'https://images.unsplash.com/photo-1606986601547-a4d886b671b2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QyVDMyVBMW1hcmElMjBNaXJyb3JsZXNzfGVufDB8fDB8fHww' },
    { id: 4, title: 'Teclado Mecánico RGB', price: 120, category: 'Electronics', image: 'https://images.unsplash.com/photo-1669884210172-c9a3ae0e3f61?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fFRlY2xhZG8lMjBNZWMlQzMlQTFuaWNvJTIwUkdCfGVufDB8fDB8fHww' },
    { id: 5, title: 'Monitor Ultrawide 34"', price: 450, category: 'Electronics', image: 'https://images.unsplash.com/photo-1635684543899-ebd8d7e77825?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TW9uaXRvciUyMFVsdHJhd2lkZSUyMDM0fGVufDB8fDB8fHww' },
    { id: 6, title: 'Ratón Ergonómico Inalámbrico', price: 60, category: 'Electronics', image: 'https://media.istockphoto.com/id/2245117639/es/foto/rat%C3%B3n-inal%C3%A1mbrico-ergon%C3%B3mico-moderno-aislado-en-blanco-para-negocios-y-dise%C3%B1o.webp?a=1&b=1&s=612x612&w=0&k=20&c=_6OK-cwnRj6LRkJH7XTmz7BmEzsObzKeI01tEP5eZZg=' },
    { id: 7, title: 'Tablet Ultra Fina', price: 320, category: 'Electronics', image: 'https://images.unsplash.com/photo-1604399852419-f67ee7d5f2ef?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D' },
    { id: 8, title: 'Smartphone Gama Alta', price: 999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1639216456200-7909d92fec03?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U21hcnRwaG9uZSUyMEdhbWElMjBBbHRhfGVufDB8fDB8fHww' },
    { id: 9, title: 'Altavoz Bluetooth Impermeable', price: 85, category: 'Electronics', image: 'https://images.unsplash.com/photo-1665672629999-0994c3f052a9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fEFsdGF2b3olMjBCbHVldG9vdGglMjBJbXBlcm1lYWJsZXxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 10, title: 'Micrófono de Estudio USB', price: 110, category: 'Electronics', image: 'https://images.unsplash.com/photo-1638734254932-657721b67e38?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TWljciVDMyVCM2Zvbm8lMjBkZSUyMEVzdHVkaW8lMjBVU0J8ZW58MHx8MHx8fDA%3D' },
    { id: 11, title: 'Consola de Videojuegos NextGen', price: 499, category: 'Electronics', image: 'https://media.istockphoto.com/id/184614503/es/foto/pr%C3%B3xima-gen-port%C3%A1til-consola-de-videojuegos.webp?a=1&b=1&s=612x612&w=0&k=20&c=is-rtUOlGaYaMgT-A3pazVRE5q41ilZV4XHAE-Szrsg=' },
    { id: 12, title: 'Cargador Inalámbrico Rápido', price: 35, category: 'Electronics', image: 'https://images.unsplash.com/photo-1665525549834-ec2e3b043021?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fENhcmdhZG9yJTIwSW5hbCVDMyVBMW1icmljbyUyMFIlQzMlQTFwaWRvfGVufDB8fDB8fHww' },
    { id: 13, title: 'Drone con Cámara 4K', price: 650, category: 'Electronics', image: 'https://images.unsplash.com/photo-1602937077274-50c4431e2675?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8RHJvbmUlMjBjb24lMjBDJUMzJUExbWFyYSUyMDRLfGVufDB8fDB8fHww' },

    // --- CLOTHING (13 productos) ---
    { id: 14, title: 'Camiseta Básica de Algodón', price: 20, category: 'Clothing', image: 'https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fENhbWlzZXRhJTIwQiVDMyVBMXNpY2ElMjBkZSUyMEFsZ29kJUMzJUIzbnxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 15, title: 'Pantalón Vaquero Clásico', price: 45, category: 'Clothing', image: 'https://media.istockphoto.com/id/175518524/es/foto/blue-jean-denim.webp?a=1&b=1&s=612x612&w=0&k=20&c=2kBr-zqv8i0v50lknzN4wRpLVZKjtfs0KCZuV_c7J2o=' },
    { id: 16, title: 'Chaqueta de Cuero Vintage', price: 150, category: 'Clothing', image: 'https://media.istockphoto.com/id/1142243709/es/foto/cl%C3%A1sico-vintage-negro-motociclistas-chaqueta-shot-desde-el-frente-aislado-en-blanco.webp?a=1&b=1&s=612x612&w=0&k=20&c=1ahiaKMxiEBS9j0BnKpU5MmiRJZD2VK_5fo7E7nnj0A=' },
    { id: 17, title: 'Abrigo de Invierno Impermeable', price: 120, category: 'Clothing', image: 'https://images.unsplash.com/photo-1706765779494-2705542ebe74?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QWJyaWdvJTIwZGUlMjBJbnZpZXJub3xlbnwwfHwwfHx8MA%3D%3D' },
    { id: 18, title: 'Sudadera con Capucha Oversize', price: 40, category: 'Clothing', image: 'https://media.istockphoto.com/id/1340904443/es/foto/maqueta-de-sudadera-con-capucha-de-gran-tama%C3%B1o-para-impresi%C3%B3n.webp?a=1&b=1&s=612x612&w=0&k=20&c=iZMJp7TT5-6Fx2gnzwJcBo7_kR9n56lBgwY6zFQWAns=' },
    { id: 19, title: 'Zapatillas Deportivas Ligera', price: 85, category: 'Clothing', image: 'https://images.unsplash.com/photo-1719523677291-a395426c1a87?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8WmFwYXRpbGxhcyUyMERlcG9ydGl2YXMlMjBMaWdlcmF8ZW58MHx8MHx8fDA%3D' },
    { id: 20, title: 'Botas de Montaña Resistentes', price: 110, category: 'Clothing', image: 'https://media.istockphoto.com/id/929293266/es/foto/excursionismo.webp?a=1&b=1&s=612x612&w=0&k=20&c=GVvduTbWFEesQBviDHrSw15OvgNInc5j-0a5su1LA7I=' },
    { id: 21, title: 'Vestido de Verano Floral', price: 35, category: 'Clothing', image: 'https://plus.unsplash.com/premium_photo-1723914108893-ac3047a4f1df?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VmVzdGlkbyUyMGRlJTIwVmVyYW5vJTIwRmxvcmFsfGVufDB8fDB8fHww' },
    { id: 22, title: 'Falda Plisada Elegante', price: 30, category: 'Clothing', image: 'https://media.istockphoto.com/id/472575840/es/foto/falda-rojo.webp?a=1&b=1&s=612x612&w=0&k=20&c=S8nKny7gXpBfibxoP6Yv2-PXbtpdltPFs_ozKNacUF4=' },
    { id: 23, title: 'Camisa de Vestir Slim Fit', price: 50, category: 'Clothing', image: 'https://images.unsplash.com/photo-1603251578711-3290ca1a0187?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2FtaXNhJTIwZGUlMjBWZXN0aXIlMjBTbGltJTIwRml0fGVufDB8fDB8fHww' },
    { id: 24, title: 'Traje Completo Elegante', price: 250, category: 'Clothing', image: 'https://media.istockphoto.com/id/1079640784/photo/men-elegant-clothing-in-a-store-in-paris-2018.jpg?s=612x612&w=0&k=20&c=A_ljqTLEMTN04kN-N14Sj9HXrzKRiuiEl0aWUaRXoCs=' },
    { id: 25, title: 'Pantalón Corto de Lino', price: 25, category: 'Clothing', image: 'https://images.unsplash.com/photo-1687226426353-498d40ec6fbf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 26, title: 'Set de Calcetines de Algodón', price: 15, category: 'Clothing', image: 'https://media.istockphoto.com/id/2251758557/es/foto/conjunto-de-calcetines-tipo-redondo-con-tres-rayas-en-beige-gris-y-granate-sobre-fondo-blanco.webp?a=1&b=1&s=612x612&w=0&k=20&c=L2JCU5lMA54pvzEtxK98PqD6bTdzQwn6TZsJvEugmxU=' },

    // --- ACCESSORIES (12 productos) ---
    { id: 27, title: 'Mochila Urbana Antirrobo', price: 65, category: 'Accessories', image: 'https://picsum.photos/seed/27/400/400' },
    { id: 28, title: 'Lentes de Sol Polarizados', price: 45, category: 'Accessories', image: 'https://picsum.photos/seed/28/400/400' },
    { id: 29, title: 'Cinturón de Cuero Genuino', price: 30, category: 'Accessories', image: 'https://picsum.photos/seed/29/400/400' },
    { id: 30, title: 'Billetera Minimalista con RFID', price: 25, category: 'Accessories', image: 'https://picsum.photos/seed/30/400/400' },
    { id: 31, title: 'Bufanda de Lana Suave', price: 20, category: 'Accessories', image: 'https://picsum.photos/seed/31/400/400' },
    { id: 32, title: 'Gorra de Béisbol Ajustable', price: 18, category: 'Accessories', image: 'https://picsum.photos/seed/32/400/400' },
    { id: 33, title: 'Reloj Clásico de Cuarzo', price: 85, category: 'Accessories', image: 'https://picsum.photos/seed/33/400/400' },
    { id: 34, title: 'Collar de Plata de Ley', price: 55, category: 'Accessories', image: 'https://picsum.photos/seed/34/400/400' },
    { id: 35, title: 'Anillo de Diseño Moderno', price: 40, category: 'Accessories', image: 'https://picsum.photos/seed/35/400/400' },
    { id: 36, title: 'Pulsera de Cuero Trenzado', price: 15, category: 'Accessories', image: 'https://picsum.photos/seed/36/400/400' },
    { id: 37, title: 'Bolso de Mano Elegante', price: 95, category: 'Accessories', image: 'https://picsum.photos/seed/37/400/400' },
    { id: 38, title: 'Paraguas Compacto Resistente', price: 22, category: 'Accessories', image: 'https://picsum.photos/seed/38/400/400' },

    // --- HOME (12 productos) ---
    { id: 39, title: 'Lámpara de Escritorio LED', price: 35, category: 'Home', image: 'https://picsum.photos/seed/39/400/400' },
    { id: 40, title: 'Silla Ergonómica de Oficina', price: 180, category: 'Home', image: 'https://picsum.photos/seed/40/400/400' },
    { id: 41, title: 'Set de Cojines Decorativos', price: 40, category: 'Home', image: 'https://picsum.photos/seed/41/400/400' },
    { id: 42, title: 'Manta Polar Ultra Suave', price: 25, category: 'Home', image: 'https://picsum.photos/seed/42/400/400' },
    { id: 43, title: 'Taza de Cerámica Artesanal', price: 12, category: 'Home', image: 'https://picsum.photos/seed/43/400/400' },
    { id: 44, title: 'Planta Artificial Decorativa', price: 28, category: 'Home', image: 'https://picsum.photos/seed/44/400/400' },
    { id: 45, title: 'Cuadro Abstracto Moderno', price: 65, category: 'Home', image: 'https://picsum.photos/seed/45/400/400' },
    { id: 46, title: 'Reloj de Pared Minimalista', price: 30, category: 'Home', image: 'https://picsum.photos/seed/46/400/400' },
    { id: 47, title: 'Vela Aromática de Lavanda', price: 15, category: 'Home', image: 'https://picsum.photos/seed/47/400/400' },
    { id: 48, title: 'Espejo Redondo con Marco', price: 55, category: 'Home', image: 'https://picsum.photos/seed/48/400/400' },
    { id: 49, title: 'Alfombra Suave para Salón', price: 90, category: 'Home', image: 'https://picsum.photos/seed/49/400/400' },
    { id: 50, title: 'Organizador de Escritorio', price: 20, category: 'Home', image: 'https://picsum.photos/seed/50/400/400' }
  ];

  // Esta es la función mágica que usará la nueva página
  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }
}