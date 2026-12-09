from password_validator import PasswordValidator

# Create a schema
pwd_validator = PasswordValidator()

# Add properties to it
pwd_validator.min(8)
pwd_validator.max(20)
pwd_validator.has().uppercase()
pwd_validator.has().lowercase()
pwd_validator.has().digits()
pwd_validator.has().letters()
pwd_validator.has().no().spaces()
pwd_validator.has().symbols()