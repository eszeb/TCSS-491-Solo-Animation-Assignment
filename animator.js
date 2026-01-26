class Animator {
	constructor(spritesheet, xStart, yStart, width, height, frameCount, frameDuration) {
		Object.assign(this, { spritesheet, xStart, yStart, width, height, frameCount, frameDuration })

		this.elapsedTime = 0;
		this.totalTime = this.frameCount * this.frameDuration;
	};
	
	drawFrame(tick, ctx, x, y) {
		// increment time based on how long its been since function was last called
		this.elapsedTime += tick;
		
		// repeat animation if full frame cycle is complete
		if (this.elapsedTime > this.totalTime)
			this.elapsedTime -= this.totalTime;

		// get current frame
		let frame = this.currentFrame();

		ctx.drawImage(this.spritesheet,
			this.xStart + this.width * frame, this.yStart,  // source x & y
			this.width, this.height,  						// source width & height
			x, y,   				  // destination x & y
			this.width * 5, this.height * 5   // destination width & height
		);
	};
	
	
	currentFrame(ctx) {
		return Math.floor(this.elapsedTime / this.frameDuration);
	};

	isDone() {
		return (this.elapsedTime >= this.totalTime);
	};
}