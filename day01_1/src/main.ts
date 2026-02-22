const fileInput = document.getElementById("fileInput") as HTMLInputElement;

fileInput!.addEventListener("change", () => {
  const file = fileInput.files![0];
  if (file) {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      const fileContent = fileReader.result as string;
      const lines = fileContent.split("\n");
      // Initialize left and right Array
      const leftArray: number[] = [];
      const rightArray: number[] = [];

      // Walk the input line by line
      // split left and right and insert them to theier arrays
      lines.forEach((line) => {
        const [left, right] = line.split("   ");
        leftArray.push(Number(left));
        rightArray.push(Number(right));
      });
      leftArray.sort((a, b) => a - b);
      rightArray.sort((a, b) => a - b);
      let sum = 0;
      leftArray.forEach((lNum, index) => {
        const diff = Math.abs(lNum - rightArray[index]);
        sum += diff;
      });
      console.log(sum);
    };
    fileReader.readAsText(file);
  }
});
