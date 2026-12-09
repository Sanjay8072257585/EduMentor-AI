import React from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Check, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

export const Pricing = () => {
  const plans = [
    {
      name: 'Free Scholar',
      price: '$0',
      period: 'forever',
      desc: 'Ideal for getting started with AI tutoring and basic study tools.',
      features: [
        '5 AI Chat Queries per day',
        'Basic Quiz Generation (3/day)',
        'Public Roadmap Access',
        'Community Leaderboard Participation',
      ],
      popular: false,
      buttonText: 'Current Plan',
      buttonVariant: 'secondary',
    },
    {
      name: 'Pro Scholar AI',
      price: '$19',
      period: 'per month',
      desc: 'Unlimited power for high-achieving students and software engineers.',
      features: [
        'Unlimited AI Chat Queries (GPT-4o & Claude 3.5)',
        'Unlimited AI Quiz & Notes Generation',
        'Full ATS Resume Analyzer & Interview Prep',
        'PDF Summarizer (up to 200 pages)',
        'Priority AI model execution speed',
      ],
      popular: true,
      buttonText: 'Upgrade to Pro',
      buttonVariant: 'primary',
    },
    {
      name: 'Campus / Enterprise',
      price: '$49',
      period: 'per seat / mo',
      desc: 'Dedicated AI models & custom curriculum index for universities & bootcamps.',
      features: [
        'Custom Vector DB RAG Pipeline',
        'Institutional Analytics Dashboard',
        'Dedicated Zoho Catalyst API Rate Limits',
        '24/7 SLA Engineering Support',
      ],
      popular: false,
      buttonText: 'Contact Sales',
      buttonVariant: 'glass',
    },
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col gap-12 text-slate-100">
      <div className="text-center flex flex-col items-center gap-3">
        <Badge variant="primary">Simple & Transparent Pricing</Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Invest in Your <span className="gradient-text">Future Excellence</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl">
          Choose the plan that fits your study velocity. Upgrade, downgrade, or cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <Card
            key={idx}
            className={`flex flex-col justify-between gap-6 p-8 relative ${
              plan.popular ? 'border-2 border-blue-500 shadow-2xl shadow-blue-500/25 bg-slate-900/90' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> MOST POPULAR
              </div>
            )}

            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="text-xs text-slate-400">/{plan.period}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{plan.desc}</p>

              <div className="w-full h-px bg-white/10 my-2" />

              <div className="flex flex-col gap-3">
                {plan.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-200">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link to={ROUTES.DASHBOARD}>
              <Button variant={plan.buttonVariant} className="w-full">
                {plan.buttonText}
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
};
