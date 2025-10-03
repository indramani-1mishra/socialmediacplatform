export const validateForm = (data) => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; // Minimum eight characters, at least one letter and one number

    if (!data.emailorphone) {
        errors.email = "Email or phone is required";
    } else if (!emailRegex.test(data.emailorphone) && !phoneRegex.test(data.emailorphone)) {
        errors.emailorphone = "Email or phonenumber is not valid";
    }
    if (!data.password) {
        errors.password = "Password is required";
    } else if (!passwordRegex.test(data.password)) {
        errors.password = "Password must be at least 8 characters long and contain at least one letter and one number";
    }
    return errors;
}    