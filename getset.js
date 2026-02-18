
let student = {
    _name: "",  

    set name(value) {
        this._name = value;
    },

    get name() {
        return this._name;
    }
};

student.name = "Siva";
console.log(student.name);
