class StoreEmployee {
	constructor(game) {
		this.game = game;
		
		this.spritesheet = ASSET_MANAGER.getAsset("./StoreEmployee.png");
		
		this.x = 20
		this.y = 20
		this.speed = 50;
		this.direction = 0;

		this.animations = [];
		this.loadAnimations();
	};

	// animator takes a spritesheet, starting X & Y,
	// sprite width & height, frame count, and frame duration		
	loadAnimations() {
		// 0 WALK DOWN
		this.animations.push(new Animator(this.spritesheet, 0, 180, 20, 20, 4, 0.2));
		
		// 1 WALK DOWN-RIGHT
		this.animations.push(new Animator(this.spritesheet, 0, 200, 20, 20, 4, 0.2));
		
		// 2 WALK RIGHT
		this.animations.push(new Animator(this.spritesheet, 0, 220, 20, 20, 4, 0.2));
		
		// 3 WALK UP-RIGHT
		this.animations.push(new Animator(this.spritesheet, 0, 240, 20, 20, 4, 0.2));
		
		// 4 WALK UP
		this.animations.push(new Animator(this.spritesheet, 0, 260, 20, 20, 4, 0.2));
		
		// 5 WALK UP-LEFT
		this.animations.push(new Animator(this.spritesheet, 0, 280, 20, 20, 4, 0.2));
		
		// 6 WALK LEFT
		this.animations.push(new Animator(this.spritesheet, 0, 300, 20, 20, 4, 0.2));
		
		// 7 WALK DOWN-LEFT
		this.animations.push(new Animator(this.spritesheet, 0, 320, 20, 20, 4, 0.2));
  	}

	update() {
		// Default to down position
		this.direction = 0; 

		// 1 WALK DOWN-RIGHT
		if ((this.game.keys.s || this.game.keys.ArrowDown) && (this.game.keys.d || this.game.keys.ArrowRight)) {
			this.direction = 1;
			this.x += this.speed * this.game.clockTick; // TODO : fix so not 2x fast when going in diagonal
			this.y += this.speed * this.game.clockTick;
		}
		
		// 3 WALK UP-RIGHT
		else if ((this.game.keys.w || this.game.keys.ArrowUp) && (this.game.keys.d || this.game.keys.ArrowRight)) {
			this.direction = 3;
			this.x += this.speed * this.game.clockTick;
			this.y -= this.speed * this.game.clockTick;
		}

		// 5 WALK UP-LEFT
		else if ((this.game.keys.w || this.game.keys.ArrowUp) && (this.game.keys.a || this.game.keys.ArrowLeft)) {
			this.direction = 5;
			this.x -= this.speed * this.game.clockTick;
			this.y -= this.speed * this.game.clockTick;
		}
		
		// 7 WALK DOWN-LEFT
		else if ((this.game.keys.a || this.game.keys.ArrowLeft) && (this.game.keys.s || this.game.keys.ArrowDown)) {
			this.direction = 7;
			this.x -= this.speed * this.game.clockTick;
			this.y += this.speed * this.game.clockTick;
		}
		
		// 0 WALK DOWN
		else if (this.game.keys.s || this.game.keys.ArrowDown) {
			this.direction = 0;
			this.y += this.speed * this.game.clockTick;
		}
		
		// 2 WALK RIGHT
		else if (this.game.keys.d || this.game.keys.ArrowRight) {
			this.direction = 2;
			this.x += this.speed * this.game.clockTick;
		}

		// 4 WALK UP
		else if (this.game.keys.w || this.game.keys.ArrowUp) {
			this.direction = 4;
			this.y -= this.speed * this.game.clockTick;
		}

		// 6 WALK LEFT
		else if (this.game.keys.a || this.game.keys.ArrowLeft) {
			this.direction = 6;
			this.x -= this.speed * this.game.clockTick;
		}

		// if the sprite runs off the screen
		if (this.x < 0) this.x = this.game.ctx.canvas.width;
		if (this.y < 0) this.y = this.game.ctx.canvas.height;
		if (this.x > this.game.ctx.canvas.width) this.x = 0;
		if (this.y > this.game.ctx.canvas.height) this.y = 0;
	};

	draw(ctx) {
		this.animations[this.direction].drawFrame(this.game.clockTick, ctx, this.x, this.y);
	};
}