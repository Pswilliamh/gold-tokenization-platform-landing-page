import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface WhitePagesRoadmapSection {
    architectureOverview: string;
    tokenomics: string;
    howKsbcWorks: Array<string>;
    developerPortal: string;
    redemptionProcess: string;
    contactPartnerships: string;
    whitepaperOverview: Array<string>;
    financialProjections: string;
    borrowLendModel: string;
    roadmapTimeline: Array<string>;
    buyGoldFeature: string;
}
export interface AboutUsSection {
    founderStory: string;
    mission: string;
    triLevelArchitecture: string;
    philosophy: string;
    goldTokenizationEcosystem: string;
    vision: string;
}
export interface OurStory {
    title: string;
    narrative: string;
    visuals: Array<string>;
}
export interface MissionVisionCoreValues {
    supportingVisuals: Array<string>;
    mission: string;
    coreValues: Array<string>;
    vision: string;
}
export interface TokenizationStage {
    id: string;
    title: string;
    order: bigint;
    icon: string;
    description: string;
    shortCaption: string;
}
export interface Article {
    id: bigint;
    stages?: Array<TokenizationStage>;
    title: string;
    pdfBlob?: ExternalBlob;
    content: string;
    thumbnail: string;
    publishedDate: string;
    description: string;
    diagramImage?: string;
    author: string;
    category: string;
}
export interface backendInterface {
    backToHome(): Promise<void>;
    calculateLoanAmount(tokenizedGoldAmount: number): Promise<number>;
    calculateRepaymentAmount(loanAmount: number, termInMonths: bigint): Promise<number>;
    getAboutUsSection(): Promise<AboutUsSection>;
    getAllArticles(): Promise<Array<Article>>;
    getArticleById(id: bigint): Promise<Article | null>;
    getArticlesByCategory(category: string): Promise<Array<Article>>;
    getBorrowSectionDescription(): Promise<string>;
    getBorrowSectionTitle(): Promise<string>;
    getBorrowingSteps(): Promise<Array<string>>;
    getCallToAction(): Promise<string>;
    getColorPalette(): Promise<Array<string>>;
    getContentLanguage(): Promise<string>;
    getCurrentSection(): Promise<string>;
    getDesignStyle(): Promise<string>;
    getGoldAgentServices(): Promise<Array<string>>;
    getGoldAgentSubcards(): Promise<Array<[string, string]>>;
    getGoldAgentTrustStatement(): Promise<string>;
    getGoldAgentsDescription(): Promise<string>;
    getGoldAgentsSectionTitle(): Promise<string>;
    getHeroSection(): Promise<string>;
    getHowItWorksSteps(): Promise<Array<string>>;
    getLoanCalculatorParams(): Promise<Array<[string, number]>>;
    getMissionVisionCoreValues(): Promise<MissionVisionCoreValues>;
    getOurStory(): Promise<OurStory>;
    getPdfBlob(articleId: bigint): Promise<ExternalBlob | null>;
    getRelatedTechnologies(): Promise<Array<string>>;
    getTagline(): Promise<string>;
    getTokenizationStageById(id: string): Promise<TokenizationStage | null>;
    getTokenizationStages(): Promise<Array<TokenizationStage>>;
    getTrustIndicators(): Promise<Array<string>>;
    getVisualElements(): Promise<Array<[string, string]>>;
    getWhitePagesRoadmapSection(): Promise<WhitePagesRoadmapSection>;
    navigateToSection(section: string): Promise<void>;
    searchArticles(searchTerm: string): Promise<Array<Article>>;
    uploadPdf(articleId: bigint, blob: ExternalBlob): Promise<boolean>;
}
