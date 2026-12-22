// Synthetic example from align_snapshots.py. Each row is a pair of portfolio returns.
const earlier = [[8,-4],[-6,3],[2,9],[-3,-7],[5,1],[4,-2]];
const later = [[3,5],[-2,8],[7,-4],[-6,4],[2,8],[-3,-6]];
const buttons = document.querySelectorAll(".steps button");
const width = earlier.length - (buttons.length - 1);
const reference = earlier.slice(0, width).flat();

for (const [id, data] of [["earlier", earlier], ["later", later]]) {
  const row = document.getElementById(id);
  for (const pair of data) {
    const column = document.createElement("div");
    for (const value of pair) {
      const number = document.createElement("span");
      number.textContent = value;
      column.append(number);
    }
    row.append(column);
  }
}
function compare(gap) {
  const candidate = later.slice(gap, gap + width).flat();
  const product = reference.reduce((sum, x, i) => sum + x * candidate[i], 0);
  const similarity = product / (Math.hypot(...reference) * Math.hypot(...candidate));
  document.getElementById("score").textContent = similarity.toFixed(3);
  for (const [id, start] of [["earlier", 0], ["later", gap]]) {
    document.querySelectorAll("#" + id + " div").forEach((column, index) => {
      column.classList.toggle("match", index >= start && index < start + width);
    });
  }
  buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(gap === i)));
}
buttons.forEach((button, i) => button.addEventListener("click", () => compare(i)));
compare(2);
document.getElementById("demo").hidden = false;
