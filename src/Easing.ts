export type EasingFunction = (amount: number) => number

export type EasingFunctionGroup = {
	In: EasingFunction
	Out: EasingFunction
	InOut: EasingFunction
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures Object.is(result, amount)
 */
function linearNone(amount: number): number {
	return amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures Object.is(result, amount)
 */
function linearIn(amount: number): number {
	return amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures Object.is(result, amount)
 */
function linearOut(amount: number): number {
	return amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures Object.is(result, amount)
 */
function linearInOut(amount: number): number {
	return amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quadraticIn(amount: number): number {
	return amount * amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quadraticOut(amount: number): number {
	return amount * (2 - amount)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quadraticInOut(amount: number): number {
	amount *= 2
	if (amount < 1) {
		return 0.5 * amount * amount
	}

	--amount
	return -0.5 * (amount * (amount - 2) - 1)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function cubicIn(amount: number): number {
	return amount * amount * amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function cubicOut(amount: number): number {
	--amount
	return amount * amount * amount + 1
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function cubicInOut(amount: number): number {
	amount *= 2
	if (amount < 1) {
		return 0.5 * amount * amount * amount
	}
	amount -= 2
	return 0.5 * (amount * amount * amount + 2)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quarticIn(amount: number): number {
	return amount * amount * amount * amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quarticOut(amount: number): number {
	--amount
	return 1 - amount * amount * amount * amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quarticInOut(amount: number): number {
	amount *= 2
	if (amount < 1) {
		return 0.5 * amount * amount * amount * amount
	}

	amount -= 2
	return -0.5 * (amount * amount * amount * amount - 2)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quinticIn(amount: number): number {
	return amount * amount * amount * amount * amount
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quinticOut(amount: number): number {
	--amount
	return amount * amount * amount * amount * amount + 1
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function quinticInOut(amount: number): number {
	amount *= 2
	if (amount < 1) {
		return 0.5 * amount * amount * amount * amount * amount
	}

	amount -= 2
	return 0.5 * (amount * amount * amount * amount * amount + 2)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures result >= 0
 * @ensures amount !== 1 || result === 1
 */
function sinusoidalIn(amount: number): number {
	return 1 - Math.sin(((1.0 - amount) * Math.PI) / 2)
}

/**
 * @requires Number.isFinite((amount * Math.PI) / 2)
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 */
function sinusoidalOut(amount: number): number {
	return Math.sin((amount * Math.PI) / 2)
}

/**
 * @requires Number.isFinite(Math.PI * (0.5 - amount))
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0.5 || result === 0.5
 */
function sinusoidalInOut(amount: number): number {
	return 0.5 * (1 - Math.sin(Math.PI * (0.5 - amount)))
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function exponentialIn(amount: number): number {
	return amount === 0 ? 0 : Math.pow(1024, amount - 1)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function exponentialOut(amount: number): number {
	return amount === 1 ? 1 : 1 - Math.pow(2, -10 * amount)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function exponentialInOut(amount: number): number {
	if (amount === 0) {
		return 0
	}

	if (amount === 1) {
		return 1
	}

	amount *= 2
	if (amount < 1) {
		return 0.5 * Math.pow(1024, amount - 1)
	}

	return 0.5 * (-Math.pow(2, -10 * (amount - 1)) + 2)
}

/**
 * @requires 1 - amount * amount >= 0
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function circularIn(amount: number): number {
	return 1 - Math.sqrt(1 - amount * amount)
}

/**
 * @requires 1 - (amount - 1) * (amount - 1) >= 0
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function circularOut(amount: number): number {
	--amount
	return Math.sqrt(1 - amount * amount)
}

/**
 * @requires amount * 2 >= 1 || 1 - (amount * 2) * (amount * 2) >= 0
 * @requires amount * 2 < 1 || 1 - (amount * 2 - 2) * (amount * 2 - 2) >= 0
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function circularInOut(amount: number): number {
	amount *= 2
	if (amount < 1) {
		return -0.5 * (Math.sqrt(1 - amount * amount) - 1)
	}
	amount -= 2
	return 0.5 * (Math.sqrt(1 - amount * amount) + 1)
}

/**
 * @requires Number.isFinite(10 * (amount - 1))
 * @requires Number.isFinite((amount - 1.1) * 5 * Math.PI)
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function elasticIn(amount: number): number {
	if (amount === 0) {
		return 0
	}

	if (amount === 1) {
		return 1
	}

	return -Math.pow(2, 10 * (amount - 1)) * Math.sin((amount - 1.1) * 5 * Math.PI)
}

/**
 * @requires Number.isFinite(-10 * amount)
 * @requires Number.isFinite((amount - 0.1) * 5 * Math.PI)
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function elasticOut(amount: number): number {
	if (amount === 0) {
		return 0
	}

	if (amount === 1) {
		return 1
	}
	return Math.pow(2, -10 * amount) * Math.sin((amount - 0.1) * 5 * Math.PI) + 1
}

/**
 * @requires 0 <= amount && amount <= 1
 * @requires Number.isFinite(-10 * (amount * 2 - 1))
 * @requires Number.isFinite(10 * (amount * 2 - 1))
 * @requires Number.isFinite((amount * 2 - 1.1) * 5 * Math.PI)
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function elasticInOut(amount: number): number {
	if (amount === 0) {
		return 0
	}

	if (amount === 1) {
		return 1
	}

	amount *= 2

	if (amount < 1) {
		return -0.5 * Math.pow(2, 10 * (amount - 1)) * Math.sin((amount - 1.1) * 5 * Math.PI)
	}

	return 0.5 * Math.pow(2, -10 * (amount - 1)) * Math.sin((amount - 1.1) * 5 * Math.PI) + 1
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function backIn(amount: number): number {
	const s = 1.70158
	return amount === 1 ? 1 : amount * amount * ((s + 1) * amount - s)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function backOut(amount: number): number {
	const s = 1.70158
	if (amount === 0) return 0
	--amount
	return amount * amount * ((s + 1) * amount + s) + 1
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function backInOut(amount: number): number {
	const s = 1.70158 * 1.525
	amount *= 2
	if (amount < 1) {
		return 0.5 * (amount * amount * ((s + 1) * amount - s))
	}
	amount -= 2
	return 0.5 * (amount * amount * ((s + 1) * amount + s) + 2)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function bounceIn(amount: number): number {
	return 1 - bounceOut(1 - amount)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function bounceOut(amount: number): number {
	if (amount < 1 / 2.75) {
		return 7.5625 * amount * amount
	} else if (amount < 2 / 2.75) {
		amount -= 1.5 / 2.75
		return 7.5625 * amount * amount + 0.75
	} else if (amount < 2.5 / 2.75) {
		amount -= 2.25 / 2.75
		return 7.5625 * amount * amount + 0.9375
	} else {
		amount -= 2.625 / 2.75
		return 7.5625 * amount * amount + 0.984375
	}
}

/**
 * @requires 0 <= amount && amount <= 1
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function bounceInOut(amount: number): number {
	if (amount < 0.5) {
		return bounceIn(amount * 2) * 0.5
	}
	return bounceOut(amount * 2 - 1) * 0.5 + 0.5
}

/**
 * @requires 0 <= amount && amount <= 1
 * @requires Number.EPSILON <= power && power <= 10000
 * @ensures amount !== 0 || result === 0
 */
function powerIn(amount: number, power: number): number {
	return Math.pow(amount, power)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @requires Number.EPSILON <= power && power <= 10000
 * @ensures amount !== 1 || result === 1
 */
function powerOut(amount: number, power: number): number {
	return 1 - Math.pow(1 - amount, power)
}

/**
 * @requires 0 <= amount && amount <= 1
 * @requires Number.EPSILON <= power && power <= 10000
 * @ensures amount !== 0 || result === 0
 * @ensures amount !== 1 || result === 1
 */
function powerInOut(amount: number, power: number): number {
	return amount < 0.5 ? Math.pow(amount * 2, power) / 2 : (1 - Math.pow(2 - amount * 2, power)) / 2 + 0.5
}

/**
 * The Ease class provides a collection of easing functions for use with tween.js.
 */

export const Easing = Object.freeze({
	Linear: Object.freeze<EasingFunctionGroup & {None: EasingFunction}>({
		None: linearNone,
		In: linearIn,
		Out: linearOut,
		InOut: linearInOut,
	}),

	Quadratic: Object.freeze(<EasingFunctionGroup>{
		In: quadraticIn,
		Out: quadraticOut,
		InOut: quadraticInOut,
	}),

	Cubic: Object.freeze(<EasingFunctionGroup>{
		In: cubicIn,
		Out: cubicOut,
		InOut: cubicInOut,
	}),

	Quartic: Object.freeze(<EasingFunctionGroup>{
		In: quarticIn,
		Out: quarticOut,
		InOut: quarticInOut,
	}),

	Quintic: Object.freeze(<EasingFunctionGroup>{
		In: quinticIn,
		Out: quinticOut,
		InOut: quinticInOut,
	}),

	Sinusoidal: Object.freeze(<EasingFunctionGroup>{
		In: sinusoidalIn,
		Out: sinusoidalOut,
		InOut: sinusoidalInOut,
	}),

	Exponential: Object.freeze(<EasingFunctionGroup>{
		In: exponentialIn,
		Out: exponentialOut,
		InOut: exponentialInOut,
	}),

	Circular: Object.freeze(<EasingFunctionGroup>{
		In: circularIn,
		Out: circularOut,
		InOut: circularInOut,
	}),

	Elastic: Object.freeze(<EasingFunctionGroup>{
		In: elasticIn,
		Out: elasticOut,
		InOut: elasticInOut,
	}),

	Back: Object.freeze(<EasingFunctionGroup>{
		In: backIn,
		Out: backOut,
		InOut: backInOut,
	}),

	Bounce: Object.freeze(<EasingFunctionGroup>{
		In: bounceIn,
		Out: bounceOut,
		InOut: bounceInOut,
	}),

	generatePow(power = 4): EasingFunctionGroup {
		power = power < Number.EPSILON ? Number.EPSILON : power
		power = power > 10000 ? 10000 : power
		return {
			In(amount: number): number {
				return powerIn(amount, power)
			},
			Out(amount: number): number {
				return powerOut(amount, power)
			},
			InOut(amount: number): number {
				return powerInOut(amount, power)
			},
		}
	},
})

export default Easing
