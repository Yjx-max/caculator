
import Compiler from "@/compiler/Compiler";

type VariableList = Map<string, string>;

function calculate(formula: string[], variables: VariableList = new Map()): string {
    return new Compiler(formula, variables).compile();
}

describe("Reproduce Issue 4", () => {

    test("Integral of x from 0 to 2", () => {
        // \smallint_{0}^{2}( x ) dx
        // Expected: 2
        const formula = ['\\smallint_{0}^{2}(', 'x', ')', 'dx'];
        const result = parseFloat(calculate(formula));
        console.log("Result:", result);
        expect(result).toBeCloseTo(2, 1);
    });
});
