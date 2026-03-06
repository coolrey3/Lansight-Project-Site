const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');

// Mock the server setup from server.js
function createApp() {
  const app = express();
  
  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: false }));

  let ingredients = [
    { id: '43243', text: 'pie' },
    { id: '354345', text: 'ranch' }
  ];

  // GET ingredients
  app.get('/ingredients', function(req, res) {
    res.status(200).send(ingredients);
  });

  // POST ingredients
  app.post('/ingredients', function(req, res) {
    const ingredient = req.body;
    ingredients.push(ingredient);
    res.status(200).send(ingredients);
  });

  // PUT ingredients
  app.put('/ingredients/:ingredientId', function(req, res) {
    const ingredientId = req.params.ingredientId;
    const text = req.body.text;

    if (!text || text === '') {
      res.status(500).send({ error: 'You must enter a text' });
    } else {
      let objectFound = false;
      for (let x = 0; x < ingredients.length; x++) {
        const ing = ingredients[x];
        if (ing.id === ingredientId) {
          ingredients[x].text = text;
          objectFound = true;
          break;
        }
      }

      if (!objectFound) {
        res.status(500).send({ error: 'Id not found!' });
      } else {
        res.send(ingredients);
      }
    }
  });

  return app;
}

describe('Ingredients API', () => {
  let app;

  beforeEach(() => {
    app = createApp();
  });

  describe('GET /ingredients', () => {
    it('should return list of ingredients', async () => {
      const response = await request(app).get('/ingredients');
      
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('should return ingredients with id and text properties', async () => {
      const response = await request(app).get('/ingredients');
      
      expect(response.body[0]).toHaveProperty('id');
      expect(response.body[0]).toHaveProperty('text');
    });
  });

  describe('POST /ingredients', () => {
    it('should add a new ingredient', async () => {
      const newIngredient = { id: '12345', text: 'cheese' };
      const response = await request(app)
        .post('/ingredients')
        .send(newIngredient);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body).toContainEqual(newIngredient);
    });
  });

  describe('PUT /ingredients/:ingredientId', () => {
    it('should update an existing ingredient', async () => {
      const response = await request(app)
        .put('/ingredients/43243')
        .send({ text: 'updated pie' });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ id: '43243', text: 'updated pie' })
        ])
      );
    });

    it('should return error if text is empty', async () => {
      const response = await request(app)
        .put('/ingredients/43243')
        .send({ text: '' });

      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('You must enter a text');
    });

    it('should return error if ingredient id not found', async () => {
      const response = await request(app)
        .put('/ingredients/nonexistent')
        .send({ text: 'test' });

      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Id not found!');
    });
  });
});
