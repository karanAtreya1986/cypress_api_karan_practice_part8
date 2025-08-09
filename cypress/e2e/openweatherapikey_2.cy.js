/// <reference types="cypress" />>

//we can pass partial query parameter in url and other half in qs.
//this also works.

describe('"api key for weather update', () => {
    
    it('open weather website', () => {
        
        cy.request({

            method:'get',
            url:'https://api.openweathermap.org/data/2.5/forecast/daily?q=delhi',
            failOnStatusCode: false,
            qs:{
                appid:'ef0e9c0fa52ab81aac3f60d579e4f74d'
            }
        })
        .then((response)=>{
            // expect(response.status).to.eq(200)
             expect(response.status).to.eq(401)
        })
    });
});