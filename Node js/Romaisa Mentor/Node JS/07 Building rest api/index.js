const express = require('express');
const app = express();
const fs = require('fs')
let users = require('./MOCK_DATA.json')
const PORT = 5000;

app.use(express.urlencoded({ extended: false }));

app.get('/users', (req, res) => {
    const html = `
    <ul>${users.map((user) =>
        `<li>${user.first_name}</li>`
    ).join("")}</ul>`

    res.send(html);
})
app.get('/api/users', (req, res) => {
    return res.json(users);
})
app.route('/api/users/:id').get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
}
).patch((req, res) => {
    //TODO
    return res.json({ status: 'pending' })
}).delete((req, res) => {
    //TODO
   const id = parseInt(req.params.id);
    users = users.filter(user => user.id !== id);

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), () => {
        res.json({ status: 'user deleted' });
    });
})

app.post('/api/users', (req, res) => {
    //TODO
    const body = req.body;
    users.push({...body, id : users.length+1});
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data) => {
        return res.json({ status: 'sucsess',id:users.length })
    })

})


app.listen(PORT, () => console.log(`Server listen at port ${PORT}`));