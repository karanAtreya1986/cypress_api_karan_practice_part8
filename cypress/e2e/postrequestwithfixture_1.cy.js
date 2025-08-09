/// <reference types="cypress" />>

describe('api testing', () => {

    it('use fixture to generate data', () => {

       //lets use fixture without extension.
       //it works with or without extension.
        cy.fixture("touristdetails"). then((data)=>{
            const requestbody=data;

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

                //validate property name and its value.
                //another two ways to check.
                expect(response.body).has.property("tourist_email", requestbody.tourist_email)
                expect(response.body).to.have.property("tourist_email", requestbody.tourist_email)
            })
        })
    })
})