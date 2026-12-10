drop database if exists db_geekstore;

create database db_geekstore;

USE db_geekstore;

create table produtos (
    id int not null auto_increment primary key,
    nome varchar(100) not null, 
    categoria varchar(50) not null,
    descricao text not null, 
    marca varchar(50) not null, 
    preco decimal(10,2) not null,
    quantidade int not null, 
    imagem_url text not null,
    data_lancamento date,
    condicao varchar(10) not null,
    destaque boolean default(false),
    data_cadastro timestamp DEFAULT CURRENT_TIMESTAMp
    );
    

insert into produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro) values
('Grand Theft Auto 6', 'Ação', 'Grand Theft Auto VI (GTA 6) é o jogo de ação e aventura da Rockstar Games lançado em 19 de novembro de 2026 para PlayStation 5 e Xbox Series X|S.', 'Rockstar Games', 550.00, 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGACKZCAkVziIYE3T9fLg8XJ_Rmy7jyPGWSUlQCKH3gw&s=10', "2026-11-19", "novo", true, null),
('Red Dead Redemption 2', 'Ação', 'Red Dead Redemption 2 é um jogo eletrônico de ação e aventura ambientado no Velho Oeste em 1899, desenvolvido pela Rockstar Games.', 'Rockstar Games', 151.54, 2, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2E0BRiudccDiXILqyAP1izugO-xtf05QxqNjAzaF6yg&s', "2018-10-26", "novo", true, null),
('Loja de Doces da Moranguinho', 'Simulação', 'Um jogo de milk shake da Moranguinho é um título casual de simulação e culinária infantil no qual você mistura frutas, sorvetes e coberturas para criar receitas geladas personalizadas ou atender clientes.', 'Budge Studios', 0.0, 3, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSRGIt_XhrZPJjyioUIXIy7eZqFDbK_3UkZCyUx82StYaK-5hjwoFf6OGn&s=10', "2017-10-26", "Usado", true, null);
