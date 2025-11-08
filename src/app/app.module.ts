import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { Routes, RouterModule, ExtraOptions } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './home/home.component';
import { AboutIndowestComponent } from './about/about-indowest/about-indowest.component';
import { WhyChooseUsComponent } from './about/why-choose-us/why-choose-us.component';
import { OurWorkProgressComponent } from './about/our-work-progress/our-work-progress.component';
import { ItConsultingComponent } from './Services/it-consulting/it-consulting.component';
import { SoftwareDevelopmentComponent } from './Services/software-development/software-development.component';
import { MobileAppDevelopmentComponent } from './Services/mobile-app-development/mobile-app-development.component';
import { WebDevelopmentComponent } from './Services/web-development/web-development.component';
import { QualityAssuranceComponent } from './Services/quality-assurance/quality-assurance.component';
import { StaffAugumentationComponent } from './Services/staff-augumentation/staff-augumentation.component';
import { BigdataAndAnalyticsComponent } from './solutions/bigdata-and-analytics/bigdata-and-analytics.component';
import { ArtificialIntelligenceComponent } from './solutions/artificial-intelligence/artificial-intelligence.component';
import { CloudComputingComponent } from './solutions/cloud-computing/cloud-computing.component';
import { EnterpriseSolutionsComponent } from './solutions/enterprise-solutions/enterprise-solutions.component';
import { InternetOfThingsComponent } from './solutions/internet-of-things/internet-of-things.component';
import { BlockchainComponent } from './solutions/blockchain/blockchain.component';
import { TechnologiesComponent } from './technologies/technologies.component';
import { ContactUsComponent } from './contact-us/contact-us.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about-indowest', component: AboutIndowestComponent },
  { path: 'why-choose-us', component: WhyChooseUsComponent },
  { path: 'our-work-process', component: OurWorkProgressComponent },
  { path: 'it-consulting', component: ItConsultingComponent },
  { path: 'mobile-app-development', component: MobileAppDevelopmentComponent },
  { path: 'software-development', component: SoftwareDevelopmentComponent },
  { path: 'web-development', component: WebDevelopmentComponent },
  { path: 'quality-assurance', component: QualityAssuranceComponent },
  { path: 'staff-augmentation', component: StaffAugumentationComponent },
  { path: 'bigdata-and-analytics', component: BigdataAndAnalyticsComponent },
  { path: 'artificial-intelligence', component: ArtificialIntelligenceComponent },
  { path: 'blockchain', component: BlockchainComponent },
  { path: 'cloud-computing', component: CloudComputingComponent },
  { path: 'internet-of-things', component: InternetOfThingsComponent },
  { path: 'enterprise-solutions', component: EnterpriseSolutionsComponent },
  { path: 'technologies', component: TechnologiesComponent },
  { path: 'contact', component: ContactUsComponent },
  { path: '**', redirectTo: '/home', pathMatch: 'full' }
];

const routerOptions: ExtraOptions = {
  scrollPositionRestoration: 'enabled', // This will scroll to the top
  anchorScrolling: 'enabled',           // Optionally enable anchor scrolling
};

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    AboutIndowestComponent,
    WhyChooseUsComponent,
    OurWorkProgressComponent,
    ItConsultingComponent,
    SoftwareDevelopmentComponent,
    MobileAppDevelopmentComponent,
    WebDevelopmentComponent,
    QualityAssuranceComponent,
    StaffAugumentationComponent,
    BigdataAndAnalyticsComponent,
    ArtificialIntelligenceComponent,
    CloudComputingComponent,
    EnterpriseSolutionsComponent,
    InternetOfThingsComponent,
    BlockchainComponent,
    TechnologiesComponent,
    ContactUsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
