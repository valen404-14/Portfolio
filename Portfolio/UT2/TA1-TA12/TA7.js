const books = [{
        title: 'Book',
        author: 'Name'
    }, {
        title: 'Book2',
        author: 'Name2'
    },
    {
        title: 'Book2',
        author: 'Name2'
    },
    {
        title: 'Book3',
        author: 'Name3'
    },
    {
        title: 'Book4',
        author: 'Name4'
    }
]
function getTheTitles(books){
    const titles=[];
    i=0;
    for (book of books){
        titles[i]=book.title;
        i++;
    }
    console.log(titles);
}

getTheTitles(books)