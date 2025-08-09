/// <reference types="cypress" />>

describe('api testing', () => {

    let authtoken=null;

    //before used to generate tokens.
    //if multiple before blocks, then order in which they are written
    //will be executed in the same order.

    before('create access token', ()=>{

        cy.request({
            method: 'post',
            url:'https://simple-books-api.glitch.me/api-clients/',
            failOnStatusCode:false,
            headers:{
                'Content-Type':'application/json'
            },
            body:{
                clientName: 'ABC',
                clientEmail: Math.random().toString(5).substring(2)+"@gmail.com"
            }
        })
        .then((response)=>{
            authtoken=response.body.accessToken;
        })
    })

    before("Create new order", ()=>{

        cy.request({
            method: 'post',
            url:'https://simple-books-api.glitch.me/orders',
            failOnStatusCode: false,
            headers:{
                'Content-Type':'application/json',
                'Authorization':'Bearer '+authtoken
            },
            body:{
                "bookId":1,
                "customerName":"xyzabc"
            }
        })
        .then((response)=>{
            expect(response.status).to.eql(200)
            expect(response.body.created).to.eq(true)
        })
    })

    it("get the orders", ()=>{
        cy.request({
            method: 'get',
            url: 'https://simple-books-api.glitch.me/orders',
            failOnStatusCode: false,
            headers:{
                'Content-Type': 'application/json',
                'Authorization':'Bearer '+authtoken
            },
            cookies:{
                'cookieName':'mycookie'
            }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            //to check length of json array
            expect(response.body).has.length(1)
        })
    })
    
});