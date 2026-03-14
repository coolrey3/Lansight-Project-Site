var express = require('express');
var app = express();
var bodyParser = require('body-parser');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
  extended: false
}));

var ingredients = [{
    "id": "2343sdf",
    "text": "eggs"
  },
  {
    "id": "342342",
    "text": "milk"
  },
  {
    "id": "342343",
    "text": "bacon"
  }
];

app.get('/', function(request, response) {
  response.send(ingredients);
});

app.post('/', function(req, res) {
  var ingredient = req.body;
  if (!ingredient || ingredient.text == "") {
    res.status(500).send({
      error: "Your ingredient must have a name"
    });
  } else {
    ingredients.push(ingredient);
    res.status(200).send(ingredients);
  }
});


app.delete('/', function(req,res){
  var ingredient = req.body;
  // ingredients.pop(ingredient);

  for (var x = ingredients.length; x > 0; x--) {
    // var y = /;
    if (ingredient.text == ingredients[x].text) {
      ingredients.splice(x,1);
      break;
    }
    // console.log(y);

  }
  res.status(200).send(ingredients);
});

app.put('/:ingredientId', function(req, res) {
  var ingredientId = req.params.ingredientId;
  var text = req.body.text;

  if (!text || text === "") {
    res.status(500).send({
      error: "You must enter a text"
    });
  } else {
    var objectFound = false;
    for (var i = 0; i < ingredients.length; i++) {
      var ing = ingredients[i];

      if (ing.id === ingredientId) {
        ingredients[i].text = text;
        objectFound = true;
        break;
      }
    }

    if (!objectFound) {
      res.status(500).send({error: "Id not found!"});
    } else {
      res.send(ingredients);
    }
  }
});

app.get('/skate', function(req, res) {
  res.send('Skate or die!');
});

app.listen(3000, function() {
  console.log("First API running on port 3000!!");
});
