const getCurrentDateTime = () => {
  return new Date().toISOString().replace("T", " ").split(".")[0];
};

console.log(getCurrentDateTime());
