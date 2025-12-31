



export interface MetaDataProps{
    title?:string;
    tittleTemplate?:string;
    description?:string;
    keywords?:string[];
    auhors?:Array<{name:string,url:string}>;
    creator?:string;
    publisher?:string;
    robots?:string;
    viewport?:string;
    themeColor?:string;
    manifest?:string;
}

export interface OpenGraphsProps{
    title?:string;
    description?:string;
    url?:string;
    siteName?:string;
    images?:Array<{
        url:string;
        width?:string;
        height?:string;
        alt?:string;
    }>;
    locale?:string;
    type?:'website'|'article'|'book'|'profile'|string;
    publisheTime?:string;
    authors?:string[];
}

export interface TwitterProps{
    card?:'summary'|'summary_large_image'|'app'|'player';
    title?:string;
      description?:string;
      images?:string[];
      creator?:string;
      site?:string;
}




export interface SeoProps extends MetaDataProps{
    openGraph?:OpenGraphsProps;
    twitter?:TwitterProps;
    canonical?:string;
    structuredData?:Record<string,any>
}