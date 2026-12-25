export interface CompanyType {
    company_name: string;
    company_description: string | null;
    industry: string | null;
    company_size: string | null;
}

export type JobType = {
    id: string;
    created_at: string;
    job_title: string;
    job_overview: string | null;
    work_location: string | null;
    tags: string[];
    commitment_type: string | null;
    job_requirement: string[];
    job_benefits: string[];
    experience_level: string | null;
    job_responsibilities: string[];
    company: CompanyType;
};

interface IssueFormData {
    title: string;
    body: string;
    labels: string;
    email: string;
    phone: string;
    receiveUpdates: boolean;
    name: string;
    images: File[];
}
