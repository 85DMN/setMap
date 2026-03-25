const trans = ['m','g','d','a','p','t','y','z','x','c','f','h','j','k','l','i'];
export default class ErrorRepository {
    constructor(){
        this.var = new Map(),
        trans.forEach((element,index) => { this.var.set(index,element);});
    }
    translate(code) {
        if (this.var.has(code)){ return this.var.get(code); }
        else { return 'Unknown error'; }
    }
}

const n = new ErrorRepository();

console.log(n.translate(80));
console.log(n.translate(1));
console.log(n.translate(2));
console.log(n.translate(0));