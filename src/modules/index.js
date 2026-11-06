// /src/modules/index.js
import { ModuleRegistry } from "../engine/ModuleRegistry";

// Grade 1 (7 modules)
import {
  G1_NumbersTo10,
  G1_SingleDigitAddSub,
  G1_CherryAddition,
  G1_ThreeNumAndOrdinals
} from "./grade1/G1_CherryAddition";
import {
  G1_Shapes2D3D,
  G1_ClockReading,
  G1_PictureGraphs
} from "./grade1/G1_ClockReading";

// Grade 2 (7 modules)
import { G2_Kuku12x12 } from "./grade2/G2_Kuku12x12";
import {
  G2_PlaceValue10000,
  G2_HissanAddSub,
  G2_SimpleFractions,
  G2_TrianglesQuadsBoxes,
  G2_LengthCapacityTime,
  G2_TablesAndGraphs
} from "./grade2/G2_HissanAddSub";

// Grade 3 (7 modules)
import {
  G3_LargeNumbers100M,
  G3_HissanMult,
  G3_DivisionRemainders,
  G3_DecimalsAndFractions,
  G3_TrianglesAndCircles,
  G3_DistanceAndMass,
  G3_BarGraphsTables
} from "./grade3/G3_Modules";

// Grade 4 (7 modules)
import {
  G4_HugeNumbersRounding,
  G4_LongDivision2Digit,
  G4_OrderOfOperations,
  G4_DecimalsMixedFractions,
  G4_AnglesQuadsCubeNets,
  G4_AreaUnits,
  G4_LineGraphs2x2Tables
} from "./grade4/G4_Modules";

// Grade 5 (7 modules)
import {
  G5_NumberTheoryGcdLcm,
  G5_DecimalMultDiv,
  G5_UnlikeFractions,
  G5_PolygonAreaCircle,
  G5_VolumeAndUnitRates,
  G5_RatiosPercentagesWariai,
  G5_AveragesPieBandGraphs
} from "./grade5/G5_Modules";

// Grade 6 (4 modules)
import {
  G6_FractionMultDiv,
  G6_SymmetryCirclePrismScale,
  G6_AlgebraProportionSpeed,
  G6_StatsAndCombinatorics
} from "./grade6/G6_Modules";

const allCurriculumModules = [
  // Grade 1
  G1_NumbersTo10,
  G1_SingleDigitAddSub,
  G1_CherryAddition,
  G1_ThreeNumAndOrdinals,
  G1_Shapes2D3D,
  G1_ClockReading,
  G1_PictureGraphs,
  // Grade 2
  G2_PlaceValue10000,
  G2_HissanAddSub,
  G2_Kuku12x12,
  G2_SimpleFractions,
  G2_TrianglesQuadsBoxes,
  G2_LengthCapacityTime,
  G2_TablesAndGraphs,
  // Grade 3
  G3_LargeNumbers100M,
  G3_HissanMult,
  G3_DivisionRemainders,
  G3_DecimalsAndFractions,
  G3_TrianglesAndCircles,
  G3_DistanceAndMass,
  G3_BarGraphsTables,
  // Grade 4
  G4_HugeNumbersRounding,
  G4_LongDivision2Digit,
  G4_OrderOfOperations,
  G4_DecimalsMixedFractions,
  G4_AnglesQuadsCubeNets,
  G4_AreaUnits,
  G4_LineGraphs2x2Tables,
  // Grade 5
  G5_NumberTheoryGcdLcm,
  G5_DecimalMultDiv,
  G5_UnlikeFractions,
  G5_PolygonAreaCircle,
  G5_VolumeAndUnitRates,
  G5_RatiosPercentagesWariai,
  G5_AveragesPieBandGraphs,
  // Grade 6
  G6_FractionMultDiv,
  G6_SymmetryCirclePrismScale,
  G6_AlgebraProportionSpeed,
  G6_StatsAndCombinatorics
];

ModuleRegistry.registerAll(allCurriculumModules);

export { allCurriculumModules };
