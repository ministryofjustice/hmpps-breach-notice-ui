context('Warning Details page', () => {
  it('page should load normally', () => {
    cy.visit('/warning-details/00000000-0000-0000-0000-000000000001')
    cy.url().should('include', '/warning-details/00000000-0000-0000-0000-000000000001')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('.govuk-heading-l').should('exist').should('contain.text', 'Warning details')
  })

  it('when existing contact checkbox is checked; notes, requirement details and update button shown', () => {
    cy.visit('/warning-details/225244a2-74fc-4548-b55f-18526dec8046')
    cy.url().should('include', '/warning-details/225244a2-74fc-4548-b55f-18526dec8046')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#contact-0').should('exist')
    cy.get('#contact-0').should('be.checked')
    cy.get('#wholeSentence-0-2').should('be.checked')
    cy.get('#conditional-wholeSentence-0-2').should('exist').should('be.visible')
    cy.get('#conditional-wholeSentence-0-2').should('contain.text', 'Requirements')
    cy.get('#conditional-wholeSentence-0-2')
      .should('contain.text', 'Requirement0Type')
      .should('contain.text', 'Requirement0RejectionReason')
    cy.get('#updatereq-button').should('exist').should('be.visible')
    cy.get('#updatereq-button')
      .should('contain.text', 'Save changes and update requirements')
      .should('have.value', 'enforceablecontact_0')
    cy.get('#updatereq-button').click()
    cy.url().should('include', '/add-requirement')
  })

  it('when new contact checkbox is checked; notes, message and add button shown', () => {
    cy.visit('/warning-details/7a2e74a0-20f2-4a01-bbdd-7c22aeed555a')
    cy.url().should('include', '/warning-details/7a2e74a0-20f2-4a01-bbdd-7c22aeed555a')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#contact-1').should('exist')
    cy.get('#contact-1').should('not.be.checked')
    cy.get('#conditional-1').should('exist').should('not.be.visible')
    cy.get('#contact-1').click()
    cy.get('#wholeSentence-1-2').click()
    cy.get('#conditional-wholeSentence-1-2').should('exist').should('be.visible')
    cy.get('#conditional-wholeSentence-1-2').should('contain.text', 'Requirements')
    cy.get('button').contains('enforceablecontact_1').should('exist').should('be.visible')
  })

  it('failure notes twistie displayed and can be expanded', () => {
    cy.visit('/warning-details/d2439e5f-355b-4284-a8ee-bda1a327338c')
    cy.url().should('include', '/warning-details/d2439e5f-355b-4284-a8ee-bda1a327338c')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#contact-0').should('exist')
    cy.get('#contact-0').should('not.be.checked')
    cy.get('#conditional-0').should('exist').should('not.be.visible')
    cy.get('#contact-0').click()
    cy.get('#wholeSentence-0-2').click()
    cy.get('#conditional-0').should('exist').should('be.visible')
    cy.get('.govuk-details__summary-text').should('exist').should('be.visible')
    cy.get('.govuk-details__summary-text').should('contain.text', 'View failure notes')
    cy.get('.govuk-details__summary-text').first().click()
    cy.get('.govuk-details__text').should('exist').should('be.visible')
    cy.get('.govuk-details__text').should('contain.text', 'Tier Change Reason: Initial Assessment')
  })

  it('entering a date in an invalid format causes a validation error', () => {
    cy.visit('/warning-details/00000000-0000-0000-0000-000000000022')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#responseRequiredByDate').type('123456')
    cy.get('#continue-button').click()
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.get('#responseRequiredByDate-error')
      .should('exist')
      .should('contain.text', 'The proposed date for this letter is in an invalid format')
  })

  it('screen loads when there are no enforceable contacts returned from the integration', () => {
    cy.visit('/warning-details/f1234567-12e3-45ba-ba67-1b34bf7b009d')
    cy.url().should('include', '/warning-details/f1234567-12e3-45ba-ba67-1b34bf7b009d')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#no-enforceable-contacts-message').should('contain.text', 'No failures to display')
  })

  it('should remember the saved contacts via contact entries', () => {
    cy.visit('/warning-details/c8888888-12e3-45ba-ba67-1b34bf7b8888')
    cy.url().should('include', '/warning-details/c8888888-12e3-45ba-ba67-1b34bf7b8888')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#contact-0').should('exist')
    cy.get('#contact-0').should('be.checked')
    cy.get('#conditional-0').should('exist').should('be.visible')
    cy.get('#contact-1').should('exist').should('not.be.checked')
    cy.get('#conditional-1').should('exist').should('not.be.visible')
  })

  it('should load when enforceable contacts have no notes specified', () => {
    cy.visit('/warning-details/d3333333-12e3-45ba-ba67-1b34bf7b3333')
    cy.url().should('include', '/warning-details/d3333333-12e3-45ba-ba67-1b34bf7b3333')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('.govuk-heading-l').should('exist').should('contain.text', 'Warning details')
  })

  it('should escape the text and show new lines correctly', () => {
    cy.visit('/warning-details/d3333333-12e3-45ba-ba67-1b34bf7b3333')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('.govuk-details__text').last().as('finalWarningDetail')
    cy.get('@finalWarningDetail').should('contain.html', '    &lt;script&gt; new<br>\nline')
  })

  it('should return to check your report if came from check your report', () => {
    cy.visit('/warning-details/00000000-1111-2222-3333-000000000001?returnTo=check-your-report')
    cy.url().should('include', '/warning-details/00000000-1111-2222-3333-000000000001')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#continue-button').click()
    cy.url().should('include', '/check-your-report/')
  })

  it('should stay on page and show Breach Notice Service error message if 500 thrown from Nat Breach Service', () => {
    cy.visit('/warning-details/22222222-3333-4444-900000000009')
    cy.url().should('include', '/warning-details')
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.contains(
      'There has been a problem fetching information from the Breach Notice Service. Please try again later.',
    ).should('exist')
  })

  it('should stay on page and show NDelius error message if 500 thrown from NDelius integration service with no buttons', () => {
    cy.visit('/warning-details/12345678-7777-5555-500000000005')
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.contains('There has been a problem fetching information from NDelius. Please try again later.').should('exist')
    cy.get('#close-button').should('not.exist')
  })

  it('should show deeplink in place of enforceable contacts if no enforceable contacts are returned', () => {
    cy.visit('/warning-details/56565656-5656-5656-5656-560000000156')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#no-enforceable-contacts-message').should('exist').should('contain.text', 'No failures to display.')
    cy.get('#no-enforceable-contacts-supplimentary-message')
      .should('exist')
      .should(
        'contain.text',
        'This notice cannot be completed without evidence of the failure that has prompted its creation.',
      )
    cy.get('#contact-deeplink-message').should('exist')
    cy.get('#contactListDeeplink')
      .should('exist')
      .should('contain.text', 'click this hyperlink to open Delius in a new tab and check')
  })

  it('should display saved saved further reason details value', () => {
    cy.visit('/warning-details/9c9cb998-6782-4c23-8cb1-ff2e169c7209')
    cy.url().should('include', '/warning-details')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#furtherReasonDetails').should('exist').should('be.visible')
    cy.get('#furtherReasonDetails').should('contain.text', 'Here are some further reason details')
  })

  it('further reason details field shows error when over 4000 characters entered', () => {
    const errorLimit: string = 'A'.repeat(4001)
    cy.visit('/warning-details/f0be99cd-7939-44fa-adde-43c22d800cd9')
    cy.url().should('include', '/warning-details')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('#furtherReasonDetails').should('exist').should('be.visible')
    cy.get('#furtherReasonDetails').invoke('val', errorLimit)
    cy.get('#continue-button').click()
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.get('#furtherReasonDetails-error')
      .should('exist')
      .should('contain.text', 'Further reason details: Please use 4000 characters or less for this field.')
  })

  it('should retain contact information when contact is no longer returned by api', () => {
    cy.visit('/warning-details/0adf652a-45eb-4203-8104-7bb4e62be6ce')
    cy.url().should('include', '/warning-details')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('.govuk-heading-l').should('exist').should('contain.text', 'Warning details')
    cy.get('#contact-0').should('exist')
    cy.get('#contact-0').should('be.checked')
    cy.get('#wholeSentence-0-2').should('be.checked')
    cy.get('label[for="contact-0"]')
      .should('contain.text', '2/1/2025')
      .should('contain.text', 'Contact0Type')
      .should('contain.text', 'Contact0SubType')
    cy.get('#updatereq-button').should('exist').should('be.visible')
    cy.get('#updatereq-button')
      .should('contain.text', 'Save changes and add requirements')
      .should('have.value', 'enforceablecontact_0')
  })

  it('should show whole sentence radio buttons if a contact is selected', () => {
    cy.visit('/warning-details/1000000a-45eb-4203-8104-7bb98989845u')
    cy.url().should('include', '/warning-details')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('.govuk-heading-l').should('exist').should('contain.text', 'Warning details')
    cy.get('#contact-0').should('exist')
    cy.get('#contact-0').should('be.checked')
    cy.get('#wholeSentence-0-2').should('exist')
    cy.get('#wholeSentence-0').should('exist')
    cy.get('#wholeSentence-0-2').should('be.checked')
  })

  it('should fail validation if whole sentence is selected and no reason selected', () => {
    cy.visit('/warning-details/1000000a-45eb-4203-8104-7bb98989845u')
    cy.url().should('include', '/warning-details')
    cy.get('#heading').should('contain.text', 'Warning details')
    cy.get('.govuk-heading-l').should('exist').should('contain.text', 'Warning details')
    cy.get('#contact-0').should('exist')
    cy.get('#contact-0').should('be.checked')
    cy.get('#wholeSentence-0-2').should('exist')
    cy.get('#wholeSentence-0').should('exist')
    cy.get('#wholeSentence-0-2').should('be.checked')
    cy.get('#wholeSentence-0').click()
    cy.get('#continue-button').click()
    cy.contains('Please select a valid failure reason for each failure selected')
  })
})
