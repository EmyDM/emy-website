declare module "*.md?raw" {
  const markdown: string;
  export default markdown;
}

declare module "*.svg?inline" {
  const url: string;
  export default url;
}
