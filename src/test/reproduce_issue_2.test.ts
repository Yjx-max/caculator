
import Compiler from "@/compiler/Compiler";

type VariableList = Map<string, string>;

function calculate(formula: string[], variables: VariableList = new Map()): string {
    return new Compiler(formula, variables).compile();
}

describe("Reproduce Issue 2", () => {

    test("Integral with dx outside brackets", () => {
        // ['\\smallint_{0}^{2}(', '1', ')', 'dx']
        const formula = ['\\smallint_{0}^{2}(', '1', ')', 'dx'];
        const result = calculate(formula);
        console.log("Result:", result);
        expect(result).not.toBe("NaN");
    });
});
