-- NJ Autos : coordonnées de l'entreprise pour les factures et devis (13/12/2026).
-- Entrepreneur individuel non soumis à la TVA (franchise en base).
update public.company_settings set
  legal_name = 'Khalil JERIDI (NJ Autos)',
  legal_form = 'Entrepreneur individuel',
  siret = '890 453 582 00037',
  tva_number = '',
  tva_franchise = true,
  address = '54 route de Verneuil',
  postal_code = '78130',
  city = 'Les Mureaux',
  phone = '07 65 87 87 63',
  email = 'contact@njautos.fr',
  updated_at = now()
where id = 1;
