import type { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
interface FormFieldProps { id: string; label: string; error?: string; children: ReactNode; hint?: string }
export default function FormField({id,label,error,children,hint}:FormFieldProps) {return <div className="form-field"><label htmlFor={id}>{label}</label>{children}{hint&&!error&&<p className="mt-2 text-xs leading-5 text-muted">{hint}</p>}{error&&<p id={`${id}-error`} className="field-error"><AlertCircle size={14}/>{error}</p>}</div>;}
