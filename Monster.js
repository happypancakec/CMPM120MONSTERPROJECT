class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};

        // Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;

        this.aKey = null;
        this.dKey = null;
        this.sKey = null;
        this.fKey = null;

        this.moveSpeed = 2;
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML =
            '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>';
    }

    create() {
        let my = this.my;

        // keyboard input
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);

        // body
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        // eyes
        my.sprite.leftEye = this.add.sprite(this.bodyX - 25, this.bodyY - 20, "monsterParts", "eye_yellow.png");
        my.sprite.rightEye = this.add.sprite(this.bodyX + 25, this.bodyY - 20, "monsterParts", "eye_yellow.png");

        // mouths
        my.sprite.smile = this.add.sprite(this.bodyX, this.bodyY + 38, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangs = this.add.sprite(this.bodyX, this.bodyY + 38, "monsterParts", "mouth_closed_fangs.png");

        // make mouths easier to see
        my.sprite.smile.setScale(1.5);
        my.sprite.fangs.setScale(1.8);

        // keep mouths in front
        my.sprite.smile.setDepth(10);
        my.sprite.fangs.setDepth(10);

        my.sprite.fangs.visible = false;

        // arms
        my.sprite.leftArm = this.add.sprite(this.bodyX - 95, this.bodyY - 10, "monsterParts", "arm_greenA.png");
        my.sprite.leftArm.flipX = true;
        my.sprite.rightArm = this.add.sprite(this.bodyX + 95, this.bodyY - 10, "monsterParts", "arm_greenA.png");

        // legs
        my.sprite.leftLeg = this.add.sprite(this.bodyX - 35, this.bodyY + 95, "monsterParts", "leg_greenA.png");
        my.sprite.leftLeg.flipX = true;
        my.sprite.rightLeg = this.add.sprite(this.bodyX + 35, this.bodyY + 95, "monsterParts", "leg_greenA.png");

        // head accessories
        my.sprite.leftHorn = this.add.sprite(this.bodyX - 40, this.bodyY - 95, "monsterParts", "detail_green_horn_large.png");
        my.sprite.leftHorn.flipX = true;
        my.sprite.rightHorn = this.add.sprite(this.bodyX + 40, this.bodyY - 95, "monsterParts", "detail_green_horn_large.png");

        my.sprite.leftEar = this.add.sprite(this.bodyX - 75, this.bodyY - 40, "monsterParts", "detail_green_ear.png");
        my.sprite.leftEar.flipX = true;
        my.sprite.rightEar = this.add.sprite(this.bodyX + 75, this.bodyY - 40, "monsterParts", "detail_green_ear.png");
    }

    update() {
        let my = this.my;

        // mouth toggle
        if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
            my.sprite.smile.visible = true;
            my.sprite.fangs.visible = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
            my.sprite.smile.visible = false;
            my.sprite.fangs.visible = true;
        }

        // movement
        if (this.aKey.isDown && !this.dKey.isDown) {
            for (let key in my.sprite) {
                my.sprite[key].x -= this.moveSpeed;
            }
        }

        if (this.dKey.isDown && !this.aKey.isDown) {
            for (let key in my.sprite) {
                my.sprite[key].x += this.moveSpeed;
            }
        }
    }
}