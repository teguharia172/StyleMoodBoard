export interface ImageAnalysisResult {
    colors: Color[];
    textures: Texture[];
    labels: string[];
}

export interface Color {
    hex: string;
    rgb: {
        r: number;
        g: number;
        b: number;
    };
    score: number;
}

export interface Texture {
    description: string;
    score: number;
}

export interface DesignPalette {
    primary: Color;
    secondary: Color;
    accent: Color;
}

export interface StyleRecommendation {
    palette: DesignPalette;
    suggestions: string[];
}