//  Абстракция: общий шаблон напитка, создать его напрямую нельзя
class Drink {
    // Инкапсуляция: приватное поле, снаружи недоступно
    #temperature = 0;

    constructor(name, size, price, temperature = 0) {
        if (new.target === Drink) {
            throw new Error('Нельзя создавать обычный Drink');
        }

        this.name = name;
        this.size = size;
        this.price = price;
        this.setTemperature(temperature);
    }

    getInfo() {
        return `Название: ${this.name}, Размер: ${this.size}, Цена: ${this.price}, Температура: ${this.#temperature}°C`;
    }

    getTemperature() {
        return this.#temperature;
    }

    setTemperature(newTemperature) {
        if (typeof newTemperature !== 'number' || Number.isNaN(newTemperature)) {
            throw new Error('Температура должна быть числом');
        }

        if (newTemperature < 0) {
            throw new Error('Нельзя приготовить напиток меньше 0°C');
        }

        if (newTemperature > 100) {
            throw new Error('Нельзя приготовить напиток больше 100°C');
        }

        this.#temperature = newTemperature;
    }

    // Инкапсуляция: приватный метод, вызывается только внутри класса
    #prepare() {
        console.log(`Готовим ${this.name}`);
    }

    serve() {
        this.#prepare();
        console.log(`Подача напитка: ${this.name}`);
    }
}

//  Наследование + полиморфизм: у каждого свой getInfo()
class Lemonade extends Drink {
    constructor(name, size, price, temperature, ice) {
        super(name, size, price, temperature);
        this.ice = ice;
    }

    getInfo() {
        return `${super.getInfo()}, Со льдом: ${this.ice ? 'Да' : 'Нет'}`;
    }
}

class Tea extends Drink {
    constructor(name, size, price, temperature, sugar, typeTea) {
        super(name, size, price, temperature);
        this.sugar = sugar;
        this.typeTea = typeTea;
    }

    getInfo() {
        return `${super.getInfo()}, Сахар: ${this.sugar ? 'Да' : 'Нет'}, Тип чая: ${this.typeTea}`;
    }
}

class Coffee extends Drink {
    constructor(name, size, price, temperature, typeGrains, typeMilk) {
        super(name, size, price, temperature);
        this.typeGrains = typeGrains;
        this.typeMilk = typeMilk;
    }

    getInfo() {
        return `${super.getInfo()}, Зёрна: ${this.typeGrains}, Молоко: ${this.typeMilk}`;
    }
}

class Water extends Drink {
    constructor(name, size, price, temperature, isCarbonated) {
        super(name, size, price, temperature);
        this.isCarbonated = isCarbonated;
    }

    getInfo() {
        return `${super.getInfo()}, Газированная: ${this.isCarbonated ? 'Да' : 'Нет'}`;
    }
}

//  Кафе
class Cafe {
    constructor(name, address) {
        this.name = name;
        this.address = address;
    }

    getInfo() {
        return `Название кафе: ${this.name}, Адрес: ${this.address}`;
    }

    orderDrink(drink) {
        if (!(drink instanceof Drink)) {
            throw new Error('Это не напиток');
        }

        console.log(`Заказ ${drink.name} принят`);
        drink.serve();
    }
}

// Создание объектов
const lemonade = new Lemonade('Лимонад', 'Большой стакан', 100, 15, true);
const tea = new Tea('Чай', 'Большой стакан', 50, 20, true, 'Чёрный');
const coffee = new Coffee('Кофе', 'Средний стакан', 150, 50, 'Арабика', 'Жирное');
const water = new Water('Вода', 'Большой стакан', 10, 25, true);
const cafe = new Cafe('Good', 'Park');

// Информация о напитках и кафе
console.log(lemonade.getInfo());
console.log(tea.getInfo());
console.log(coffee.getInfo());
console.log(water.getInfo());
console.log(cafe.getInfo());

//  Заказ всех напитков 
cafe.orderDrink(lemonade);
cafe.orderDrink(tea);
cafe.orderDrink(coffee);
cafe.orderDrink(water);

//  Проверка защит
try {
    new Drink('x', 'y', 1);
} catch (error) {
    console.log(`Ошибка: ${error.message}`);
}

try {
    cafe.orderDrink('abc');
} catch (error) {
    console.log(`Ошибка: ${error.message}`);
}

try {
    new Tea('Чай', 'Маленький', 30, 150, true, 'Зелёный');
} catch (error) {
    console.log(`Ошибка: ${error.message}`);
}