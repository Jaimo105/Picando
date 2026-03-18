class Inicio extends Phaser.Scene {

    constructor(){
        super("Inicio");
    }

    create(){

        // fondo
        this.cameras.main.setBackgroundColor("#1a1a1a");
        this.add.image(1200, 300, 'AAAA').setScale(0.5);
       
        // titulo
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 120,
            "¡Bienvenido!",
            {
                fontSize: "40px",
                color: "#ff0000"
            }
        ).setOrigin(0.5);

        // instrucciones
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 40,
            "A trabajar",
            {
                fontSize: "30px",
                align: "center",
                color: "#ffffff"
            }
        ).setOrigin(0.5);

        // boton jugar
        let boton = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 80,
            "Ya",
            {
                fontSize: "32px",
                color: "#ffffff",
                backgroundColor: "#000",
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();

        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });

        // efecto hover
        boton.on("pointerover", () => {
            boton.setStyle({ color: "#ffff00" });
        });

        boton.on("pointerout", () => {
            boton.setStyle({ color: "#ffffff" });
        });

    }

}