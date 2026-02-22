const fileInput = document.getElementById("fileInput") as HTMLInputElement;

const problemDampener = (levels: number[]): boolean => {
  let isSafe = false;
  let index: number = 0;
  while (!isSafe && index < levels.length) {
    let reduced_levels = levels.filter((_, i) => i != index);
    isSafe = prooveSafety(reduced_levels, true);
    index++;
  }
  return isSafe;
};

const prooveSafety = (report: number[], reduced: boolean = false): boolean => {
  const increasing: boolean = report[0] < report[1];
  let isSafe: boolean = true;
  let index: number = 0;

  while (isSafe && index < report.length - 1) {
    let diff: number = report[index] - report[index + 1];

    if (increasing === report[index] < report[index + 1]) {
      if (diff === 0 || Math.abs(diff) > 3) {
        isSafe = reduced ? false : problemDampener(report);
      }
    } else {
      isSafe = reduced ? false : problemDampener(report);
    }
    index++;
  }

  return isSafe;
};

fileInput!.addEventListener("change", () => {
  const file = fileInput.files![0];
  if (file) {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      const fileContent = fileReader.result as string;
      const lines = fileContent.split("\n");

      let safe_lines: number = 0;

      lines.forEach((report) => {
        const levels: number[] = report
          .split(" ")
          .map((l: string) => Number(l));

        if (prooveSafety(levels)) {
          safe_lines++;
        }
      });
      console.log(safe_lines);
    };
    fileReader.readAsText(file);
  }
});
