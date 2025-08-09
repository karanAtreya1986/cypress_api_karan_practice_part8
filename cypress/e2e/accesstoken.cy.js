/// <reference types="cypress" />>

//we generate token for the app.
//to access github we only need to give this token.

describe("access token", ()=>{

    const tokenaccess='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'
    it("Access token to be used", ()=>{

        cy.request({
            method:'get',
            url:'https://api.github.com/user/repos',
            headers:{
                Authorization: 'Bearer '+tokenaccess
            }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
        })
    })

   
})