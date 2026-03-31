import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-join-us',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './join-us.component.html',
})
export class JoinUsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  couponFromUrl = signal<string>('');
  showManualCoupon = signal(false);
  selectedPlan = signal('50miles');

  plans = [
    { id: '50miles', label: '50 Miles', price: '$2,099/yr', monthly: '$175/mo' },
    { id: '100miles', label: '100 Miles', price: '$2,399/yr', monthly: '$200/mo' },
    { id: '200miles', label: '200 Miles', price: '$3,299/yr', monthly: '$275/mo' },
  ];

  benefits = [
    'Discover new projects in your area',
    'Foster GC relationships & grow your network',
    'Save time with user-friendly bid management tools',
    'Effortlessly manage and track bids',
    'USA Customer Service support',
  ];

  testimonials = [
    {
      text: "PlanHub helps me find new projects fast. I've won more than $200,000 this year!",
      author: 'Dayron Grima | Owner, Grima Painting & Contracting, Subcontractor',
    },
    {
      text: 'This software is very easy to use and has helped me tremendously when it comes to locating new and qualified contractors!',
      author: 'Sam Pomford | Operations | Contractor | VMC Facilities Services, General Contractor',
    },
  ];

  form = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    businessName: ['', Validators.required],
    address: ['', Validators.required],
    couponCode: [''],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', Validators.required],
    cardNumber: ['', Validators.required],
    expiry: ['', Validators.required],
    cvv: ['', Validators.required],
  });

  ngOnInit() {
    const coupon = this.route.snapshot.queryParamMap.get('coupon') || '';
    if (coupon) {
      this.couponFromUrl.set(coupon);
      this.form.patchValue({ couponCode: coupon });
    } else {
      this.showManualCoupon.set(true);
    }
  }

  selectPlan(planId: string) {
    this.selectedPlan.set(planId);
  }

  onSubmit() {
    // TODO: re-enable validation before going to production
    // if (this.form.valid) {
      this.router.navigate(['/settings/company/profile'], { queryParams: { onboarding: 'true' } });
    // } else {
    //   this.form.markAllAsTouched();
    // }
  }
}
