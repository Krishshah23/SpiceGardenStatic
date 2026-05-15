IF DB_ID('SpiceGardenDB') IS NULL
BEGIN
    CREATE DATABASE SpiceGardenDB;
END;
GO

USE SpiceGardenDB;
GO

IF OBJECT_ID('dbo.Reservations', 'U') IS NOT NULL DROP TABLE dbo.Reservations;
IF OBJECT_ID('dbo.Users', 'U') IS NOT NULL DROP TABLE dbo.Users;
IF OBJECT_ID('dbo.MenuItems', 'U') IS NOT NULL DROP TABLE dbo.MenuItems;
GO

CREATE TABLE dbo.MenuItems
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Description NVARCHAR(500) NOT NULL,
    Price DECIMAL(10,2) NOT NULL,
    Category NVARCHAR(50) NOT NULL,
    ImageUrl NVARCHAR(250) NOT NULL
);
GO

CREATE TABLE dbo.Users
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Username NVARCHAR(50) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(128) NOT NULL,
    Email NVARCHAR(120) NOT NULL UNIQUE,
    Role NVARCHAR(20) NOT NULL
);
GO

CREATE TABLE dbo.Reservations
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(120) NOT NULL,
    Phone NVARCHAR(25) NOT NULL,
    [Date] DATE NOT NULL,
    [Time] NVARCHAR(20) NOT NULL,
    Guests INT NOT NULL,
    SpecialRequests NVARCHAR(500) NULL,
    Status NVARCHAR(20) NOT NULL DEFAULT('Pending'),
    UserId INT NULL,
    CONSTRAINT FK_Reservations_Users FOREIGN KEY (UserId) REFERENCES dbo.Users(Id)
);
GO

INSERT INTO dbo.MenuItems (Name, Description, Price, Category, ImageUrl) VALUES
('Vegetable Samosa', 'Crispy pastry filled with spiced potatoes and peas.', 8.50, 'Starters', 'images/samosa.png'),
('Onion Bhaji', 'Golden onion fritters with mint chutney.', 8.90, 'Starters', 'images/food-spread.png'),
('Chicken Tikka', 'Tandoor-grilled chicken cubes marinated in yoghurt spices.', 12.90, 'Starters', 'images/butter-chicken.png'),
('Paneer Tikka', 'Charred paneer cubes with bell peppers and onions.', 11.90, 'Starters', 'images/food-spread.png'),
('Papdi Chaat', 'Tangy street-style chaat with yoghurt and tamarind sauce.', 9.50, 'Starters', 'images/food-spread.png'),

('Butter Chicken', 'Classic creamy tomato curry with tender chicken.', 22.90, 'Mains', 'images/butter-chicken.png'),
('Lamb Rogan Josh', 'Slow cooked lamb curry with aromatic Kashmiri spices.', 24.90, 'Mains', 'images/food-spread.png'),
('Chicken Biryani', 'Basmati rice layered with marinated chicken and saffron.', 23.90, 'Mains', 'images/biryani.png'),
('Palak Paneer', 'Spinach curry with fresh Indian cottage cheese.', 20.90, 'Mains', 'images/food-spread.png'),
('Prawn Masala', 'King prawns in a spicy coconut tomato masala.', 26.90, 'Mains', 'images/food-spread.png'),

('Gulab Jamun', 'Soft milk dumplings in rose cardamom syrup.', 8.90, 'Desserts', 'images/gulab-jamun.png'),
('Ras Malai', 'Paneer dumplings in saffron milk topped with pistachio.', 9.50, 'Desserts', 'images/gulab-jamun.png'),
('Mango Kulfi', 'Traditional dense mango ice cream with nuts.', 8.90, 'Desserts', 'images/mango-lassi.png'),
('Kheer', 'Creamy rice pudding flavoured with cardamom.', 7.90, 'Desserts', 'images/mango-lassi.png'),
('Gajar Halwa', 'Warm carrot halwa with cashew and almond.', 8.50, 'Desserts', 'images/mango-lassi.png'),

('Mango Lassi', 'Sweet yoghurt drink blended with ripe mango pulp.', 6.90, 'Drinks', 'images/mango-lassi.png'),
('Masala Chai', 'Indian spiced tea brewed with fresh ginger.', 4.90, 'Drinks', 'images/food-spread.png'),
('Salted Lassi', 'Refreshing salted yoghurt drink.', 5.50, 'Drinks', 'images/mango-lassi.png'),
('Fresh Lime Soda', 'Sparkling lime soda with black salt.', 5.90, 'Drinks', 'images/mango-lassi.png'),
('Rose Milk', 'Chilled milk with rose syrup and basil seeds.', 6.50, 'Drinks', 'images/mango-lassi.png');
GO

INSERT INTO dbo.Users (Username, PasswordHash, Email, Role) VALUES
('admin', CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', 'Admin@123'), 2), 'admin@spicegarden.com', 'Admin'),
('sara', CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', 'Customer@123'), 2), 'sara@example.com', 'Customer'),
('liam', CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', 'Customer@123'), 2), 'liam@example.com', 'Customer');
GO

INSERT INTO dbo.Reservations (Name, Email, Phone, [Date], [Time], Guests, SpecialRequests, Status, UserId) VALUES
('Sara Ahmed', 'sara@example.com', '0412345678', DATEADD(DAY, 2, CAST(GETDATE() AS DATE)), '6:30 PM', 2, 'Window seat preferred.', 'Pending', 2),
('Liam Chen', 'liam@example.com', '0422555777', DATEADD(DAY, 3, CAST(GETDATE() AS DATE)), '7:00 PM', 4, 'One guest is gluten free.', 'Approved', 3);
GO
