
export interface ContentOption {
    id: string;
    label: string;
    columnName: 'title' | 'coverImageId' | 'introduction' | 'toc' | 'mdBody' | 'afterEnd' | 'otherBooks';
    selected: boolean;
}
