/** Draws a row of rounded bars centred on the canvas; `heightAt` returns 0 to 1 for each bar. */
export function drawBars(
  canvas: HTMLCanvasElement,
  count: number,
  color: string,
  heightAt: (index: number) => number,
): void {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ratio = Math.min(window.devicePixelRatio, 2);
  const width = Math.round(canvas.clientWidth * ratio);
  const height = Math.round(canvas.clientHeight * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const slot = width / count;
  context.clearRect(0, 0, width, height);
  context.fillStyle = color;
  for (let index = 0; index < count; index++) {
    const bar = Math.max(slot * 0.42, heightAt(index) * height);
    context.beginPath();
    context.roundRect(
      index * slot + slot * 0.26,
      (height - bar) / 2,
      slot * 0.48,
      bar,
      slot * 0.24,
    );
    context.fill();
  }
}
