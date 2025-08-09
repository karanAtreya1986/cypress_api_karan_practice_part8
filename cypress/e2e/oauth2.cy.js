/// <reference types="cypress" />>

describe('o auth2 token', () => {

    let accesstoken='';

    it('get the access token first', () => {

        cy.request({
            method:'post',
            url:'https://github.com/login/oauth/access_token',
            qs:{
                client_id:'Ov23lizMdoC55N1OsDgB',
                client_secret:'40d30e2bd95f607ef1aff547d579274557d93ca6',
                code:'b0220870ad2ab9fc7615'
            }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            //get only the access token using split function.
            const params=response.body.split('&')
            accesstoken=params[0].split("=")[1];
            cy.log("generated token is " +accesstoken)
        })  
    });
    
    it('"get access to repos', () => {
        cy.request({
            method:'get',
            //you need to give user name else github doesnt know whose repo.
            url:'https://api.github.com/users/karanAtreya1986/repos',
            failOnStatusCode:false,
            headers:{
                Authorization:'Bearer '+accesstoken
            }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            expect(response.body[0].id).to.equal(906296720 )
        })
    });
});