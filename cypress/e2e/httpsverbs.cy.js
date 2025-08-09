/// <reference types="cypress" />>


describe('http requests', () => {

    it('get call', () => {
        //request module for request.
        cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1')
            //verify status of response.
            .its('status')
            .should('equal', 200)

    });


    //try with small get
    //not case sensitive and it works
     it('get call', () => {
        //request module for request.
        cy.request('get', 'https://jsonplaceholder.typicode.com/posts/1')
            //verify status of response.
            .its('status')
            .should('equal', 200)

    });

    //try with camel case
    //works fine.
     it('get call', () => {
        //request module for request.
        cy.request('Get', 'https://jsonplaceholder.typicode.com/posts/1')
            //verify status of response.
            .its('status')
            .should('equal', 200)

    });

    //post call
    //we can pass like this also like key value pair
     it('post call', () => {
        //request module for request.
        cy.request({

            method: 'Post',
            url: 'https://jsonplaceholder.typicode.com/posts',
            body:{
                "title": "darill",
                body: "this is a good book",
                userId: 1
            }
        })
        .its('status')
        .should('equal', 201)
                    
        })

        //put call for update

        it('put call', () => {
        //request module for request.
        cy.request({

            method: 'PUT',
            url: 'https://jsonplaceholder.typicode.com/posts/1',
            //to hit url even if browser blocks automation.
            failOnStatusCode: false,
            body:{
                "title": "jonty",
                body: "this is a nice book",
                userId: 1,
                id:1
            }
        })
        .its('status')
        .should('equal', 200)         
        })


        it('delete call', () => {
        //request module for request.
        cy.request({

            method: 'delete',
            url: 'https://jsonplaceholder.typicode.com/posts/1',
            failOnStatusCode: false
        })
        .its('status')
        .should('equal', 200)         
        })
    });