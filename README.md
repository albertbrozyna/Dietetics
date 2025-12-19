# Dietetic+ 🥗

**Dietetic+** to zaawansowana platforma Fullstack wspierająca współpracę na linii **Dietetyk – Klient**. System automatyzuje proces planowania żywienia, generowania list zakupów oraz monitorowania postępów, wykorzystując najnowocześniejsze standardy ekosystemu Java oraz React.

---

## 🏗️ Architektura Systemu

Projekt realizuje wzorzec **Controller-Service-Repository**, kładąc nacisk na czystość kodu i separację odpowiedzialności:

* **Backend:** Java 23 & Spring Boot 3.4 z wykorzystaniem **MongoDB** jako elastycznego magazynu danych dla złożonych struktur jadłospisów.
* **Frontend:** React 19 zasilany przez **Vite**, oferujący błyskawiczne i responsywne UI.
* **Security:** Bezstanowa autoryzacja oparta na **JWT (JSON Web Token)**.
* **Communication:** Pełna integracja przez **Axios** z wykorzystaniem DTO (Data Transfer Objects).



---

## 🌟 Kluczowe Funkcjonalności

### 🧑‍⚕️ Panel Dietetyka
* **Kreator Jadłospisów:** Tworzenie spersonalizowanych planów posiłków z wykorzystaniem globalnej bazy produktów.
* **System Szablonów:** Szybkie generowanie diet na podstawie wcześniej przygotowanych wzorców.
* **Zarządzanie Pacjentami:** Przypisywanie klientów do profilu i pełny wgląd w ich postępy.
* **Baza Posiłków:** Autorskie repozytorium dań z możliwością edycji i rozbudowy.

### 👤 Panel Klienta
* **Dziennik Diety:** Podgląd przypisanych planów żywieniowych i statusu ich realizacji.
* **Inteligentna Lista Zakupów:** Automatyczna agregacja składników z wybranych dni w jedną, gotową do użycia listę.
* **System Raportowania:** Składanie raportów z realizacji założeń dietetycznych bezpośrednio do dietetyka.
* **Zarządzanie Profilem:** Personalizacja konta, w tym obsługa awatarów i danych biometrycznych.

---

## 🛠️ Stack Technologiczny

| Warstwa | Technologie |
| :--- | :--- |
| **Backend** | Java 23, Spring Boot 3.4, Spring Security, MongoDB |
| **Frontend** | React 19, Vite, Axios, React Bootstrap, Recharts |
| **Security** | JWT (io.jsonwebtoken), BCrypt |
| **Narzędzia** | Lombok, Hibernate Validator, Maven, Docker |

---

## 🐳 Szybkie Uruchomienie (Docker)

Projekt jest w pełni skonkonteneryzowany, co zapewnia identyczne środowisko pracy dla każdego programisty.

```bash
# Sklonuj projekt
git clone https://github.com/albertbrozyna/Dietetics  

# Wejdź do katalogu głównego
cd Dietetics

# Uruchom cały stos (Frontend, Backend, MongoDB)
docker-compose up --build
