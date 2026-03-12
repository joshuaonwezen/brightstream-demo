import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Bool: { input: any; output: any; }
  Date: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  JSON: { input: any; output: any; }
};

export type ApproachStep = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ApproachStep';
  Description?: Maybe<Scalars['String']['output']>;
  Heading?: Maybe<Scalars['String']['output']>;
  StepNumber?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ApproachStepHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ApproachStep_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ApproachStep_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ApproachStepAutocomplete = {
  __typename?: 'ApproachStepAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ApproachStepFacet = {
  __typename?: 'ApproachStepFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type ApproachStepFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ApproachStepOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ApproachStepOutput = {
  __typename?: 'ApproachStepOutput';
  autocomplete?: Maybe<ApproachStepAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ApproachStepFacet>;
  item?: Maybe<ApproachStep>;
  items?: Maybe<Array<Maybe<ApproachStep>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ApproachStepOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ApproachStepWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<ApproachStepWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ApproachStepWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ApproachStepWhereInput>>>;
};

export type ArticleAuthor = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ArticleAuthor';
  Bio?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  Initials?: Maybe<Scalars['String']['output']>;
  Name?: Maybe<Scalars['String']['output']>;
  Title?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ArticleAuthorNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ArticleAuthor_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ArticleAuthor_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ArticleAuthorAutocomplete = {
  __typename?: 'ArticleAuthorAutocomplete';
  Image?: Maybe<ContentReferenceAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ArticleAuthorFacet = {
  __typename?: 'ArticleAuthorFacet';
  Image?: Maybe<ContentReferenceFacet>;
  Name?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type ArticleAuthorFacetNameArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ArticleAuthorOrderByInput = {
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  Name?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ArticleAuthorOutput = {
  __typename?: 'ArticleAuthorOutput';
  autocomplete?: Maybe<ArticleAuthorAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ArticleAuthorFacet>;
  item?: Maybe<ArticleAuthor>;
  items?: Maybe<Array<Maybe<ArticleAuthor>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ArticleAuthorOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ArticleAuthorWhereInput = {
  Image?: InputMaybe<ContentReferenceWhereInput>;
  Name?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<ArticleAuthorWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ArticleAuthorWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ArticleAuthorWhereInput>>>;
};

export type ArticleBody = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ArticleBody';
  BackLink?: Maybe<Link>;
  Content?: Maybe<RichText>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ArticleBody_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ArticleBody_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ArticleBodyAutocomplete = {
  __typename?: 'ArticleBodyAutocomplete';
  BackLink?: Maybe<LinkAutocomplete>;
  Content?: Maybe<RichTextAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ArticleBodyFacet = {
  __typename?: 'ArticleBodyFacet';
  BackLink?: Maybe<LinkFacet>;
  Content?: Maybe<RichTextFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type ArticleBodyOrderByInput = {
  BackLink?: InputMaybe<LinkOrderByInput>;
  Content?: InputMaybe<RichTextOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ArticleBodyOutput = {
  __typename?: 'ArticleBodyOutput';
  autocomplete?: Maybe<ArticleBodyAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ArticleBodyFacet>;
  item?: Maybe<ArticleBody>;
  items?: Maybe<Array<Maybe<ArticleBody>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ArticleBodyOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ArticleBodyWhereInput = {
  BackLink?: InputMaybe<LinkWhereInput>;
  Content?: InputMaybe<RichTextWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<ArticleBodyWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ArticleBodyWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ArticleBodyWhereInput>>>;
};

export type ArticleFilter = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ArticleFilter';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ArticleFilter_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ArticleFilter_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ArticleFilterAutocomplete = {
  __typename?: 'ArticleFilterAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ArticleFilterFacet = {
  __typename?: 'ArticleFilterFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type ArticleFilterOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ArticleFilterOutput = {
  __typename?: 'ArticleFilterOutput';
  autocomplete?: Maybe<ArticleFilterAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ArticleFilterFacet>;
  item?: Maybe<ArticleFilter>;
  items?: Maybe<Array<Maybe<ArticleFilter>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ArticleFilterOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ArticleFilterWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<ArticleFilterWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ArticleFilterWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ArticleFilterWhereInput>>>;
};

export type ArticleHero = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ArticleHero';
  AuthorName?: Maybe<Scalars['String']['output']>;
  Category?: Maybe<Scalars['String']['output']>;
  Heading?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  ImageUrl?: Maybe<Scalars['String']['output']>;
  PublishDate?: Maybe<Scalars['String']['output']>;
  ReadTime?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ArticleHeroHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ArticleHero_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ArticleHero_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ArticleHeroAutocomplete = {
  __typename?: 'ArticleHeroAutocomplete';
  Image?: Maybe<ContentReferenceAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ArticleHeroFacet = {
  __typename?: 'ArticleHeroFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Image?: Maybe<ContentReferenceFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type ArticleHeroFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ArticleHeroOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ArticleHeroOutput = {
  __typename?: 'ArticleHeroOutput';
  autocomplete?: Maybe<ArticleHeroAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ArticleHeroFacet>;
  item?: Maybe<ArticleHero>;
  items?: Maybe<Array<Maybe<ArticleHero>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ArticleHeroOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ArticleHeroWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Image?: InputMaybe<ContentReferenceWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<ArticleHeroWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ArticleHeroWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ArticleHeroWhereInput>>>;
};

export type BlankExperience = IData & _IContent & _IExperience & _IItem & _IPage & {
  __typename?: 'BlankExperience';
  MetaDescription?: Maybe<Scalars['String']['output']>;
  MetaTitle?: Maybe<Scalars['String']['output']>;
  PageSettings?: Maybe<PageAdminSettingsProperty>;
  Schemas?: Maybe<Array<Maybe<RichText>>>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
  composition?: Maybe<CompositionStructureNode>;
};


export type BlankExperience_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type BlankExperience_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type BlankExperienceAutocomplete = {
  __typename?: 'BlankExperienceAutocomplete';
  Schemas?: Maybe<RichTextAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
  composition?: Maybe<CompositionStructureNodeAutocomplete>;
};

export type BlankExperienceFacet = {
  __typename?: 'BlankExperienceFacet';
  PageSettings?: Maybe<Array<Maybe<StringFacet>>>;
  Schemas?: Maybe<RichTextFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
  composition?: Maybe<CompositionStructureNodeFacet>;
};


export type BlankExperienceFacetPageSettingsArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type BlankExperienceOrderByInput = {
  PageSettings?: InputMaybe<OrderBy>;
  Schemas?: InputMaybe<RichTextOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
  composition?: InputMaybe<CompositionStructureNodeOrderByInput>;
};

export type BlankExperienceOutput = {
  __typename?: 'BlankExperienceOutput';
  autocomplete?: Maybe<BlankExperienceAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<BlankExperienceFacet>;
  item?: Maybe<BlankExperience>;
  items?: Maybe<Array<Maybe<BlankExperience>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type BlankExperienceOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type BlankExperienceWhereInput = {
  PageSettings?: InputMaybe<StringFilterInput>;
  Schemas?: InputMaybe<RichTextWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<BlankExperienceWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<BlankExperienceWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<BlankExperienceWhereInput>>>;
  composition?: InputMaybe<CompositionStructureNodeWhereInput>;
};

export type BlankSection = IData & _IComponent & _IContent & _IItem & _ISection & {
  __typename?: 'BlankSection';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
  composition?: Maybe<CompositionStructureNode>;
};


export type BlankSection_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type BlankSection_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type BlankSectionAutocomplete = {
  __typename?: 'BlankSectionAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
  composition?: Maybe<CompositionStructureNodeAutocomplete>;
};

export type BlankSectionFacet = {
  __typename?: 'BlankSectionFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
  composition?: Maybe<CompositionStructureNodeFacet>;
};

export type BlankSectionOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
  composition?: InputMaybe<CompositionStructureNodeOrderByInput>;
};

export type BlankSectionOutput = {
  __typename?: 'BlankSectionOutput';
  autocomplete?: Maybe<BlankSectionAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<BlankSectionFacet>;
  item?: Maybe<BlankSection>;
  items?: Maybe<Array<Maybe<BlankSection>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type BlankSectionOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type BlankSectionWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<BlankSectionWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<BlankSectionWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<BlankSectionWhereInput>>>;
  composition?: InputMaybe<CompositionStructureNodeWhereInput>;
};

export type BranchList = IData & _IContent & _IItem & _IPage & {
  __typename?: 'BranchList';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type BranchList_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type BranchList_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type BranchListAutocomplete = {
  __typename?: 'BranchListAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type BranchListFacet = {
  __typename?: 'BranchListFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type BranchListOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type BranchListOutput = {
  __typename?: 'BranchListOutput';
  autocomplete?: Maybe<BranchListAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<BranchListFacet>;
  item?: Maybe<BranchList>;
  items?: Maybe<Array<Maybe<BranchList>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type BranchListOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type BranchListWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<BranchListWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<BranchListWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<BranchListWhereInput>>>;
};

export type Button = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Button';
  Link?: Maybe<Link>;
  Text?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type Button_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Button_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ButtonAutocomplete = {
  __typename?: 'ButtonAutocomplete';
  Link?: Maybe<LinkAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ButtonFacet = {
  __typename?: 'ButtonFacet';
  Link?: Maybe<LinkFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type ButtonGroup = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ButtonGroup';
  Button1?: Maybe<Link>;
  Button2?: Maybe<Link>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ButtonGroup_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ButtonGroup_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ButtonGroupAutocomplete = {
  __typename?: 'ButtonGroupAutocomplete';
  Button1?: Maybe<LinkAutocomplete>;
  Button2?: Maybe<LinkAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ButtonGroupFacet = {
  __typename?: 'ButtonGroupFacet';
  Button1?: Maybe<LinkFacet>;
  Button2?: Maybe<LinkFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type ButtonGroupOrderByInput = {
  Button1?: InputMaybe<LinkOrderByInput>;
  Button2?: InputMaybe<LinkOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ButtonGroupOutput = {
  __typename?: 'ButtonGroupOutput';
  autocomplete?: Maybe<ButtonGroupAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ButtonGroupFacet>;
  item?: Maybe<ButtonGroup>;
  items?: Maybe<Array<Maybe<ButtonGroup>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ButtonGroupOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ButtonGroupWhereInput = {
  Button1?: InputMaybe<LinkWhereInput>;
  Button2?: InputMaybe<LinkWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<ButtonGroupWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ButtonGroupWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ButtonGroupWhereInput>>>;
};

export type ButtonOrderByInput = {
  Link?: InputMaybe<LinkOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ButtonOutput = {
  __typename?: 'ButtonOutput';
  autocomplete?: Maybe<ButtonAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ButtonFacet>;
  item?: Maybe<Button>;
  items?: Maybe<Array<Maybe<Button>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ButtonOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ButtonWhereInput = {
  Link?: InputMaybe<LinkWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<ButtonWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ButtonWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ButtonWhereInput>>>;
};

export type CallToAction = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'CallToAction';
  Body?: Maybe<RichText>;
  Heading?: Maybe<Scalars['String']['output']>;
  Links?: Maybe<Array<Maybe<Link>>>;
  SubHeading?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type CallToActionHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type CallToAction_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type CallToAction_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type CallToActionAutocomplete = {
  __typename?: 'CallToActionAutocomplete';
  Body?: Maybe<RichTextAutocomplete>;
  Links?: Maybe<LinkAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type CallToActionFacet = {
  __typename?: 'CallToActionFacet';
  Body?: Maybe<RichTextFacet>;
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Links?: Maybe<LinkFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type CallToActionFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type CallToActionOrderByInput = {
  Body?: InputMaybe<RichTextOrderByInput>;
  Heading?: InputMaybe<OrderBy>;
  Links?: InputMaybe<LinkOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type CallToActionOutput = {
  __typename?: 'CallToActionOutput';
  autocomplete?: Maybe<CallToActionAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<CallToActionFacet>;
  item?: Maybe<CallToAction>;
  items?: Maybe<Array<Maybe<CallToAction>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type CallToActionOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CallToActionWhereInput = {
  Body?: InputMaybe<RichTextWhereInput>;
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Links?: InputMaybe<LinkWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<CallToActionWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<CallToActionWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<CallToActionWhereInput>>>;
};

export type Card = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Card';
  Asset?: Maybe<ContentReference>;
  Body?: Maybe<RichText>;
  DisplayAs?: Maybe<Scalars['String']['output']>;
  ExternalImageUrl?: Maybe<Scalars['String']['output']>;
  Heading?: Maybe<Scalars['String']['output']>;
  Links?: Maybe<Array<Maybe<Link>>>;
  SubHeading?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type CardHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Card_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Card_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type CardAutocomplete = {
  __typename?: 'CardAutocomplete';
  Asset?: Maybe<ContentReferenceAutocomplete>;
  Body?: Maybe<RichTextAutocomplete>;
  Links?: Maybe<LinkAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type CardFacet = {
  __typename?: 'CardFacet';
  Asset?: Maybe<ContentReferenceFacet>;
  Body?: Maybe<RichTextFacet>;
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Links?: Maybe<LinkFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type CardFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type CardOrderByInput = {
  Asset?: InputMaybe<ContentReferenceOrderByInput>;
  Body?: InputMaybe<RichTextOrderByInput>;
  Heading?: InputMaybe<OrderBy>;
  Links?: InputMaybe<LinkOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type CardOutput = {
  __typename?: 'CardOutput';
  autocomplete?: Maybe<CardAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<CardFacet>;
  item?: Maybe<Card>;
  items?: Maybe<Array<Maybe<Card>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type CardOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CardWhereInput = {
  Asset?: InputMaybe<ContentReferenceWhereInput>;
  Body?: InputMaybe<RichTextWhereInput>;
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Links?: InputMaybe<LinkWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<CardWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<CardWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<CardWhereInput>>>;
};

export type Carousel = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Carousel';
  Heading?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type CarouselHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Carousel_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Carousel_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type CarouselAutocomplete = {
  __typename?: 'CarouselAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type CarouselFacet = {
  __typename?: 'CarouselFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type CarouselFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type CarouselOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type CarouselOutput = {
  __typename?: 'CarouselOutput';
  autocomplete?: Maybe<CarouselAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<CarouselFacet>;
  item?: Maybe<Carousel>;
  items?: Maybe<Array<Maybe<Carousel>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type CarouselOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CarouselWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<CarouselWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<CarouselWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<CarouselWhereInput>>>;
};

export type Collapse = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Collapse';
  Heading?: Maybe<Scalars['String']['output']>;
  Item1Body?: Maybe<RichText>;
  Item1Title?: Maybe<Scalars['String']['output']>;
  Item2Body?: Maybe<RichText>;
  Item2Title?: Maybe<Scalars['String']['output']>;
  Item3Body?: Maybe<RichText>;
  Item3Title?: Maybe<Scalars['String']['output']>;
  Item4Body?: Maybe<RichText>;
  Item4Title?: Maybe<Scalars['String']['output']>;
  Item5Body?: Maybe<RichText>;
  Item5Title?: Maybe<Scalars['String']['output']>;
  Item6Body?: Maybe<RichText>;
  Item6Title?: Maybe<Scalars['String']['output']>;
  Item7Body?: Maybe<RichText>;
  Item7Title?: Maybe<Scalars['String']['output']>;
  Item8Body?: Maybe<RichText>;
  Item8Title?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type CollapseHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Collapse_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Collapse_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type CollapseAutocomplete = {
  __typename?: 'CollapseAutocomplete';
  Item1Body?: Maybe<RichTextAutocomplete>;
  Item2Body?: Maybe<RichTextAutocomplete>;
  Item3Body?: Maybe<RichTextAutocomplete>;
  Item4Body?: Maybe<RichTextAutocomplete>;
  Item5Body?: Maybe<RichTextAutocomplete>;
  Item6Body?: Maybe<RichTextAutocomplete>;
  Item7Body?: Maybe<RichTextAutocomplete>;
  Item8Body?: Maybe<RichTextAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type CollapseFacet = {
  __typename?: 'CollapseFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Item1Body?: Maybe<RichTextFacet>;
  Item2Body?: Maybe<RichTextFacet>;
  Item3Body?: Maybe<RichTextFacet>;
  Item4Body?: Maybe<RichTextFacet>;
  Item5Body?: Maybe<RichTextFacet>;
  Item6Body?: Maybe<RichTextFacet>;
  Item7Body?: Maybe<RichTextFacet>;
  Item8Body?: Maybe<RichTextFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type CollapseFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type CollapseItem = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'CollapseItem';
  Body?: Maybe<RichText>;
  Title?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type CollapseItemTitleArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type CollapseItem_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type CollapseItem_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type CollapseItemAutocomplete = {
  __typename?: 'CollapseItemAutocomplete';
  Body?: Maybe<RichTextAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type CollapseItemFacet = {
  __typename?: 'CollapseItemFacet';
  Body?: Maybe<RichTextFacet>;
  Title?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type CollapseItemFacetTitleArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type CollapseItemOrderByInput = {
  Body?: InputMaybe<RichTextOrderByInput>;
  Title?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type CollapseItemOutput = {
  __typename?: 'CollapseItemOutput';
  autocomplete?: Maybe<CollapseItemAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<CollapseItemFacet>;
  item?: Maybe<CollapseItem>;
  items?: Maybe<Array<Maybe<CollapseItem>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type CollapseItemOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CollapseItemWhereInput = {
  Body?: InputMaybe<RichTextWhereInput>;
  Title?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<CollapseItemWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<CollapseItemWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<CollapseItemWhereInput>>>;
};

export type CollapseOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  Item1Body?: InputMaybe<RichTextOrderByInput>;
  Item2Body?: InputMaybe<RichTextOrderByInput>;
  Item3Body?: InputMaybe<RichTextOrderByInput>;
  Item4Body?: InputMaybe<RichTextOrderByInput>;
  Item5Body?: InputMaybe<RichTextOrderByInput>;
  Item6Body?: InputMaybe<RichTextOrderByInput>;
  Item7Body?: InputMaybe<RichTextOrderByInput>;
  Item8Body?: InputMaybe<RichTextOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type CollapseOutput = {
  __typename?: 'CollapseOutput';
  autocomplete?: Maybe<CollapseAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<CollapseFacet>;
  item?: Maybe<Collapse>;
  items?: Maybe<Array<Maybe<Collapse>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type CollapseOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CollapseWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Item1Body?: InputMaybe<RichTextWhereInput>;
  Item2Body?: InputMaybe<RichTextWhereInput>;
  Item3Body?: InputMaybe<RichTextWhereInput>;
  Item4Body?: InputMaybe<RichTextWhereInput>;
  Item5Body?: InputMaybe<RichTextWhereInput>;
  Item6Body?: InputMaybe<RichTextWhereInput>;
  Item7Body?: InputMaybe<RichTextWhereInput>;
  Item8Body?: InputMaybe<RichTextWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<CollapseWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<CollapseWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<CollapseWhereInput>>>;
};

export type ComparisonTable = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ComparisonTable';
  Column1Title?: Maybe<Scalars['String']['output']>;
  Column2Title?: Maybe<Scalars['String']['output']>;
  Column3Title?: Maybe<Scalars['String']['output']>;
  Column4Title?: Maybe<Scalars['String']['output']>;
  Heading?: Maybe<Scalars['String']['output']>;
  Row1Feature?: Maybe<Scalars['String']['output']>;
  Row1Values?: Maybe<Scalars['String']['output']>;
  Row2Feature?: Maybe<Scalars['String']['output']>;
  Row2Values?: Maybe<Scalars['String']['output']>;
  Row3Feature?: Maybe<Scalars['String']['output']>;
  Row3Values?: Maybe<Scalars['String']['output']>;
  Row4Feature?: Maybe<Scalars['String']['output']>;
  Row4Values?: Maybe<Scalars['String']['output']>;
  Row5Feature?: Maybe<Scalars['String']['output']>;
  Row5Values?: Maybe<Scalars['String']['output']>;
  Row6Feature?: Maybe<Scalars['String']['output']>;
  Row6Values?: Maybe<Scalars['String']['output']>;
  Row7Feature?: Maybe<Scalars['String']['output']>;
  Row7Values?: Maybe<Scalars['String']['output']>;
  SectionLabel?: Maybe<Scalars['String']['output']>;
  SubHeading?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ComparisonTableHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ComparisonTable_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ComparisonTable_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ComparisonTableAutocomplete = {
  __typename?: 'ComparisonTableAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ComparisonTableFacet = {
  __typename?: 'ComparisonTableFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type ComparisonTableFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ComparisonTableOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ComparisonTableOutput = {
  __typename?: 'ComparisonTableOutput';
  autocomplete?: Maybe<ComparisonTableAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ComparisonTableFacet>;
  item?: Maybe<ComparisonTable>;
  items?: Maybe<Array<Maybe<ComparisonTable>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ComparisonTableOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ComparisonTableWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<ComparisonTableWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ComparisonTableWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ComparisonTableWhereInput>>>;
};

export type CompositionComponentNode = ICompositionComponentNode & ICompositionNode & {
  __typename?: 'CompositionComponentNode';
  component?: Maybe<_IComponent>;
  displayName?: Maybe<Scalars['String']['output']>;
  displaySettings?: Maybe<Array<Maybe<CompositionDisplaySetting>>>;
  displayTemplateKey?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  layoutType?: Maybe<Scalars['String']['output']>;
  nodeType?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type CompositionDisplaySetting = {
  __typename?: 'CompositionDisplaySetting';
  key?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export type CompositionDisplaySettingAutocomplete = {
  __typename?: 'CompositionDisplaySettingAutocomplete';
  key?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  value?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type CompositionDisplaySettingAutocompleteKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type CompositionDisplaySettingAutocompleteValueArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type CompositionDisplaySettingFacet = {
  __typename?: 'CompositionDisplaySettingFacet';
  key?: Maybe<Array<Maybe<StringFacet>>>;
  value?: Maybe<Array<Maybe<StringFacet>>>;
};


export type CompositionDisplaySettingFacetKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type CompositionDisplaySettingFacetValueArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type CompositionDisplaySettingOrderByInput = {
  key?: InputMaybe<OrderBy>;
  value?: InputMaybe<OrderBy>;
};

export type CompositionDisplaySettingWhereInput = {
  key?: InputMaybe<StringFilterInput>;
  value?: InputMaybe<StringFilterInput>;
};

export type CompositionNode = ICompositionNode & {
  __typename?: 'CompositionNode';
  displayName?: Maybe<Scalars['String']['output']>;
  displaySettings?: Maybe<Array<Maybe<CompositionDisplaySetting>>>;
  displayTemplateKey?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  layoutType?: Maybe<Scalars['String']['output']>;
  nodeType?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type CompositionStructureNode = ICompositionNode & ICompositionStructureNode & {
  __typename?: 'CompositionStructureNode';
  component?: Maybe<_IComponent>;
  displayName?: Maybe<Scalars['String']['output']>;
  displaySettings?: Maybe<Array<Maybe<CompositionDisplaySetting>>>;
  displayTemplateKey?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  layoutType?: Maybe<Scalars['String']['output']>;
  nodeType?: Maybe<Scalars['String']['output']>;
  nodes?: Maybe<Array<Maybe<ICompositionNode>>>;
  type?: Maybe<Scalars['String']['output']>;
};

export type CompositionStructureNodeAutocomplete = {
  __typename?: 'CompositionStructureNodeAutocomplete';
  displayName?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  displaySettings?: Maybe<CompositionDisplaySettingAutocomplete>;
  displayTemplateKey?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  key?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  layoutType?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  nodeType?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  nodes?: Maybe<ICompositionNodeAutocomplete>;
  type?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type CompositionStructureNodeAutocompleteDisplayNameArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type CompositionStructureNodeAutocompleteDisplayTemplateKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type CompositionStructureNodeAutocompleteKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type CompositionStructureNodeAutocompleteLayoutTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type CompositionStructureNodeAutocompleteNodeTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type CompositionStructureNodeAutocompleteTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type CompositionStructureNodeFacet = {
  __typename?: 'CompositionStructureNodeFacet';
  component?: Maybe<_IComponentFacet>;
  displayName?: Maybe<Array<Maybe<StringFacet>>>;
  displaySettings?: Maybe<CompositionDisplaySettingFacet>;
  displayTemplateKey?: Maybe<Array<Maybe<StringFacet>>>;
  key?: Maybe<Array<Maybe<StringFacet>>>;
  layoutType?: Maybe<Array<Maybe<StringFacet>>>;
  nodeType?: Maybe<Array<Maybe<StringFacet>>>;
  nodes?: Maybe<ICompositionNodeFacet>;
  type?: Maybe<Array<Maybe<StringFacet>>>;
};


export type CompositionStructureNodeFacetDisplayNameArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type CompositionStructureNodeFacetDisplayTemplateKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type CompositionStructureNodeFacetKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type CompositionStructureNodeFacetLayoutTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type CompositionStructureNodeFacetNodeTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type CompositionStructureNodeFacetTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type CompositionStructureNodeOrderByInput = {
  component?: InputMaybe<_IComponentOrderByInput>;
  displayName?: InputMaybe<OrderBy>;
  displaySettings?: InputMaybe<CompositionDisplaySettingOrderByInput>;
  displayTemplateKey?: InputMaybe<OrderBy>;
  key?: InputMaybe<OrderBy>;
  layoutType?: InputMaybe<OrderBy>;
  nodeType?: InputMaybe<OrderBy>;
  nodes?: InputMaybe<ICompositionNodeOrderByInput>;
  type?: InputMaybe<OrderBy>;
};

export type CompositionStructureNodeWhereInput = {
  component?: InputMaybe<_IComponentWhereInput>;
  displayName?: InputMaybe<StringFilterInput>;
  displaySettings?: InputMaybe<CompositionDisplaySettingWhereInput>;
  displayTemplateKey?: InputMaybe<StringFilterInput>;
  key?: InputMaybe<StringFilterInput>;
  layoutType?: InputMaybe<StringFilterInput>;
  nodeType?: InputMaybe<StringFilterInput>;
  nodes?: InputMaybe<ICompositionNodeWhereInput>;
  type?: InputMaybe<StringFilterInput>;
};

export type ContentMetadata = IContentMetadata & {
  __typename?: 'ContentMetadata';
  changeset?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  published?: Maybe<Scalars['DateTime']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type ContentMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type ContentReference = {
  __typename?: 'ContentReference';
  /**
   * `reference`
   * |          |        |      |
   * | -------: | ------ | :--- |
   * | **type** | &nbsp; | `Data` |
   * | **id**   | &nbsp; | `_id` |
   *
   */
  item?: Maybe<IData>;
  key?: Maybe<Scalars['String']['output']>;
  url?: Maybe<ContentUrl>;
};

export type ContentReferenceAutocomplete = {
  __typename?: 'ContentReferenceAutocomplete';
  key?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrlAutocomplete>;
};


export type ContentReferenceAutocompleteKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type ContentReferenceFacet = {
  __typename?: 'ContentReferenceFacet';
  key?: Maybe<Array<Maybe<StringFacet>>>;
  url?: Maybe<ContentUrlFacet>;
};


export type ContentReferenceFacetKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ContentReferenceOrderByInput = {
  key?: InputMaybe<OrderBy>;
  url?: InputMaybe<ContentUrlOrderByInput>;
};

export type ContentReferenceWhereInput = {
  key?: InputMaybe<StringFilterInput>;
  url?: InputMaybe<ContentUrlWhereInput>;
};

export type ContentUrl = {
  __typename?: 'ContentUrl';
  base?: Maybe<Scalars['String']['output']>;
  default?: Maybe<Scalars['String']['output']>;
  graph?: Maybe<Scalars['String']['output']>;
  hierarchical?: Maybe<Scalars['String']['output']>;
  internal?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type ContentUrlAutocomplete = {
  __typename?: 'ContentUrlAutocomplete';
  base?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  default?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  graph?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  hierarchical?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  internal?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  type?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type ContentUrlAutocompleteBaseArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ContentUrlAutocompleteDefaultArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ContentUrlAutocompleteGraphArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ContentUrlAutocompleteHierarchicalArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ContentUrlAutocompleteInternalArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ContentUrlAutocompleteTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type ContentUrlFacet = {
  __typename?: 'ContentUrlFacet';
  base?: Maybe<Array<Maybe<StringFacet>>>;
  default?: Maybe<Array<Maybe<StringFacet>>>;
  graph?: Maybe<Array<Maybe<StringFacet>>>;
  hierarchical?: Maybe<Array<Maybe<StringFacet>>>;
  internal?: Maybe<Array<Maybe<StringFacet>>>;
  type?: Maybe<Array<Maybe<StringFacet>>>;
};


export type ContentUrlFacetBaseArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ContentUrlFacetDefaultArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ContentUrlFacetGraphArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ContentUrlFacetHierarchicalArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ContentUrlFacetInternalArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ContentUrlFacetTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ContentUrlOrderByInput = {
  base?: InputMaybe<OrderBy>;
  default?: InputMaybe<OrderBy>;
  graph?: InputMaybe<OrderBy>;
  hierarchical?: InputMaybe<OrderBy>;
  internal?: InputMaybe<OrderBy>;
  type?: InputMaybe<OrderBy>;
};

export type ContentUrlWhereInput = {
  base?: InputMaybe<StringFilterInput>;
  default?: InputMaybe<StringFilterInput>;
  graph?: InputMaybe<StringFilterInput>;
  hierarchical?: InputMaybe<StringFilterInput>;
  internal?: InputMaybe<StringFilterInput>;
  type?: InputMaybe<StringFilterInput>;
};

export type Data = IData & {
  __typename?: 'Data';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type Data_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Data_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type DataOrderByInput = {
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type DataOutput = {
  __typename?: 'DataOutput';
  cursor?: Maybe<Scalars['String']['output']>;
  item?: Maybe<IData>;
  items?: Maybe<Array<Maybe<IData>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type DataOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type DataWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<DataWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<DataWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<DataWhereInput>>>;
};

export type DateFacet = {
  __typename?: 'DateFacet';
  count?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export enum DateFacetUnit {
  /** Defined as 24 hours (86,400,000 milliseconds). All days begin at the earliest possible time, which is usually 00:00:00 (midnight). */
  Day = 'DAY',
  /** Defined as 60 minutes each (3,600,000 milliseconds). All hours begin at 00 minutes and 00 seconds. */
  Hour = 'HOUR',
  /** Defined as 1000 milliseconds each. */
  Minute = 'MINUTE'
}

export type DateFilterInput = {
  /** `boost` influences the weight of a field by boosting a match with a number (default: 1) — counts more towards the eventual relevance score which can be projected with `_score` — at query time. Note that `boost` cannot be a negative number. */
  boost?: InputMaybe<Scalars['Int']['input']>;
  /** `decay` influences the weight of the score with a decay function. For example, results that have a more recent datetime will be ranked higher. The `origin` will be `now()` in case not specified. The `scale` is by default 10. The `rate` must be in the range `[0..1]`. */
  decay?: InputMaybe<Decay>;
  /** `eq` matches on an exact value, but the value is case-insensitive. */
  eq?: InputMaybe<Scalars['Date']['input']>;
  /** `exist` matches results that have this field. */
  exist?: InputMaybe<Scalars['Boolean']['input']>;
  /** `gt` retrieves results with matches that have a value which is `greater than` it. */
  gt?: InputMaybe<Scalars['Date']['input']>;
  /** `gte` retrieves results with matches that have a value which is `greater than or equal to` it. */
  gte?: InputMaybe<Scalars['Date']['input']>;
  /** `lt` retrieves results with matches that have a value which is `lower than` it. */
  lt?: InputMaybe<Scalars['Date']['input']>;
  /** `lte` retrieves results with matches that have a value which is `lower than or equal to` it. */
  lte?: InputMaybe<Scalars['Date']['input']>;
  /** `not_eq` retrieves results not matching with an exact (but case-insensitive) value. */
  notEq?: InputMaybe<Scalars['Date']['input']>;
};

/** Decay influences the weight of the score based on field values with a decay function */
export type Decay = {
  origin?: InputMaybe<Scalars['Date']['input']>;
  rate?: InputMaybe<Scalars['Float']['input']>;
  scale?: InputMaybe<Scalars['Int']['input']>;
};

export type Divider = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Divider';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type Divider_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Divider_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type DividerAutocomplete = {
  __typename?: 'DividerAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type DividerFacet = {
  __typename?: 'DividerFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type DividerOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type DividerOutput = {
  __typename?: 'DividerOutput';
  autocomplete?: Maybe<DividerAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<DividerFacet>;
  item?: Maybe<Divider>;
  items?: Maybe<Array<Maybe<Divider>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type DividerOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type DividerWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<DividerWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<DividerWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<DividerWhereInput>>>;
};

export enum FactorModifier {
  /** Add 1 to the field value and take the natural logarithm */
  Log = 'LOG',
  /** Do not apply any multiplier to the field value */
  None = 'NONE',
  /** Reciprocate the field value, same as 1/x where x is the field's value */
  Reciprocal = 'RECIPROCAL',
  /** Take the square root of the field value */
  Sqrt = 'SQRT',
  /** Square the field value (multiply it by itself) */
  Square = 'SQUARE'
}

export type FloatFilterInput = {
  /** `boost` influences the weight of a field by boosting a match with a number (default: 1) — counts more towards the eventual relevance score which can be projected with `_score` — at query time. Note that `boost` cannot be a negative number. */
  boost?: InputMaybe<Scalars['Float']['input']>;
  /** `eq` matches on an exact value, but the value is case-insensitive. */
  eq?: InputMaybe<Scalars['Float']['input']>;
  /** `exist` matches results that have this field. */
  exist?: InputMaybe<Scalars['Boolean']['input']>;
  /** `Factor` allows you to use a number value in a field to influence the `_score` directly. If used on a multi-valued field, then only the lowest value of the field is used in calculations. Default for `value` is `1`. Default for `modifier` is `NONE`. */
  factor?: InputMaybe<NumberFactor>;
  /** `gt` retrieves results with matches that have a value which is `greater than` it. */
  gt?: InputMaybe<Scalars['Float']['input']>;
  /** `gte` retrieves results with matches that have a value which is `greater than or equal to` it. */
  gte?: InputMaybe<Scalars['Float']['input']>;
  /** `in` matches with 1 or more exact values in a list. Example: `in: ["word1", "word2", "this is a phrase"]` */
  in?: InputMaybe<Array<InputMaybe<Scalars['Float']['input']>>>;
  /** `lt` retrieves results with matches that have a value which is `lower than` it. */
  lt?: InputMaybe<Scalars['Float']['input']>;
  /** `lte` retrieves results with matches that have a value which is `lower than or equal to` it. */
  lte?: InputMaybe<Scalars['Float']['input']>;
  /** `not_eq` retrieves results not matching with an exact (but case-insensitive) value. */
  notEq?: InputMaybe<Scalars['Float']['input']>;
  /** `not_in` returns results that do not match with 1 or more exact values in a list. Example: `not_in: ["word1", "word2", "this is a phrase"]` */
  notIn?: InputMaybe<Array<InputMaybe<Scalars['Float']['input']>>>;
};

export type GenericMedia = IData & _IAssetItem & _IContent & _IItem & _IMedia & {
  __typename?: 'GenericMedia';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type GenericMedia_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type GenericMedia_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type GenericMediaAutocomplete = {
  __typename?: 'GenericMediaAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type GenericMediaFacet = {
  __typename?: 'GenericMediaFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type GenericMediaOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type GenericMediaOutput = {
  __typename?: 'GenericMediaOutput';
  autocomplete?: Maybe<GenericMediaAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<GenericMediaFacet>;
  item?: Maybe<GenericMedia>;
  items?: Maybe<Array<Maybe<GenericMedia>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type GenericMediaOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GenericMediaWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<GenericMediaWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<GenericMediaWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<GenericMediaWhereInput>>>;
};

export type Grid = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Grid';
  Columns?: Maybe<Scalars['Int']['output']>;
  Heading?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type GridHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Grid_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Grid_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type GridAutocomplete = {
  __typename?: 'GridAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type GridFacet = {
  __typename?: 'GridFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type GridFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type GridOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type GridOutput = {
  __typename?: 'GridOutput';
  autocomplete?: Maybe<GridAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<GridFacet>;
  item?: Maybe<Grid>;
  items?: Maybe<Array<Maybe<Grid>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type GridOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GridWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<GridWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<GridWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<GridWhereInput>>>;
};

export type Hero = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Hero';
  Body?: Maybe<RichText>;
  Heading?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  ImageUrl?: Maybe<ContentUrl>;
  Links?: Maybe<Array<Maybe<Link>>>;
  SubHeading?: Maybe<Scalars['String']['output']>;
  Video?: Maybe<ContentReference>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type HeroHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Hero_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Hero_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type HeroAutocomplete = {
  __typename?: 'HeroAutocomplete';
  Body?: Maybe<RichTextAutocomplete>;
  Image?: Maybe<ContentReferenceAutocomplete>;
  ImageUrl?: Maybe<ContentUrlAutocomplete>;
  Links?: Maybe<LinkAutocomplete>;
  Video?: Maybe<ContentReferenceAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type HeroFacet = {
  __typename?: 'HeroFacet';
  Body?: Maybe<RichTextFacet>;
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Image?: Maybe<ContentReferenceFacet>;
  ImageUrl?: Maybe<ContentUrlFacet>;
  Links?: Maybe<LinkFacet>;
  Video?: Maybe<ContentReferenceFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type HeroFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type HeroOrderByInput = {
  Body?: InputMaybe<RichTextOrderByInput>;
  Heading?: InputMaybe<OrderBy>;
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  ImageUrl?: InputMaybe<ContentUrlOrderByInput>;
  Links?: InputMaybe<LinkOrderByInput>;
  Video?: InputMaybe<ContentReferenceOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type HeroOutput = {
  __typename?: 'HeroOutput';
  autocomplete?: Maybe<HeroAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<HeroFacet>;
  item?: Maybe<Hero>;
  items?: Maybe<Array<Maybe<Hero>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type HeroOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type HeroWhereInput = {
  Body?: InputMaybe<RichTextWhereInput>;
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Image?: InputMaybe<ContentReferenceWhereInput>;
  ImageUrl?: InputMaybe<ContentUrlWhereInput>;
  Links?: InputMaybe<LinkWhereInput>;
  Video?: InputMaybe<ContentReferenceWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<HeroWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<HeroWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<HeroWhereInput>>>;
};

/** Options for highlighting */
export type HighlightOptions = {
  enabled?: InputMaybe<Scalars['Boolean']['input']>;
  endToken?: InputMaybe<Scalars['String']['input']>;
  startToken?: InputMaybe<Scalars['String']['input']>;
};

export type HtmlBlock = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'HtmlBlock';
  CssStyles?: Maybe<Scalars['String']['output']>;
  HtmlContent?: Maybe<RichText>;
  Name?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type HtmlBlock_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type HtmlBlock_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type HtmlBlockAutocomplete = {
  __typename?: 'HtmlBlockAutocomplete';
  HtmlContent?: Maybe<RichTextAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type HtmlBlockFacet = {
  __typename?: 'HtmlBlockFacet';
  HtmlContent?: Maybe<RichTextFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type HtmlBlockOrderByInput = {
  HtmlContent?: InputMaybe<RichTextOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type HtmlBlockOutput = {
  __typename?: 'HtmlBlockOutput';
  autocomplete?: Maybe<HtmlBlockAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<HtmlBlockFacet>;
  item?: Maybe<HtmlBlock>;
  items?: Maybe<Array<Maybe<HtmlBlock>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type HtmlBlockOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type HtmlBlockWhereInput = {
  HtmlContent?: InputMaybe<RichTextWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<HtmlBlockWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<HtmlBlockWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<HtmlBlockWhereInput>>>;
};

export type ICompositionComponentNode = {
  component?: Maybe<_IComponent>;
  displayName?: Maybe<Scalars['String']['output']>;
  displaySettings?: Maybe<Array<Maybe<CompositionDisplaySetting>>>;
  displayTemplateKey?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  layoutType?: Maybe<Scalars['String']['output']>;
  nodeType?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type ICompositionNode = {
  displayName?: Maybe<Scalars['String']['output']>;
  displaySettings?: Maybe<Array<Maybe<CompositionDisplaySetting>>>;
  displayTemplateKey?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  layoutType?: Maybe<Scalars['String']['output']>;
  nodeType?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type ICompositionNodeAutocomplete = {
  __typename?: 'ICompositionNodeAutocomplete';
  displayName?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  displaySettings?: Maybe<CompositionDisplaySettingAutocomplete>;
  displayTemplateKey?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  key?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  layoutType?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  nodeType?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  type?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type ICompositionNodeAutocompleteDisplayNameArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ICompositionNodeAutocompleteDisplayTemplateKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ICompositionNodeAutocompleteKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ICompositionNodeAutocompleteLayoutTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ICompositionNodeAutocompleteNodeTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type ICompositionNodeAutocompleteTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type ICompositionNodeFacet = {
  __typename?: 'ICompositionNodeFacet';
  displayName?: Maybe<Array<Maybe<StringFacet>>>;
  displaySettings?: Maybe<CompositionDisplaySettingFacet>;
  displayTemplateKey?: Maybe<Array<Maybe<StringFacet>>>;
  key?: Maybe<Array<Maybe<StringFacet>>>;
  layoutType?: Maybe<Array<Maybe<StringFacet>>>;
  nodeType?: Maybe<Array<Maybe<StringFacet>>>;
  type?: Maybe<Array<Maybe<StringFacet>>>;
};


export type ICompositionNodeFacetDisplayNameArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ICompositionNodeFacetDisplayTemplateKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ICompositionNodeFacetKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ICompositionNodeFacetLayoutTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ICompositionNodeFacetNodeTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type ICompositionNodeFacetTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ICompositionNodeOrderByInput = {
  displayName?: InputMaybe<OrderBy>;
  displaySettings?: InputMaybe<CompositionDisplaySettingOrderByInput>;
  displayTemplateKey?: InputMaybe<OrderBy>;
  key?: InputMaybe<OrderBy>;
  layoutType?: InputMaybe<OrderBy>;
  nodeType?: InputMaybe<OrderBy>;
  type?: InputMaybe<OrderBy>;
};

export type ICompositionNodeWhereInput = {
  displayName?: InputMaybe<StringFilterInput>;
  displaySettings?: InputMaybe<CompositionDisplaySettingWhereInput>;
  displayTemplateKey?: InputMaybe<StringFilterInput>;
  key?: InputMaybe<StringFilterInput>;
  layoutType?: InputMaybe<StringFilterInput>;
  nodeType?: InputMaybe<StringFilterInput>;
  type?: InputMaybe<StringFilterInput>;
};

export type ICompositionStructureNode = {
  component?: Maybe<_IComponent>;
  displayName?: Maybe<Scalars['String']['output']>;
  displaySettings?: Maybe<Array<Maybe<CompositionDisplaySetting>>>;
  displayTemplateKey?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  layoutType?: Maybe<Scalars['String']['output']>;
  nodeType?: Maybe<Scalars['String']['output']>;
  nodes?: Maybe<Array<Maybe<ICompositionNode>>>;
  type?: Maybe<Scalars['String']['output']>;
};

export type IContentMetadata = {
  changeset?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  published?: Maybe<Scalars['DateTime']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type IContentMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type IContentMetadataAutocomplete = {
  __typename?: 'IContentMetadataAutocomplete';
  changeset?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  fallbackForLocale?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  key?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  locale?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  status?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrlAutocomplete>;
  variation?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  version?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type IContentMetadataAutocompleteChangesetArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type IContentMetadataAutocompleteFallbackForLocaleArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type IContentMetadataAutocompleteKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type IContentMetadataAutocompleteLocaleArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type IContentMetadataAutocompleteStatusArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type IContentMetadataAutocompleteTypesArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type IContentMetadataAutocompleteVariationArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type IContentMetadataAutocompleteVersionArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type IContentMetadataFacet = {
  __typename?: 'IContentMetadataFacet';
  changeset?: Maybe<Array<Maybe<StringFacet>>>;
  created?: Maybe<Array<Maybe<DateFacet>>>;
  displayName?: Maybe<Array<Maybe<StringFacet>>>;
  fallbackForLocale?: Maybe<Array<Maybe<StringFacet>>>;
  key?: Maybe<Array<Maybe<StringFacet>>>;
  lastModified?: Maybe<Array<Maybe<DateFacet>>>;
  locale?: Maybe<Array<Maybe<StringFacet>>>;
  published?: Maybe<Array<Maybe<DateFacet>>>;
  sortOrder?: Maybe<Array<Maybe<NumberFacet>>>;
  status?: Maybe<Array<Maybe<StringFacet>>>;
  types?: Maybe<Array<Maybe<StringFacet>>>;
  url?: Maybe<ContentUrlFacet>;
  variation?: Maybe<Array<Maybe<StringFacet>>>;
  version?: Maybe<Array<Maybe<StringFacet>>>;
};


export type IContentMetadataFacetChangesetArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetCreatedArgs = {
  unit?: InputMaybe<DateFacetUnit>;
  value?: InputMaybe<Scalars['Int']['input']>;
};


export type IContentMetadataFacetDisplayNameArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetFallbackForLocaleArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetLastModifiedArgs = {
  unit?: InputMaybe<DateFacetUnit>;
  value?: InputMaybe<Scalars['Int']['input']>;
};


export type IContentMetadataFacetLocaleArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetPublishedArgs = {
  unit?: InputMaybe<DateFacetUnit>;
  value?: InputMaybe<Scalars['Int']['input']>;
};


export type IContentMetadataFacetSortOrderArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
  ranges?: InputMaybe<Array<InputMaybe<RangeFacetsInput>>>;
};


export type IContentMetadataFacetStatusArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetTypesArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetVariationArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type IContentMetadataFacetVersionArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type IContentMetadataOrderByInput = {
  changeset?: InputMaybe<OrderBy>;
  created?: InputMaybe<OrderBy>;
  displayName?: InputMaybe<OrderBy>;
  fallbackForLocale?: InputMaybe<OrderBy>;
  key?: InputMaybe<OrderBy>;
  lastModified?: InputMaybe<OrderBy>;
  locale?: InputMaybe<OrderBy>;
  published?: InputMaybe<OrderBy>;
  sortOrder?: InputMaybe<OrderBy>;
  status?: InputMaybe<OrderBy>;
  types?: InputMaybe<OrderBy>;
  url?: InputMaybe<ContentUrlOrderByInput>;
  variation?: InputMaybe<OrderBy>;
  version?: InputMaybe<OrderBy>;
};

export type IContentMetadataWhereInput = {
  changeset?: InputMaybe<StringFilterInput>;
  created?: InputMaybe<DateFilterInput>;
  displayName?: InputMaybe<SearchableStringFilterInput>;
  fallbackForLocale?: InputMaybe<StringFilterInput>;
  key?: InputMaybe<StringFilterInput>;
  lastModified?: InputMaybe<DateFilterInput>;
  locale?: InputMaybe<StringFilterInput>;
  published?: InputMaybe<DateFilterInput>;
  sortOrder?: InputMaybe<IntFilterInput>;
  status?: InputMaybe<StringFilterInput>;
  types?: InputMaybe<StringFilterInput>;
  url?: InputMaybe<ContentUrlWhereInput>;
  variation?: InputMaybe<StringFilterInput>;
  version?: InputMaybe<StringFilterInput>;
};

export type IData = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type IData_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type IData_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type IInstanceMetadata = {
  changeset?: Maybe<Scalars['String']['output']>;
  container?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  expired?: Maybe<Scalars['DateTime']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  lastModifiedBy?: Maybe<Scalars['String']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  locales?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  owner?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  published?: Maybe<Scalars['DateTime']['output']>;
  routeSegment?: Maybe<Scalars['String']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type IInstanceMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type IItemMetadata = {
  changeset?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  displayOption?: Maybe<Scalars['String']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  published?: Maybe<Scalars['DateTime']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type IItemMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type IMediaMetadata = {
  changeset?: Maybe<Scalars['String']['output']>;
  container?: Maybe<Scalars['String']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  expired?: Maybe<Scalars['DateTime']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  lastModifiedBy?: Maybe<Scalars['String']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  locales?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  mimeType?: Maybe<Scalars['String']['output']>;
  owner?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  published?: Maybe<Scalars['DateTime']['output']>;
  routeSegment?: Maybe<Scalars['String']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  thumbnail?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type IMediaMetadataContentArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type IMediaMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type Image = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Image';
  AltText?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ImageAltTextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Image_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Image_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ImageAutocomplete = {
  __typename?: 'ImageAutocomplete';
  Image?: Maybe<ContentReferenceAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ImageBanner = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ImageBanner';
  Heading?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  Links?: Maybe<Array<Maybe<Link>>>;
  SubHeading?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ImageBannerHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ImageBanner_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ImageBanner_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ImageBannerAutocomplete = {
  __typename?: 'ImageBannerAutocomplete';
  Image?: Maybe<ContentReferenceAutocomplete>;
  Links?: Maybe<LinkAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ImageBannerFacet = {
  __typename?: 'ImageBannerFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Image?: Maybe<ContentReferenceFacet>;
  Links?: Maybe<LinkFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type ImageBannerFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ImageBannerOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  Links?: InputMaybe<LinkOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ImageBannerOutput = {
  __typename?: 'ImageBannerOutput';
  autocomplete?: Maybe<ImageBannerAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ImageBannerFacet>;
  item?: Maybe<ImageBanner>;
  items?: Maybe<Array<Maybe<ImageBanner>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ImageBannerOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ImageBannerWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Image?: InputMaybe<ContentReferenceWhereInput>;
  Links?: InputMaybe<LinkWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<ImageBannerWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ImageBannerWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ImageBannerWhereInput>>>;
};

export type ImageFacet = {
  __typename?: 'ImageFacet';
  AltText?: Maybe<Array<Maybe<StringFacet>>>;
  Image?: Maybe<ContentReferenceFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type ImageFacetAltTextArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ImageMedia = IData & _IAssetItem & _IContent & _IImage & _IImageItem & _IItem & _IMedia & {
  __typename?: 'ImageMedia';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _imageMetadata?: Maybe<_ImageMetadata>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ImageMedia_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ImageMedia_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ImageMediaAutocomplete = {
  __typename?: 'ImageMediaAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ImageMediaFacet = {
  __typename?: 'ImageMediaFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _imageMetadata?: Maybe<_ImageMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type ImageMediaOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _imageMetadata?: InputMaybe<_ImageMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ImageMediaOutput = {
  __typename?: 'ImageMediaOutput';
  autocomplete?: Maybe<ImageMediaAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ImageMediaFacet>;
  item?: Maybe<ImageMedia>;
  items?: Maybe<Array<Maybe<ImageMedia>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ImageMediaOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ImageMediaWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<ImageMediaWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _imageMetadata?: InputMaybe<_ImageMetadataWhereInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ImageMediaWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ImageMediaWhereInput>>>;
};

export type ImageOrderByInput = {
  AltText?: InputMaybe<OrderBy>;
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ImageOutput = {
  __typename?: 'ImageOutput';
  autocomplete?: Maybe<ImageAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ImageFacet>;
  item?: Maybe<Image>;
  items?: Maybe<Array<Maybe<Image>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ImageOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ImageWhereInput = {
  AltText?: InputMaybe<SearchableStringFilterInput>;
  Image?: InputMaybe<ContentReferenceWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<ImageWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ImageWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ImageWhereInput>>>;
};

export type InstanceMetadata = IContentMetadata & IInstanceMetadata & {
  __typename?: 'InstanceMetadata';
  changeset?: Maybe<Scalars['String']['output']>;
  container?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  expired?: Maybe<Scalars['DateTime']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  lastModifiedBy?: Maybe<Scalars['String']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  locales?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  owner?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  published?: Maybe<Scalars['DateTime']['output']>;
  routeSegment?: Maybe<Scalars['String']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type InstanceMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type IntFilterInput = {
  /** `boost` influences the weight of a field by boosting a match with a number (default: 1) — counts more towards the eventual relevance score which can be projected with `_score` — at query time. Note that `boost` cannot be a negative number. */
  boost?: InputMaybe<Scalars['Int']['input']>;
  /** `eq` matches on an exact value, but the value is case-insensitive. */
  eq?: InputMaybe<Scalars['Int']['input']>;
  /** `exist` matches results that have this field. */
  exist?: InputMaybe<Scalars['Boolean']['input']>;
  /** `Factor` allows you to use a number value in a field to influence the `_score` directly. If used on a multi-valued field, then only the lowest value of the field is used in calculations. Default for `value` is `1`. Default for `modifier` is `NONE`. */
  factor?: InputMaybe<NumberFactor>;
  /** `gt` retrieves results with matches that have a value which is `greater than` it. */
  gt?: InputMaybe<Scalars['Int']['input']>;
  /** `gte` retrieves results with matches that have a value which is `greater than or equal to` it. */
  gte?: InputMaybe<Scalars['Int']['input']>;
  /** `in` matches with 1 or more exact values in a list. Example: `in: ["word1", "word2", "this is a phrase"]` */
  in?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  /** `lt` retrieves results with matches that have a value which is `lower than` it. */
  lt?: InputMaybe<Scalars['Int']['input']>;
  /** `lte` retrieves results with matches that have a value which is `lower than or equal to` it. */
  lte?: InputMaybe<Scalars['Int']['input']>;
  /** `not_eq` retrieves results not matching with an exact (but case-insensitive) value. */
  notEq?: InputMaybe<Scalars['Int']['input']>;
  /** `not_in` returns results that do not match with 1 or more exact values in a list. Example: `not_in: ["word1", "word2", "this is a phrase"]` */
  notIn?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
};

export type ItemMetadata = IContentMetadata & IItemMetadata & {
  __typename?: 'ItemMetadata';
  changeset?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  displayOption?: Maybe<Scalars['String']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  published?: Maybe<Scalars['DateTime']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type ItemMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type Link = {
  __typename?: 'Link';
  target?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  url?: Maybe<ContentUrl>;
};


export type LinkTextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type LinkAutocomplete = {
  __typename?: 'LinkAutocomplete';
  target?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  title?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrlAutocomplete>;
};


export type LinkAutocompleteTargetArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type LinkAutocompleteTitleArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type LinkConfig = {
  from?: InputMaybe<Scalars['String']['input']>;
  to?: InputMaybe<Scalars['String']['input']>;
};

export type LinkFacet = {
  __typename?: 'LinkFacet';
  target?: Maybe<Array<Maybe<StringFacet>>>;
  text?: Maybe<Array<Maybe<StringFacet>>>;
  title?: Maybe<Array<Maybe<StringFacet>>>;
  url?: Maybe<ContentUrlFacet>;
};


export type LinkFacetTargetArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type LinkFacetTextArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type LinkFacetTitleArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type LinkOrderByInput = {
  target?: InputMaybe<OrderBy>;
  text?: InputMaybe<OrderBy>;
  title?: InputMaybe<OrderBy>;
  url?: InputMaybe<ContentUrlOrderByInput>;
};

export enum LinkTypes {
  /**
   *
   * | *Direction* | &nbsp; | *Field*     |
   * | ----------: | ------ | :---------- |
   * | *from*      |        | `_metadata.key` |
   * | *to*        |        | `_metadata.owner`   |
   */
  Assets = 'ASSETS',
  /**
   *
   * | *Direction* | &nbsp; | *Field*     |
   * | ----------: | ------ | :---------- |
   * | *from*      |        | `_metadata.key` |
   * | *to*        |        | `_metadata.container`   |
   */
  Default = 'DEFAULT',
  /**
   *
   * | *Direction* | &nbsp; | *Field*     |
   * | ----------: | ------ | :---------- |
   * | *from*      |        | `_metadata.key` |
   * | *to*        |        | `_metadata.container`   |
   */
  Items = 'ITEMS',
  /**
   *
   * | *Direction* | &nbsp; | *Field*     |
   * | ----------: | ------ | :---------- |
   * | *from*      |        | `_metadata.path` |
   * | *to*        |        | `_metadata.key`   |
   */
  Path = 'PATH'
}

export type LinkWhereInput = {
  target?: InputMaybe<StringFilterInput>;
  text?: InputMaybe<SearchableStringFilterInput>;
  title?: InputMaybe<StringFilterInput>;
  url?: InputMaybe<ContentUrlWhereInput>;
};

export enum Locales {
  All = 'ALL',
  Neutral = 'NEUTRAL',
  En = 'en',
  Es = 'es'
}

export type MediaMetadata = IContentMetadata & IInstanceMetadata & IMediaMetadata & {
  __typename?: 'MediaMetadata';
  changeset?: Maybe<Scalars['String']['output']>;
  container?: Maybe<Scalars['String']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  created?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  expired?: Maybe<Scalars['DateTime']['output']>;
  fallbackForLocale?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  lastModifiedBy?: Maybe<Scalars['String']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  locales?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  mimeType?: Maybe<Scalars['String']['output']>;
  owner?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  published?: Maybe<Scalars['DateTime']['output']>;
  routeSegment?: Maybe<Scalars['String']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  thumbnail?: Maybe<Scalars['String']['output']>;
  types?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<ContentUrl>;
  variation?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};


export type MediaMetadataContentArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type MediaMetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type NumberFacet = {
  __typename?: 'NumberFacet';
  count?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

/** Factor influences the score based of number values with a factor function */
export type NumberFactor = {
  modifier?: InputMaybe<FactorModifier>;
  value?: InputMaybe<Scalars['Float']['input']>;
};

export enum OrderBy {
  Asc = 'ASC',
  Desc = 'DESC'
}

export enum OrderByFacetType {
  Count = 'COUNT',
  Value = 'VALUE'
}

export type PageAdminSettings = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'PageAdminSettings';
  PageBodyScripts?: Maybe<Scalars['String']['output']>;
  PageHeadScripts?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type PageAdminSettings_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type PageAdminSettings_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type PageAdminSettingsAutocomplete = {
  __typename?: 'PageAdminSettingsAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type PageAdminSettingsFacet = {
  __typename?: 'PageAdminSettingsFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type PageAdminSettingsOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type PageAdminSettingsOutput = {
  __typename?: 'PageAdminSettingsOutput';
  autocomplete?: Maybe<PageAdminSettingsAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<PageAdminSettingsFacet>;
  item?: Maybe<PageAdminSettings>;
  items?: Maybe<Array<Maybe<PageAdminSettings>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type PageAdminSettingsOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type PageAdminSettingsProperty = {
  __typename?: 'PageAdminSettingsProperty';
  PageBodyScripts?: Maybe<Scalars['String']['output']>;
  PageHeadScripts?: Maybe<Scalars['String']['output']>;
};

export type PageAdminSettingsWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<PageAdminSettingsWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<PageAdminSettingsWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<PageAdminSettingsWhereInput>>>;
};

export type Paragraph = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Paragraph';
  Body?: Maybe<SearchableRichText>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type Paragraph_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Paragraph_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ParagraphAutocomplete = {
  __typename?: 'ParagraphAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ParagraphFacet = {
  __typename?: 'ParagraphFacet';
  Body?: Maybe<SearchableRichTextFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type ParagraphOrderByInput = {
  Body?: InputMaybe<SearchableRichTextOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ParagraphOutput = {
  __typename?: 'ParagraphOutput';
  autocomplete?: Maybe<ParagraphAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ParagraphFacet>;
  item?: Maybe<Paragraph>;
  items?: Maybe<Array<Maybe<Paragraph>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ParagraphOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ParagraphWhereInput = {
  Body?: InputMaybe<SearchableRichTextWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<ParagraphWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ParagraphWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ParagraphWhereInput>>>;
};

export type PinnedInput = {
  /** Pinned collection keys */
  collections?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  phrase?: InputMaybe<Scalars['String']['input']>;
};

export type Query = {
  __typename?: 'Query';
  ApproachStep?: Maybe<ApproachStepOutput>;
  ArticleAuthor?: Maybe<ArticleAuthorOutput>;
  ArticleBody?: Maybe<ArticleBodyOutput>;
  ArticleFilter?: Maybe<ArticleFilterOutput>;
  ArticleHero?: Maybe<ArticleHeroOutput>;
  BlankExperience?: Maybe<BlankExperienceOutput>;
  BlankSection?: Maybe<BlankSectionOutput>;
  BranchList?: Maybe<BranchListOutput>;
  Button?: Maybe<ButtonOutput>;
  ButtonGroup?: Maybe<ButtonGroupOutput>;
  CallToAction?: Maybe<CallToActionOutput>;
  Card?: Maybe<CardOutput>;
  Carousel?: Maybe<CarouselOutput>;
  Collapse?: Maybe<CollapseOutput>;
  CollapseItem?: Maybe<CollapseItemOutput>;
  ComparisonTable?: Maybe<ComparisonTableOutput>;
  Data?: Maybe<DataOutput>;
  Divider?: Maybe<DividerOutput>;
  GenericMedia?: Maybe<GenericMediaOutput>;
  Grid?: Maybe<GridOutput>;
  Hero?: Maybe<HeroOutput>;
  HtmlBlock?: Maybe<HtmlBlockOutput>;
  Image?: Maybe<ImageOutput>;
  ImageBanner?: Maybe<ImageBannerOutput>;
  ImageMedia?: Maybe<ImageMediaOutput>;
  PageAdminSettings?: Maybe<PageAdminSettingsOutput>;
  Paragraph?: Maybe<ParagraphOutput>;
  SiteSettings?: Maybe<SiteSettingsOutput>;
  StatItem?: Maybe<StatItemOutput>;
  Stats?: Maybe<StatsOutput>;
  StorySection?: Maybe<StorySectionOutput>;
  SysContentFolder?: Maybe<SysContentFolderOutput>;
  TeamMember?: Maybe<TeamMemberOutput>;
  Testimonial?: Maybe<TestimonialOutput>;
  Text?: Maybe<TextOutput>;
  TimelineSection?: Maybe<TimelineSectionOutput>;
  TrustSection?: Maybe<TrustSectionOutput>;
  ValuesSection?: Maybe<ValuesSectionOutput>;
  VideoMedia?: Maybe<VideoMediaOutput>;
  WealthServiceCard?: Maybe<WealthServiceCardOutput>;
  _AssetItem?: Maybe<_AssetItemOutput>;
  _Component?: Maybe<_ComponentOutput>;
  _Content?: Maybe<_ContentOutput>;
  _Experience?: Maybe<_ExperienceOutput>;
  _Folder?: Maybe<_FolderOutput>;
  _Image?: Maybe<_ImageOutput>;
  _ImageItem?: Maybe<_ImageItemOutput>;
  _Item?: Maybe<_ItemOutput>;
  _Media?: Maybe<_MediaOutput>;
  _Page?: Maybe<_PageOutput>;
  _Section?: Maybe<_SectionOutput>;
  _Video?: Maybe<_VideoOutput>;
  branch?: Maybe<BranchOutput>;
};


export type QueryApproachStepArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ApproachStepOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ApproachStepWhereInput>;
};


export type QueryArticleAuthorArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleAuthorOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleAuthorWhereInput>;
};


export type QueryArticleBodyArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleBodyOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleBodyWhereInput>;
};


export type QueryArticleFilterArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleFilterOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleFilterWhereInput>;
};


export type QueryArticleHeroArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleHeroOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleHeroWhereInput>;
};


export type QueryBlankExperienceArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BlankExperienceOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BlankExperienceWhereInput>;
};


export type QueryBlankSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BlankSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BlankSectionWhereInput>;
};


export type QueryBranchListArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BranchListOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BranchListWhereInput>;
};


export type QueryButtonArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ButtonOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ButtonWhereInput>;
};


export type QueryButtonGroupArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ButtonGroupOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ButtonGroupWhereInput>;
};


export type QueryCallToActionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CallToActionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CallToActionWhereInput>;
};


export type QueryCardArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CardOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CardWhereInput>;
};


export type QueryCarouselArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CarouselOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CarouselWhereInput>;
};


export type QueryCollapseArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CollapseOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CollapseWhereInput>;
};


export type QueryCollapseItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CollapseItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CollapseItemWhereInput>;
};


export type QueryComparisonTableArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ComparisonTableOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ComparisonTableWhereInput>;
};


export type QueryDataArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<System_Locales>>>;
  orderBy?: InputMaybe<DataOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<DataWhereInput>;
};


export type QueryDividerArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<DividerOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<DividerWhereInput>;
};


export type QueryGenericMediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<GenericMediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<GenericMediaWhereInput>;
};


export type QueryGridArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<GridOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<GridWhereInput>;
};


export type QueryHeroArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<HeroOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<HeroWhereInput>;
};


export type QueryHtmlBlockArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<HtmlBlockOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<HtmlBlockWhereInput>;
};


export type QueryImageArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ImageOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ImageWhereInput>;
};


export type QueryImageBannerArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ImageBannerOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ImageBannerWhereInput>;
};


export type QueryImageMediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ImageMediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ImageMediaWhereInput>;
};


export type QueryPageAdminSettingsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<PageAdminSettingsOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<PageAdminSettingsWhereInput>;
};


export type QueryParagraphArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ParagraphOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ParagraphWhereInput>;
};


export type QuerySiteSettingsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<SiteSettingsOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<SiteSettingsWhereInput>;
};


export type QueryStatItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<StatItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<StatItemWhereInput>;
};


export type QueryStatsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<StatsOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<StatsWhereInput>;
};


export type QueryStorySectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<StorySectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<StorySectionWhereInput>;
};


export type QuerySysContentFolderArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<SysContentFolderOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<SysContentFolderWhereInput>;
};


export type QueryTeamMemberArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TeamMemberOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TeamMemberWhereInput>;
};


export type QueryTestimonialArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TestimonialOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TestimonialWhereInput>;
};


export type QueryTextArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TextOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TextWhereInput>;
};


export type QueryTimelineSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TimelineSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TimelineSectionWhereInput>;
};


export type QueryTrustSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TrustSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TrustSectionWhereInput>;
};


export type QueryValuesSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ValuesSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ValuesSectionWhereInput>;
};


export type QueryVideoMediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<VideoMediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<VideoMediaWhereInput>;
};


export type QueryWealthServiceCardArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<WealthServiceCardOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<WealthServiceCardWhereInput>;
};


export type Query_AssetItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_AssetItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_AssetItemWhereInput>;
};


export type Query_ComponentArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ComponentOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ComponentWhereInput>;
};


export type Query_ContentArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ContentOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ContentWhereInput>;
};


export type Query_ExperienceArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ExperienceOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ExperienceWhereInput>;
};


export type Query_FolderArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_FolderOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_FolderWhereInput>;
};


export type Query_ImageArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ImageOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ImageWhereInput>;
};


export type Query_ImageItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ImageItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ImageItemWhereInput>;
};


export type Query_ItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ItemWhereInput>;
};


export type Query_MediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_MediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_MediaWhereInput>;
};


export type Query_PageArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_PageOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_PageWhereInput>;
};


export type Query_SectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_SectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_SectionWhereInput>;
};


export type Query_VideoArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_VideoOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_VideoWhereInput>;
};


export type QueryBranchArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BranchOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BranchWhereInput>;
};

export type QueryRef = {
  __typename?: 'QueryRef';
  ApproachStep?: Maybe<ApproachStepOutput>;
  ArticleAuthor?: Maybe<ArticleAuthorOutput>;
  ArticleBody?: Maybe<ArticleBodyOutput>;
  ArticleFilter?: Maybe<ArticleFilterOutput>;
  ArticleHero?: Maybe<ArticleHeroOutput>;
  BlankExperience?: Maybe<BlankExperienceOutput>;
  BlankSection?: Maybe<BlankSectionOutput>;
  BranchList?: Maybe<BranchListOutput>;
  Button?: Maybe<ButtonOutput>;
  ButtonGroup?: Maybe<ButtonGroupOutput>;
  CallToAction?: Maybe<CallToActionOutput>;
  Card?: Maybe<CardOutput>;
  Carousel?: Maybe<CarouselOutput>;
  Collapse?: Maybe<CollapseOutput>;
  CollapseItem?: Maybe<CollapseItemOutput>;
  ComparisonTable?: Maybe<ComparisonTableOutput>;
  Data?: Maybe<DataOutput>;
  Divider?: Maybe<DividerOutput>;
  GenericMedia?: Maybe<GenericMediaOutput>;
  Grid?: Maybe<GridOutput>;
  Hero?: Maybe<HeroOutput>;
  HtmlBlock?: Maybe<HtmlBlockOutput>;
  Image?: Maybe<ImageOutput>;
  ImageBanner?: Maybe<ImageBannerOutput>;
  ImageMedia?: Maybe<ImageMediaOutput>;
  PageAdminSettings?: Maybe<PageAdminSettingsOutput>;
  Paragraph?: Maybe<ParagraphOutput>;
  SiteSettings?: Maybe<SiteSettingsOutput>;
  StatItem?: Maybe<StatItemOutput>;
  Stats?: Maybe<StatsOutput>;
  StorySection?: Maybe<StorySectionOutput>;
  SysContentFolder?: Maybe<SysContentFolderOutput>;
  TeamMember?: Maybe<TeamMemberOutput>;
  Testimonial?: Maybe<TestimonialOutput>;
  Text?: Maybe<TextOutput>;
  TimelineSection?: Maybe<TimelineSectionOutput>;
  TrustSection?: Maybe<TrustSectionOutput>;
  ValuesSection?: Maybe<ValuesSectionOutput>;
  VideoMedia?: Maybe<VideoMediaOutput>;
  WealthServiceCard?: Maybe<WealthServiceCardOutput>;
  _AssetItem?: Maybe<_AssetItemOutput>;
  _Component?: Maybe<_ComponentOutput>;
  _Content?: Maybe<_ContentOutput>;
  _Experience?: Maybe<_ExperienceOutput>;
  _Folder?: Maybe<_FolderOutput>;
  _Image?: Maybe<_ImageOutput>;
  _ImageItem?: Maybe<_ImageItemOutput>;
  _Item?: Maybe<_ItemOutput>;
  _Media?: Maybe<_MediaOutput>;
  _Page?: Maybe<_PageOutput>;
  _Section?: Maybe<_SectionOutput>;
  _Video?: Maybe<_VideoOutput>;
  branch?: Maybe<BranchOutput>;
};


export type QueryRefApproachStepArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ApproachStepOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ApproachStepWhereInput>;
};


export type QueryRefArticleAuthorArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleAuthorOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleAuthorWhereInput>;
};


export type QueryRefArticleBodyArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleBodyOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleBodyWhereInput>;
};


export type QueryRefArticleFilterArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleFilterOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleFilterWhereInput>;
};


export type QueryRefArticleHeroArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ArticleHeroOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ArticleHeroWhereInput>;
};


export type QueryRefBlankExperienceArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BlankExperienceOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BlankExperienceWhereInput>;
};


export type QueryRefBlankSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BlankSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BlankSectionWhereInput>;
};


export type QueryRefBranchListArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BranchListOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BranchListWhereInput>;
};


export type QueryRefButtonArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ButtonOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ButtonWhereInput>;
};


export type QueryRefButtonGroupArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ButtonGroupOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ButtonGroupWhereInput>;
};


export type QueryRefCallToActionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CallToActionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CallToActionWhereInput>;
};


export type QueryRefCardArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CardOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CardWhereInput>;
};


export type QueryRefCarouselArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CarouselOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CarouselWhereInput>;
};


export type QueryRefCollapseArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CollapseOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CollapseWhereInput>;
};


export type QueryRefCollapseItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<CollapseItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<CollapseItemWhereInput>;
};


export type QueryRefComparisonTableArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ComparisonTableOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ComparisonTableWhereInput>;
};


export type QueryRefDataArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<System_Locales>>>;
  orderBy?: InputMaybe<DataOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<DataWhereInput>;
};


