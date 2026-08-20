'use strict';

const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function () {

  suite('POST /api/books with title -> create book', function () {
    test('POST /api/books with title', function (done) {
      chai.request(server)
        .post('/api/books')
        .send({ title: 'Faux Book 1' })
        .end(function (err, res) {
          assert.equal(res.status, 200);
          assert.isObject(res.body);
          assert.property(res.body, 'title');
          assert.equal(res.body.title, 'Faux Book 1');
          assert.property(res.body, '_id');
          done();
        });
    });

    test('POST /api/books without title', function (done) {
      chai.request(server)
        .post('/api/books')
        .send({})
        .end(function (err, res) {
          assert.equal(res.status, 200);
          assert.isString(res.text);
          assert.equal(res.text, 'missing required field title');
          done();
        });
    });
  });

  suite('GET /api/books -> array of all books', function () {
    test('GET /api/books', function (done) {
      chai.request(server)
        .post('/api/books')
        .send({ title: 'Faux Book A' })
        .end(function (err1, res1) {
          chai.request(server)
            .post('/api/books')
            .send({ title: 'Faux Book B' })
            .end(function (err2, res2) {
              chai.request(server)
                .get('/api/books')
                .end(function (err3, res3) {
                  assert.equal(res3.status, 200);
                  assert.isArray(res3.body);
                  assert.isAtLeast(res3.body.length, 3);
                  res3.body.forEach(function (book) {
                    assert.isObject(book);
                    assert.property(book, 'title');
                    assert.isString(book.title);
                    assert.property(book, '_id');
                    assert.property(book, 'commentcount');
                    assert.isNumber(book.commentcount);
                  });
                  done();
                });
            });
        });
    });
  });

  suite('GET /api/books/{_id} -> single book', function () {
    test('GET /api/books/{_id} with valid id', function (done) {
      chai.request(server)
        .post('/api/books')
        .send({ title: 'Faux Book Alpha' })
        .end(function (err, res) {
          const id = res.body._id;
          chai.request(server)
            .get('/api/books/' + id)
            .end(function (err2, res2) {
              assert.equal(res2.status, 200);
              assert.isObject(res2.body);
              assert.property(res2.body, 'title');
              assert.equal(res2.body.title, 'Faux Book Alpha');
              assert.property(res2.body, '_id');
              assert.property(res2.body, 'comments');
              assert.isArray(res2.body.comments);
              done();
            });
        });
    });

    test('GET /api/books/{_id} with invalid id', function (done) {
      chai.request(server)
        .get('/api/books/5f665eb46e296f6b9b6a504d')
        .end(function (err, res) {
          assert.equal(res.status, 200);
          assert.isString(res.text);
          assert.equal(res.text, 'no book exists');
          done();
        });
    });
  });

  suite('POST /api/books/{_id} -> add comment', function () {
    test('POST /api/books/{_id} with comment', function (done) {
      chai.request(server)
        .post('/api/books')
        .send({ title: 'Notable Book' })
        .end(function (err, res) {
          const id = res.body._id;
          chai.request(server)
            .post('/api/books/' + id)
            .send({ comment: 'This book is fab!' })
            .end(function (err2, res2) {
              assert.equal(res2.status, 200);
              assert.isObject(res2.body);
              assert.property(res2.body, '_id');
              assert.property(res2.body, 'title');
              assert.property(res2.body, 'comments');
              assert.lengthOf(res2.body.comments, 1);
              assert.equal(res2.body.comments[0], 'This book is fab!');
              done();
            });
        });
    });

    test('POST /api/books/{_id} without comment', function (done) {
      chai.request(server)
        .post('/api/books')
        .send({ title: 'No Comment Book' })
        .end(function (err, res) {
          const id = res.body._id;
          chai.request(server)
            .post('/api/books/' + id)
            .send({})
            .end(function (err2, res2) {
              assert.equal(res2.status, 200);
              assert.isString(res2.text);
              assert.equal(res2.text, 'missing required field comment');
              done();
            });
        });
    });

    test('POST /api/books/{_id} with invalid id', function (done) {
      chai.request(server)
        .post('/api/books/5f665eb46e296f6b9b6a504d')
        .send({ comment: 'Never Seen Comment' })
        .end(function (err, res) {
          assert.equal(res.status, 200);
          assert.isString(res.text);
          assert.equal(res.text, 'no book exists');
          done();
        });
    });
  });

  suite('DELETE /api/books/{_id} -> delete book', function () {
    test('DELETE /api/books/{_id} with valid id', function (done) {
      chai.request(server)
        .post('/api/books')
        .send({ title: 'Deletable Book' })
        .end(function (err, res) {
          const id = res.body._id;
          chai.request(server)
            .delete('/api/books/' + id)
            .end(function (err2, res2) {
              assert.equal(res2.status, 200);
              assert.isString(res2.text);
              assert.equal(res2.text, 'delete successful');
              done();
            });
        });
    });

    test('DELETE /api/books/{_id} with invalid id', function (done) {
      chai.request(server)
        .delete('/api/books/5f665eb46e296f6b9b6a504d')
        .end(function (err, res) {
          assert.equal(res.status, 200);
          assert.isString(res.text);
          assert.equal(res.text, 'no book exists');
          done();
        });
    });
  });

  suite('DELETE /api/books -> delete all books', function () {
    test('DELETE /api/books', function (done) {
      chai.request(server)
        .delete('/api/books')
        .end(function (err, res) {
          assert.equal(res.status, 200);
          assert.isString(res.text);
          assert.equal(res.text, 'complete delete successful');
          done();
        });
    });
  });

});