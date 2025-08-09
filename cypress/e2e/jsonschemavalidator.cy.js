/// <reference types="cypress" />>

//first install ajv library using
//npm install ajv

//use json transform to get the schema.
//in transform pass the json response body and you get the schema.

//import the library
const aj = require('ajv')

//create object of ajv
const ajobject = new aj()

describe("json schema", () => {

    it('validate json schema', () => {

        cy.request({
            method: 'get',
            url: 'https://fakestoreapi.com/products'
        })
            .then((response) => {
                //define the schema here
                const schema = {
                    "$schema": "http://json-schema.org/draft-07/schema#",
                    "title": "Generated schema for Root",
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "id": {
                                "type": "number"
                            },
                            "title": {
                                "type": "string"
                            },
                            "price": {
                                "type": "number"
                            },
                            "description": {
                                "type": "string"
                            },
                            "category": {
                                "type": "string"
                            },
                            "image": {
                                "type": "string"
                            },
                            "rating": {
                                "type": "object",
                                "properties": {
                                    "rate": {
                                        "type": "number"
                                    },
                                    "count": {
                                        "type": "number"
                                    }
                                },
                                "required": [
                                    "rate",
                                    "count"
                                ]
                            }
                        },
                        "required": [
                            "id",
                            "title",
                            "price",
                            "description",
                            "category",
                            "image",
                            "rating"
                        ]
                    }
                }// end of schema

                //first pass schema inside compile method.
                //call the method from the object created.
                const validate=ajobject.compile(schema)

                //then we need to use the above variable and pass response body.
                //it will check if schema matches or not.
                const isvalid=validate(response.body)

                //assert
                expect(isvalid).to.be.true
            })


    })
})