export type QueryRefDividerArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<DividerOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<DividerWhereInput>;
};


export type QueryRefGenericMediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<GenericMediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<GenericMediaWhereInput>;
};


export type QueryRefGridArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<GridOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<GridWhereInput>;
};


export type QueryRefHeroArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<HeroOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<HeroWhereInput>;
};


export type QueryRefHtmlBlockArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<HtmlBlockOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<HtmlBlockWhereInput>;
};


export type QueryRefImageArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ImageOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ImageWhereInput>;
};


export type QueryRefImageBannerArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ImageBannerOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ImageBannerWhereInput>;
};


export type QueryRefImageMediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ImageMediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ImageMediaWhereInput>;
};


export type QueryRefPageAdminSettingsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<PageAdminSettingsOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<PageAdminSettingsWhereInput>;
};


export type QueryRefParagraphArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ParagraphOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ParagraphWhereInput>;
};


export type QueryRefSiteSettingsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<SiteSettingsOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<SiteSettingsWhereInput>;
};


export type QueryRefStatItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<StatItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<StatItemWhereInput>;
};


export type QueryRefStatsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<StatsOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<StatsWhereInput>;
};


export type QueryRefStorySectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<StorySectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<StorySectionWhereInput>;
};


export type QueryRefSysContentFolderArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<SysContentFolderOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<SysContentFolderWhereInput>;
};


