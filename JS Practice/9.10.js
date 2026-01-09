const getCar = (carName) => {
  if (carName in cars) {
    console.log(cars[carName]);
  } else {
    console.log('Авто не найдено');
  }
};
