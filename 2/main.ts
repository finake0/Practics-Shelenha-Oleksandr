interface Employee {
    id: number;
    name: string;
    surname: string;
    available: boolean;
    salary: number;
    markPrize?: PrizeLogger;
}

function getAllWorkers(): Employee[] {
    return [
        { id: 1, name: 'Ivan', surname: 'Ivanov', available: true, salary: 1000 },
        { id: 2, name: 'Petro', surname: 'Petrenko', available: false, salary: 1500 },
        { id: 3, name: 'Olha', surname: 'Shevchenko', available: true, salary: 2000 },
        { id: 4, name: 'Iryna', surname: 'Koval', available: true, salary: 1800 },
        { id: 5, name: 'Andrii', surname: 'Bondar', available: false, salary: 1600 },
    ];
}

function getWorkerByID(id: number): Employee | undefined {
    const workers = getAllWorkers();
    return workers.find(w => w.id === id);
}

function PrintWorker(worker: Employee): void {
    console.log(`${worker.name} ${worker.surname} got salary ${worker.salary}`);
}

interface PrizeLogger {
    (msg: string): void;
}

let logPrize: PrizeLogger = (msg: string) => console.log(msg);
logPrize('Prize received');

interface Person {
    name: string;
    email: string;
}

interface Author extends Person {
    numBooksPublished: number;
}

interface Librarian extends Person {
    department: string;
    assistCustomer(custName: string): void;
}

const favoriteAuthor: Author = {
    name: 'John',
    email: 'john@gmail.com',
    numBooksPublished: 5,
};

let favoriteLibrarian: Librarian;

class UniversityLibrarian implements Librarian {
    name: string = '';
    email: string = '';
    department: string = '';
    assistCustomer(custName: string): void {
        console.log(`${this.name} is assisting ${custName}`);
    }
}

favoriteLibrarian = new UniversityLibrarian();
favoriteLibrarian.name = 'Anna';
favoriteLibrarian.assistCustomer('Олександр');

abstract class ReferenceItem {
    public title: string;
    protected year: number;
    private _publisher: string = '';
    static department: string = 'Default department';

    constructor(newTitle: string, newYear: number) {
        this.title = newTitle;
        this.year = newYear;
        console.log('Creating a new ReferenceItem ...');
    }

    get publisher(): string {
        return this._publisher.toUpperCase();
    }

    set publisher(newPublisher: string) {
        this._publisher = newPublisher;
    }

    printItem(): void {
        console.log(`${this.title} was published in ${this.year}`);
        console.log(ReferenceItem.department);
    }

    abstract printCitation(): void;
}

class Encyclopedia extends ReferenceItem {
    constructor(title: string, year: number, public edition: number) {
        super(title, year);
    }

    printItem(): void {
        super.printItem();
        console.log(`Edition: ${this.edition} (${this.year})`);
    }

    printCitation(): void {
        console.log(`${this.title} - ${this.year}`);
    }
}

const refBook = new Encyclopedia('TS Guide', 2025, 3);
refBook.printItem();
refBook.publisher = 'OReilly';
console.log(refBook.publisher);
refBook.printCitation();

export {};
