/// <reference types="cypress" />>

describe('api testing', () => {

    //store query parameter in separate variable
    const queryparam={page:2}

    it('passing query parameter', () => {
        
        cy.request(
            {
              method: 'get',
              url: 'https://reqres.in/api/users',
              //query can be added here also like this
            //   qs:{page:2}
              qs:queryparam
            })
            .then((response)=>{
                expect(response.status).to.eql(200)
                //another equal method.
                expect(response.status).equal(200)
                expect(response.body.page).to.eq(2)
                expect(response.body.data).has.length(6)
                expect(response.body.data[0]).have.property('id', 7)
                expect(response.body.data[0]).has.property('first_name', 'Michael')
            })
    });
    
});