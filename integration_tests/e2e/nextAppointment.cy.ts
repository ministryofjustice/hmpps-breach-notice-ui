context('Next Appointment page', () => {
  it('can default readonly fields', () => {
    cy.visit('/next-appointment/00000000-0000-0000-0000-000000000001')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#responsible-officer').should('contain.text', 'ROForename ROSurname')
    cy.get('#contact-number').should('contain.text', '01234567891')
  })

  it('selecting no on use RO contact number radio and leaving new field blank causes a validation error', () => {
    cy.visit('/next-appointment/00000000-0000-0000-0000-000000000001')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#useContactNumber-2').click()
    cy.get('#continue-button').click()
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.get('#contact-by-phone-error')
      .should('exist')
      .should('contain.text', 'A number is required when using a different contact number.')
  })

  it('entering more than 35 characters in the contact number field causes validation error', () => {
    cy.visit('/next-appointment/00000000-0000-0000-0000-000000000001')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#useContactNumber-2').click()
    cy.get('#contact-by-phone').type('0123456789012345678901234567890123456')
    cy.get('#continue-button').click()
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.get('#contact-by-phone-error')
      .should('exist')
      .should('contain.text', 'The contact number entered is invalid. Numbers must be less than 35 characters long.')
  })

  it('entering non-numeric characters in the contact number field causes validation error', () => {
    cy.visit('/next-appointment/00000000-0000-0000-0000-000000000001')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#useContactNumber-2').click()
    cy.get('#contact-by-phone').type('0123a56t8pO')
    cy.get('#continue-button').click()
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.get('#contact-by-phone-error')
      .should('exist')
      .should(
        'contain.text',
        'The contact number entered is invalid. Numbers must consist of numerals and spaces only.',
      )
  })

  it('should return to check your report if came from check your report', () => {
    cy.visit('/next-appointment/00000000-1111-2222-3333-000000000001?returnTo=check-your-report')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.url().should('include', '/next-appointment')
    cy.get('#continue-button').click()
    cy.url().should('include', '/check-your-report/')
  })

  it('message should appear when no appointments exist for offender', () => {
    cy.visit('/next-appointment/00000000-0000-0000-0000-100000000002')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#selectNextAppointment-2').should('exist')
    cy.get('#selectNextAppointment-2').click()
    cy.get('#conditional-selectNextAppointment-2').should('exist')
    cy.get('#no-appointment-error').should('exist')
  })

  it('message should appear when officer has no number in LDAP', () => {
    cy.visit('/next-appointment/00000000-0000-0000-0000-100000000002')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#contact-number').should('exist')
    cy.get('#contact-number')
      .should('be.visible')
      .should('contain.text', 'No contact number found for this responsible officer')
  })

  it('should contain officeDescription in next appointment field', () => {
    cy.visit('/next-appointment/00012345-4444-5555-0000-000000000007')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.contains('Moorland Centre').should('exist')
  })

  // first test needs to fail at the breach notice integration
  it('should stay on page and show Breach Notice Service error message if 500 thrown from Nat Breach Service', () => {
    cy.visit('/next-appointment/44444444-1122-8338-800000000008')
    cy.url().should('include', '/next-appointment')
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.contains(
      'There has been a problem fetching information from the Breach Notice Service. Please try again later.',
    ).should('exist')
  })

  it('should stay on page and show NDelius error message if 500 thrown from NDelius integration service with no buttons', () => {
    cy.visit('/next-appointment/44444444-1122-8338-900000000099')
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.contains('There has been a problem fetching information from NDelius. Please try again later.').should('exist')
    cy.get('#close-button').should('not.exist')
  })

  it('should show update address button if no has been selected for use above address and an address exists', () => {
    cy.visit('/next-appointment/12345677-7777-7777-700000000055')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#update-alternate-address-button').should('exist')
    cy.get('#postal-address').should('exist')
  })

  it('should show officeDescription', () => {
    cy.visit('/next-appointment/12345677-7777-7777-700000000055')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.contains('An Office Description').should('exist')
  })

  it('should show add address button if no has been selected for use above address and an address DOES NOT exists', () => {
    cy.visit('/next-appointment/12345677-7777-7777-700000000033')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#add-alternate-address-button').should('exist')
  })

  it('should show validation warning if NO has been selected for use above address and an address DOES NOT exists and continue pressed', () => {
    cy.visit('/next-appointment/12345677-7777-7777-700000000033')
    cy.get('#heading').should('contain.text', 'Next appointment')
    cy.get('#add-alternate-address-button').should('exist')
    cy.get('#postal-address').should('not.exist')
    cy.get('#continue-button').should('exist').click()
    cy.get('.govuk-error-summary__title').should('exist').should('contain.text', 'There is a problem')
    cy.contains('Please enter an alternate address using the Save Progress and Add Address button').should('exist')
  })

  it('should display UPW hint text if the next appointment selected is UPW', () => {
    cy.visit('/next-appointment/7e5ff9e8-cbde-4f0a-be73-9f2bf2c19058')
    cy.get('#selectNextAppointment-2').click()
    cy.get('#appointment_2').click()
    cy.get('#conditional-address-2')
      .should('be.visible')
      .should('contain.text', 'Do you want to use the address above?')
      .should('not.contain.text', 'This is an unpaid work appointment')
    cy.get('#appointment_1').click()
    cy.get('#conditional-address-1')
      .should('be.visible')
      .should('contain.text', 'This is an unpaid work appointment so an address must be manually entered.')
      .should('not.contain.text', 'Do you want to use the address above?')
  })

  it('should display add address button if the next appointment selected is UPW, is not current saved selection, and button should navigate without error', () => {
    cy.visit(`/next-appointment/44a75b39-5c1c-4783-9e64-5878a452c986`)
    cy.get('#appointment_2').should('be.checked')
    cy.get('#appointment_1').should('not.be.checked')
    cy.get('#appointment_1').click()
    cy.get('#conditional-address-1')
      .find('button[value="alternateAddressForAppointment_1"]')
      .should('be.visible')
      .should('contain.text', 'Save Progress and Add Address')
    cy.get('button[value="alternateAddressForAppointment_1"]').click()
    cy.url().should('include', `/add-alternate-appointment-address/44a75b39-5c1c-4783-9e64-5878a452c986`)
    cy.get('#streetName').should('be.visible')
    cy.get('.govuk-error-summary').should('not.exist')
  })

  it('should display update address button if the next appointment selected is UPW, is current saved selection, and button should navigate without error', () => {
    cy.visit(`/next-appointment/683a8021-2fc0-4ae5-97a0-82e2e53a634a`)
    cy.get('#appointment_1').should('be.checked')
    cy.get('#conditional-address-1').should('be.visible')
    cy.get('#postal-address').should('contain.text', 'UPW Test Centre').and('contain.text', 'Test Street')
    cy.get('button[value="alternateAddressForAppointment_1"]')
      .should('be.visible')
      .should('contain.text', 'Save Progress and Update Address')
    cy.get('button[value="alternateAddressForAppointment_1"]').click()
    cy.url().should('include', `/add-alternate-appointment-address/683a8021-2fc0-4ae5-97a0-82e2e53a634a`)
    cy.get('#description').should('be.visible').and('have.value', 'UPW Test Centre')
    cy.get('#streetName').should('have.value', 'Test Street')
    cy.get('.govuk-error-summary').should('not.exist')
  })
})
