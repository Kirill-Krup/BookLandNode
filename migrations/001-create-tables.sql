-- liquibase formatted sql

-- changeset Kirill:create-users
CREATE TABLE IF NOT EXISTS users
(
    id                BIGSERIAL PRIMARY KEY,
    login             VARCHAR(50)  NOT NULL UNIQUE,
    password          VARCHAR(255) NOT NULL,
    email             VARCHAR(100) NOT NULL UNIQUE,
    first_name        VARCHAR(50)  NOT NULL,
    last_name         VARCHAR(50)  NOT NULL,
    photo_path        VARCHAR(255),
    registration_date TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
    wallet            DOUBLE PRECISION DEFAULT 0.00,
    delivery_address  TEXT,
    phone             VARCHAR(20),
    is_blocked        BOOLEAN        DEFAULT false,
    role              VARCHAR(20)    DEFAULT 'USER'
    );


-- changeset Kirill:create-authors
CREATE TABLE IF NOT EXISTS authors
(
    id        BIGSERIAL PRIMARY KEY,
    name      VARCHAR(100) NOT NULL,
    biography TEXT
    );

CREATE TABLE IF NOT EXISTS genres
(
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(50) NOT NULL UNIQUE,
    description TEXT
    );

-- changeset Kirill:create-books
CREATE TABLE IF NOT EXISTS books
(
    id                BIGSERIAL PRIMARY KEY,
    title             VARCHAR(255)   NOT NULL,
    isbn              VARCHAR(20) UNIQUE,
    description       TEXT,
    price             DECIMAL(10, 2) NOT NULL,
    quantity_in_stock INTEGER   DEFAULT 0,
    publication_date  DATE,
    pages             INTEGER,
    cover_image_url   VARCHAR(255),
    publisher_name    VARCHAR(100),
    author_id         BIGINT         NOT NULL,
    genre_id          BIGINT         NOT NULL,
    created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

-- changeset Kirill:create-orders
CREATE TABLE IF NOT EXISTS orders
(
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT         NOT NULL,
    order_date       TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    total_amount     DECIMAL(10, 2) NOT NULL,
    status           VARCHAR(20) DEFAULT 'PENDING',
    shipping_address TEXT           NOT NULL,
    payment_method   VARCHAR(50),
    tracking_number  VARCHAR(100)
    );

CREATE TABLE IF NOT EXISTS order_items
(
    id         BIGSERIAL PRIMARY KEY,
    order_id   BIGINT         NOT NULL,
    book_id    BIGINT         NOT NULL,
    quantity   INTEGER        NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal   DECIMAL(10, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED
    );

-- changeset Kirill:create-cart
CREATE TABLE IF NOT EXISTS cart
(
    id         BIGSERIAL PRIMARY KEY,
    user_id    BIGINT NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cart_items
(
    id       BIGSERIAL PRIMARY KEY,
    cart_id  BIGINT  NOT NULL,
    book_id  BIGINT  NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    added_at TIMESTAMP        DEFAULT CURRENT_TIMESTAMP
);

-- changeset Kirill:create-replenishment
CREATE TABLE IF NOT EXISTS replenishment
(
    id                 BIGSERIAL PRIMARY KEY,
    user_id            BIGINT         NOT NULL,
    amount             DECIMAL(10, 2) NOT NULL,
    replenishment_date TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    payment_method     VARCHAR(50),
    status             VARCHAR(20) DEFAULT 'COMPLETED'
    );

-- changeset Kirill:create-reviews
CREATE TABLE IF NOT EXISTS reviews
(
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT  NOT NULL,
    book_id     BIGINT  NOT NULL,
    rating      INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment     TEXT,
    review_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_approved BOOLEAN   DEFAULT false
    );

CREATE TABLE IF NOT EXISTS wishlist
(
    id         BIGSERIAL PRIMARY KEY,
    user_id    BIGINT NOT NULL,
    book_id    BIGINT NOT NULL,
    added_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- changeset Kirill:create-user-activities
CREATE TABLE IF NOT EXISTS user_activities
(
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT NOT NULL,
    type        VARCHAR(50) NOT NULL,
    description TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
    );

