import PortfolioTemplate from "../-template/portfolioTemplate";
import { services } from "./json";

export default  function page() {
 
  const combinedData = {WorkInstance: services[0]?.WorkInstance || [] // استفاده از WorkInstance از فایل json
  };
  return <PortfolioTemplate {...combinedData} />;
}