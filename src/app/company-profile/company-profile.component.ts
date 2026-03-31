import { ChangeDetectionStrategy, Component, OnInit, signal, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-company-profile',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterModule],
  templateUrl: './company-profile.component.html',
})
export class CompanyProfileComponent implements OnInit {
  private route = inject(ActivatedRoute);

  activeTab = signal('public-profile');
  showOnboardingStep = signal(false);

  canComplete = computed(() => this.selectedPrimaryTrades().length > 0);

  navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
    { id: 'network', label: 'Network', icon: 'users' },
    { id: 'project-finder', label: 'Project Finder', icon: 'search' },
    { id: 'bid-board', label: 'Bid Board', icon: 'clipboard' },
    { id: 'takeoff', label: 'Takeoff', icon: 'ruler' },
    { id: 'job-board', label: 'Job Board', icon: 'briefcase' },
    { id: 'team', label: 'Team', icon: 'users-group' },
    { id: 'company-profile', label: 'Company Profile', icon: 'building' },
  ];

  tabs = [
    { id: 'public-profile', label: 'Public Profile' },
    { id: 'prequalification', label: 'Prequalification Form' },
    { id: 'subscription', label: 'Subscription' },
    { id: 'documents', label: 'Documents' },
  ];

  companyTypes = ['General Contractor', 'Subcontractor', 'Specialty Contractor', 'Supplier'];
  companySizes = ['1-3', '4-15', '16-49', '50-99', '100-499', '500+'];
  sectors = ['Commercial', 'Residential', 'Industrial', 'Infrastructure', 'Mixed'];
  revenues = ['Under $1M', '$1M - $3M', '$4M - $10M', '$11M - $25M', '$26M - $50M', '$51M - $100M', '$100M+'];
  usStates = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'];
  buildingUses = ['Office', 'Retail', 'Healthcare', 'Education', 'Industrial', 'Multi-family', 'Mixed-use'];
  projectSizes = ['Under $500K', '$500K-$2M', '$2M-$10M', '$10M-$50M', '$50M+'];
  projectTypes = ['New Construction', 'Renovation', 'Tenant Improvement', 'Design-Build', 'Maintenance'];

  primaryTrades = [
    'Preconstruction, Planning and Supervision',
    'General Contracting',
    'Architecture & Design',
    'Building Information Modeling',
    'Commissioning',
    'Electrical',
    'Plumbing',
    'HVAC & Mechanical',
    'Concrete & Masonry',
    'Framing & Carpentry',
    'Drywall & Insulation',
    'Roofing',
    'Painting & Coatings',
    'Flooring',
    'Fire Protection & Suppression',
    'Structural Steel & Ironwork',
    'Elevators & Vertical Transport',
    'Glazing & Windows',
    'Waterproofing & Caulking',
    'Demolition & Site Clearing',
  ];
  secondaryTrades = [
    'Landscaping & Hardscaping',
    'Millwork & Cabinetry',
    'Tile & Stone',
    'Earthwork & Excavation',
    'Signage',
    'Security Systems',
    'AV & Low Voltage',
    'Specialty Coatings',
    'Concrete Restoration',
    'Scaffold & Shoring',
  ];
  regions = ['Northeast', 'Southeast', 'Midwest', 'Southwest', 'West', 'Pacific Northwest', 'Mountain West'];

  selectedPrimaryTrades = signal<string[]>([]);
  selectedSecondaryTrades = signal<string[]>([]);
  selectedRegions = signal<string[]>([]);

  primaryDropdownOpen = signal(false);
  secondaryDropdownOpen = signal(false);

  togglePrimaryDropdown() {
    this.primaryDropdownOpen.update(v => !v);
    this.secondaryDropdownOpen.set(false);
  }

  toggleSecondaryDropdown() {
    this.secondaryDropdownOpen.update(v => !v);
    this.primaryDropdownOpen.set(false);
  }

  closeDropdowns() {
    this.primaryDropdownOpen.set(false);
    this.secondaryDropdownOpen.set(false);
  }

  ngOnInit() {
    const onboarding = this.route.snapshot.queryParamMap.get('onboarding');
    if (onboarding === 'true') {
      this.selectedPrimaryTrades.set([]);
      this.selectedSecondaryTrades.set([]);
      this.showOnboardingStep.set(true);
      setTimeout(() => {
        document.getElementById('trades-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }

  setTab(tab: string) {
    this.activeTab.set(tab);
  }

  completeOnboarding() {
    this.showOnboardingStep.set(false);
  }

  toggleTrade(list: 'primary' | 'secondary' | 'regions', item: string) {
    if (list === 'primary') {
      const current = this.selectedPrimaryTrades();
      this.selectedPrimaryTrades.set(
        current.includes(item) ? current.filter(t => t !== item) : [...current, item]
      );
    } else if (list === 'secondary') {
      const current = this.selectedSecondaryTrades();
      this.selectedSecondaryTrades.set(
        current.includes(item) ? current.filter(t => t !== item) : [...current, item]
      );
    } else {
      const current = this.selectedRegions();
      this.selectedRegions.set(
        current.includes(item) ? current.filter(t => t !== item) : [...current, item]
      );
    }
  }
}
