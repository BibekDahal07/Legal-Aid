from django.core.management.base import BaseCommand
from main.models import LegalRight

RIGHTS_DATA = [
    {
        'category': 'employment',
        'title': 'Minimum Wage',
        'summary': 'The federal minimum wage is $7.25 per hour...',
        'detailed_info': 'As of 2023, 30 states and D.C. have minimum wages above...',
        'tags': ['wage', 'pay', 'employment']
    },
    {
        'category': 'employment',
        'title': 'Overtime Pay',
        'summary': 'Non-exempt employees must receive 1.5 times...',
        'detailed_info': 'The Fair Labor Standards Act (FLSA) establishes...',
        'tags': ['overtime', 'hours']
    },
    # Add all other rights here following the same structure
    # Include housing, consumer, criminal, etc.
]

class Command(BaseCommand):
    help = 'Loads all legal rights into MongoDB'
    
    def handle(self, *args, **options):
        for right_data in RIGHTS_DATA:
            LegalRight.objects.update_or_create(
                title=right_data['title'],
                defaults=right_data
            )
        self.stdout.write(self.style.SUCCESS('Successfully loaded all legal rights'))