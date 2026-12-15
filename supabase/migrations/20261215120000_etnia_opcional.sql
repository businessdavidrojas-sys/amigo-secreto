-- El pueblo (etnia) deja de ser obligatorio: se pueden cargar canastas
-- mientras se confirma si son wounaan o emberá, y completarlo después.
-- La regla que solo admite 'wounaan' o 'embera' sigue igual.
alter table public.canastas alter column etnia drop not null;