export type QueryRefTeamMemberArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TeamMemberOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TeamMemberWhereInput>;
};


export type QueryRefTestimonialArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TestimonialOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TestimonialWhereInput>;
};


export type QueryRefTextArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TextOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TextWhereInput>;
};


export type QueryRefTimelineSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TimelineSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TimelineSectionWhereInput>;
};


export type QueryRefTrustSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<TrustSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<TrustSectionWhereInput>;
};


export type QueryRefValuesSectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<ValuesSectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<ValuesSectionWhereInput>;
};


export type QueryRefVideoMediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<VideoMediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<VideoMediaWhereInput>;
};


export type QueryRefWealthServiceCardArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<WealthServiceCardOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<WealthServiceCardWhereInput>;
};


export type QueryRef_AssetItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_AssetItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_AssetItemWhereInput>;
};


export type QueryRef_ComponentArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ComponentOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ComponentWhereInput>;
};


export type QueryRef_ContentArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ContentOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ContentWhereInput>;
};


export type QueryRef_ExperienceArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ExperienceOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ExperienceWhereInput>;
};


export type QueryRef_FolderArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_FolderOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_FolderWhereInput>;
};


export type QueryRef_ImageArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ImageOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ImageWhereInput>;
};


export type QueryRef_ImageItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ImageItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ImageItemWhereInput>;
};


