import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowLeft,
  MapPin,
  Building,
  UploadCloud,
  CheckCircle2,
  FileText,
  X,
  Loader2,
  Sparkles,
  ChevronDown,
  Briefcase,
  Heart,
  TrendingUp,
  Award,
} from "lucide-react";
import logo from "@/assets/laurel-lodging-logo.png";
import { submitJobApplication } from "@/lib/api/careers.functions";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Laurel Lodging" },
      {
        name: "description",
        content:
          "Join the Laurel Lodging team. Explore hospitality operations, corporate finance, and revenue management careers.",
      },
      { property: "og:title", content: "Careers — Laurel Lodging" },
      {
        property: "og:description",
        content: "Build a lasting career in hospitality operations, turnaround, and investment.",
      },
    ],
  }),
  component: CareersPage,
});

interface JobRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

const OPEN_ROLES: JobRole[] = [
  {
    id: "gm-cherry-hill",
    title: "General Manager",
    department: "Hotel Operations",
    location: "Cherry Hill, NJ",
    type: "Full-Time",
    description:
      "Lead all aspects of operations at our flagship Cherry Hill hotel asset. Responsible for guest service excellence, leadership of a 30+ person team, and optimization of property NOI.",
    requirements: [
      "5+ years of experience as a GM or Assistant GM in premium select/full-service hotels.",
      "Proven history of driving RevPAR index and managing labor cost parameters.",
      "Strong leadership ability with a focus on mentoring and development.",
    ],
  },
  {
    id: "ops-manager-mount-laurel",
    title: "Hotel Operations Manager",
    department: "Hotel Operations",
    location: "Mount Laurel, NJ",
    type: "Full-Time",
    description:
      "Oversee day-to-day front desk, guest services, and housekeeping departments. Maintain high operational standards and brand compliance across all guest touchpoints.",
    requirements: [
      "3+ years of hotel supervisory or operations management experience.",
      "Strong proficiency with modern property management systems (PMS).",
      "Hands-on leadership style, ready to support front-line operations.",
    ],
  },
  {
    id: "revenue-analyst",
    title: "Senior Revenue Analyst",
    department: "Corporate / Finance",
    location: "Cherry Hill, NJ",
    type: "Full-Time",
    description:
      "Analyze market dynamics, pricing trends, and competitor actions to optimize pricing strategies across our 50+ hotel portfolio, directly influencing room revenue yield.",
    requirements: [
      "Bachelor's degree in Finance, Hospitality Management, or a quantitative field.",
      "2+ years of experience in hospitality revenue management or data analytics.",
      "Advanced proficiency in Excel and experience with revenue management systems.",
    ],
  },
  {
    id: "sales-director",
    title: "Director of Sales & Marketing",
    department: "Corporate / Sales",
    location: "Mount Laurel, NJ",
    type: "Full-Time",
    description:
      "Drive corporate account partnerships, local corporate contract negotiations, group bookings, and local marketing strategies to secure revenue.",
    requirements: [
      "4+ years of sales experience within branded hospitality networks.",
      "Proven relationship-building skills with corporate clients and coordinators.",
      "Self-driven mindset with strong performance-based goals.",
    ],
  },
  {
    id: "maintenance-director",
    title: "Facilities & Maintenance Director",
    department: "Facilities",
    location: "Plymouth Meeting, PA",
    type: "Full-Time",
    description:
      "Direct preventative maintenance programs, safety compliance, building systems upkeep (HVAC, electrical, plumbing), and capital expenditure coordination.",
    requirements: [
      "5+ years of building maintenance leadership, hospitality setting preferred.",
      "Solid understanding of HVAC, plumbing, electrical, and life-safety systems.",
      "Budget management experience for facilities and contractor coordination.",
    ],
  },
];

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  role: z.string().min(1, "Please select a role"),
  message: z.string().min(10, "Please include a message (min 10 characters)"),
});

type FormValues = z.infer<typeof formSchema>;

