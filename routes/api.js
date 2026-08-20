'use strict';

module.exports = function (app) {

  const crypto = require('crypto');
  const books = new Map();

  app.route('/api/books')
    .get(function (req, res) {
      const all = Array.from(books.values()).map(function (book) {
        return {
          _id: book._id,
          title: book.title,
          commentcount: book.comments.length
        };
      });
      res.json(all);
    })

    .post(function (req, res) {
      const title = req.body.title;
      if (!title) {
        return res.send('missing required field title');
      }
      const book = {
        _id: crypto.randomUUID(),
        title: title,
        comments: []
      };
      books.set(book._id, book);
      res.json({ _id: book._id, title: book.title });
    })

    .delete(function (req, res) {
      books.clear();
      res.send('complete delete successful');
    });

  app.route('/api/books/:id')
    .get(function (req, res) {
      const book = books.get(req.params.id);
      if (!book) {
        return res.send('no book exists');
      }
      res.json({ _id: book._id, title: book.title, comments: book.comments });
    })

    .post(function (req, res) {
      const book = books.get(req.params.id);
      if (!book) {
        return res.send('no book exists');
      }
      const comment = req.body.comment;
      if (!comment) {
        return res.send('missing required field comment');
      }
      book.comments.push(comment);
      res.json({ _id: book._id, title: book.title, comments: book.comments });
    })

    .delete(function (req, res) {
      const book = books.get(req.params.id);
      if (!book) {
        return res.send('no book exists');
      }
      books.delete(req.params.id);
      res.send('delete successful');
    });

};