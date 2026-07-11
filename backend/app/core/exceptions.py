class CampusFlowException(Exception):
    """Base exception for CampusFlow AI."""
    pass

class ResourceNotFoundException(CampusFlowException):
    """Raised when a requested resource is not found."""
    pass

class BusinessLogicException(CampusFlowException):
    """Raised when a business rule is violated."""
    pass

class ValidationException(CampusFlowException):
    """Raised when validation fails."""
    pass
