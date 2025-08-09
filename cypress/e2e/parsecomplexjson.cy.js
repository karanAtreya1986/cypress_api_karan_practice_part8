/// <reference types="cypress" />>

//traverse complete json using loops.
//retrieve the data we want.
//apply assertions.

//here want to find price for every product.
//then find total of all price.

describe('parse complex json', ()=>{

it("write to parse complex json", ()=>{

    let totalprice=0;

    cy.request({
        method: 'get',
        url: 'https://fakestoreapi.com/products',
        qs:{limit:3} //limit is like sql limit.
    })
    .then((response)=>{
        expect(response.status).to.equal(200)

        //iterate
        response.body.forEach(element => {
            totalprice=totalprice+element.price;
        });

        // expect(totalprice).to.equal(899.23) // when limit is 5
        expect(totalprice).to.equal(188.24) // when limit is 3
    })
})
})