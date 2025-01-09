// src/utils/types.ts (or wherever you keep your types)

export interface CompanyType {
    id: string; // Assuming you have an ID for the company
    company_name: string;
    company_website: string;
    company_description: string;
    company_email: string;
    company_phone: string;
    work_location: string | null;
    source: string;
    industry: string;
    company_size: string;
}

export type JobType = {
    id: string;
    created_at: string;
    job_title: string;
    job_overview: string;
    work_location: string | null;
    salary_range: string | null;
    tags: string[];
    commitment_type: string;
    application_deadline: string | null;
    source: string;
    is_active: boolean;
    job_requirement: string[];
    languages: string[];
    working_hours: string | null;
    timezone: string | null;
    job_benefits: string[];
    experience_level: string;
    job_responsibilities: string[];
    application_link: string;
    company: CompanyType;
};



interface IssueFormData {
    title: string;
    body: string;
    labels: string[];
    email: string;
    phone: string;
    receiveUpdates: boolean;
    name: string;
    images: File[];
}
interface IssueData {
    user_full_name: string | null;
    user_feedback_email: string | null;
    user_phone: string | null;
    issue_title: string;
    issue_url: string;
    issue_status: string;
    comments_url: string
}

