// 扩展Window接口，添加env属性
declare interface Window {
  env?: {
    API_HOST?: string;
  };
}