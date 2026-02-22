const fileInput = document.getElementById("fileInput") as HTMLInputElement;

fileInput!.addEventListener("change", () => {
  const file = fileInput.files![0];
  if (file) {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      const fileContent = fileReader.result as string;
      const lines = fileContent.split("\n");

      let increasing: boolean;
      let safe_lines: number = 0;

      lines.forEach((line) => {
        const reports: number[] = line.split(" ").map((l: string) => Number(l));
        increasing = reports[0] < reports[1];
        let isSafe: boolean = true;
        let index: number = 0;

        while (isSafe && index < reports.length - 1) {
          let diff: number = reports[index] - reports[index + 1];

          if (increasing === reports[index] < reports[index + 1]) {
            if (diff === 0 || Math.abs(diff) > 3) {
              isSafe = false;
            }
          } else {
            isSafe = false;
          }
          index++;
        }
        if (isSafe) {
          safe_lines++;
        }
      });
      console.log(safe_lines);
    };
    fileReader.readAsText(file);
  }
});
