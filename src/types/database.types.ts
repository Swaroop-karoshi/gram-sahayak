export type VerificationStatus =
  | 'draft'
  | 'pending_verification'
  | 'verified'
  | 'published'
  | 'needs_update'
  | 'archived';

export type KnReviewStatus = 'needs_review' | 'reviewed' | 'approved';
export type RuleType = 'mandatory' | 'exclusion' | 'preferred' | 'verification_only';
export type RuleOperator =
  | 'eq'
  | 'neq'
  | 'in'
  | 'not_in'
  | 'gte'
  | 'lte'
  | 'between'
  | 'exists'
  | 'boolean';
export type GroupLogic = 'all_of' | 'any_of';
export type EligibilityStatus =
  | 'potentially_eligible'
  | 'needs_more_info'
  | 'not_currently_eligible';
export type ChecklistStatus = 'available' | 'not_available' | 'need_help';
export type ApplicationStatus =
  | 'not_started'
  | 'documents_pending'
  | 'ready_to_apply'
  | 'applied'
  | 'under_review'
  | 'approved'
  | 'rejected';
export type AdminRole =
  | 'super_admin'
  | 'content_editor'
  | 'verifier'
  | 'center_manager'
  | 'viewer';
export type CenterType =
  | 'grama_one'
  | 'csc'
  | 'karnataka_one'
  | 'govt_office'
  | 'department_center';
