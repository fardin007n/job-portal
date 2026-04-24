import { t as __commonJSMin } from "./chunk-YKewjYmz.js";
//#region node_modules/k-convert/index.js
var require_k_convert = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		convertTo: (number) => {
			if (number < 1e3) return number.toString();
			let numberConverted = "", times = 0, aux = Math.trunc(number / 100) * 100;
			while (aux / 1e3 >= 1) {
				aux /= 1e3;
				times++;
			}
			numberConverted = `${aux}`;
			for (let i = 0; i < times; i++) numberConverted = numberConverted.concat("k");
			return numberConverted;
		},
		convertFrom: (string) => {
			let aux;
			for (let i = 0; i < string.length; i++) aux = string.toLowerCase().replace("k", "");
			aux = parseFloat(aux);
			for (let i = 0; i < string.length; i++) if (string.charAt(i).toLowerCase() == "k") aux *= 1e3;
			return aux;
		}
	};
}));
//#endregion
export default require_k_convert();

//# sourceMappingURL=k-convert.js.map