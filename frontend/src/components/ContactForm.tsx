import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle, AlertCircle, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useAddInquiry, type InquiryFormData } from '@/hooks/useQueries';

const SERVICE_OPTIONS = [
    'Mechanical Design Solutions',
    '2D & 3D CAD Modeling',
    'Machine Component Design',
    'Fabrication Work (Structural & Industrial)',
    'Precision Machining Services',
    'Job Work Orders & Vendor Support',
];

export default function ContactForm() {
    const [selectedService, setSelectedService] = useState('');
    const [serviceError, setServiceError] = useState('');
    const { mutate: addInquiry, isPending, isSuccess, isError, error } = useAddInquiry();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<InquiryFormData>();

    const onSubmit = (data: InquiryFormData) => {
        if (!selectedService) {
            setServiceError('Please select a service type');
            return;
        }
        setServiceError('');
        addInquiry(
            { ...data, serviceType: selectedService },
            {
                onSuccess: () => {
                    reset();
                    setSelectedService('');
                },
            }
        );
    };

    if (isSuccess) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-amber-500" />
                </div>
                <h3 className="font-heading font-700 text-2xl tracking-wide text-foreground mb-3">
                    Inquiry Submitted!
                </h3>
                <p className="text-muted-foreground font-body max-w-sm mb-8">
                    Thank you for reaching out. Our engineering team will review your inquiry and get back to you shortly.
                </p>
                <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                    className="border-amber-500/40 text-amber-500 hover:bg-amber-500/10 rounded-none font-heading tracking-widest uppercase"
                >
                    Submit Another Inquiry
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name + Company Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                    <Label htmlFor="name" className="text-steel-200 font-body font-500 tracking-wide text-sm uppercase">
                        Full Name <span className="text-amber-500">*</span>
                    </Label>
                    <Input
                        id="name"
                        placeholder="John Smith"
                        className="bg-steel-800 border-steel-600 text-foreground placeholder:text-steel-400 focus:border-amber-500 focus:ring-amber-500/20 rounded-none h-11"
                        {...register('name', { required: 'Name is required' })}
                    />
                    {errors.name && (
                        <p className="text-destructive text-xs flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.name.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="companyName" className="text-steel-200 font-body font-500 tracking-wide text-sm uppercase">
                        Company Name <span className="text-amber-500">*</span>
                    </Label>
                    <Input
                        id="companyName"
                        placeholder="Acme Industries Ltd."
                        className="bg-steel-800 border-steel-600 text-foreground placeholder:text-steel-400 focus:border-amber-500 focus:ring-amber-500/20 rounded-none h-11"
                        {...register('companyName', { required: 'Company name is required' })}
                    />
                    {errors.companyName && (
                        <p className="text-destructive text-xs flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.companyName.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Email + Phone Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-steel-200 font-body font-500 tracking-wide text-sm uppercase">
                        Email Address <span className="text-amber-500">*</span>
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        className="bg-steel-800 border-steel-600 text-foreground placeholder:text-steel-400 focus:border-amber-500 focus:ring-amber-500/20 rounded-none h-11"
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Enter a valid email address',
                            },
                        })}
                    />
                    {errors.email && (
                        <p className="text-destructive text-xs flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.email.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="phone" className="text-steel-200 font-body font-500 tracking-wide text-sm uppercase">
                        Phone Number <span className="text-amber-500">*</span>
                    </Label>
                    <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="bg-steel-800 border-steel-600 text-foreground placeholder:text-steel-400 focus:border-amber-500 focus:ring-amber-500/20 rounded-none h-11"
                        {...register('phone', { required: 'Phone number is required' })}
                    />
                    {errors.phone && (
                        <p className="text-destructive text-xs flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.phone.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Service Type */}
            <div className="space-y-2">
                <Label className="text-steel-200 font-body font-500 tracking-wide text-sm uppercase">
                    Service Type <span className="text-amber-500">*</span>
                </Label>
                <Select value={selectedService} onValueChange={(val) => { setSelectedService(val); setServiceError(''); }}>
                    <SelectTrigger className="bg-steel-800 border-steel-600 text-foreground focus:border-amber-500 focus:ring-amber-500/20 rounded-none h-11 data-[placeholder]:text-steel-400">
                        <SelectValue placeholder="Select a service..." />
                    </SelectTrigger>
                    <SelectContent className="bg-steel-800 border-steel-600 rounded-none">
                        {SERVICE_OPTIONS.map((service) => (
                            <SelectItem
                                key={service}
                                value={service}
                                className="text-foreground hover:bg-steel-700 focus:bg-steel-700 focus:text-amber-500 cursor-pointer"
                            >
                                {service}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {serviceError && (
                    <p className="text-destructive text-xs flex items-center gap-1">
                        <AlertCircle size={12} /> {serviceError}
                    </p>
                )}
            </div>

            {/* Message */}
            <div className="space-y-2">
                <Label htmlFor="message" className="text-steel-200 font-body font-500 tracking-wide text-sm uppercase">
                    Project Details <span className="text-amber-500">*</span>
                </Label>
                <Textarea
                    id="message"
                    placeholder="Describe your project requirements, specifications, quantities, and timeline..."
                    rows={5}
                    className="bg-steel-800 border-steel-600 text-foreground placeholder:text-steel-400 focus:border-amber-500 focus:ring-amber-500/20 rounded-none resize-none"
                    {...register('message', { required: 'Project details are required' })}
                />
                {errors.message && (
                    <p className="text-destructive text-xs flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.message.message}
                    </p>
                )}
            </div>

            {/* Error State */}
            {isError && (
                <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-sm">
                    <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                    <p className="text-destructive text-sm font-body">
                        {error instanceof Error ? error.message : 'Failed to submit inquiry. Please try again.'}
                    </p>
                </div>
            )}

            {/* Submit */}
            <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-amber-500 hover:bg-amber-600 text-steel-950 font-heading font-700 tracking-widest uppercase text-base h-12 rounded-none border-0 transition-all duration-200 hover:shadow-amber-glow"
            >
                {isPending ? (
                    <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                    </>
                ) : (
                    <>
                        <Send className="w-4 h-4 mr-2" />
                        Submit Inquiry
                    </>
                )}
            </Button>
        </form>
    );
}
