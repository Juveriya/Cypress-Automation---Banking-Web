describe ('Automating Bank website', () => 
 {
    it ('Title Test 1', () =>
    {
        cy.visit('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login')
       cy.title().should('eq', 'XYZ Bank')
       cy.get('[ng-click="customer()"]').should('have.text', 'Customer Login')
       cy.get('[ng-click="manager()"]').should('contain', 'Bank Manager Login')
       cy.contains('Home').click()
      
    })


    it ('Customer button Working Test 2', () =>
    {
       cy.visit('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login')
       cy.get('[ng-click="customer()"]').click()
       cy.contains('Your Name :').should('be.visible');
      //cy.select('[ng-model="custId"]').should('be.visible')
      cy.get('#userSelect').should('be.visible')
      // cy.get('#userSelect').click()
       cy.get('#userSelect').find('option').then(options => {
  const texts = options.toArray().map(o => o.text.trim())
  //console.log('Actual dropdown texts:', texts); // Debug output
  expect(texts).to.include.members([
    "---Your Name---",
    "Hermoine Granger",
    "Harry Potter",
    "Ron Weasly",
    "Albus Dumbledore",
    "Neville Longbottom"
      ])
   })
      
   })


   
 })