export type QueryRef_ItemArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_ItemOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_ItemWhereInput>;
};


export type QueryRef_MediaArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_MediaOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_MediaWhereInput>;
};


export type QueryRef_PageArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_PageOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_PageWhereInput>;
};


export type QueryRef_SectionArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_SectionOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_SectionWhereInput>;
};


export type QueryRef_VideoArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<_VideoOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<_VideoWhereInput>;
};


export type QueryRefBranchArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit?: Scalars['Int']['input'];
  locale?: InputMaybe<Array<InputMaybe<Locales>>>;
  orderBy?: InputMaybe<BranchOrderByInput>;
  pinned?: InputMaybe<PinnedInput>;
  skip?: Scalars['Int']['input'];
  track?: InputMaybe<Scalars['String']['input']>;
  variation?: InputMaybe<VariationInput>;
  where?: InputMaybe<BranchWhereInput>;
};

export type RangeFacetsInput = {
  from?: InputMaybe<Scalars['Int']['input']>;
  to?: InputMaybe<Scalars['Int']['input']>;
};

export enum Ranking {
  BoostOnly = 'BOOST_ONLY',
  Doc = 'DOC',
  Relevance = 'RELEVANCE',
  Semantic = 'SEMANTIC'
}

export type RichText = {
  __typename?: 'RichText';
  html?: Maybe<Scalars['String']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};

