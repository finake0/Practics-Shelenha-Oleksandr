enum Category {
    BusinessAnalyst = 'Business analyst',
    Developer = 'Developer',
    Designer = 'Designer',
    QA = 'QA',
    ScrumMaster = 'Scrum master',
}

interface Employee {
    id: number;
    name: string;
    surname: string;
    available: boolean;
    salary: number;
    category: Category;
}

function getAllWorkers(): Employee[] {
    const workers: Employee[] = [
        { id: 1, name: 'Ivan', surname: 'Ivanov', available: true, salary: 1000, category: Category.BusinessAnalyst },
        { id: 2, name: 'Petro', surname: 'Petrenko', available: false, salary: 1500, category: Category.Developer },
        { id: 3, name: 'Olha', surname: 'Shevchenko', available: true, salary: 2000, category: Category.Developer },
        { id: 4, name: 'Iryna', surname: 'Koval', available: true, salary: 1800, category: Category.Designer },
        { id: 5, name: 'Andrii', surname: 'Bondar', available: false, salary: 1600, category: Category.QA },
        { id: 6, name: 'Sergii', surname: 'Melnyk', available: true, salary: 2200, category: Category.ScrumMaster },
    ];

    return workers;
}

function logFirstAvailable(workers: Employee[] = getAllWorkers()): void {
    console.log(`Кількість робітників: ${workers.length}`);

    const firstAvailable = workers.find(w => w.available);
    if (firstAvailable) {
        console.log(`Перший доступний робітник: ${firstAvailable.name} ${firstAvailable.surname}`);
    } else {
        console.log('Немає доступних робітників.');
    }

    console.log('Список робітників:');
    for (const worker of workers) {
        console.log(`- ${worker.name} ${worker.surname}, категорія: ${worker.category}, доступний: ${worker.available}`);
    }
}

logFirstAvailable();

function getWorkersSurnamesByCategory(category: Category = Category.Designer): Array<string> {
    const workers = getAllWorkers();
    return workers
        .filter(worker => worker.category === category)
        .map(worker => worker.surname);
}

function logWorkersNames(names: string[]): void {
    names.forEach(name => console.log(name));
}

const designerSurnames = getWorkersSurnamesByCategory();
console.log('Прізвища дизайнерів (за замовчуванням):');
logWorkersNames(designerSurnames);

const allWorkers = getAllWorkers();
console.log('Розробники:');
allWorkers
    .filter(worker => worker.category === Category.Developer)
    .forEach(worker => console.log(`${worker.name} ${worker.surname}`));

function getWorkerByID(id: number): Employee | undefined {
    const workers = getAllWorkers();
    return workers.find(worker => worker.id === id);
}

const workerById = getWorkerByID(3);
if (workerById) {
    console.log(`Працівник з id=3: ${workerById.name} ${workerById.surname}, зарплата: ${workerById.salary}`);
}

function createCustomerID(name: string, id: number): string {
    return `${name}-${id}`;
}

const myID: string = createCustomerID('Олександр', 19);
console.log('myID =', myID);

let idGenerator: (name: string, id: number) => string;

idGenerator = (name: string, id: number): string => `${name}-${id}`;
console.log('idGenerator (arrow) =', idGenerator('TestCustomer', 10));

idGenerator = createCustomerID;
console.log('idGenerator (createCustomerID) =', idGenerator('AnotherCustomer', 20));

function createCustomer(name: string, age?: number, city?: string): void {
    console.log(`Customer name: ${name}`);

    if (age !== undefined) {
        console.log(`Age: ${age}`);
    }

    if (city !== undefined) {
        console.log(`City: ${city}`);
    }
}

createCustomer('CustomerOne');
createCustomer('CustomerTwo', 25);
createCustomer('CustomerThree', 30, 'Kyiv');

function checkoutWorkers(customer: string, ...workerIDs: number[]): string[] {
    console.log(`Замовник: ${customer}`);

    const availableWorkers: string[] = [];

    workerIDs.forEach(id => {
        const worker = getWorkerByID(id);
        if (worker && worker.available) {
            availableWorkers.push(`${worker.name} ${worker.surname}`);
        }
    });

    return availableWorkers;
}

const myWorkers = checkoutWorkers('Олександр', 1, 2, 3, 4);

console.log('Доступні робітники для замовника:');
myWorkers.forEach(workerName => console.log(workerName));

export {};
