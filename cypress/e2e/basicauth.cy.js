/// <reference types="cypress" />>

describe("basic auth", ()=>{

    it("basic auth process", ()=>{

        cy.request({

            method: 'get',
            url: 'https://postman-echo.com/basic-auth',
            auth:{
                user: 'postman',
                pass: 'password'
            }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            expect(response.body.authenticated).to.eq(true)
        })
    })
})