/// <reference types="cypress" />>

//go to the app, login, click api keys, generate one and use it .
//now we can access the app in our api calls.

describe('"api key for weather update', () => {
    
    it('open weather website', () => {
        
        cy.request({

            method:'get',
            url:'https://api.openweathermap.org/data/2.5/forecast/daily',
            failOnStatusCode: false,
            qs:{
                q:'delhi',
                //we can also use appid which is given in api doc.
                //and the key we generate is the value.
                appid:'ef0e9c0fa52ab81aac3f60d579e4f74d'
            }
        })
        .then((response)=>{
            // expect(response.status).to.eq(200)
             expect(response.status).to.eq(401)
        })
    });
});