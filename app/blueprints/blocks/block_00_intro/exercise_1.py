
#Ejercicio 1-------------------------------------------------------
class Book:
    def __init__(self, title: str, isbn: str):
        if not title:
            raise ValueError("Title cannot be empty")
        if not isbn:
            raise ValueError("ISBN cannot be empty")
        self.title = title
        self.isbn  = isbn


class User:
    def __init__(self, name: str, user_id: int):
        if not name:
            raise ValueError("Name cannot be empty")
        if user_id < 0:
            raise ValueError("User ID cannot be negative")
        self.name    = name
        self.user_id = user_id


class Loan:
    def __init__(self, book: Book, user: User):
        if not book:
            raise ValueError("Book cannot be empty")
        if not user:
            raise ValueError("User cannot be empty")
        self.book = book
        self.user = user


class Author:
    def __init__(self, name: str, nationality: str):
        if not name:
            raise ValueError("Name cannot be empty")
        if not nationality:
            raise ValueError("Nationality cannot be empty")
        self.name        = name
        self.nationality = nationality


class Category:
    def __init__(self, name: str):
        if not name:
            raise ValueError("Category name cannot be empty")
        self.name = name


# identificar las 5 clases
def exercise_1():
    book     = Book("Divergente", "978-0132350884")
    author   = Author("Veronica Roth", "Americano")
    category = Category("Ficcion")
    user     = User("Daniel", 1)
    loan     = Loan(book, user)

    return [
        "identificar 5 clases para modelar un sistema de biblioteca:",
        f"Book     : {book.title} (ISBN: {book.isbn})",
        f"Author   : {author.name} ({author.nationality})",
        f"Category : {category.name}",
        f"User     : {user.name} (ID: {user.user_id})",
        f"Loan     : {book.title} → {user.name}",
    ]