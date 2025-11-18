import { AppFeature } from './types';
import { ImageIcon } from './components/icons/ImageIcon';
import { InvoiceIcon } from './components/icons/InvoiceIcon';
import { ExpenseIcon } from './components/icons/ExpenseIcon';
import { CsvIcon } from './components/icons/CsvIcon';
import { CodeDiffIcon } from './components/icons/CodeDiffIcon';
import { ImageOptimizerPreview } from './components/previews/ImageOptimizerPreview';
import { InvoiceGeneratorPreview } from './components/previews/InvoiceGeneratorPreview';
import { ExpenseManagementPreview } from './components/previews/ExpenseManagementPreview';
import { SplitCsvPreview } from './components/previews/SplitCsvPreview';
import { CodeDiffCheckerPreview } from './components/previews/CodeDiffCheckerPreview';

export const APP_FEATURES: AppFeature[] = [
  {
    id: 'image-optimizer',
    title: 'AI Image Optimizer',
    description: "Solve creative blocks with our AI Image Optimizer. Instead of searching for stock photos, describe the edits you need in plain text. Enhance photos, remove objects, or generate entirely new visuals. This generative AI tool is perfect for creating unique marketing assets and high-quality graphic designs without complex software.",
    path: '/image-optimizer',
    icon: ImageIcon,
    keyFeatures: [
      'Text-to-Image Editing',
      'One-Click Enhancements',
      'Creative Transformations',
      'Multiple Format Support',
    ],
    imagePreview: ImageOptimizerPreview,
  },
  {
    id: 'split-csv',
    title: 'CSV Splitter Tool',
    description: "Bypass Excel's row limits and prepare large datasets for upload with ease. Our CSV Splitter securely breaks down massive files into smaller, manageable chunks directly in your browser. It’s an essential tool for data management, file processing, and preparing data for database imports.",
    path: '/split-csv',
    icon: CsvIcon,
    keyFeatures: [
      'Split by custom row count',
      'Preserve header row in all files',
      'Browser-based, secure, and fast',
      'No file uploads to a server',
    ],
    imagePreview: SplitCsvPreview,
  },
  {
    id: 'code-diff-checker',
    title: 'Code Diff Checker',
    description: "Quickly identify code changes and assist your version control workflow. Paste two versions of text or code to instantly highlight additions and deletions. Our diff tool is perfect for code reviews, tracking revisions, and simple text comparison, all done securely on your machine.",
    path: '/code-diff-checker',
    icon: CodeDiffIcon,
    keyFeatures: [
      'Clear, unified difference view',
      'Highlights additions and deletions',
      'Works with any text or code',
      'Fully browser-based for privacy',
    ],
    imagePreview: CodeDiffCheckerPreview,
  },
  {
    id: 'invoice-generator',
    title: 'Invoice Generator',
    description: "Streamline your freelancer or small business billing. Our Invoice Generator helps you create and send professional PDF invoices in minutes, helping you get paid faster. Say goodbye to manual invoicing errors and tedious payment tracking. (Coming Soon)",
    path: '/invoice-generator',
    icon: InvoiceIcon,
    keyFeatures: [
      'Customizable Templates',
      'PDF Export & Emailing',
      'Client Management',
      'Payment Tracking',
    ],
    imagePreview: InvoiceGeneratorPreview,
  },
  {
    id: 'expense-management',
    title: 'Expense Management',
    description: "Take control of your business finances. Effortlessly track receipts, categorize spending, and generate insightful financial reports. Simplify your expense management for clearer budgeting and easier tax preparation. (Coming Soon)",
    path: '/expense-management',
    icon: ExpenseIcon,
    keyFeatures: [
      'Receipt Scanning',
      'Automatic Categorization',
      'Budget Tracking',
      'Exportable Reports',
    ],
    imagePreview: ExpenseManagementPreview,
  },
];
