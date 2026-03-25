export class Team {
    constructor() {
        this.members = new Set();
    }

    add(person){
        if (this.members.has(person)) {
            throw new Error('Такой персонаж уже в команде...');
        }
        else {this.members.add(person);}
    }

    addAll(...personGroup){//добавлять произвольное количество в команду (rest-parametres)
        personGroup.forEach(element => { this.members.add(element); });
    }

    toArray(){//конвертация set в массив
        return Array.from(this.members);
    }
}

export class Character {
    constructor(name){
        this.name = name;
    }
}
