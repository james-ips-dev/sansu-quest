// /src/engine/FactorOrderValidator.js

/**
 * Validates Japanese elementary math strict multiplication factor order:
 * (1つ分の数 / Items per 1 Group) × (いくつ分 / Number of Groups) = (ぜんぶの数 / Total)
 */
export function validateMultiplicationOrder(userResponse, expected) {
  const userAns = Number(userResponse?.answer);
  const expAns = Number(expected?.answer);
  const isTotalCorrect = !Number.isNaN(userAns) && userAns === expAns;

  if (expected?.strictOrder && userResponse?.multiplicand !== undefined && userResponse?.multiplier !== undefined) {
    const uM1 = Number(userResponse.multiplicand);
    const uM2 = Number(userResponse.multiplier);
    const eM1 = Number(expected.multiplicand);
    const eM2 = Number(expected.multiplier);

    const isOrderCorrect = uM1 === eM1 && uM2 === eM2;
    const isSwapped = uM1 === eM2 && uM2 === eM1;

    if (isTotalCorrect && isSwapped && eM1 !== eM2) {
      return {
        isCorrect: false,
        isPedagogicalWarning: true,
        feedback: {
          en: `Your total (${expAns}) is right, but watch the order! In Japanese math, we write (Items in 1 group: ${eM1}) × (Number of groups: ${eM2}). Try swapping them!`,
          ja: `こたえの ${expAns} は合っていますが、しきの順番に気をつけよう！「1つ分の数（${eM1}）× いくつ分（${eM2}）」の順番でかいてみよう！`
        }
      };
    }

    if (!isOrderCorrect || !isTotalCorrect) {
      return {
        isCorrect: false,
        isPedagogicalWarning: false,
        feedback: {
          en: `Correct equation: ${eM1} × ${eM2} = ${expAns}`,
          ja: `ただしい しきと こたえ： ${eM1} × ${eM2} = ${expAns}`
        }
      };
    }

    return { isCorrect: true };
  }

  return {
    isCorrect: isTotalCorrect,
    feedback: isTotalCorrect
      ? null
      : {
          en: `The correct answer is ${expAns}.`,
          ja: `ただしい こたえは ${expAns} です。`
        }
  };
}
