/// <reference types="cypress" />>

//first install npm install xml2js

//import library
const xml2js = require('xml2js')

//create instance or object of xml2js
//use parser method to parse xml
//not sure of explicitlyarray

const parser = new xml2js.Parser({ explicitArray: false })

describe('xml parsing', () => {

    //xml has to be in single line else compile error.
    //use any multi line to single line converter.

    //first xml was not working so took second one from swagger.
    
    // const xmlpayload='<Pet>  <id>0</id>  <Category>    <id>0</id>    <name>Dog</name>  </Category>  <name>Jimmy</name>  <photoUrls>    <url>string</url>  </photoUrls>  <Tags>    <Tag>      <id>0</id>      <name>friendly</name>    </Tag>    <Tags>  <status>available</status></Pet>'
    const xmlpayload = '<Pet>	<id>10</id>	<Category>		<id>10</id>		<name>string</name>	</Category>	<name>doggie</name>	<photoUrls>		<photoUrl>string</photoUrl>	</photoUrls>	<tags>		<Tag>			<id>10</id>			<name>string</name>		</Tag>	</tags>	<status>available</status></Pet>'

    let petid = null;

    before("creating new pet", () => {

        cy.request({
            method: 'post',
            url: 'https://petstore.swagger.io/v2/pet',
            failOnStatusCode: false,
            body: xmlpayload,
            //content type is for sending request.
            //accept means what the response type can be.
            headers: {
                'Content-Type': 'application/xml',
                'accept': 'application/xml'
            }
        })
            .then((response) => {
                expect(response.status).to.eq(200)

                //use parsestring method.
                //converts xml to json object.
                //err for handling any errors and capturing it.
                //response for storing response if all ok.

                parser.parseString(response.body, (err, result) => {
                    petid = result.Pet.id
                })
            })
    })

    it("fetch data", () => {

        cy.request({
            method: 'get',
            url: 'https://petstore.swagger.io/v2/pet/' + petid,
            //since get does not have body so content type is optional.
            headers: {
                'accept': 'application/xml'
            }
        })
            .then((response) => {
                expect(response.status).to.eq(200)
                parser.parseString(response.body, (err, result) => {
                    expect(result.Pet.id).equal(petid)
                    expect(result.Pet.name).equal("doggie")
                })
            })
    })
})