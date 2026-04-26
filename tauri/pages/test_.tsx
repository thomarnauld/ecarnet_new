const Home = (props: any) => {
  type UserScores = { [key: string]: number };

  function getRanks(data: UserScores): { [key: string]: number } {
    // Convert the object into an array of [key, value] pairs
    const entries = Object.entries(data);

    // Sort the array based on the scores in descending order
    const sortedEntries = entries.sort((a, b) => b[1] - a[1]);

    // Create a new object to store the ranks
    const ranks: { [key: string]: number } = {};
    let currentRank = 1;

    // Assign ranks to each user, considering ties
    sortedEntries.forEach(([user, score], index) => {
      if (index > 0 && score < sortedEntries[index - 1][1]) {
        currentRank = index + 1;
      }
      ranks[user] = currentRank;
    });

    return ranks;
  }

  function calculatePeriodData(data: any, coef: any, periodArr: string[]) {
    const result: any = {};
    const rank: any = {};
    const coef_ = Object.values(coef);
    const sumCoef: any = coef_.reduce((acc: any, cur: any) => {
      return (acc = acc + cur);
    }, 0);

    for (const student of Object.keys(data)) {
      result[student] = {};

      for (const period of periodArr) {
        const lessons = data[student][period];
        const classeScores: number[] = [];
        const compoScores: number[] = [];

        result[student][period] = {
          classe: 0,
          compo: 0,
          general: 0,
          lessons: {},
        };

        for (const lesson of Object.keys(coef)) {
          const classeScore = lessons[lesson].classe * coef[lesson];
          const compoScore = lessons[lesson].compo * coef[lesson];

          classeScores.push(classeScore);
          compoScores.push(compoScore);

          result[student][period].lessons[lesson] =
            (lessons[lesson].classe + lessons[lesson].compo) / 2;
        }

        result[student][period].classe = calculateAverage(
          classeScores,
          sumCoef
        );
        result[student][period].compo = calculateAverage(compoScores, sumCoef);
        result[student][period].general =
          (result[student][period].classe + result[student][period].compo) / 2;
      }
    }
    const resultEntries = Object.entries(result);

    for (const period of periodArr) {
      rank[period] = {};
      const compoRank = resultEntries.reduce(
        (acc: any, cur: any) =>
          (acc = { ...acc, [cur[0]]: cur[1][period].compo }),
        {}
      );
      const classeRank = resultEntries.reduce(
        (acc: any, cur: any) =>
          (acc = { ...acc, [cur[0]]: cur[1][period].classe }),
        {}
      );
      const generalRank = resultEntries.reduce(
        (acc: any, cur: any) =>
          (acc = { ...acc, [cur[0]]: cur[1][period].general }),
        {}
      );

      rank[period].lessons = {};
      for (const lesson of Object.keys(coef)) {
        const lr = resultEntries.reduce(
          (acc: any, cur: any) =>
            (acc = { ...acc, [cur[0]]: cur[1][period]?.lessons?.[lesson] }),
          {}
        );
        rank[period].lessons[lesson] = getRanks(lr);
      }
      rank[period].compo = getRanks(compoRank);
      rank[period].classe = getRanks(classeRank);
      rank[period].general = getRanks(generalRank);
    }

    return { rank, result };
  }

  function calculateAverage(scores: number[], sumCoef: any) {
    return scores.reduce((sum, score) => sum + score, 0) / sumCoef;
  }

  // Example usage
  const data = {
    abalo: {
      period1: {
        fr: { classe: 15, compo: 4 },
        ang: { classe: 6, compo: 12 },
        svt: { classe: 17, compo: 19 },
      },
      period2: {
        fr: { classe: 14, compo: 9 },
        ang: { classe: 8, compo: 19 },
        svt: { classe: 15, compo: 9 },
      },
    },
    afi: {
      period1: {
        fr: { classe: 4, compo: 8 },
        ang: { classe: 4, compo: 8 },
        svt: { classe: 4, compo: 8 },
      },
      period2: {
        fr: { classe: 4, compo: 8 },
        ang: { classe: 4, compo: 8 },
        svt: { classe: 4, compo: 8 },
      },
    },
  };

  return <></>;
};

export default Home;
