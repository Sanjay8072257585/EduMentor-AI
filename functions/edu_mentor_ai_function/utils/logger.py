"""
Centralized logger utility for EduMentor AI Backend.
"""

import logging
import sys

def get_logger(name: str = "EduMentorAI") -> logging.Logger:
    """
    Configures and returns a structured logger.
    
    Args:
        name: Name of the logger module
        
    Returns:
        logging.Logger instance
    """
    logger = logging.getLogger(name)
    if not logger.handlers:
        logger.setLevel(logging.INFO)
        handler = logging.StreamHandler(sys.stdout)
        formatter = logging.Formatter(
            '[%(asctime)s] [%(levelname)s] [%(name)s]: %(message)s',
            datefmt='%Y-%m-%d %H:%M:%S'
        )
        handler.setFormatter(formatter)
        logger.addHandler(handler)
    return logger
