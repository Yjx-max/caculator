import DynamicToken from "@/compiler/token/DynamicToken";
import { TokenType } from "@/compiler/token/Token";
import Compiler from "@/compiler/Compiler";
import { NumberSys } from "@/types";

export default class IntToken extends DynamicToken {
    public readonly type: TokenType = TokenType.INT;

    public constructor(
        public a: number,
        public b: number,
        raw: string[],
        variables: Map<string, string>
    ) {
        super(raw, variables);
    }

    public evaluate(): number {
        if (!this.raw.includes("dx")) {
            for (let i = 0; i < this.raw.length - 1; i++) {
                if (this.raw[i] === "d" && this.raw[i + 1] === "x") {
                    this.raw[i] = "dx";
                    this.raw.splice(i + 1, 1);
                    i--;
                }
            }
        }

        if (!this.raw.includes("dx")) return NaN;

        // Remove dx from raw to avoid evaluating it as part of the integrand
        const integrandRaw = [...this.raw];
        const dxIndex = integrandRaw.lastIndexOf("dx");
        if (dxIndex !== -1) {
            integrandRaw.splice(dxIndex, 1);
        }

        const f = (x: number, currentDx: number): number => {
            const newVariables = new Map(this.variables);
            newVariables.set("dx", currentDx.toString()).set("x", x.toString());
            var compiler = new Compiler(integrandRaw, newVariables, false, NumberSys.DEC);
            return parseFloat(compiler.compile());
        }

        let dx = 0.1; // Initial step size
        const epsilon = 1e-4;
        const maxIterations = 20; // Prevent infinite loop

        for (let iter = 0; iter < maxIterations; iter++) {
            const n = Math.ceil((this.b - this.a) / dx);
            const adjustedDx = (this.b - this.a) / n;

            let sum1 = 0; // Left Riemann Sum
            let sum2 = 0; // Right Riemann Sum

            for (let i = 0; i < n; i++) {
                const xi = this.a + i * adjustedDx;
                const xi1 = this.a + (i + 1) * adjustedDx;

                sum1 += f(xi, adjustedDx) * adjustedDx;
                sum2 += f(xi1, adjustedDx) * adjustedDx;
            }

            if (Math.abs(sum1 - sum2) < epsilon) {
                return (sum1 + sum2) / 2;
            }

            dx /= 2;
        }

        // If not converged, return the best estimate (Trapezoidal rule)
        const n = Math.ceil((this.b - this.a) / dx);
        const adjustedDx = (this.b - this.a) / n;
        let sum = (f(this.a, adjustedDx) + f(this.b, adjustedDx)) / 2;
        for (let i = 1; i < n; i++) {
            sum += f(this.a + i * adjustedDx, adjustedDx);
        }
        return sum * adjustedDx;
    }
}