function CareersPage() {
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>("All");
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);

  // File upload states
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    success: boolean;
    referenceNumber: string;
  } | null>(null);

  const formRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      role: "",
      message: "",
    },
  });

  const departments = [
    "All",
    "Hotel Operations",
    "Corporate / Finance",
    "Corporate / Sales",
    "Facilities",
  ];

  const filteredRoles =
    selectedRoleFilter === "All"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((r) => r.department === selectedRoleFilter);

  const handleApplyClick = (roleTitle: string) => {
    setValue("role", roleTitle);

    // Smooth scroll to form
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    toast.info(`Applying for ${roleTitle}`, {
      description: "We've pre-filled the role in the form below.",
    });
  };

  // Drag and drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const simulateProgress = () => {
    setIsUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 50);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const validTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/msword",
        "text/rtf",
      ];

      if (!validTypes.includes(file.type) && !file.name.endsWith(".rtf")) {
        toast.error("Invalid file type", {
          description: "Please upload PDF, DOC, DOCX, or RTF formats.",
        });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error("File too large", {
          description: "Max file size is 5MB.",
        });
        return;
      }

      setResumeFile(file);
      simulateProgress();
      toast.success("Resume attached", {
        description: `${file.name} ready for submission.`,
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File too large", {
          description: "Max file size is 5MB.",
        });
        return;
      }
      setResumeFile(file);
      simulateProgress();
    }
  };

  const removeFile = () => {
    setResumeFile(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (values: FormValues) => {
    if (!resumeFile) {
      toast.error("Resume Required", {
        description: "Please upload your resume file to submit the application.",
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await submitJobApplication({
        data: {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          role: values.role,
          message: values.message,
          fileName: resumeFile.name,
          fileSize: resumeFile.size,
        },
      });

      if (res.success) {
        setSubmitResult({
          success: true,
          referenceNumber: res.referenceNumber,
        });
        toast.success("Application Submitted!", {
          description: "Our recruiting team has received your application.",
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Submission Failed", {
        description: "There was an error submitting your application. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    reset();
    setResumeFile(null);
    setUploadProgress(0);
    setSubmitResult(null);
  };

  return (
    <main className="bg-ivory text-ink w-full min-h-screen flex flex-col justify-between">
      {/* HEADER */}
      <header className="bg-ink">
        <div className="grid grid-cols-3 items-center gap-4 px-6 md:px-10 lg:px-14 py-6 md:py-7">
          <Link to="/" className="justify-self-start flex items-center" aria-label="Laurel Lodging">
            <img
              src={logo}
              alt="Laurel Lodging"
              className="h-6 md:h-7 w-auto object-contain brightness-0 invert"
            />
          </Link>
          <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-10 text-[10px] lg:text-[11px] tracking-[0.28em] uppercase text-ivory/90 justify-self-center whitespace-nowrap">
            <Link to="/" hash="about" className="hover:text-gold transition-colors">
              Firm
            </Link>
            <Link to="/" hash="services" className="hover:text-gold transition-colors">
              Disciplines
            </Link>
            <Link to="/" hash="portfolio" className="hover:text-gold transition-colors">
              Portfolio
            </Link>
            <Link to="/investors" className="hover:text-gold transition-colors">
              Investors
            </Link>
          </nav>
          <Link
            to="/"
            className="text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-ivory/80 hover:text-gold transition-colors justify-self-end inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-3 w-3" /> Home
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-ink text-ivory">
        <div className="px-6 md:px-10 lg:px-14 pt-16 md:pt-24 pb-20 md:pb-28 max-w-6xl">
          <p className="eyebrow text-gold mb-6">
            <span className="rule bg-gold" />
            Careers
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight">
            Build a legacy
            <br />
            in <span className="italic text-stone font-light">hospitality</span>.
          </h1>
          <p className="mt-6 md:mt-8 max-w-2xl text-base md:text-lg text-ivory/75 font-light leading-relaxed">
            Operations, asset stabilization, and corporate excellence. Join a vertically integrated
            team that values conviction, accountability, and professional growth.
          </p>
        </div>
      </section>

      {/* CORE VALUES BAND */}
      <section className="px-6 md:px-10 lg:px-14 py-16 md:py-24 border-b border-stone/60">
        <div className="max-w-6xl">
          <p className="eyebrow mb-12">
            <span className="rule" />
            Our Culture
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: Heart,
                title: "People First",
                desc: "We believe hospitality begins from within. We invest heavily in training, mentorship, and creating supportive working environments.",
              },
              {
                icon: TrendingUp,
                title: "Asset Conviction",
                desc: "Our actions are guided by institutional-grade metrics and operational playbooks, empowering team members to manage with confidence.",
              },
              {
                icon: Award,
                title: "Accountability",
                desc: "We act as owners. Every team member, from corporate analysts to on-property operations, has a stake in performance and guest delight.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex flex-col gap-4 p-6 bg-background/50 border border-border/40 rounded-sm"
              >
                <div className="h-10 w-10 grid place-items-center rounded-sm bg-ink/5 border border-border/80">
                  <Icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="font-serif text-xl text-ink font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN ROLES & APPLICATION SECTION */}
      <section className="px-6 md:px-10 lg:px-14 py-16 md:py-24">
        <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* LEFT: ROLES FILTER & LIST */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div>
              <p className="eyebrow mb-3">
                <span className="rule" />
                Positions
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-ink">Open Opportunities</h2>
              <p className="mt-2 text-sm text-muted-foreground font-light">
                Select a department below to view active openings at our locations and corporate
                office.
              </p>
            </div>

            {/* Department tabs */}
            <div className="flex flex-wrap gap-2 border-b border-border/40 pb-4">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedRoleFilter(dept)}
                  className={`text-[10px] tracking-[0.2em] uppercase px-4 py-2 border rounded-sm transition-all duration-300 ${
                    selectedRoleFilter === dept
                      ? "bg-ink text-ivory border-ink"
                      : "border-border/60 text-ink/75 hover:border-ink hover:text-ink"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {/* Roles List */}
            <div className="space-y-4">
              {filteredRoles.length > 0 ? (
                filteredRoles.map((role) => {
                  const isExpanded = expandedRoleId === role.id;
                  return (
                    <div
                      key={role.id}
                      className="border border-border/70 rounded-sm overflow-hidden bg-background hover:shadow-sm transition-all duration-300"
                    >
                      {/* Summary Row */}
                      <div
                        onClick={() => setExpandedRoleId(isExpanded ? null : role.id)}
                        className="p-6 flex items-center justify-between gap-4 cursor-pointer select-none"
                      >
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl md:text-2xl text-ink">{role.title}</h3>
                          <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted-foreground font-light">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
                              {role.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Building className="h-3.5 w-3.5 text-gold shrink-0" />
                              {role.department}
                            </span>
                            <span className="px-2 py-0.5 bg-ink/5 border border-border text-[9px] uppercase tracking-wider rounded-sm font-normal">
                              {role.type}
                            </span>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-ink/50 transition-transform duration-300 ${
                            isExpanded ? "transform rotate-180 text-gold" : ""
                          }`}
                        />
                      </div>

                      {/* Expanded Details */}
                      {isExpanded && (
                        <div className="px-6 pb-6 pt-2 border-t border-border/30 bg-ivory/20 transition-all duration-500">
                          <p className="text-sm text-ink/80 leading-relaxed font-light mb-6">
                            {role.description}
                          </p>
                          <div className="mb-8">
                            <h4 className="text-[10px] tracking-[0.2em] uppercase text-ink/60 mb-3 font-semibold">
                              Requirements
                            </h4>
                            <ul className="space-y-2">
                              {role.requirements.map((req, i) => (
                                <li
                                  key={i}
                                  className="text-xs text-muted-foreground font-light flex items-start gap-2"
                                >
                                  <span className="h-1.5 w-1.5 bg-gold rounded-full mt-1.5 shrink-0" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            onClick={() => handleApplyClick(role.title)}
                            className="bg-ink text-ivory text-[10px] tracking-[0.25em] uppercase px-6 py-3 rounded-sm hover:bg-gold transition-colors duration-300 flex items-center gap-2"
                          >
                            Apply for this role <Sparkles className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-16 border border-dashed border-border/60 rounded-sm bg-background/30">
                  <Briefcase className="h-10 w-10 mx-auto text-ink/30 mb-3" />
                  <p className="text-sm text-muted-foreground font-light">
                    No positions open in this department currently.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: APPLICATION FORM */}
          <div ref={formRef} className="lg:col-span-5 lg:pt-4">
            {/* SUCCESS STATE */}
            {submitResult ? (
              <div className="bg-background border border-border/75 rounded-sm p-8 md:p-10 shadow-[0_30px_80px_-40px_rgba(28,43,58,0.25)] text-center">
                <div className="h-16 w-16 mx-auto grid place-items-center rounded-full bg-gold/10 border border-gold mb-6 animate-pulse">
                  <CheckCircle2 className="h-8 w-8 text-gold" />
                </div>
                <h2 className="font-serif text-3xl text-ink">Application Received</h2>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed font-light">
                  Thank you for your interest in joining Laurel Lodging. Our hiring partners will
                  review your submission shortly.
                </p>

                <div className="mt-6 p-4 bg-ink/5 border border-border rounded-sm">
                  <span className="block text-[9px] tracking-[0.28em] uppercase text-ink/50 mb-1">
                    Confirmation Code
                  </span>
                  <span className="font-mono text-sm font-semibold text-ink select-all">
                    {submitResult.referenceNumber}
                  </span>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    onClick={resetForm}
                    className="w-full bg-ink text-ivory text-[11px] tracking-[0.32em] uppercase py-4 rounded-sm hover:bg-gold transition-colors duration-300"
                  >
                    Apply for another role
                  </button>
                  <Link
                    to="/"
                    className="w-full block text-center border border-border text-[11px] tracking-[0.32em] uppercase py-4 rounded-sm text-ink hover:border-ink hover:bg-ink hover:text-ivory transition-colors duration-300"
                  >
                    Return to homepage
                  </Link>
                </div>
              </div>
            ) : (
              /* APPLICATION FORM CARD */
              <div className="bg-background border border-border/70 rounded-sm p-8 md:p-10 shadow-[0_30px_80px_-40px_rgba(28,43,58,0.25)]">
                <div className="h-12 w-12 grid place-items-center rounded-sm bg-ink/5 border border-border mb-6">
                  <Briefcase className="h-5 w-5 text-gold" />
                </div>

                <h2 className="font-serif text-2xl md:text-3xl text-ink">Submit Application</h2>
                <p className="mt-2 text-sm text-muted-foreground font-light">
                  Enter details below to submit your resume directly to our team.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[9px] tracking-[0.28em] uppercase text-ink/60 mb-2 font-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      {...register("fullName")}
                      placeholder="Jane Doe"
                      className={`w-full bg-transparent border-b outline-none py-3 text-ink placeholder:text-ink/30 transition-colors ${
                        errors.fullName
                          ? "border-destructive focus:border-destructive"
                          : "border-border focus:border-gold"
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-destructive mt-1.5">{errors.fullName.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[9px] tracking-[0.28em] uppercase text-ink/60 mb-2 font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="jane.doe@example.com"
                      className={`w-full bg-transparent border-b outline-none py-3 text-ink placeholder:text-ink/30 transition-colors ${
                        errors.email
                          ? "border-destructive focus:border-destructive"
                          : "border-border focus:border-gold"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive mt-1.5">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[9px] tracking-[0.28em] uppercase text-ink/60 mb-2 font-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      {...register("phone")}
                      placeholder="(555) 000-0000"
                      className={`w-full bg-transparent border-b outline-none py-3 text-ink placeholder:text-ink/30 transition-colors ${
                        errors.phone
                          ? "border-destructive focus:border-destructive"
                          : "border-border focus:border-gold"
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-destructive mt-1.5">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Role Selection */}
                  <div className="relative">
                    <label className="block text-[9px] tracking-[0.28em] uppercase text-ink/60 mb-2 font-semibold">
                      Role Interested In
                    </label>
                    <div className="relative">
                      <select
                        {...register("role")}
                        className={`w-full bg-transparent border-b outline-none py-3 text-ink transition-colors cursor-pointer appearance-none ${
                          errors.role
                            ? "border-destructive focus:border-destructive"
                            : "border-border focus:border-gold"
                        }`}
                      >
                        <option value="" disabled className="bg-ivory text-ink/40">
                          Select a position...
                        </option>
                        {OPEN_ROLES.map((r) => (
                          <option key={r.id} value={r.title} className="bg-ivory text-ink">
                            {r.title}
                          </option>
                        ))}
                        <option value="Other / General Application" className="bg-ivory text-ink">
                          Other / General Application
                        </option>
                      </select>
                      <ChevronDown className="absolute right-2 top-3.5 h-4 w-4 text-ink/40 pointer-events-none" />
                    </div>
                    {errors.role && (
                      <p className="text-xs text-destructive mt-1.5">{errors.role.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[9px] tracking-[0.28em] uppercase text-ink/60 mb-2 font-semibold">
                      Cover Note / Message
                    </label>
                    <textarea
                      {...register("message")}
                      rows={3}
                      placeholder="Tell us about your background and why you are interested in joining Laurel Lodging..."
                      className={`w-full bg-transparent border-b outline-none py-3 text-ink placeholder:text-ink/30 transition-colors resize-none ${
                        errors.message
                          ? "border-destructive focus:border-destructive"
                          : "border-border focus:border-gold"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive mt-1.5">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Resume Upload Field */}
                  <div>
                    <label className="block text-[9px] tracking-[0.28em] uppercase text-ink/60 mb-2 font-semibold">
                      Resume Attachment
                    </label>

                    {!resumeFile ? (
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-md p-6 text-center cursor-pointer transition-all duration-300 ${
                          isDragging
                            ? "border-gold bg-gold/5"
                            : "border-border hover:border-gold/70 bg-ink/5"
                        }`}
                      >
                        <UploadCloud className="h-8 w-8 mx-auto text-ink/40 mb-2 hover:scale-105 transition-transform" />
                        <span className="block text-xs text-ink/80 font-medium">
                          Drag and drop resume here, or click to browse
                        </span>
                        <span className="block text-[10px] text-muted-foreground mt-1 font-light">
                          PDF, DOC, DOCX, RTF (Max 5MB)
                        </span>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileSelect}
                          accept=".pdf,.doc,.docx,.rtf,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          className="hidden"
                        />
                      </div>
                    ) : (
                      <div className="border border-border/80 rounded-md p-4 bg-ink/5 flex items-center justify-between gap-3 animate-[reveal-up_0.3s_ease-out]">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-9 w-9 grid place-items-center bg-gold/10 border border-gold/30 rounded-sm shrink-0">
                            <FileText className="h-5 w-5 text-gold" />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-xs font-medium text-ink truncate">
                              {resumeFile.name}
                            </span>
                            <span className="block text-[10px] text-muted-foreground font-light">
                              {(resumeFile.size / 1024).toFixed(1)} KB
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          {isUploading ? (
                            <span className="text-[10px] text-gold font-mono">
                              {uploadProgress}%
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={removeFile}
                              className="text-ink/40 hover:text-destructive transition-colors"
                              aria-label="Remove uploaded resume"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Progress Bar */}
                    {isUploading && (
                      <div className="w-full bg-border/40 h-1 mt-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gold h-full transition-all duration-100 ease-out"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || isUploading}
                    className="w-full bg-ink text-ivory text-[11px] tracking-[0.32em] uppercase py-4 rounded-sm hover:bg-gold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        Submitting Application <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      </>
                    ) : (
                      "Submit Application"
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink text-ivory/60 text-xs tracking-[0.2em] uppercase px-6 md:px-10 lg:px-14 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-center md:text-left">
          <span>© {new Date().getFullYear()} Laurel Lodging · Careers & Opportunities</span>
          <span className="font-serif italic normal-case tracking-normal text-sm text-ivory/40">
            Hospitality, with conviction.
          </span>
        </div>
      </footer>
    </main>
  );
}
