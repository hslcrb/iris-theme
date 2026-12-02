import JournalDocument, { journalPageMetadata } from "./JournalDocument";

export const metadata = journalPageMetadata("en", "/development/");

export default function DevelopmentPage() {
    return <JournalDocument locale="en" automatic />;
}
