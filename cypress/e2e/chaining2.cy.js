/// <reference types="cypress" />>

//another way to chain.
//use multiple thens.
//dont use return.
//directly use request in then rather than returned value.
//one then can contain hundreds of other thens.

describe('api chaining part 2', () => {
    
    const authtoken='Bearer 09965cb8b2c5cbcdd69332ffa7b2544238aad7f6d307943326a64d23392cc2d3'

    it('using then without return', () => {

        //create user.
        cy.request({
            method: 'post',
            url:'https://gorest.co.in/public/v2/users',
            failOnStatusCode: false,
            body:{
                name:"john kenedy",
                gender:"male",
                email:Math.random().toString(5).substring(2)+"@gmail.com",
                status:'active'
            },
            headers:{
                Authorization:authtoken
            }
        })
        .then((response)=>{
            expect(response.status).to.equal(201)
            //capture user id
            const userid=response.body.id
            cy.log("generated user id is " + userid)
            //update the user name
            cy.request({
                method:'put',
                url:`https://gorest.co.in/public/v2/users/${userid}`,
                failOnStatusCode: false,
                body:{
                    name:'scott'
                },
                headers:{
                    Authorization:authtoken
                }
            })
            .then((response)=>{
                expect(response.status).to.equal(200)
                expect(response.body.name).to.equal('scott')

                //delete user
                cy.request({
                    method:'delete',
                    url:`https://gorest.co.in/public/v2/users/${userid}`,
                    failOnStatusCode: false,
                    headers:{
                        Authorization:authtoken
                    }
                })
                .then((response)=>{
                    expect(response.status).to.equal(204)
                })
            })
        })
    });
});