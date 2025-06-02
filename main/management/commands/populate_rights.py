# rights/management/commands/populate_rights.py

from django.core.management.base import BaseCommand
from main.models import LegalRight

RIGHTS_DATA = [
    # Employment Rights
    {
        'category': 'Employment Rights',
        'title': 'Minimum Wage',
        'summary': 'The federal minimum wage is $7.25 per hour. Many states have higher minimum wages.',
        'detailed_info': 'As of 2023, 30 states and D.C. have minimum wages above the federal minimum...',
        'tags': ['wage', 'pay', 'employment']
    },
    # Add all other rights here following the same structure
    # ...
]

class Command(BaseCommand):
    help = 'Populates the database with legal rights information'

    def handle(self, *args, **options):
        for right_data in RIGHTS_DATA:
            LegalRight.objects.update_or_create(
                title=right_data['title'],
                defaults=right_data
            )
        self.stdout.write(self.style.SUCCESS('Successfully populated legal rights data'))