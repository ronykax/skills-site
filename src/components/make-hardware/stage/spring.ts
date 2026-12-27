export class Spring {
  target: number;
  value: number;
  private readonly damping: number;
  private readonly stiffness: number;
  private velocity = 0;

  constructor(value: number, stiffness = 120, damping = 14) {
    this.value = value;
    this.target = value;
    this.stiffness = stiffness;
    this.damping = damping;
  }

  kick(velocity: number) {
    this.velocity += velocity;
  }

  update(seconds: number) {
    const force =
      (this.target - this.value) * this.stiffness -
      this.velocity * this.damping;
    this.velocity += force * seconds;
    this.value += this.velocity * seconds;
  }
}
