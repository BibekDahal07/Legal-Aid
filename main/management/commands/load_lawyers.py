from django.core.management.base import BaseCommand
from main.models import Lawyer

LAWYERS = [
    {
        "name": "Sarah Johnson",
        "specialty": "Family Law",
        "languages": "English, Spanish",
        "location": "New York, NY",
        "phone": "(212) 555-1234",
        "email": "s.johnson@lawfirm.com",
        "experience": "12 years",
        "rating": "4.8",
        "bio": "Specializing in divorce, child custody, and adoption cases.",
        "image": "https://randomuser.me/api/portraits/women/65.jpg"
    },
    # Add all other lawyers here
]

class Command(BaseCommand):
    help = 'Load initial lawyers data'

    def handle(self, *args, **options):
        for data in LAWYERS:
            Lawyer.objects.create(**data)
        self.stdout.write(self.style.SUCCESS('Successfully loaded lawyers'))