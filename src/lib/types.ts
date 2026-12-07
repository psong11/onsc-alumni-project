export type Batch = {
  program: string;
  year: number;
};

// The per-person fields extracted from one registration form.
// program_name + year are NOT here — they come from the batch context.
export type ExtractedFields = {
  first_name: string;
  last_name: string;
  dob: string;
  cell_phone: string;
  email: string;
  address: string;
  parent_name: string;
  parent_email: string;
  parent_cell: string;
  parent_relation: string;
  // Only when written on the form; the confirm screen falls back to the batch.
  program_name: string;
  year: string;
};
