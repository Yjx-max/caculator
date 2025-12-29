
import Compiler from "@/compiler/Compiler";

type VariableList = Map<string, string>;

function calculate(formula: string[], variables: VariableList = new Map()): string {
    return new Compiler(formula, variables).compile();
}

describe("Reproduce Issue 3", () => {

    test("Integral calculation result", () => {
        // \smallint_{0}^{2}( x ^2 ) dx
        // x^2 integrated from 0 to 2 is [x^3/3] from 0 to 2 = 8/3 ≈ 2.6666666666666665
        const formula = ['\\smallint_{0}^{2}(', 'x', '^2', ')', 'dx'];
        const result = parseFloat(calculate(formula));
        console.log("Result:", result);
        expect(result).toBeCloseTo(8 / 3, 1);
    });
});
