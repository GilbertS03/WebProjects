const books = require('./bookController');
const booksArray = books.books;

const patrons = [
    { id: 1, name: 'Alice', checkedOutBooks: [1, 3] },
    { id: 2, name: 'Bob', checkedOutBooks: [] },
    { id: 3, name: 'Charlie', checkedOutBooks: [2] }
];

exports.showPatrons = (_req, res) => {
    res.render('patrons', {
        title: 'Library - Patrons',
        patrons
    });
};

exports.getPatron = (_req, res) => {

    const patron = patrons.find(pa => pa.id === Number(_req.params.id));
    const patronCheckedOutBooks = patron.checkedOutBooks.map(bookId => booksArray.find(book => book.id === bookId)
    );

    res.render('patronDetails', {
        title: patron.name,
        patronCheckedOutBooks
    })
}

exports.getPatronSummary = (_req, res) => {
    const total = patrons.length;
    let ctr = 0;
    patrons.forEach(patron =>{
        ctr += patron.checkedOutBooks.length;
    })
    let avg = 0;
    if (total >= 1){
        avg = ctr/total;
    }
    res.render('patronSummary', {
        title: 'Library - Patrons Summary',
        total,
        ctr,
        avg
    })
}