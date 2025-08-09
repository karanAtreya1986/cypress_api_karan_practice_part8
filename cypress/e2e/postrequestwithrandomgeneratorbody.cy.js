/// <reference types="cypress" />>

describe('api testing', () => {

    it('use random to generate data', () => {

        const requestbody={
            tourist_name:Math.random.toString(5).substring(2),
            tourist_email:Math.random.toString(5).substring(2) + "@gmail.com",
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
                expect(response.body.tourist_name).to.eq(requestbody.tourist_name)
                expect(response.body.tourist_email).to.eq(requestbody.tourist_email)
                expect(response.body.tourist_location).to.eq(requestbody.tourist_location)
            })
    });
    
});