create databese oficinas;
use oficinas;

create table oficinas (
    id int primary key auto_increment,
    nome varchar(80),
    turno varchar(20),
    inscritos INT,
);

insert into oficinas (nome, turno, inscritos) 
VALUES
  ('Robotica', 'manhã', 25),
  ('Python', Tarde, 18);

  select  * from oficina;

  select * from oficina order by inscritos desc;