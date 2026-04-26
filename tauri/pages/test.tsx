const Home = (props: any) => {
  // Calculate ranks for each student based on averages
  function calculateRanks(students: any, key: any) {
    const sortedStudents = Object.keys(students).sort(
      (a, b) => students[b][key] - students[a][key]
    );
    const ranks: any = {};
    sortedStudents.forEach((student, index) => {
      ranks[student] = index + 1;
    });
    return ranks;
  }

  function calculateAveragesAndRanks(data: any) {
    const result: any = {};

    // Iterate over each period
    for (let period in data["student1"]) {
      result[period] = {};

      // Extract students' data for the current period
      const studentsData: any = {};
      for (let student in data) {
        studentsData[student] = data[student][period];
      }

      // Calculate averages for each student
      const averages: any = {};
      for (let student in studentsData) {
        const lessons = studentsData[student];
        averages[student] = { classe: 0, compo: 0, general: 0, lessons: {} };
        let classeSum = 0,
          compoSum = 0,
          count = 0;

        for (let lesson in lessons) {
          const classeScore = lessons[lesson].classe;
          const compoScore = lessons[lesson].compo;

          classeSum += classeScore;
          compoSum += compoScore;
          count++;

          averages[student].lessons[lesson] = {
            classe: classeScore,
            compo: compoScore,
            general: (classeScore + compoScore) / 2,
          };
        }

        averages[student].classe = classeSum / count;
        averages[student].compo = compoSum / count;
        averages[student].general =
          (averages[student].classe + averages[student].compo) / 2;
      }

      const classeRanks = calculateRanks(averages, "classe");
      const compoRanks = calculateRanks(averages, "compo");
      const generalRanks = calculateRanks(averages, "general");

      // Assign ranks and structure the result
      for (let student in averages) {
        result[period][student] = {
          classe: {
            average: averages[student].classe,
            rank: classeRanks[student],
          },
          compo: {
            average: averages[student].compo,
            rank: compoRanks[student],
          },
          general: {
            average: averages[student].general,
            rank: generalRanks[student],
          },
          lessons: {},
        };

        for (let lesson in averages[student].lessons) {
          result[period][student].lessons[lesson] = {
            classe: calculateRanks(averages, `lessons.${lesson}.classe`)[
              student
            ],
            compo: calculateRanks(averages, `lessons.${lesson}.compo`)[student],
            general: calculateRanks(averages, `lessons.${lesson}.general`)[
              student
            ],
          };
        }
      }
    }

    return result;
  }

  // Example usage
  const data = {
    student3: {
      period1: {
        fr: { classe: 20, compo: 20 },
        ang: { classe: 20, compo: 20 },
        svt: { classe: 20, compo: 7 },
      },
      period2: {
        fr: { classe: 5, compo: 2 },
        ang: { classe: 1, compo: 3 },
        svt: { classe: 6, compo: 7 },
      },
    },
    student1: {
      period1: {
        fr: { classe: 3, compo: 7 },
        ang: { classe: 13, compo: 1 },
        svt: { classe: 4, compo: 7 },
      },
      period2: {
        fr: { classe: 5, compo: 2 },
        ang: { classe: 1, compo: 3 },
        svt: { classe: 6, compo: 7 },
      },
    },
    student2: {
      period1: {
        fr: { classe: 4, compo: 5 },
        ang: { classe: 3, compo: 11 },
        svt: { classe: 14, compo: 1 },
      },
      period2: {
        fr: { classe: 15, compo: 12 },
        ang: { classe: 11, compo: 13 },
        svt: { classe: 16, compo: 17 },
      },
    },
  };

  return <></>;
};

export default Home;
