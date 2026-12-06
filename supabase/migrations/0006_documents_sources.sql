-- 0006_documents_sources.sql
CREATE TABLE documents_master (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE document_translations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id UUID NOT NULL REFERENCES documents_master(id) ON DELETE CASCADE,
  locale TEXT NOT NULL CHECK (locale IN ('en', 'kn')),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  where_to_obtain TEXT NOT NULL,
  kn_review_status kn_review_status_enum NOT NULL DEFAULT 'needs_review',
  UNIQUE (document_id, locale)
);

CREATE TABLE scheme_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  document_id UUID NOT NULL REFERENCES documents_master(id) ON DELETE CASCADE,
  is_mandatory BOOLEAN NOT NULL DEFAULT TRUE,
  notes_en TEXT,
  notes_kn TEXT,
  UNIQUE (scheme_id, document_id)
);

CREATE TABLE scheme_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  checked_at DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
