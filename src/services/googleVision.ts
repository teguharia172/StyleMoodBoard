import { ImageAnnotatorClient } from '@google-cloud/vision';

const client = new ImageAnnotatorClient();

export const analyzeImage = async (imagePath: string) => {
    const [result] = await client.labelDetection(imagePath);
    const labels = result.labelAnnotations;
    
    const [colorResult] = await client.imageProperties(imagePath);
    const colors = colorResult.imagePropertiesAnnotation.dominantColors.colors;

    return {
        labels: labels.map(label => label.description),
        colors: colors.map(color => ({
            red: color.color.red,
            green: color.color.green,
            blue: color.color.blue,
            score: color.score
        }))
    };
};