const fileInput = document.getElementById("fileInput") as HTMLInputElement;

fileInput!.addEventListener("change", () => {
  const file = fileInput.files![0];
  if (file) {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      const fileContent = fileReader.result as string;
      const lines = fileContent.split("\n");

      const rExp1: RegExp = /mul\((\d{1,3}),(\d{1,3})\)/g;
      const rExp2: RegExp = /((don't)|(do))[()]{2}/g;

      let sum: number = 0;

      lines.forEach((line: string) => {
        if (line === "") {
        }
        const matches: RegExpMatchArray | null = line.match(rExp1);
        const dos: RegExpMatchArray | null = line.match(rExp2);
        dos?.unshift("");

        console.log(matches);
        console.log(dos);

        let textPointer: number = 0;
        const positions = dos?.map((d) => {
          const pos = line.indexOf(d, textPointer);
          textPointer = pos + 1;
          return pos;
        });
        console.log(positions);
        let dosIndex: number = 0;

        matches?.forEach((match) => {
          const pos = line.indexOf(match, positions?.[dosIndex]);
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
