-- Kent een bestaande gebruiker de rol Editor of Admin toe.
-- Vervang het e-mailadres en de rolnaam (Editor of Admin) voordat je dit uitvoert.
-- Een nieuwe gebruiker maak je aan via POST /auth/register in Swagger.

DECLARE @Email NVARCHAR(256) = 'gast@test.nl';
DECLARE @Rol NVARCHAR(256) = 'Editor';

INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u
CROSS JOIN AspNetRoles r
WHERE u.Email = @Email
  AND r.Name = @Rol
  AND NOT EXISTS (
      SELECT 1 FROM AspNetUserRoles ur
      WHERE ur.UserId = u.Id AND ur.RoleId = r.Id
  );