/// <reference types="cypress" />>

describe('api chaining part 1', () => {

    it('chain and see how it works', () => {

        cy.request({

            method:'get',
            url:'https://jsonplaceholder.typicode.com/posts'
        })
        .then((response)=>{
            expect(response.status).to.eq(200)

            //extract post id and store in variable.
            const postid=response.body[0].describe

            //use return for request chaining.
            return postid;
            //end of first then block.
        })
        //one request can have mutiple then.
        //one then can have any statements including other request.
        //use the returned value in the new then.
        .then((postid)=>{
            cy.request({
                method:'get',
                url:`https://jsonplaceholder.typicode.com/comments?postid=${postid}`
            })
            .then((response)=>{
                expect(response.status).to.eq(200)
                expect(response.body).to.have.length(500)
            })
        })
        
    });
    
});