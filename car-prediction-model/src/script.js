export const getData = async () => {
  const resp = await fetch("https://storage.googleapis.com/tfjs-tutorials/carsData.json")
  const data = await resp.json();
  const cleaned = data.map(car => ({
    mpg: car.Miles_per_Gallon,
    hosepower: car.Horsepower
  }))
    .filter(car => (car.mpg != null && car.hosepower != null));
  console.log(cleaned)
  return cleaned;
}

export const run = async () => {
  const data = await getData();
  const values = data.map(d => ({
    x: d.hosepower,
    y: d.mpg
  }));

  tfvis.render.scatterplot(
    { name: 'Horsepower v MPG' },
    { values },
    {
      xLabel: 'Horsepower',
      yLabel: 'MPG',
      height: 300
    }
  );


}