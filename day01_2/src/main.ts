const fileInput = document.getElementById("fileInput") as HTMLInputElement;

fileInput!.addEventListener("change", () => {
  const file = fileInput.files![0];
  if (file) {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      const fileContent = fileReader.result as string;
      const lines = fileContent.split("\n");
      const leftArray: number[] = [];
      const rightArray: number[] = [];
      lines.forEach((line) => {
        const [left, right] = line.split("   ");
        leftArray.push(Number(left));
        rightArray.push(Number(right));
      });
      let sum = 0;
      leftArray.forEach((lNum) => {
        let counter = 0;
        rightArray.forEach((rNum) => {
          if (rNum === lNum) counter++;
        });
        sum += counter * lNum;
      });
      console.log(sum);
    };
    fileReader.readAsText(file);
  }
});
