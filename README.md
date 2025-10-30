# User Registration

This endpoint allows users to register a new account with the application. It expects a POST request to the `/user/register` endpoint with the following required fields:

- `firstName`: The first name of the user. This field is required and must be a string.
- `lastName`: The last name of the user. This field is optional and must be a string.
- `email`: The email address of the user. This field is required and must be a valid email address.
- `password`: The password for the user's account. This field is required and must be a string.
- `profileImage`: The URL of the user's profile image. This field is optional and must be a string.

## Example Request

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "johndoe@example.com",
  "password": "password123",
  "profileImage": "[https://example.com/profile.jpg"](https://example.com/profile.jpg")
}

{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "johndoe@example.com",
    "password": "password123",
    "profileImage": "[https://example.com/profile.jpg"](https://example.com/profile.jpg"),
    "createdAt": "2022-01-01T12:00:00.000Z",
    "updatedAt": "2022-01-01T12:00:00.000Z"
  }
}

