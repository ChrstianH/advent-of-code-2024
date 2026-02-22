const fileInput = document.getElementById("fileInput") as HTMLInputElement;

fileInput!.addEventListener("change", () => {
  const file = fileInput.files![0];
  if (file) {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      const fileContent = fileReader.result as string;
      const lines = fileContent.split("\n");

      const rExp: RegExp = /mul\((\d{1,3}),(\d{1,3})\)/gm;
      let sum: number = 0;

      lines.forEach((line: string) => {
        const matches: RegExpMatchArray | null = line.match(rExp);

        matches?.forEach((match: string) => {
          let f1: string, f2: string;
          [f1, f2] = match.replace("mul(", "").replace(")", "").split(",");
          const product = Number(f1) * Number(f2);
          sum += product;
        });
      });
      console.log(sum);
    };
    fileReader.readAsText(file);
  }
});
