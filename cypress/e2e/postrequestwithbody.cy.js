/// <reference types="cypress" />>

describe('api testing', () => {

    it('hard code the request body', () => {

        const requestbody={
            tourist_name:"mike",
            tourist_email:"mike@gmail.com",
            tourist_location:"paris"
        }

        cy.request(
            {
                method: 'post',
                url: 'http://restapi.adequateshop.com/api/Tourist',
                failOnStatusCode: false,
                body: requestbody
            })
            .then((response)=>{
                expect(response.status).to.equal(201)
                expect(response.body.tourist_name).to.eq("mike")
                expect(response.body.tourist_email).to.eq("mike@gmail.com")
                expect(response.body.tourist_location).to.eq("paris")
            })
    });
    
});