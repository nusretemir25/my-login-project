describe('Login Form Validasyon Testleri', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('Başarılı Form Senaryosu', () => {
    it('Form doğru doldurulduğunda success sayfasına gider', () => {
      cy.get('[data-cy="email-input"]').type('erdem@wit.com.tr');
      cy.get('[data-cy="password-input"]').type('Abc1234!');
      cy.get('[data-cy="terms-input"]').check();
      cy.get('[data-cy="submit-button"]').should('not.be.disabled').click();
      cy.url().should('include', '/success');
    });
  });

  describe('Hatalı Durum Senaryoları', () => {
    it('Email yanlış girildiğinde 1 hata mesajı görünür ve buton disabled kalır', () => {
      cy.get('[data-cy="email-input"]').type('yanlis-email');
      cy.get('.invalid-feedback').should('have.length', 1);
      cy.get('[data-cy="error-email"]').should('have.text', 'Please enter a valid email address');
      cy.get('[data-cy="submit-button"]').should('be.disabled');
    });

    it('Email ve Password yanlış girildiğinde 2 hata mesajı görünür', () => {
      cy.get('[data-cy="email-input"]').type('yanlis');
      cy.get('[data-cy="password-input"]').type('123');
      cy.get('.invalid-feedback').should('have.length', 2);
      cy.get('[data-cy="error-password"]').should('be.visible');
      cy.get('[data-cy="submit-button"]').should('be.disabled');
    });

    it('Bilgiler doğru ama kurallar kabul edilmediyse buton disabled kalır', () => {
      cy.get('[data-cy="email-input"]').type('dogru@email.com');
      cy.get('[data-cy="password-input"]').type('GucluSifre1!');
      cy.get('[data-cy="terms-input"]').should('not.be.checked');
      cy.get('[data-cy="submit-button"]').should('be.disabled');
    });
  });
});