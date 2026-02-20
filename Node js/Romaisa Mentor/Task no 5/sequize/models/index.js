const { Sequelize } = require('sequelize');
sequelize = new Sequelize('employe', 'root','Tayyabarani123', {
    host: 'localhost',
    dialect: 'mysql',
})
try {
    sequelize.authenticate();
    console.log('Connection has been formed successfully');
}
catch (err) {
    console.log('Unable to connect to daata base', err);
}
