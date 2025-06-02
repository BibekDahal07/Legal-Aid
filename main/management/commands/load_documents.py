from django.core.management.base import BaseCommand
from main.models import LegalDocument, DocumentField
from datetime import date

class Command(BaseCommand):
    help = 'Load sample legal documents'

    def handle(self, *args, **options):
        # Create Rental Agreement
        rental = LegalDocument.objects.create(
            title="Rental Agreement",
            category="housing",
            description="Standard lease agreement between landlord and tenant.",
            last_updated=date.today(),
            downloads=0
        )
        
        DocumentField.objects.create(
            document=rental,
            field_type="text",
            name="landlord_name",
            label="Landlord Full Name",
            required=True
        )
        
        DocumentField.objects.create(
            document=rental,
            field_type="text",
            name="tenant_name",
            label="Tenant Full Name",
            required=True
        )
        
        # Add more documents and fields as needed...
        
        self.stdout.write(self.style.SUCCESS('Successfully loaded sample documents'))