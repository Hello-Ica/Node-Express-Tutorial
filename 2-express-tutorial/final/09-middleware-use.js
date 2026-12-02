const express  = require ('express');
const app = express();
const logger = require ('./logger');
const authorize = require ('./authorize');
 
app.use([logger, authorize]);

app.get('/', (req, res) =>{
  res.send('Home')
})
app.get('/about', (req,res) => {
  res.send('About')
})
//conect to the correct file path of the api
app.get('/api/products', (req, res) =>{
  res.send('Prodcuts')
})
app.get('/api/items', (req, res )   => {
  res.send('Items')
})

app.listen(5000, () => {
  console.log('listening to port 5000....')
});

