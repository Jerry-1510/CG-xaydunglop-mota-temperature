function Temperature(celsius) {
  const ABSOLUTE_ZERO = -273;

  if (celsius < ABSOLUTE_ZERO) {
    throw new Error("Nhiệt độ không thể nhỏ hơn -273°C (không tồn tại).");
  }

  this.celsius = celsius;

  this.toFahrenheit = function () {
    return (this.celsius * 9) / 5 + 32;
  };

  this.toKelvin = function () {
    return this.celsius + 273.15;
  };

  this.setCelsius = function (newTemp) {
    if (newTemp < ABSOLUTE_ZERO) {
      throw new Error("Nhiệt độ không hợp lệ.");
    }
    this.celsius = newTemp;
  };
}
