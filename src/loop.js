const colors = [
    'green',
    'yellow',
    'blue',
    'orange',
    'pink',
];

for (let index = 0; index < colors.length; index++) {
    const color = colors[index];
    // console.log(color);
}

for (const color of colors) {
    // console.log(color);
}

const printColor = (color) => console.log(color);

colors.forEach(printColor);