const express = require('express');
const fs = require('node:fs');
const app = express();
app.use((req, res, next) => {
    console.log('REQUEST:', req.method, req.url);
    next();
});
// ! post method
app.post('/POST/user', express.json(), (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const newUser = req.body;
    const checkingEmail = users.some((user) => {
        return user.email === newUser.email
    });
    if (checkingEmail) {
        return res.status(409).send({ message: 'Email already exists' });
    }
    users.push({
        ...newUser,
        id: Date.now()
    });
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.status(201).send({ message: 'user has beed added' });
})
// ! path method
app.patch('/PATCH/user/:id', express.json(), (req, res) => {
    const id = Number(req.params.id);
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const updatedUser = req.body;
    const index = users.findIndex((user) => {
        return user.id === id;
    })
    if (index === -1) {
        return res.status(404).send({ message: 'User not found' });
    }
    users[index] = {
        ...users[index],
        ...updatedUser
    }
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.status(200).send({
        message: "user update successfully",
        updatedFields: updatedUser,
        users: users[index]
    })
})
// ! delete method
app.delete('/DELETE/user/:id', (req, res) => {
    console.log('DELETE route reached');
    const id = Number(req.params.id);
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const index = users.findIndex((user) => {
        return user.id === id;
    })
    if (index === -1) {
        return res.status(404).send('user not found');
    }
    users.splice(index, 1)
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.status(200).send('user has been deleted')
})
//! get method by name
app.get('/GET/user/getByName', (req, res) => {
    const name = req.query.name
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const user = users.find((user) => {
        return user.name === name
    })
    if (!checkUser) {
        return res.status(404).send({ message: 'user not found' })
    }
    res.status(202).send(user)
})
// ! get all users from json file
app.get('/GET/user', (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    if (users.length === 0) {
        return res.status(404).send('users not found');
    }
    res.status(200).send(users)
})

// ! get method with filter
app.get('/GET/user/filter', (req, res) => {
    const age = req.query.age;
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const minimumAge = users.filter(age => age >= age)
    if (minimumAge.length === 0) {
        return res.status(404).send({ message: "No users found" });
    }
    res.status(200).send(minimumAge)
})

// ! get method with id
app.get('/GET/user/:id', (req, res) => {
    const id = Number(req.params.id);
    const users = JSON.parse(fs.readFileSync('users.json', 'utf8'));
    const userId = users.find((user) => user.id === id);
    if (!userId) {
        return res.status(404).send({message: "user not found"});
    }
    res.status(200).send(userId)
})
app.listen(3000, () => {
    console.log('Server is running on port 3000')
})