export type RichTextAutocomplete = {
  __typename?: 'RichTextAutocomplete';
  html?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type RichTextAutocompleteHtmlArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type RichTextFacet = {
  __typename?: 'RichTextFacet';
  html?: Maybe<Array<Maybe<StringFacet>>>;
};


export type RichTextFacetHtmlArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type RichTextOrderByInput = {
  html?: InputMaybe<OrderBy>;
};

export type RichTextWhereInput = {
  html?: InputMaybe<StringFilterInput>;
};

export type SearchableRichText = {
  __typename?: 'SearchableRichText';
  html?: Maybe<Scalars['String']['output']>;
  json?: Maybe<Scalars['JSON']['output']>;
};


export type SearchableRichTextHtmlArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type SearchableRichTextFacet = {
  __typename?: 'SearchableRichTextFacet';
  html?: Maybe<Array<Maybe<StringFacet>>>;
};


export type SearchableRichTextFacetHtmlArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type SearchableRichTextOrderByInput = {
  html?: InputMaybe<OrderBy>;
};

export type SearchableRichTextWhereInput = {
  html?: InputMaybe<SearchableStringFilterInput>;
};

export type SearchableStringFilterInput = {
  /** `boost` influences the weight of a field by boosting a match with a number (default: 1) — counts more towards the eventual relevance score which can be projected with `_score` — at query time. Note that `boost` cannot be a negative number. */
  boost?: InputMaybe<Scalars['Int']['input']>;
  /** `contains` performs full-text search on a word or phrase. */
  contains?: InputMaybe<Scalars['String']['input']>;
  /** `eq` matches on an exact value, but the value is case-insensitive. */
  eq?: InputMaybe<Scalars['String']['input']>;
  /** `exist` matches results that have this field. */
  exist?: InputMaybe<Scalars['Boolean']['input']>;
  /** enables supporting fuzzy matching on the query terms (keywords), which returns items that contain terms in the content similar to the keywords, as measured by a _Levenshtein edit distance_. An edit distance is the number of one-character changes needed to turn one term into another. The edit distance is based on the length of the term.  */
  fuzzy?: InputMaybe<Scalars['Boolean']['input']>;
  /** `in` matches with 1 or more exact values in a list. Example: `in: ["word1", "word2", "this is a phrase"]` */
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  /** `like` matches on substrings with wildcard support: `%` to match on 0 or more characters, `_` to match on any character.  */
  like?: InputMaybe<Scalars['String']['input']>;
  /** `match` performs full-text search on a word or phrase where less relevant items are also returned. The `match` operator is only supported for `searchable` fields. It will improve fulltext search by making it easier to match on words. More exact matches will be ranked higher, less exact matches will be ranked lower. The `match` operator is supported with synonyms and fuzzy search. */
  match?: InputMaybe<Scalars['String']['input']>;
  /** `not_eq` retrieves results not matching with an exact (but case-insensitive) value. */
  notEq?: InputMaybe<Scalars['String']['input']>;
  /** `not_in` returns results that do not match with 1 or more exact values in a list. Example: `not_in: ["word1", "word2", "this is a phrase"]` */
  notIn?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  /** `starts_with` retrieves matches that start with a certain value (prefix). */
  startsWith?: InputMaybe<Scalars['String']['input']>;
  /** expands query value with synonyms. Example: if `H2O` is a synonym of `water`, then querying for `water` will also return results with `H2O`. */
  synonyms?: InputMaybe<Array<InputMaybe<SynonymSlot>>>;
};

export type SiteSettings = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'SiteSettings';
  EnableDamSdkHelpers?: Maybe<Scalars['Boolean']['output']>;
  FxContentVariationsFlagKey?: Maybe<Scalars['String']['output']>;
  FxContentVariationsVariableName?: Maybe<Scalars['String']['output']>;
  GlobalBodyScripts?: Maybe<Scalars['String']['output']>;
  GlobalHeadScripts?: Maybe<Scalars['String']['output']>;
  HeaderNavigationLinks?: Maybe<Array<Maybe<Link>>>;
  OdpPublicKey?: Maybe<Scalars['String']['output']>;
  OptimizelyFxSdkKey?: Maybe<Scalars['String']['output']>;
  OptimizelyWebProjectId?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type SiteSettings_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type SiteSettings_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type SiteSettingsAutocomplete = {
  __typename?: 'SiteSettingsAutocomplete';
  HeaderNavigationLinks?: Maybe<LinkAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type SiteSettingsFacet = {
  __typename?: 'SiteSettingsFacet';
  HeaderNavigationLinks?: Maybe<LinkFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type SiteSettingsOrderByInput = {
  HeaderNavigationLinks?: InputMaybe<LinkOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type SiteSettingsOutput = {
  __typename?: 'SiteSettingsOutput';
  autocomplete?: Maybe<SiteSettingsAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<SiteSettingsFacet>;
  item?: Maybe<SiteSettings>;
  items?: Maybe<Array<Maybe<SiteSettings>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type SiteSettingsOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SiteSettingsWhereInput = {
  HeaderNavigationLinks?: InputMaybe<LinkWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<SiteSettingsWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<SiteSettingsWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<SiteSettingsWhereInput>>>;
};

export type StatItem = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'StatItem';
  Label?: Maybe<Scalars['String']['output']>;
  Value?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type StatItem_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type StatItem_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type StatItemAutocomplete = {
  __typename?: 'StatItemAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type StatItemFacet = {
  __typename?: 'StatItemFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type StatItemOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type StatItemOutput = {
  __typename?: 'StatItemOutput';
  autocomplete?: Maybe<StatItemAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<StatItemFacet>;
  item?: Maybe<StatItem>;
  items?: Maybe<Array<Maybe<StatItem>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type StatItemOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type StatItemWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<StatItemWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<StatItemWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<StatItemWhereInput>>>;
};

export type Stats = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Stats';
  Heading?: Maybe<Scalars['String']['output']>;
  Stat1Label?: Maybe<Scalars['String']['output']>;
  Stat1Value?: Maybe<Scalars['String']['output']>;
  Stat2Label?: Maybe<Scalars['String']['output']>;
  Stat2Value?: Maybe<Scalars['String']['output']>;
  Stat3Label?: Maybe<Scalars['String']['output']>;
  Stat3Value?: Maybe<Scalars['String']['output']>;
  Stat4Label?: Maybe<Scalars['String']['output']>;
  Stat4Value?: Maybe<Scalars['String']['output']>;
  Stat5Label?: Maybe<Scalars['String']['output']>;
  Stat5Value?: Maybe<Scalars['String']['output']>;
  Stat6Label?: Maybe<Scalars['String']['output']>;
  Stat6Value?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type StatsHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Stats_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Stats_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type StatsAutocomplete = {
  __typename?: 'StatsAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type StatsFacet = {
  __typename?: 'StatsFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type StatsFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type StatsOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type StatsOutput = {
  __typename?: 'StatsOutput';
  autocomplete?: Maybe<StatsAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<StatsFacet>;
  item?: Maybe<Stats>;
  items?: Maybe<Array<Maybe<Stats>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type StatsOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type StatsWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<StatsWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<StatsWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<StatsWhereInput>>>;
};

export type StorySection = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'StorySection';
  Body?: Maybe<RichText>;
  Heading?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type StorySectionHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type StorySection_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type StorySection_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type StorySectionAutocomplete = {
  __typename?: 'StorySectionAutocomplete';
  Body?: Maybe<RichTextAutocomplete>;
  Image?: Maybe<ContentReferenceAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type StorySectionFacet = {
  __typename?: 'StorySectionFacet';
  Body?: Maybe<RichTextFacet>;
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Image?: Maybe<ContentReferenceFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type StorySectionFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type StorySectionOrderByInput = {
  Body?: InputMaybe<RichTextOrderByInput>;
  Heading?: InputMaybe<OrderBy>;
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type StorySectionOutput = {
  __typename?: 'StorySectionOutput';
  autocomplete?: Maybe<StorySectionAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<StorySectionFacet>;
  item?: Maybe<StorySection>;
  items?: Maybe<Array<Maybe<StorySection>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type StorySectionOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type StorySectionWhereInput = {
  Body?: InputMaybe<RichTextWhereInput>;
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Image?: InputMaybe<ContentReferenceWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<StorySectionWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<StorySectionWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<StorySectionWhereInput>>>;
};

export type StringFacet = {
  __typename?: 'StringFacet';
  count?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type StringFilterInput = {
  /** `boost` influences the weight of a field by boosting a match with a number (default: 1) — counts more towards the eventual relevance score which can be projected with `_score` — at query time. Note that `boost` cannot be a negative number. */
  boost?: InputMaybe<Scalars['Int']['input']>;
  /** `ends_with` retrieves matches that end with a certain value (suffix). */
  endsWith?: InputMaybe<Scalars['String']['input']>;
  /** `eq` matches on an exact value, but the value is case-insensitive. */
  eq?: InputMaybe<Scalars['String']['input']>;
  /** `exist` matches results that have this field. */
  exist?: InputMaybe<Scalars['Boolean']['input']>;
  /** enables supporting fuzzy matching on the query terms (keywords), which returns items that contain terms in the content similar to the keywords, as measured by a _Levenshtein edit distance_. An edit distance is the number of one-character changes needed to turn one term into another. The edit distance is based on the length of the term.  */
  fuzzy?: InputMaybe<Scalars['Boolean']['input']>;
  /** `in` matches with 1 or more exact values in a list. Example: `in: ["word1", "word2", "this is a phrase"]` */
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  /** `like` matches on substrings with wildcard support: `%` to match on 0 or more characters, `_` to match on any character.  */
  like?: InputMaybe<Scalars['String']['input']>;
  /** `not_eq` retrieves results not matching with an exact (but case-insensitive) value. */
  notEq?: InputMaybe<Scalars['String']['input']>;
  /** `not_in` returns results that do not match with 1 or more exact values in a list. Example: `not_in: ["word1", "word2", "this is a phrase"]` */
  notIn?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  /** `starts_with` retrieves matches that start with a certain value (prefix). */
  startsWith?: InputMaybe<Scalars['String']['input']>;
  /** expands query value with synonyms. Example: if `H2O` is a synonym of `water`, then querying for `water` will also return results with `H2O`. */
  synonyms?: InputMaybe<Array<InputMaybe<SynonymSlot>>>;
};

export enum SynonymSlot {
  /** synonym slot 1 */
  One = 'ONE',
  /** synonym slot 2 */
  Two = 'TWO'
}

export type SysContentFolder = IData & _IContent & _IFolder & _IItem & {
  __typename?: 'SysContentFolder';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type SysContentFolder_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type SysContentFolder_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type SysContentFolderAutocomplete = {
  __typename?: 'SysContentFolderAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type SysContentFolderFacet = {
  __typename?: 'SysContentFolderFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type SysContentFolderOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type SysContentFolderOutput = {
  __typename?: 'SysContentFolderOutput';
  autocomplete?: Maybe<SysContentFolderAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<SysContentFolderFacet>;
  item?: Maybe<SysContentFolder>;
  items?: Maybe<Array<Maybe<SysContentFolder>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type SysContentFolderOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SysContentFolderWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<SysContentFolderWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<SysContentFolderWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<SysContentFolderWhereInput>>>;
};

export type TeamMember = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'TeamMember';
  Bio?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  Name?: Maybe<Scalars['String']['output']>;
  Title?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type TeamMemberNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type TeamMember_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type TeamMember_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type TeamMemberAutocomplete = {
  __typename?: 'TeamMemberAutocomplete';
  Image?: Maybe<ContentReferenceAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type TeamMemberFacet = {
  __typename?: 'TeamMemberFacet';
  Image?: Maybe<ContentReferenceFacet>;
  Name?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type TeamMemberFacetNameArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type TeamMemberOrderByInput = {
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  Name?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type TeamMemberOutput = {
  __typename?: 'TeamMemberOutput';
  autocomplete?: Maybe<TeamMemberAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<TeamMemberFacet>;
  item?: Maybe<TeamMember>;
  items?: Maybe<Array<Maybe<TeamMember>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type TeamMemberOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type TeamMemberWhereInput = {
  Image?: InputMaybe<ContentReferenceWhereInput>;
  Name?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<TeamMemberWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<TeamMemberWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<TeamMemberWhereInput>>>;
};

export type Testimonial = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Testimonial';
  Author?: Maybe<Scalars['String']['output']>;
  AuthorImage?: Maybe<ContentReference>;
  AuthorTitle?: Maybe<Scalars['String']['output']>;
  Quote?: Maybe<SearchableRichText>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type Testimonial_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Testimonial_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type TestimonialAutocomplete = {
  __typename?: 'TestimonialAutocomplete';
  AuthorImage?: Maybe<ContentReferenceAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type TestimonialFacet = {
  __typename?: 'TestimonialFacet';
  AuthorImage?: Maybe<ContentReferenceFacet>;
  Quote?: Maybe<SearchableRichTextFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type TestimonialOrderByInput = {
  AuthorImage?: InputMaybe<ContentReferenceOrderByInput>;
  Quote?: InputMaybe<SearchableRichTextOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type TestimonialOutput = {
  __typename?: 'TestimonialOutput';
  autocomplete?: Maybe<TestimonialAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<TestimonialFacet>;
  item?: Maybe<Testimonial>;
  items?: Maybe<Array<Maybe<Testimonial>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type TestimonialOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type TestimonialWhereInput = {
  AuthorImage?: InputMaybe<ContentReferenceWhereInput>;
  Quote?: InputMaybe<SearchableRichTextWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<TestimonialWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<TestimonialWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<TestimonialWhereInput>>>;
};

export type Text = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'Text';
  Content?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type TextContentArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Text_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Text_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type TextAutocomplete = {
  __typename?: 'TextAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type TextFacet = {
  __typename?: 'TextFacet';
  Content?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type TextFacetContentArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type TextOrderByInput = {
  Content?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type TextOutput = {
  __typename?: 'TextOutput';
  autocomplete?: Maybe<TextAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<TextFacet>;
  item?: Maybe<Text>;
  items?: Maybe<Array<Maybe<Text>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type TextOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type TextWhereInput = {
  Content?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<TextWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<TextWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<TextWhereInput>>>;
};

export type TimelineSection = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'TimelineSection';
  Description?: Maybe<Scalars['String']['output']>;
  Heading?: Maybe<Scalars['String']['output']>;
  Milestone1Description?: Maybe<Scalars['String']['output']>;
  Milestone1Title?: Maybe<Scalars['String']['output']>;
  Milestone1Year?: Maybe<Scalars['String']['output']>;
  Milestone2Description?: Maybe<Scalars['String']['output']>;
  Milestone2Title?: Maybe<Scalars['String']['output']>;
  Milestone2Year?: Maybe<Scalars['String']['output']>;
  Milestone3Description?: Maybe<Scalars['String']['output']>;
  Milestone3Title?: Maybe<Scalars['String']['output']>;
  Milestone3Year?: Maybe<Scalars['String']['output']>;
  Milestone4Description?: Maybe<Scalars['String']['output']>;
  Milestone4Title?: Maybe<Scalars['String']['output']>;
  Milestone4Year?: Maybe<Scalars['String']['output']>;
  Milestone5Description?: Maybe<Scalars['String']['output']>;
  Milestone5Title?: Maybe<Scalars['String']['output']>;
  Milestone5Year?: Maybe<Scalars['String']['output']>;
  Milestone6Description?: Maybe<Scalars['String']['output']>;
  Milestone6Title?: Maybe<Scalars['String']['output']>;
  Milestone6Year?: Maybe<Scalars['String']['output']>;
  SectionLabel?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type TimelineSectionHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type TimelineSection_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type TimelineSection_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type TimelineSectionAutocomplete = {
  __typename?: 'TimelineSectionAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type TimelineSectionFacet = {
  __typename?: 'TimelineSectionFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type TimelineSectionFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type TimelineSectionOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type TimelineSectionOutput = {
  __typename?: 'TimelineSectionOutput';
  autocomplete?: Maybe<TimelineSectionAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<TimelineSectionFacet>;
  item?: Maybe<TimelineSection>;
  items?: Maybe<Array<Maybe<TimelineSection>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type TimelineSectionOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type TimelineSectionWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<TimelineSectionWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<TimelineSectionWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<TimelineSectionWhereInput>>>;
};

export type TrustSection = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'TrustSection';
  Body?: Maybe<RichText>;
  Heading?: Maybe<Scalars['String']['output']>;
  Image?: Maybe<ContentReference>;
  Links?: Maybe<Array<Maybe<Link>>>;
  SectionLabel?: Maybe<Scalars['String']['output']>;
  Stat1Label?: Maybe<Scalars['String']['output']>;
  Stat1Value?: Maybe<Scalars['String']['output']>;
  Stat2Label?: Maybe<Scalars['String']['output']>;
  Stat2Value?: Maybe<Scalars['String']['output']>;
  Stat3Label?: Maybe<Scalars['String']['output']>;
  Stat3Value?: Maybe<Scalars['String']['output']>;
  Stat4Label?: Maybe<Scalars['String']['output']>;
  Stat4Value?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type TrustSectionHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type TrustSection_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type TrustSection_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type TrustSectionAutocomplete = {
  __typename?: 'TrustSectionAutocomplete';
  Body?: Maybe<RichTextAutocomplete>;
  Image?: Maybe<ContentReferenceAutocomplete>;
  Links?: Maybe<LinkAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type TrustSectionFacet = {
  __typename?: 'TrustSectionFacet';
  Body?: Maybe<RichTextFacet>;
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  Image?: Maybe<ContentReferenceFacet>;
  Links?: Maybe<LinkFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type TrustSectionFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type TrustSectionOrderByInput = {
  Body?: InputMaybe<RichTextOrderByInput>;
  Heading?: InputMaybe<OrderBy>;
  Image?: InputMaybe<ContentReferenceOrderByInput>;
  Links?: InputMaybe<LinkOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type TrustSectionOutput = {
  __typename?: 'TrustSectionOutput';
  autocomplete?: Maybe<TrustSectionAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<TrustSectionFacet>;
  item?: Maybe<TrustSection>;
  items?: Maybe<Array<Maybe<TrustSection>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type TrustSectionOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type TrustSectionWhereInput = {
  Body?: InputMaybe<RichTextWhereInput>;
  Heading?: InputMaybe<SearchableStringFilterInput>;
  Image?: InputMaybe<ContentReferenceWhereInput>;
  Links?: InputMaybe<LinkWhereInput>;
  _and?: InputMaybe<Array<InputMaybe<TrustSectionWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<TrustSectionWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<TrustSectionWhereInput>>>;
};

export type ValuesSection = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'ValuesSection';
  Description?: Maybe<Scalars['String']['output']>;
  Heading?: Maybe<Scalars['String']['output']>;
  SectionLabel?: Maybe<Scalars['String']['output']>;
  Value1Description?: Maybe<Scalars['String']['output']>;
  Value1Letter?: Maybe<Scalars['String']['output']>;
  Value1Title?: Maybe<Scalars['String']['output']>;
  Value2Description?: Maybe<Scalars['String']['output']>;
  Value2Letter?: Maybe<Scalars['String']['output']>;
  Value2Title?: Maybe<Scalars['String']['output']>;
  Value3Description?: Maybe<Scalars['String']['output']>;
  Value3Letter?: Maybe<Scalars['String']['output']>;
  Value3Title?: Maybe<Scalars['String']['output']>;
  Value4Description?: Maybe<Scalars['String']['output']>;
  Value4Letter?: Maybe<Scalars['String']['output']>;
  Value4Title?: Maybe<Scalars['String']['output']>;
  Value5Description?: Maybe<Scalars['String']['output']>;
  Value5Letter?: Maybe<Scalars['String']['output']>;
  Value5Title?: Maybe<Scalars['String']['output']>;
  Value6Description?: Maybe<Scalars['String']['output']>;
  Value6Letter?: Maybe<Scalars['String']['output']>;
  Value6Title?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type ValuesSectionHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ValuesSection_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type ValuesSection_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type ValuesSectionAutocomplete = {
  __typename?: 'ValuesSectionAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type ValuesSectionFacet = {
  __typename?: 'ValuesSectionFacet';
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type ValuesSectionFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type ValuesSectionOrderByInput = {
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type ValuesSectionOutput = {
  __typename?: 'ValuesSectionOutput';
  autocomplete?: Maybe<ValuesSectionAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<ValuesSectionFacet>;
  item?: Maybe<ValuesSection>;
  items?: Maybe<Array<Maybe<ValuesSection>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type ValuesSectionOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ValuesSectionWhereInput = {
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<ValuesSectionWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<ValuesSectionWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<ValuesSectionWhereInput>>>;
};

export enum VariationIncludeMode {
  All = 'ALL',
  None = 'NONE',
  Some = 'SOME'
}

export type VariationInput = {
  include?: InputMaybe<VariationIncludeMode>;
  includeOriginal?: InputMaybe<Scalars['Boolean']['input']>;
  value?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type VideoMedia = IData & _IAssetItem & _IContent & _IItem & _IMedia & _IVideo & {
  __typename?: 'VideoMedia';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type VideoMedia_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type VideoMedia_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type VideoMediaAutocomplete = {
  __typename?: 'VideoMediaAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type VideoMediaFacet = {
  __typename?: 'VideoMediaFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type VideoMediaOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type VideoMediaOutput = {
  __typename?: 'VideoMediaOutput';
  autocomplete?: Maybe<VideoMediaAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<VideoMediaFacet>;
  item?: Maybe<VideoMedia>;
  items?: Maybe<Array<Maybe<VideoMedia>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type VideoMediaOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type VideoMediaWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<VideoMediaWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<VideoMediaWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<VideoMediaWhereInput>>>;
};

export type WealthServiceCard = IData & _IComponent & _IContent & _IItem & {
  __typename?: 'WealthServiceCard';
  Description?: Maybe<Scalars['String']['output']>;
  Features?: Maybe<RichText>;
  Heading?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type WealthServiceCardHeadingArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type WealthServiceCard_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type WealthServiceCard_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type WealthServiceCardAutocomplete = {
  __typename?: 'WealthServiceCardAutocomplete';
  Features?: Maybe<RichTextAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type WealthServiceCardFacet = {
  __typename?: 'WealthServiceCardFacet';
  Features?: Maybe<RichTextFacet>;
  Heading?: Maybe<Array<Maybe<StringFacet>>>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};


export type WealthServiceCardFacetHeadingArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type WealthServiceCardOrderByInput = {
  Features?: InputMaybe<RichTextOrderByInput>;
  Heading?: InputMaybe<OrderBy>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type WealthServiceCardOutput = {
  __typename?: 'WealthServiceCardOutput';
  autocomplete?: Maybe<WealthServiceCardAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<WealthServiceCardFacet>;
  item?: Maybe<WealthServiceCard>;
  items?: Maybe<Array<Maybe<WealthServiceCard>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type WealthServiceCardOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type WealthServiceCardWhereInput = {
  Features?: InputMaybe<RichTextWhereInput>;
  Heading?: InputMaybe<SearchableStringFilterInput>;
  _and?: InputMaybe<Array<InputMaybe<WealthServiceCardWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<WealthServiceCardWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<WealthServiceCardWhereInput>>>;
};

export type _AssetItem = IData & _IAssetItem & _IItem & {
  __typename?: '_AssetItem';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _AssetItem_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _AssetItem_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _AssetItemAutocomplete = {
  __typename?: '_AssetItemAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
};

export type _AssetItemFacet = {
  __typename?: '_AssetItemFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
};

export type _AssetItemOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _AssetItemOutput = {
  __typename?: '_AssetItemOutput';
  autocomplete?: Maybe<_AssetItemAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_AssetItemFacet>;
  item?: Maybe<_IAssetItem>;
  items?: Maybe<Array<Maybe<_IAssetItem>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _AssetItemOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _AssetItemWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_AssetItemWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_AssetItemWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_AssetItemWhereInput>>>;
};

export type _AssetMetadata = {
  __typename?: '_AssetMetadata';
  fileSize?: Maybe<Scalars['Float']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type _AssetMetadataAutocomplete = {
  __typename?: '_AssetMetadataAutocomplete';
  mimeType?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  url?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type _AssetMetadataAutocompleteMimeTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type _AssetMetadataAutocompleteUrlArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type _AssetMetadataFacet = {
  __typename?: '_AssetMetadataFacet';
  fileSize?: Maybe<Array<Maybe<NumberFacet>>>;
  mimeType?: Maybe<Array<Maybe<StringFacet>>>;
  url?: Maybe<Array<Maybe<StringFacet>>>;
};


export type _AssetMetadataFacetFileSizeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
  ranges?: InputMaybe<Array<InputMaybe<RangeFacetsInput>>>;
};


export type _AssetMetadataFacetMimeTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type _AssetMetadataFacetUrlArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type _AssetMetadataOrderByInput = {
  fileSize?: InputMaybe<OrderBy>;
  mimeType?: InputMaybe<OrderBy>;
  url?: InputMaybe<OrderBy>;
};

export type _AssetMetadataWhereInput = {
  fileSize?: InputMaybe<FloatFilterInput>;
  mimeType?: InputMaybe<StringFilterInput>;
  url?: InputMaybe<StringFilterInput>;
};

export type _Component = IData & _IComponent & _IContent & _IItem & {
  __typename?: '_Component';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Component_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Component_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _ComponentAutocomplete = {
  __typename?: '_ComponentAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type _ComponentFacet = {
  __typename?: '_ComponentFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _ComponentOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _ComponentOutput = {
  __typename?: '_ComponentOutput';
  autocomplete?: Maybe<_ComponentAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_ComponentFacet>;
  item?: Maybe<_IComponent>;
  items?: Maybe<Array<Maybe<_IComponent>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _ComponentOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _ComponentWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_ComponentWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_ComponentWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_ComponentWhereInput>>>;
};

export type _Content = IData & _IContent & _IItem & {
  __typename?: '_Content';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Content_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Content_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _ContentAutocomplete = {
  __typename?: '_ContentAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type _ContentFacet = {
  __typename?: '_ContentFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _ContentOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _ContentOutput = {
  __typename?: '_ContentOutput';
  autocomplete?: Maybe<_ContentAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_ContentFacet>;
  item?: Maybe<_IContent>;
  items?: Maybe<Array<Maybe<_IContent>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _ContentOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _ContentWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_ContentWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_ContentWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_ContentWhereInput>>>;
};

export type _Experience = IData & _IContent & _IExperience & _IItem & _IPage & {
  __typename?: '_Experience';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
  composition?: Maybe<CompositionStructureNode>;
};


export type _Experience_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Experience_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _ExperienceAutocomplete = {
  __typename?: '_ExperienceAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
  composition?: Maybe<CompositionStructureNodeAutocomplete>;
};

export type _ExperienceFacet = {
  __typename?: '_ExperienceFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
  composition?: Maybe<CompositionStructureNodeFacet>;
};

export type _ExperienceOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
  composition?: InputMaybe<CompositionStructureNodeOrderByInput>;
};

export type _ExperienceOutput = {
  __typename?: '_ExperienceOutput';
  autocomplete?: Maybe<_ExperienceAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_ExperienceFacet>;
  item?: Maybe<_IExperience>;
  items?: Maybe<Array<Maybe<_IExperience>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _ExperienceOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _ExperienceWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_ExperienceWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_ExperienceWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_ExperienceWhereInput>>>;
  composition?: InputMaybe<CompositionStructureNodeWhereInput>;
};

export type _Folder = IData & _IContent & _IFolder & _IItem & {
  __typename?: '_Folder';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Folder_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Folder_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _FolderAutocomplete = {
  __typename?: '_FolderAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type _FolderFacet = {
  __typename?: '_FolderFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _FolderOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _FolderOutput = {
  __typename?: '_FolderOutput';
  autocomplete?: Maybe<_FolderAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_FolderFacet>;
  item?: Maybe<_IFolder>;
  items?: Maybe<Array<Maybe<_IFolder>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _FolderOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _FolderWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_FolderWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_FolderWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_FolderWhereInput>>>;
};

export type _IAssetItem = {
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IAssetItem_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IAssetItem_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IComponent = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IComponent_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IComponent_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IComponentFacet = {
  __typename?: '_IComponentFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _IComponentOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _IComponentWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_IComponentWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_IComponentWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_IComponentWhereInput>>>;
};

export type _IContent = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IContent_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IContent_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IExperience = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
  composition?: Maybe<CompositionStructureNode>;
};


export type _IExperience_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IExperience_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IFolder = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IFolder_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IFolder_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IImage = {
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _imageMetadata?: Maybe<_ImageMetadata>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IImage_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IImage_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IImageItem = {
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _imageMetadata?: Maybe<_ImageMetadata>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IImageItem_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IImageItem_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IItem = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IItem_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IItem_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IMedia = {
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IMedia_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IMedia_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IPage = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IPage_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IPage_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _ISection = {
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
  composition?: Maybe<CompositionStructureNode>;
};


export type _ISection_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _ISection_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _IVideo = {
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _IVideo_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _IVideo_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _Image = IData & _IAssetItem & _IContent & _IImage & _IImageItem & _IItem & _IMedia & {
  __typename?: '_Image';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _imageMetadata?: Maybe<_ImageMetadata>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Image_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Image_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _ImageAutocomplete = {
  __typename?: '_ImageAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type _ImageFacet = {
  __typename?: '_ImageFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _imageMetadata?: Maybe<_ImageMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _ImageItem = IData & _IAssetItem & _IImageItem & _IItem & {
  __typename?: '_ImageItem';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _imageMetadata?: Maybe<_ImageMetadata>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _ImageItem_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _ImageItem_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _ImageItemAutocomplete = {
  __typename?: '_ImageItemAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
};

export type _ImageItemFacet = {
  __typename?: '_ImageItemFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _imageMetadata?: Maybe<_ImageMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
};

export type _ImageItemOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _imageMetadata?: InputMaybe<_ImageMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _ImageItemOutput = {
  __typename?: '_ImageItemOutput';
  autocomplete?: Maybe<_ImageItemAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_ImageItemFacet>;
  item?: Maybe<_IImageItem>;
  items?: Maybe<Array<Maybe<_IImageItem>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _ImageItemOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _ImageItemWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_ImageItemWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _imageMetadata?: InputMaybe<_ImageMetadataWhereInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_ImageItemWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_ImageItemWhereInput>>>;
};

export type _ImageMetadata = {
  __typename?: '_ImageMetadata';
  height?: Maybe<Scalars['Int']['output']>;
  width?: Maybe<Scalars['Int']['output']>;
};

export type _ImageMetadataFacet = {
  __typename?: '_ImageMetadataFacet';
  height?: Maybe<Array<Maybe<NumberFacet>>>;
  width?: Maybe<Array<Maybe<NumberFacet>>>;
};


export type _ImageMetadataFacetHeightArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
  ranges?: InputMaybe<Array<InputMaybe<RangeFacetsInput>>>;
};


export type _ImageMetadataFacetWidthArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
  ranges?: InputMaybe<Array<InputMaybe<RangeFacetsInput>>>;
};

export type _ImageMetadataOrderByInput = {
  height?: InputMaybe<OrderBy>;
  width?: InputMaybe<OrderBy>;
};

export type _ImageMetadataWhereInput = {
  height?: InputMaybe<IntFilterInput>;
  width?: InputMaybe<IntFilterInput>;
};

export type _ImageOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _imageMetadata?: InputMaybe<_ImageMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _ImageOutput = {
  __typename?: '_ImageOutput';
  autocomplete?: Maybe<_ImageAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_ImageFacet>;
  item?: Maybe<_IImage>;
  items?: Maybe<Array<Maybe<_IImage>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _ImageOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _ImageWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_ImageWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _imageMetadata?: InputMaybe<_ImageMetadataWhereInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_ImageWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_ImageWhereInput>>>;
};

export type _Item = IData & _IItem & {
  __typename?: '_Item';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Item_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Item_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _ItemAutocomplete = {
  __typename?: '_ItemAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
};

export type _ItemFacet = {
  __typename?: '_ItemFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
};

export type _ItemOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _ItemOutput = {
  __typename?: '_ItemOutput';
  autocomplete?: Maybe<_ItemAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_ItemFacet>;
  item?: Maybe<_IItem>;
  items?: Maybe<Array<Maybe<_IItem>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _ItemOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _ItemWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_ItemWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_ItemWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_ItemWhereInput>>>;
};

export type _Media = IData & _IAssetItem & _IContent & _IItem & _IMedia & {
  __typename?: '_Media';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Media_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Media_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _MediaAutocomplete = {
  __typename?: '_MediaAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type _MediaFacet = {
  __typename?: '_MediaFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _MediaOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _MediaOutput = {
  __typename?: '_MediaOutput';
  autocomplete?: Maybe<_MediaAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_MediaFacet>;
  item?: Maybe<_IMedia>;
  items?: Maybe<Array<Maybe<_IMedia>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _MediaOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _MediaWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_MediaWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_MediaWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_MediaWhereInput>>>;
};

export type _Metadata = {
  __typename?: '_Metadata';
  displayName?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  lastModified?: Maybe<Scalars['DateTime']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type _MetadataDisplayNameArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};

export type _MetadataAutocomplete = {
  __typename?: '_MetadataAutocomplete';
  key?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  type?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};


export type _MetadataAutocompleteKeyArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};


export type _MetadataAutocompleteTypeArgs = {
  limit?: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type _MetadataFacet = {
  __typename?: '_MetadataFacet';
  displayName?: Maybe<Array<Maybe<StringFacet>>>;
  key?: Maybe<Array<Maybe<StringFacet>>>;
  lastModified?: Maybe<Array<Maybe<DateFacet>>>;
  type?: Maybe<Array<Maybe<StringFacet>>>;
};


export type _MetadataFacetDisplayNameArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type _MetadataFacetKeyArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};


export type _MetadataFacetLastModifiedArgs = {
  unit?: InputMaybe<DateFacetUnit>;
  value?: InputMaybe<Scalars['Int']['input']>;
};


export type _MetadataFacetTypeArgs = {
  filters?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: Scalars['Int']['input'];
  orderBy?: InputMaybe<OrderBy>;
  orderType?: InputMaybe<OrderByFacetType>;
};

export type _MetadataOrderByInput = {
  displayName?: InputMaybe<OrderBy>;
  key?: InputMaybe<OrderBy>;
  lastModified?: InputMaybe<OrderBy>;
  type?: InputMaybe<OrderBy>;
};

export type _MetadataWhereInput = {
  displayName?: InputMaybe<SearchableStringFilterInput>;
  key?: InputMaybe<StringFilterInput>;
  lastModified?: InputMaybe<DateFilterInput>;
  type?: InputMaybe<StringFilterInput>;
};

export type _Page = IData & _IContent & _IItem & _IPage & {
  __typename?: '_Page';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Page_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Page_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _PageAutocomplete = {
  __typename?: '_PageAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type _PageFacet = {
  __typename?: '_PageFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _PageOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _PageOutput = {
  __typename?: '_PageOutput';
  autocomplete?: Maybe<_PageAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_PageFacet>;
  item?: Maybe<_IPage>;
  items?: Maybe<Array<Maybe<_IPage>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _PageOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _PageWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_PageWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_PageWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_PageWhereInput>>>;
};

export type _Section = IData & _IComponent & _IContent & _IItem & _ISection & {
  __typename?: '_Section';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
  composition?: Maybe<CompositionStructureNode>;
};


export type _Section_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Section_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _SectionAutocomplete = {
  __typename?: '_SectionAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
  composition?: Maybe<CompositionStructureNodeAutocomplete>;
};

export type _SectionFacet = {
  __typename?: '_SectionFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
  composition?: Maybe<CompositionStructureNodeFacet>;
};

export type _SectionOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
  composition?: InputMaybe<CompositionStructureNodeOrderByInput>;
};

export type _SectionOutput = {
  __typename?: '_SectionOutput';
  autocomplete?: Maybe<_SectionAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_SectionFacet>;
  item?: Maybe<_ISection>;
  items?: Maybe<Array<Maybe<_ISection>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _SectionOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _SectionWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_SectionWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_SectionWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_SectionWhereInput>>>;
  composition?: InputMaybe<CompositionStructureNodeWhereInput>;
};

export type _Video = IData & _IAssetItem & _IContent & _IItem & _IMedia & _IVideo & {
  __typename?: '_Video';
  _assetMetadata?: Maybe<_AssetMetadata>;
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
};


export type _Video_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type _Video_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type _VideoAutocomplete = {
  __typename?: '_VideoAutocomplete';
  _assetMetadata?: Maybe<_AssetMetadataAutocomplete>;
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type _VideoFacet = {
  __typename?: '_VideoFacet';
  _assetMetadata?: Maybe<_AssetMetadataFacet>;
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type _VideoOrderByInput = {
  _assetMetadata?: InputMaybe<_AssetMetadataOrderByInput>;
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type _VideoOutput = {
  __typename?: '_VideoOutput';
  autocomplete?: Maybe<_VideoAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<_VideoFacet>;
  item?: Maybe<_IVideo>;
  items?: Maybe<Array<Maybe<_IVideo>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type _VideoOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type _VideoWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<_VideoWhereInput>>>;
  _assetMetadata?: InputMaybe<_AssetMetadataWhereInput>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<_VideoWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<_VideoWhereInput>>>;
};

export type Branch = IData & _IContent & _IItem & _IPage & {
  __typename?: 'branch';
  /** @deprecated Use `_link` field instead */
  _children?: Maybe<QueryRef>;
  _deleted?: Maybe<Scalars['Bool']['output']>;
  _fulltext?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  _id?: Maybe<Scalars['String']['output']>;
  _itemMetadata?: Maybe<_Metadata>;
  _json?: Maybe<Scalars['JSON']['output']>;
  _link?: Maybe<QueryRef>;
  _metadata?: Maybe<IContentMetadata>;
  _modified?: Maybe<Scalars['Date']['output']>;
  _score?: Maybe<Scalars['Float']['output']>;
  _track?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  coordinates?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  countryCode?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  street?: Maybe<Scalars['String']['output']>;
  zipCode?: Maybe<Scalars['String']['output']>;
};


export type Branch_FulltextArgs = {
  highlight?: InputMaybe<HighlightOptions>;
};


export type Branch_LinkArgs = {
  type?: InputMaybe<LinkTypes>;
};

export type BranchAutocomplete = {
  __typename?: 'branchAutocomplete';
  _itemMetadata?: Maybe<_MetadataAutocomplete>;
  _metadata?: Maybe<IContentMetadataAutocomplete>;
};

export type BranchFacet = {
  __typename?: 'branchFacet';
  _itemMetadata?: Maybe<_MetadataFacet>;
  _metadata?: Maybe<IContentMetadataFacet>;
};

export type BranchOrderByInput = {
  _itemMetadata?: InputMaybe<_MetadataOrderByInput>;
  _metadata?: InputMaybe<IContentMetadataOrderByInput>;
  _minimumScore?: InputMaybe<Scalars['Float']['input']>;
  _modified?: InputMaybe<OrderBy>;
  _ranking?: InputMaybe<Ranking>;
  /** The value needs to be a positive value, but cannot exceed the maximum value of an integer. In case it is exceeded, the maximum of an integer is used. In case of a negative value, semantic search will be disabled. */
  _semanticWeight?: InputMaybe<Scalars['Float']['input']>;
};

export type BranchOutput = {
  __typename?: 'branchOutput';
  autocomplete?: Maybe<BranchAutocomplete>;
  cursor?: Maybe<Scalars['String']['output']>;
  facets?: Maybe<BranchFacet>;
  item?: Maybe<Branch>;
  items?: Maybe<Array<Maybe<Branch>>>;
  total?: Maybe<Scalars['Int']['output']>;
};


export type BranchOutputTotalArgs = {
  all?: InputMaybe<Scalars['Boolean']['input']>;
};

export type BranchWhereInput = {
  _and?: InputMaybe<Array<InputMaybe<BranchWhereInput>>>;
  _fulltext?: InputMaybe<SearchableStringFilterInput>;
  _itemMetadata?: InputMaybe<_MetadataWhereInput>;
  _metadata?: InputMaybe<IContentMetadataWhereInput>;
  _modified?: InputMaybe<DateFilterInput>;
  _not?: InputMaybe<Array<InputMaybe<BranchWhereInput>>>;
  _or?: InputMaybe<Array<InputMaybe<BranchWhereInput>>>;
};

export enum System_Locales {
  All = 'ALL',
  Neutral = 'NEUTRAL'
}

export type UsePinnedInput = {
  collectionId?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  phrase?: InputMaybe<Scalars['String']['input']>;
};

export type ContentUrlFragment = { __typename?: 'ContentUrl', default?: string | null };

export type LinkDataFragment = { __typename?: 'Link', title?: string | null, text?: string | null, target?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null };

export type ButtonFragment = { __typename?: 'Button', Text?: string | null, Link?: (
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null };

export type ImageComponentFragment = { __typename?: 'Image', AltText?: string | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null };

export type TextFragment = { __typename?: 'Text', Content?: string | null };

export type ParagraphFragment = { __typename?: 'Paragraph', Body?: { __typename?: 'SearchableRichText', html?: string | null } | null };

export type DividerFragment = { __typename?: 'Divider', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null }
   | null };

export type TestimonialFragment = { __typename?: 'Testimonial', Author?: string | null, AuthorTitle?: string | null, Quote?: { __typename?: 'SearchableRichText', html?: string | null } | null, AuthorImage?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null };

export type StatsFragment = { __typename?: 'Stats', Heading?: string | null, Stat1Value?: string | null, Stat1Label?: string | null, Stat2Value?: string | null, Stat2Label?: string | null, Stat3Value?: string | null, Stat3Label?: string | null, Stat4Value?: string | null, Stat4Label?: string | null, Stat5Value?: string | null, Stat5Label?: string | null, Stat6Value?: string | null, Stat6Label?: string | null };

export type ButtonGroupFragment = { __typename?: 'ButtonGroup', Button1?: (
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null, Button2?: (
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null };

export type CardFragment = { __typename?: 'Card', Heading?: string | null, SubHeading?: string | null, DisplayAs?: string | null, ExternalImageUrl?: string | null, Body?: { __typename?: 'RichText', html?: string | null } | null, Asset?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null, Links?: Array<(
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null> | null };

export type HeroFragment = { __typename?: 'Hero', Heading?: string | null, SubHeading?: string | null, Body?: { __typename?: 'RichText', html?: string | null } | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null, Video?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null, Links?: Array<(
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null> | null };

export type GridFragment = { __typename?: 'Grid', Heading?: string | null, Columns?: number | null };

export type CallToActionFragment = { __typename?: 'CallToAction', Heading?: string | null, SubHeading?: string | null, Body?: { __typename?: 'RichText', html?: string | null } | null, Links?: Array<(
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null> | null };

export type CarouselFragment = { __typename?: 'Carousel', Heading?: string | null };

export type CollapseFragment = { __typename?: 'Collapse', Heading?: string | null, Item1Title?: string | null, Item2Title?: string | null, Item3Title?: string | null, Item4Title?: string | null, Item5Title?: string | null, Item6Title?: string | null, Item7Title?: string | null, Item8Title?: string | null, Item1Body?: { __typename?: 'RichText', html?: string | null } | null, Item2Body?: { __typename?: 'RichText', html?: string | null } | null, Item3Body?: { __typename?: 'RichText', html?: string | null } | null, Item4Body?: { __typename?: 'RichText', html?: string | null } | null, Item5Body?: { __typename?: 'RichText', html?: string | null } | null, Item6Body?: { __typename?: 'RichText', html?: string | null } | null, Item7Body?: { __typename?: 'RichText', html?: string | null } | null, Item8Body?: { __typename?: 'RichText', html?: string | null } | null };

export type HtmlBlockFragment = { __typename?: 'HtmlBlock', Name?: string | null, CssStyles?: string | null, HtmlContent?: { __typename?: 'RichText', html?: string | null } | null };

export type ImageBannerFragment = { __typename?: 'ImageBanner', Heading?: string | null, SubHeading?: string | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null, Links?: Array<(
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null> | null };

export type TrustSectionFragment = { __typename?: 'TrustSection', SectionLabel?: string | null, Heading?: string | null, Stat1Value?: string | null, Stat1Label?: string | null, Stat2Value?: string | null, Stat2Label?: string | null, Stat3Value?: string | null, Stat3Label?: string | null, Stat4Value?: string | null, Stat4Label?: string | null, Body?: { __typename?: 'RichText', html?: string | null } | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null, Links?: Array<(
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null> | null };

export type ComparisonTableFragment = { __typename?: 'ComparisonTable', Heading?: string | null, SubHeading?: string | null, Column1Title?: string | null, Column2Title?: string | null, Column3Title?: string | null, Column4Title?: string | null, Row1Feature?: string | null, Row1Values?: string | null, Row2Feature?: string | null, Row2Values?: string | null, Row3Feature?: string | null, Row3Values?: string | null, Row4Feature?: string | null, Row4Values?: string | null, Row5Feature?: string | null, Row5Values?: string | null, Row6Feature?: string | null, Row6Values?: string | null };

export type ArticleFilterFragment = { __typename?: 'ArticleFilter', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null }
   | null };

export type WealthServiceCardFragment = { __typename?: 'WealthServiceCard', Heading?: string | null, Description?: string | null, Features?: { __typename?: 'RichText', html?: string | null } | null };

export type ApproachStepFragment = { __typename?: 'ApproachStep', StepNumber?: string | null, Heading?: string | null, Description?: string | null };

export type TeamMemberFragment = { __typename?: 'TeamMember', Name?: string | null, Title?: string | null, Bio?: string | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null };

export type ArticleHeroFragment = { __typename?: 'ArticleHero', Heading?: string | null, Category?: string | null, PublishDate?: string | null, ReadTime?: string | null, AuthorName?: string | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null };

export type ArticleBodyFragment = { __typename?: 'ArticleBody', ArticleContent?: { __typename?: 'RichText', html?: string | null } | null, BackLink?: (
    { __typename?: 'Link' }
    & LinkDataFragment
  ) | null };

export type ArticleAuthorFragment = { __typename?: 'ArticleAuthor', Name?: string | null, Initials?: string | null, Title?: string | null, Bio?: string | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null };

export type StorySectionFragment = { __typename?: 'StorySection', Heading?: string | null, Body?: { __typename?: 'RichText', html?: string | null } | null, Image?: { __typename?: 'ContentReference', url?: (
      { __typename?: 'ContentUrl' }
      & ContentUrlFragment
    ) | null } | null };

export type ValuesSectionFragment = { __typename?: 'ValuesSection', SectionLabel?: string | null, Heading?: string | null, Description?: string | null, Value1Letter?: string | null, Value1Title?: string | null, Value1Description?: string | null, Value2Letter?: string | null, Value2Title?: string | null, Value2Description?: string | null, Value3Letter?: string | null, Value3Title?: string | null, Value3Description?: string | null, Value4Letter?: string | null, Value4Title?: string | null, Value4Description?: string | null, Value5Letter?: string | null, Value5Title?: string | null, Value5Description?: string | null, Value6Letter?: string | null, Value6Title?: string | null, Value6Description?: string | null };

export type TimelineSectionFragment = { __typename?: 'TimelineSection', SectionLabel?: string | null, Heading?: string | null, Description?: string | null, Milestone1Year?: string | null, Milestone1Title?: string | null, Milestone1Description?: string | null, Milestone2Year?: string | null, Milestone2Title?: string | null, Milestone2Description?: string | null, Milestone3Year?: string | null, Milestone3Title?: string | null, Milestone3Description?: string | null, Milestone4Year?: string | null, Milestone4Title?: string | null, Milestone4Description?: string | null, Milestone5Year?: string | null, Milestone5Title?: string | null, Milestone5Description?: string | null, Milestone6Year?: string | null, Milestone6Title?: string | null, Milestone6Description?: string | null };

export type AllComponentsExceptGrid_ApproachStep_Fragment = (
  { __typename?: 'ApproachStep', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ApproachStepFragment
);

export type AllComponentsExceptGrid_ArticleAuthor_Fragment = (
  { __typename?: 'ArticleAuthor', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ArticleAuthorFragment
);

export type AllComponentsExceptGrid_ArticleBody_Fragment = (
  { __typename?: 'ArticleBody', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ArticleBodyFragment
);

export type AllComponentsExceptGrid_ArticleFilter_Fragment = (
  { __typename?: 'ArticleFilter', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ArticleFilterFragment
);

export type AllComponentsExceptGrid_ArticleHero_Fragment = (
  { __typename?: 'ArticleHero', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ArticleHeroFragment
);

export type AllComponentsExceptGrid_BlankExperience_Fragment = { __typename?: 'BlankExperience', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_BlankSection_Fragment = { __typename?: 'BlankSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_BranchList_Fragment = { __typename?: 'BranchList', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_Button_Fragment = (
  { __typename?: 'Button', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ButtonFragment
);

export type AllComponentsExceptGrid_ButtonGroup_Fragment = (
  { __typename?: 'ButtonGroup', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ButtonGroupFragment
);

export type AllComponentsExceptGrid_CallToAction_Fragment = (
  { __typename?: 'CallToAction', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CallToActionFragment
);

export type AllComponentsExceptGrid_Card_Fragment = (
  { __typename?: 'Card', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CardFragment
);

export type AllComponentsExceptGrid_Carousel_Fragment = (
  { __typename?: 'Carousel', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CarouselFragment
);

export type AllComponentsExceptGrid_Collapse_Fragment = (
  { __typename?: 'Collapse', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CollapseFragment
);

export type AllComponentsExceptGrid_CollapseItem_Fragment = { __typename?: 'CollapseItem', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_ComparisonTable_Fragment = (
  { __typename?: 'ComparisonTable', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ComparisonTableFragment
);

export type AllComponentsExceptGrid_Divider_Fragment = (
  { __typename?: 'Divider', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & DividerFragment
);

export type AllComponentsExceptGrid_GenericMedia_Fragment = { __typename?: 'GenericMedia', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_Grid_Fragment = { __typename?: 'Grid', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_Hero_Fragment = (
  { __typename?: 'Hero', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & HeroFragment
);

export type AllComponentsExceptGrid_HtmlBlock_Fragment = (
  { __typename?: 'HtmlBlock', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & HtmlBlockFragment
);

export type AllComponentsExceptGrid_Image_Fragment = (
  { __typename?: 'Image', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ImageComponentFragment
);

export type AllComponentsExceptGrid_ImageBanner_Fragment = (
  { __typename?: 'ImageBanner', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ImageBannerFragment
);

export type AllComponentsExceptGrid_ImageMedia_Fragment = { __typename?: 'ImageMedia', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_PageAdminSettings_Fragment = { __typename?: 'PageAdminSettings', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_Paragraph_Fragment = (
  { __typename?: 'Paragraph', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ParagraphFragment
);

export type AllComponentsExceptGrid_SiteSettings_Fragment = { __typename?: 'SiteSettings', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_StatItem_Fragment = { __typename?: 'StatItem', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_Stats_Fragment = (
  { __typename?: 'Stats', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & StatsFragment
);

export type AllComponentsExceptGrid_StorySection_Fragment = (
  { __typename?: 'StorySection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & StorySectionFragment
);

export type AllComponentsExceptGrid_SysContentFolder_Fragment = { __typename?: 'SysContentFolder', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_TeamMember_Fragment = (
  { __typename?: 'TeamMember', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TeamMemberFragment
);

export type AllComponentsExceptGrid_Testimonial_Fragment = (
  { __typename?: 'Testimonial', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TestimonialFragment
);

export type AllComponentsExceptGrid_Text_Fragment = (
  { __typename?: 'Text', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TextFragment
);

export type AllComponentsExceptGrid_TimelineSection_Fragment = (
  { __typename?: 'TimelineSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TimelineSectionFragment
);

export type AllComponentsExceptGrid_TrustSection_Fragment = (
  { __typename?: 'TrustSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TrustSectionFragment
);

export type AllComponentsExceptGrid_ValuesSection_Fragment = (
  { __typename?: 'ValuesSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ValuesSectionFragment
);

export type AllComponentsExceptGrid_VideoMedia_Fragment = { __typename?: 'VideoMedia', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_WealthServiceCard_Fragment = (
  { __typename?: 'WealthServiceCard', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & WealthServiceCardFragment
);

export type AllComponentsExceptGrid__Component_Fragment = { __typename?: '_Component', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Content_Fragment = { __typename?: '_Content', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Experience_Fragment = { __typename?: '_Experience', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Folder_Fragment = { __typename?: '_Folder', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Image_Fragment = { __typename?: '_Image', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Media_Fragment = { __typename?: '_Media', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Page_Fragment = { __typename?: '_Page', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Section_Fragment = { __typename?: '_Section', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid__Video_Fragment = { __typename?: '_Video', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGrid_Branch_Fragment = { __typename?: 'branch', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type AllComponentsExceptGridFragment =
  | AllComponentsExceptGrid_ApproachStep_Fragment
  | AllComponentsExceptGrid_ArticleAuthor_Fragment
  | AllComponentsExceptGrid_ArticleBody_Fragment
  | AllComponentsExceptGrid_ArticleFilter_Fragment
  | AllComponentsExceptGrid_ArticleHero_Fragment
  | AllComponentsExceptGrid_BlankExperience_Fragment
  | AllComponentsExceptGrid_BlankSection_Fragment
  | AllComponentsExceptGrid_BranchList_Fragment
  | AllComponentsExceptGrid_Button_Fragment
  | AllComponentsExceptGrid_ButtonGroup_Fragment
  | AllComponentsExceptGrid_CallToAction_Fragment
  | AllComponentsExceptGrid_Card_Fragment
  | AllComponentsExceptGrid_Carousel_Fragment
  | AllComponentsExceptGrid_Collapse_Fragment
  | AllComponentsExceptGrid_CollapseItem_Fragment
  | AllComponentsExceptGrid_ComparisonTable_Fragment
  | AllComponentsExceptGrid_Divider_Fragment
  | AllComponentsExceptGrid_GenericMedia_Fragment
  | AllComponentsExceptGrid_Grid_Fragment
  | AllComponentsExceptGrid_Hero_Fragment
  | AllComponentsExceptGrid_HtmlBlock_Fragment
  | AllComponentsExceptGrid_Image_Fragment
  | AllComponentsExceptGrid_ImageBanner_Fragment
  | AllComponentsExceptGrid_ImageMedia_Fragment
  | AllComponentsExceptGrid_PageAdminSettings_Fragment
  | AllComponentsExceptGrid_Paragraph_Fragment
  | AllComponentsExceptGrid_SiteSettings_Fragment
  | AllComponentsExceptGrid_StatItem_Fragment
  | AllComponentsExceptGrid_Stats_Fragment
  | AllComponentsExceptGrid_StorySection_Fragment
  | AllComponentsExceptGrid_SysContentFolder_Fragment
  | AllComponentsExceptGrid_TeamMember_Fragment
  | AllComponentsExceptGrid_Testimonial_Fragment
  | AllComponentsExceptGrid_Text_Fragment
  | AllComponentsExceptGrid_TimelineSection_Fragment
  | AllComponentsExceptGrid_TrustSection_Fragment
  | AllComponentsExceptGrid_ValuesSection_Fragment
  | AllComponentsExceptGrid_VideoMedia_Fragment
  | AllComponentsExceptGrid_WealthServiceCard_Fragment
  | AllComponentsExceptGrid__Component_Fragment
  | AllComponentsExceptGrid__Content_Fragment
  | AllComponentsExceptGrid__Experience_Fragment
  | AllComponentsExceptGrid__Folder_Fragment
  | AllComponentsExceptGrid__Image_Fragment
  | AllComponentsExceptGrid__Media_Fragment
  | AllComponentsExceptGrid__Page_Fragment
  | AllComponentsExceptGrid__Section_Fragment
  | AllComponentsExceptGrid__Video_Fragment
  | AllComponentsExceptGrid_Branch_Fragment
;

export type GetExperienceQueryVariables = Exact<{
  key: Scalars['String']['input'];
  ver?: InputMaybe<Scalars['String']['input']>;
  loc?: InputMaybe<Array<InputMaybe<Locales>> | InputMaybe<Locales>>;
}>;


export type GetExperienceQuery = { __typename?: 'Query', _Experience?: { __typename?: '_ExperienceOutput', item?: Array<
      | { __typename?: 'BlankExperience', _metadata?:
          | { __typename?: 'ContentMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'InstanceMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'ItemMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'MediaMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
         | null, PageSettings?: { __typename?: 'PageAdminSettingsProperty', PageHeadScripts?: string | null, PageBodyScripts?: string | null } | null, composition?: { __typename?: 'CompositionStructureNode', grids?: Array<
            | (
              { __typename?: 'CompositionComponentNode' }
              & CompositionNodeFull_CompositionComponentNode_Fragment
            )
            | (
              { __typename?: 'CompositionNode' }
              & CompositionNodeFull_CompositionNode_Fragment
            )
            | (
              { __typename?: 'CompositionStructureNode' }
              & CompositionNodeFull_CompositionStructureNode_Fragment
            )
           | null> | null } | null }
      | { __typename?: '_Experience' }
     | null> | null } | null };

export type CompositionNodeFull_CompositionComponentNode_Fragment = { __typename?: 'CompositionComponentNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null };

export type CompositionNodeFull_CompositionNode_Fragment = { __typename?: 'CompositionNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null };

export type CompositionNodeFull_CompositionStructureNode_Fragment = { __typename?: 'CompositionStructureNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, nodes?: Array<
    | { __typename?: 'CompositionComponentNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
    | { __typename?: 'CompositionNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
    | { __typename?: 'CompositionStructureNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, nodes?: Array<
        | { __typename?: 'CompositionComponentNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, component?:
            | (
              { __typename?: 'ApproachStep' }
              & ElementData_ApproachStep_Fragment
            )
            | (
              { __typename?: 'ArticleAuthor' }
              & ElementData_ArticleAuthor_Fragment
            )
            | (
              { __typename?: 'ArticleBody' }
              & ElementData_ArticleBody_Fragment
            )
            | (
              { __typename?: 'ArticleFilter' }
              & ElementData_ArticleFilter_Fragment
            )
            | (
              { __typename?: 'ArticleHero' }
              & ElementData_ArticleHero_Fragment
            )
            | (
              { __typename?: 'BlankSection' }
              & ElementData_BlankSection_Fragment
            )
            | (
              { __typename?: 'Button' }
              & ElementData_Button_Fragment
            )
            | (
              { __typename?: 'ButtonGroup' }
              & ElementData_ButtonGroup_Fragment
            )
            | (
              { __typename?: 'CallToAction' }
              & ElementData_CallToAction_Fragment
            )
            | (
              { __typename?: 'Card' }
              & ElementData_Card_Fragment
            )
            | (
              { __typename?: 'Carousel' }
              & ElementData_Carousel_Fragment
            )
            | (
              { __typename?: 'Collapse' }
              & ElementData_Collapse_Fragment
            )
            | (
              { __typename?: 'CollapseItem' }
              & ElementData_CollapseItem_Fragment
            )
            | (
              { __typename?: 'ComparisonTable' }
              & ElementData_ComparisonTable_Fragment
            )
            | (
              { __typename?: 'Divider' }
              & ElementData_Divider_Fragment
            )
            | (
              { __typename?: 'Grid' }
              & ElementData_Grid_Fragment
            )
            | (
              { __typename?: 'Hero' }
              & ElementData_Hero_Fragment
            )
            | (
              { __typename?: 'HtmlBlock' }
              & ElementData_HtmlBlock_Fragment
            )
            | (
              { __typename?: 'Image' }
              & ElementData_Image_Fragment
            )
            | (
              { __typename?: 'ImageBanner' }
              & ElementData_ImageBanner_Fragment
            )
            | (
              { __typename?: 'PageAdminSettings' }
              & ElementData_PageAdminSettings_Fragment
            )
            | (
              { __typename?: 'Paragraph' }
              & ElementData_Paragraph_Fragment
            )
            | (
              { __typename?: 'SiteSettings' }
              & ElementData_SiteSettings_Fragment
            )
            | (
              { __typename?: 'StatItem' }
              & ElementData_StatItem_Fragment
            )
            | (
              { __typename?: 'Stats' }
              & ElementData_Stats_Fragment
            )
            | (
              { __typename?: 'StorySection' }
              & ElementData_StorySection_Fragment
            )
            | (
              { __typename?: 'TeamMember' }
              & ElementData_TeamMember_Fragment
            )
            | (
              { __typename?: 'Testimonial' }
              & ElementData_Testimonial_Fragment
            )
            | (
              { __typename?: 'Text' }
              & ElementData_Text_Fragment
            )
            | (
              { __typename?: 'TimelineSection' }
              & ElementData_TimelineSection_Fragment
            )
            | (
              { __typename?: 'TrustSection' }
              & ElementData_TrustSection_Fragment
            )
            | (
              { __typename?: 'ValuesSection' }
              & ElementData_ValuesSection_Fragment
            )
            | (
              { __typename?: 'WealthServiceCard' }
              & ElementData_WealthServiceCard_Fragment
            )
            | (
              { __typename?: '_Component' }
              & ElementData__Component_Fragment
            )
            | (
              { __typename?: '_Section' }
              & ElementData__Section_Fragment
            )
           | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
        | { __typename?: 'CompositionNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
        | { __typename?: 'CompositionStructureNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, nodes?: Array<
            | { __typename?: 'CompositionComponentNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, component?:
                | (
                  { __typename?: 'ApproachStep' }
                  & ElementData_ApproachStep_Fragment
                )
                | (
                  { __typename?: 'ArticleAuthor' }
                  & ElementData_ArticleAuthor_Fragment
                )
                | (
                  { __typename?: 'ArticleBody' }
                  & ElementData_ArticleBody_Fragment
                )
                | (
                  { __typename?: 'ArticleFilter' }
                  & ElementData_ArticleFilter_Fragment
                )
                | (
                  { __typename?: 'ArticleHero' }
                  & ElementData_ArticleHero_Fragment
                )
                | (
                  { __typename?: 'BlankSection' }
                  & ElementData_BlankSection_Fragment
                )
                | (
                  { __typename?: 'Button' }
                  & ElementData_Button_Fragment
                )
                | (
                  { __typename?: 'ButtonGroup' }
                  & ElementData_ButtonGroup_Fragment
                )
                | (
                  { __typename?: 'CallToAction' }
                  & ElementData_CallToAction_Fragment
                )
                | (
                  { __typename?: 'Card' }
                  & ElementData_Card_Fragment
                )
                | (
                  { __typename?: 'Carousel' }
                  & ElementData_Carousel_Fragment
                )
                | (
                  { __typename?: 'Collapse' }
                  & ElementData_Collapse_Fragment
                )
                | (
                  { __typename?: 'CollapseItem' }
                  & ElementData_CollapseItem_Fragment
                )
                | (
                  { __typename?: 'ComparisonTable' }
                  & ElementData_ComparisonTable_Fragment
                )
                | (
                  { __typename?: 'Divider' }
                  & ElementData_Divider_Fragment
                )
                | (
                  { __typename?: 'Grid' }
                  & ElementData_Grid_Fragment
                )
                | (
                  { __typename?: 'Hero' }
                  & ElementData_Hero_Fragment
                )
                | (
                  { __typename?: 'HtmlBlock' }
                  & ElementData_HtmlBlock_Fragment
                )
                | (
                  { __typename?: 'Image' }
                  & ElementData_Image_Fragment
                )
                | (
                  { __typename?: 'ImageBanner' }
                  & ElementData_ImageBanner_Fragment
                )
                | (
                  { __typename?: 'PageAdminSettings' }
                  & ElementData_PageAdminSettings_Fragment
                )
                | (
                  { __typename?: 'Paragraph' }
                  & ElementData_Paragraph_Fragment
                )
                | (
                  { __typename?: 'SiteSettings' }
                  & ElementData_SiteSettings_Fragment
                )
                | (
                  { __typename?: 'StatItem' }
                  & ElementData_StatItem_Fragment
                )
                | (
                  { __typename?: 'Stats' }
                  & ElementData_Stats_Fragment
                )
                | (
                  { __typename?: 'StorySection' }
                  & ElementData_StorySection_Fragment
                )
                | (
                  { __typename?: 'TeamMember' }
                  & ElementData_TeamMember_Fragment
                )
                | (
                  { __typename?: 'Testimonial' }
                  & ElementData_Testimonial_Fragment
                )
                | (
                  { __typename?: 'Text' }
                  & ElementData_Text_Fragment
                )
                | (
                  { __typename?: 'TimelineSection' }
                  & ElementData_TimelineSection_Fragment
                )
                | (
                  { __typename?: 'TrustSection' }
                  & ElementData_TrustSection_Fragment
                )
                | (
                  { __typename?: 'ValuesSection' }
                  & ElementData_ValuesSection_Fragment
                )
                | (
                  { __typename?: 'WealthServiceCard' }
                  & ElementData_WealthServiceCard_Fragment
                )
                | (
                  { __typename?: '_Component' }
                  & ElementData__Component_Fragment
                )
                | (
                  { __typename?: '_Section' }
                  & ElementData__Section_Fragment
                )
               | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
            | { __typename?: 'CompositionNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
            | { __typename?: 'CompositionStructureNode', key?: string | null, displayName?: string | null, displayTemplateKey?: string | null, nodeType?: string | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
           | null> | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
       | null> | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null }
   | null> | null, displaySettings?: Array<{ __typename?: 'CompositionDisplaySetting', key?: string | null, value?: string | null } | null> | null };

export type CompositionNodeFullFragment =
  | CompositionNodeFull_CompositionComponentNode_Fragment
  | CompositionNodeFull_CompositionNode_Fragment
  | CompositionNodeFull_CompositionStructureNode_Fragment
;

export type ElementData_ApproachStep_Fragment = (
  { __typename?: 'ApproachStep', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ApproachStepFragment
);

export type ElementData_ArticleAuthor_Fragment = (
  { __typename?: 'ArticleAuthor', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ArticleAuthorFragment
);

export type ElementData_ArticleBody_Fragment = (
  { __typename?: 'ArticleBody', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ArticleBodyFragment
);

export type ElementData_ArticleFilter_Fragment = { __typename?: 'ArticleFilter', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_ArticleHero_Fragment = (
  { __typename?: 'ArticleHero', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ArticleHeroFragment
);

export type ElementData_BlankExperience_Fragment = { __typename?: 'BlankExperience', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_BlankSection_Fragment = { __typename?: 'BlankSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_BranchList_Fragment = { __typename?: 'BranchList', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_Button_Fragment = (
  { __typename?: 'Button', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ButtonFragment
);

export type ElementData_ButtonGroup_Fragment = (
  { __typename?: 'ButtonGroup', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ButtonGroupFragment
);

export type ElementData_CallToAction_Fragment = (
  { __typename?: 'CallToAction', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CallToActionFragment
);

export type ElementData_Card_Fragment = (
  { __typename?: 'Card', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CardFragment
);

export type ElementData_Carousel_Fragment = (
  { __typename?: 'Carousel', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CarouselFragment
);

export type ElementData_Collapse_Fragment = (
  { __typename?: 'Collapse', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & CollapseFragment
);

export type ElementData_CollapseItem_Fragment = { __typename?: 'CollapseItem', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_ComparisonTable_Fragment = (
  { __typename?: 'ComparisonTable', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ComparisonTableFragment
);

export type ElementData_Divider_Fragment = (
  { __typename?: 'Divider', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & DividerFragment
);

export type ElementData_GenericMedia_Fragment = { __typename?: 'GenericMedia', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_Grid_Fragment = (
  { __typename?: 'Grid', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & GridFragment
);

export type ElementData_Hero_Fragment = (
  { __typename?: 'Hero', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & HeroFragment
);

export type ElementData_HtmlBlock_Fragment = (
  { __typename?: 'HtmlBlock', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & HtmlBlockFragment
);

export type ElementData_Image_Fragment = (
  { __typename?: 'Image', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ImageComponentFragment
);

export type ElementData_ImageBanner_Fragment = (
  { __typename?: 'ImageBanner', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ImageBannerFragment
);

export type ElementData_ImageMedia_Fragment = { __typename?: 'ImageMedia', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_PageAdminSettings_Fragment = { __typename?: 'PageAdminSettings', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_Paragraph_Fragment = (
  { __typename?: 'Paragraph', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & ParagraphFragment
);

export type ElementData_SiteSettings_Fragment = { __typename?: 'SiteSettings', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_StatItem_Fragment = { __typename?: 'StatItem', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_Stats_Fragment = (
  { __typename?: 'Stats', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & StatsFragment
);

export type ElementData_StorySection_Fragment = { __typename?: 'StorySection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_SysContentFolder_Fragment = { __typename?: 'SysContentFolder', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_TeamMember_Fragment = (
  { __typename?: 'TeamMember', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TeamMemberFragment
);

export type ElementData_Testimonial_Fragment = (
  { __typename?: 'Testimonial', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TestimonialFragment
);

export type ElementData_Text_Fragment = (
  { __typename?: 'Text', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TextFragment
);

export type ElementData_TimelineSection_Fragment = { __typename?: 'TimelineSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_TrustSection_Fragment = (
  { __typename?: 'TrustSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & TrustSectionFragment
);

export type ElementData_ValuesSection_Fragment = { __typename?: 'ValuesSection', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_VideoMedia_Fragment = { __typename?: 'VideoMedia', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_WealthServiceCard_Fragment = (
  { __typename?: 'WealthServiceCard', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null }
  & WealthServiceCardFragment
);

export type ElementData__Component_Fragment = { __typename?: '_Component', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Content_Fragment = { __typename?: '_Content', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Experience_Fragment = { __typename?: '_Experience', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Folder_Fragment = { __typename?: '_Folder', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Image_Fragment = { __typename?: '_Image', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Media_Fragment = { __typename?: '_Media', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Page_Fragment = { __typename?: '_Page', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Section_Fragment = { __typename?: '_Section', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData__Video_Fragment = { __typename?: '_Video', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementData_Branch_Fragment = { __typename?: 'branch', _metadata?:
    | { __typename?: 'ContentMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'InstanceMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'ItemMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
    | { __typename?: 'MediaMetadata', key?: string | null, types?: Array<string | null> | null, displayName?: string | null }
   | null };

export type ElementDataFragment =
  | ElementData_ApproachStep_Fragment
  | ElementData_ArticleAuthor_Fragment
  | ElementData_ArticleBody_Fragment
  | ElementData_ArticleFilter_Fragment
  | ElementData_ArticleHero_Fragment
  | ElementData_BlankExperience_Fragment
  | ElementData_BlankSection_Fragment
  | ElementData_BranchList_Fragment
  | ElementData_Button_Fragment
  | ElementData_ButtonGroup_Fragment
  | ElementData_CallToAction_Fragment
  | ElementData_Card_Fragment
  | ElementData_Carousel_Fragment
  | ElementData_Collapse_Fragment
  | ElementData_CollapseItem_Fragment
  | ElementData_ComparisonTable_Fragment
  | ElementData_Divider_Fragment
  | ElementData_GenericMedia_Fragment
  | ElementData_Grid_Fragment
  | ElementData_Hero_Fragment
  | ElementData_HtmlBlock_Fragment
  | ElementData_Image_Fragment
  | ElementData_ImageBanner_Fragment
  | ElementData_ImageMedia_Fragment
  | ElementData_PageAdminSettings_Fragment
  | ElementData_Paragraph_Fragment
  | ElementData_SiteSettings_Fragment
  | ElementData_StatItem_Fragment
  | ElementData_Stats_Fragment
  | ElementData_StorySection_Fragment
  | ElementData_SysContentFolder_Fragment
  | ElementData_TeamMember_Fragment
  | ElementData_Testimonial_Fragment
  | ElementData_Text_Fragment
  | ElementData_TimelineSection_Fragment
  | ElementData_TrustSection_Fragment
  | ElementData_ValuesSection_Fragment
  | ElementData_VideoMedia_Fragment
  | ElementData_WealthServiceCard_Fragment
  | ElementData__Component_Fragment
  | ElementData__Content_Fragment
  | ElementData__Experience_Fragment
  | ElementData__Folder_Fragment
  | ElementData__Image_Fragment
  | ElementData__Media_Fragment
  | ElementData__Page_Fragment
  | ElementData__Section_Fragment
  | ElementData__Video_Fragment
  | ElementData_Branch_Fragment
;

export type GetExperienceByPathQueryVariables = Exact<{
  path: Scalars['String']['input'];
  loc?: InputMaybe<Array<InputMaybe<Locales>> | InputMaybe<Locales>>;
}>;


export type GetExperienceByPathQuery = { __typename?: 'Query', _Experience?: { __typename?: '_ExperienceOutput', items?: Array<
      | { __typename?: 'BlankExperience', _metadata?:
          | { __typename?: 'ContentMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'InstanceMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'ItemMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'MediaMetadata', key?: string | null, displayName?: string | null, types?: Array<string | null> | null, version?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
         | null, PageSettings?: { __typename?: 'PageAdminSettingsProperty', PageHeadScripts?: string | null, PageBodyScripts?: string | null } | null, composition?: { __typename?: 'CompositionStructureNode', grids?: Array<
            | (
              { __typename?: 'CompositionComponentNode' }
              & CompositionNodeFull_CompositionComponentNode_Fragment
            )
            | (
              { __typename?: 'CompositionNode' }
              & CompositionNodeFull_CompositionNode_Fragment
            )
            | (
              { __typename?: 'CompositionStructureNode' }
              & CompositionNodeFull_CompositionStructureNode_Fragment
            )
           | null> | null } | null }
      | { __typename?: '_Experience' }
     | null> | null } | null };

export type GetNavigationPagesQueryVariables = Exact<{
  loc?: InputMaybe<Array<InputMaybe<Locales>> | InputMaybe<Locales>>;
}>;


export type GetNavigationPagesQuery = { __typename?: 'Query', _Experience?: { __typename?: '_ExperienceOutput', items?: Array<
      | { __typename?: 'BlankExperience', _metadata?:
          | { __typename?: 'ContentMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'InstanceMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'ItemMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'MediaMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
         | null }
      | { __typename?: '_Experience', _metadata?:
          | { __typename?: 'ContentMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'InstanceMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'ItemMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
          | { __typename?: 'MediaMetadata', displayName?: string | null, sortOrder?: number | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null }
         | null }
     | null> | null } | null };

export type GetSiteSettingsQueryVariables = Exact<{
  loc?: InputMaybe<Array<InputMaybe<Locales>> | InputMaybe<Locales>>;
}>;


export type GetSiteSettingsQuery = { __typename?: 'Query', SiteSettings?: { __typename?: 'SiteSettingsOutput', items?: Array<{ __typename?: 'SiteSettings', OptimizelyWebProjectId?: string | null, OdpPublicKey?: string | null, GlobalHeadScripts?: string | null, GlobalBodyScripts?: string | null, HeaderNavigationLinks?: Array<{ __typename?: 'Link', text?: string | null, url?: { __typename?: 'ContentUrl', default?: string | null } | null } | null> | null } | null> | null } | null };

export const ContentUrlFragmentDoc = gql`
    fragment ContentUrl on ContentUrl {
  default
}
    `;
export const LinkDataFragmentDoc = gql`
    fragment LinkData on Link {
  title
  text
  target
  url {
    default
  }
}
    `;
export const HeroFragmentDoc = gql`
    fragment Hero on Hero {
  Heading
  SubHeading
  Body {
    html
  }
  Image {
    url {
      ...ContentUrl
    }
  }
  Video {
    url {
      ...ContentUrl
    }
  }
  Links {
    ...LinkData
  }
}
    `;
export const CardFragmentDoc = gql`
    fragment Card on Card {
  Heading
  SubHeading
  Body {
    html
  }
  DisplayAs
  Asset {
    url {
      ...ContentUrl
    }
  }
  ExternalImageUrl
  Links {
    ...LinkData
  }
}
    `;
export const CallToActionFragmentDoc = gql`
    fragment CallToAction on CallToAction {
  Heading
  SubHeading
  Body {
    html
  }
  Links {
    ...LinkData
  }
}
    `;
export const CarouselFragmentDoc = gql`
    fragment Carousel on Carousel {
  Heading
}
    `;
export const CollapseFragmentDoc = gql`
    fragment Collapse on Collapse {
  Heading
  Item1Title
  Item1Body {
    html
  }
  Item2Title
  Item2Body {
    html
  }
  Item3Title
  Item3Body {
    html
  }
  Item4Title
  Item4Body {
    html
  }
  Item5Title
  Item5Body {
    html
  }
  Item6Title
  Item6Body {
    html
  }
  Item7Title
  Item7Body {
    html
  }
  Item8Title
  Item8Body {
    html
  }
}
    `;
export const ButtonFragmentDoc = gql`
    fragment Button on Button {
  Text
  Link {
    ...LinkData
  }
}
    `;
export const ImageComponentFragmentDoc = gql`
    fragment ImageComponent on Image {
  AltText
  Image {
    url {
      ...ContentUrl
    }
  }
}
    `;
export const TextFragmentDoc = gql`
    fragment Text on Text {
  Content
}
    `;
export const ParagraphFragmentDoc = gql`
    fragment Paragraph on Paragraph {
  Body {
    html
  }
}
    `;
export const DividerFragmentDoc = gql`
    fragment Divider on Divider {
  _metadata {
    key
  }
}
    `;
export const TestimonialFragmentDoc = gql`
    fragment Testimonial on Testimonial {
  Quote {
    html
  }
  Author
  AuthorTitle
  AuthorImage {
    url {
      ...ContentUrl
    }
  }
}
    `;
export const StatsFragmentDoc = gql`
    fragment Stats on Stats {
  Heading
  Stat1Value
  Stat1Label
  Stat2Value
  Stat2Label
  Stat3Value
  Stat3Label
  Stat4Value
  Stat4Label
  Stat5Value
  Stat5Label
  Stat6Value
  Stat6Label
}
    `;
export const ButtonGroupFragmentDoc = gql`
    fragment ButtonGroup on ButtonGroup {
  Button1 {
    ...LinkData
  }
  Button2 {
    ...LinkData
  }
}
    `;
export const HtmlBlockFragmentDoc = gql`
    fragment HtmlBlock on HtmlBlock {
  Name
  HtmlContent {
    html
  }
  CssStyles
}
    `;
export const ImageBannerFragmentDoc = gql`
    fragment ImageBanner on ImageBanner {
  Heading
  SubHeading
  Image {
    url {
      ...ContentUrl
    }
  }
  Links {
    ...LinkData
  }
}
    `;
export const TrustSectionFragmentDoc = gql`
    fragment TrustSection on TrustSection {
  SectionLabel
  Heading
  Body {
    html
  }
  Image {
    url {
      ...ContentUrl
    }
  }
  Stat1Value
  Stat1Label
  Stat2Value
  Stat2Label
  Stat3Value
  Stat3Label
  Stat4Value
  Stat4Label
  Links {
    ...LinkData
  }
}
    `;
export const ComparisonTableFragmentDoc = gql`
    fragment ComparisonTable on ComparisonTable {
  Heading
  SubHeading
  Column1Title
  Column2Title
  Column3Title
  Column4Title
  Row1Feature
  Row1Values
  Row2Feature
  Row2Values
  Row3Feature
  Row3Values
  Row4Feature
  Row4Values
  Row5Feature
  Row5Values
  Row6Feature
  Row6Values
}
    `;
export const ArticleFilterFragmentDoc = gql`
    fragment ArticleFilter on ArticleFilter {
  _metadata {
    key
    types
  }
}
    `;
export const WealthServiceCardFragmentDoc = gql`
    fragment WealthServiceCard on WealthServiceCard {
  Heading
  Description
  Features {
    html
  }
}
    `;
export const ApproachStepFragmentDoc = gql`
    fragment ApproachStep on ApproachStep {
  StepNumber
  Heading
  Description
}
    `;
export const TeamMemberFragmentDoc = gql`
    fragment TeamMember on TeamMember {
  Name
  Title
  Bio
  Image {
    url {
      ...ContentUrl
    }
  }
}
    `;
export const ArticleHeroFragmentDoc = gql`
    fragment ArticleHero on ArticleHero {
  Heading
  Category
  PublishDate
  ReadTime
  AuthorName
  Image {
    url {
      ...ContentUrl
    }
  }
}
    `;
export const ArticleBodyFragmentDoc = gql`
    fragment ArticleBody on ArticleBody {
  ArticleContent: Content {
    html
  }
  BackLink {
    ...LinkData
  }
}
    `;
export const ArticleAuthorFragmentDoc = gql`
    fragment ArticleAuthor on ArticleAuthor {
  Name
  Initials
  Title
  Bio
  Image {
    url {
      ...ContentUrl
    }
  }
}
    `;
export const StorySectionFragmentDoc = gql`
    fragment StorySection on StorySection {
  Heading
  Body {
    html
  }
  Image {
    url {
      ...ContentUrl
    }
  }
}
    `;
export const ValuesSectionFragmentDoc = gql`
    fragment ValuesSection on ValuesSection {
  SectionLabel
  Heading
  Description
  Value1Letter
  Value1Title
  Value1Description
  Value2Letter
  Value2Title
  Value2Description
  Value3Letter
  Value3Title
  Value3Description
  Value4Letter
  Value4Title
  Value4Description
  Value5Letter
  Value5Title
  Value5Description
  Value6Letter
  Value6Title
  Value6Description
}
    `;
export const TimelineSectionFragmentDoc = gql`
    fragment TimelineSection on TimelineSection {
  SectionLabel
  Heading
  Description
  Milestone1Year
  Milestone1Title
  Milestone1Description
  Milestone2Year
  Milestone2Title
  Milestone2Description
  Milestone3Year
  Milestone3Title
  Milestone3Description
  Milestone4Year
  Milestone4Title
  Milestone4Description
  Milestone5Year
  Milestone5Title
  Milestone5Description
  Milestone6Year
  Milestone6Title
  Milestone6Description
}
    `;
export const AllComponentsExceptGridFragmentDoc = gql`
    fragment AllComponentsExceptGrid on _IContent {
  _metadata {
    key
    types
    displayName
  }
  ...Hero
  ...Card
  ...CallToAction
  ...Carousel
  ...Collapse
  ...Button
  ...ImageComponent
  ...Text
  ...Paragraph
  ...Divider
  ...Testimonial
  ...Stats
  ...ButtonGroup
  ...HtmlBlock
  ...ImageBanner
  ...TrustSection
  ...ComparisonTable
  ...ArticleFilter
  ...WealthServiceCard
  ...ApproachStep
  ...TeamMember
  ...ArticleHero
  ...ArticleBody
  ...ArticleAuthor
  ...StorySection
  ...ValuesSection
  ...TimelineSection
}
    `;
export const GridFragmentDoc = gql`
    fragment Grid on Grid {
  Heading
  Columns
}
    `;
export const ElementDataFragmentDoc = gql`
    fragment ElementData on _IContent {
  _metadata {
    key
    types
    displayName
  }
  ...Hero
  ...Card
  ...Grid
  ...CallToAction
  ...Carousel
  ...Collapse
  ...Button
  ...ImageComponent
  ...Text
  ...Paragraph
  ...Divider
  ...Testimonial
  ...Stats
  ...ButtonGroup
  ...HtmlBlock
  ...ImageBanner
  ...TrustSection
  ...ComparisonTable
  ...WealthServiceCard
  ...ApproachStep
  ...TeamMember
  ...ArticleHero
  ...ArticleBody
  ...ArticleAuthor
}
    `;
export const CompositionNodeFullFragmentDoc = gql`
    fragment CompositionNodeFull on ICompositionNode {
  key
  displayName
  displayTemplateKey
  nodeType
  displaySettings {
    key
    value
  }
  ... on ICompositionStructureNode {
    nodes {
      key
      displayName
      displayTemplateKey
      nodeType
      displaySettings {
        key
        value
      }
      ... on ICompositionStructureNode {
        nodes {
          key
          displayName
          displayTemplateKey
          nodeType
          displaySettings {
            key
            value
          }
          ... on ICompositionStructureNode {
            nodes {
              key
              displayName
              displayTemplateKey
              nodeType
              displaySettings {
                key
                value
              }
              ... on ICompositionComponentNode {
                component {
                  ...ElementData
                }
              }
            }
          }
          ... on ICompositionComponentNode {
            component {
              ...ElementData
            }
          }
        }
      }
    }
  }
}
    `;
export const GetExperienceDocument = gql`
    query GetExperience($key: String!, $ver: String, $loc: [Locales]) {
  _Experience(where: {_metadata: {key: {eq: $key}}}, locale: $loc) {
    item: items {
      ... on BlankExperience {
        _metadata {
          key
          displayName
          types
          version
          url {
            default
          }
        }
        PageSettings {
          PageHeadScripts
          PageBodyScripts
        }
        composition {
          grids: nodes {
            ...CompositionNodeFull
          }
        }
      }
    }
  }
}
    ${CompositionNodeFullFragmentDoc}
${ElementDataFragmentDoc}
${HeroFragmentDoc}
${ContentUrlFragmentDoc}
${LinkDataFragmentDoc}
${CardFragmentDoc}
${GridFragmentDoc}
${CallToActionFragmentDoc}
${CarouselFragmentDoc}
${CollapseFragmentDoc}
${ButtonFragmentDoc}
${ImageComponentFragmentDoc}
${TextFragmentDoc}
${ParagraphFragmentDoc}
${DividerFragmentDoc}
${TestimonialFragmentDoc}
${StatsFragmentDoc}
${ButtonGroupFragmentDoc}
${HtmlBlockFragmentDoc}
${ImageBannerFragmentDoc}
${TrustSectionFragmentDoc}
${ComparisonTableFragmentDoc}
${WealthServiceCardFragmentDoc}
${ApproachStepFragmentDoc}
${TeamMemberFragmentDoc}
${ArticleHeroFragmentDoc}
${ArticleBodyFragmentDoc}
${ArticleAuthorFragmentDoc}`;
export const GetExperienceByPathDocument = gql`
    query GetExperienceByPath($path: String!, $loc: [Locales]) {
  _Experience(where: {_metadata: {url: {default: {eq: $path}}}}, locale: $loc) {
    items {
      ... on BlankExperience {
        _metadata {
          key
          displayName
          types
          version
          url {
            default
          }
        }
        PageSettings {
          PageHeadScripts
          PageBodyScripts
        }
        composition {
          grids: nodes {
            ...CompositionNodeFull
          }
        }
      }
    }
  }
}
    ${CompositionNodeFullFragmentDoc}
${ElementDataFragmentDoc}
${HeroFragmentDoc}
${ContentUrlFragmentDoc}
${LinkDataFragmentDoc}
${CardFragmentDoc}
${GridFragmentDoc}
${CallToActionFragmentDoc}
${CarouselFragmentDoc}
${CollapseFragmentDoc}
${ButtonFragmentDoc}
${ImageComponentFragmentDoc}
${TextFragmentDoc}
${ParagraphFragmentDoc}
${DividerFragmentDoc}
${TestimonialFragmentDoc}
${StatsFragmentDoc}
${ButtonGroupFragmentDoc}
${HtmlBlockFragmentDoc}
${ImageBannerFragmentDoc}
${TrustSectionFragmentDoc}
${ComparisonTableFragmentDoc}
${WealthServiceCardFragmentDoc}
${ApproachStepFragmentDoc}
${TeamMemberFragmentDoc}
${ArticleHeroFragmentDoc}
${ArticleBodyFragmentDoc}
${ArticleAuthorFragmentDoc}`;
export const GetNavigationPagesDocument = gql`
    query GetNavigationPages($loc: [Locales]) {
  _Experience(
    where: {_metadata: {url: {default: {startsWith: "/"}}}}
    locale: $loc
    orderBy: {_metadata: {sortOrder: ASC}}
    limit: 20
  ) {
    items {
      _metadata {
        displayName
        sortOrder
        url {
          default
        }
      }
    }
  }
}
    `;
export const GetSiteSettingsDocument = gql`
    query GetSiteSettings($loc: [Locales]) {
  SiteSettings(locale: $loc, orderBy: {_metadata: {lastModified: DESC}}, limit: 1) {
    items {
      OptimizelyWebProjectId
      OdpPublicKey
      HeaderNavigationLinks {
        text
        url {
          default
        }
      }
      GlobalHeadScripts
      GlobalBodyScripts
    }
  }
}
    `;
export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    GetExperience(variables: GetExperienceQueryVariables, options?: C): Promise<GetExperienceQuery> {
      return requester<GetExperienceQuery, GetExperienceQueryVariables>(GetExperienceDocument, variables, options) as Promise<GetExperienceQuery>;
    },
    GetExperienceByPath(variables: GetExperienceByPathQueryVariables, options?: C): Promise<GetExperienceByPathQuery> {
      return requester<GetExperienceByPathQuery, GetExperienceByPathQueryVariables>(GetExperienceByPathDocument, variables, options) as Promise<GetExperienceByPathQuery>;
    },
    GetNavigationPages(variables?: GetNavigationPagesQueryVariables, options?: C): Promise<GetNavigationPagesQuery> {
      return requester<GetNavigationPagesQuery, GetNavigationPagesQueryVariables>(GetNavigationPagesDocument, variables, options) as Promise<GetNavigationPagesQuery>;
    },
    GetSiteSettings(variables?: GetSiteSettingsQueryVariables, options?: C): Promise<GetSiteSettingsQuery> {
      return requester<GetSiteSettingsQuery, GetSiteSettingsQueryVariables>(GetSiteSettingsDocument, variables, options) as Promise<GetSiteSettingsQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;