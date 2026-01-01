import { notFound } from 'next/navigation';
import { services } from "../json";
import ServiceTemplate from '@/app/-template/serviceTemplate';

// مدت زمان revalidate به ثانیه (۷ روز)
export const revalidate = 7 * 24 * 60 * 60; // 604800 ثانیه

interface PageProps {
  params: {
    uniqueId: string;
  };
}

// تابع کمکی برای بررسی معتبر بودن UUID
function isValidUUID(uuid: string): boolean {
  if (!uuid || uuid === 'undefined') return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

// تابع برای تولید پارامترهای استاتیک
export async function generateStaticParams() {
  try {
    // دریافت لیست سرویس‌های فعال برای تولید صفحات استاتیک
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/services/active/`,
      { 
        next: { revalidate: 3600 }
      }
    );
    
    if (!response.ok) {
      console.warn('خطا در دریافت لیست سرویس‌ها برای تولید صفحات استاتیک');
      // در صورت خطا، آرایه خالی برمی‌گردانیم
      return [];
    }
    
    const services = await response.json();
    
    // محدود کردن تعداد صفحات برای جلوگیری از build طولانی
    return services.slice(0, 100).map((service: any) => ({
      uniqueId: service.unique_id,
    }));
  } catch (error) {
    console.error('خطا در generateStaticParams:', error);
    // در صورت خطا، آرایه خالی برمی‌گردانیم
    return [];
  }
}

// تابع برای دریافت داده‌های هر سرویس
async function getServiceData(uniqueId: string) {
  // بررسی معتبر بودن UUID
  if (!isValidUUID(uniqueId)) {
    console.error('UUID نامعتبر:', uniqueId);
    return null;
  }

  try {
    console.log('📡 در حال دریافت داده از API...', uniqueId);
    
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/services/by-unique-id/${uniqueId}/`,
      { 
        next: { 
          revalidate: revalidate
        }
      }
    );
    
    console.log('📊 وضعیت پاسخ:', response.status, response.statusText);
    
    if (!response.ok) {
      // دریافت متن خطا از سرور
      let errorMessage = `خطا در دریافت داده‌ها: ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage += ` - ${JSON.stringify(errorData)}`;
      } catch (e) {
        const text = await response.text();
        errorMessage += ` - ${text}`;
      }
      
      console.error('❌ خطای کامل:', errorMessage);
      
      if (response.status === 404) {
        return null;
      }
      throw new Error(errorMessage);
    }
    
    const data = await response.json();
    console.log('✅ داده با موفقیت دریافت شد');
    return data;
  } catch (error: any) {
    console.error(`❌ خطا در دریافت داده برای ${uniqueId}:`, error);
    
    if (error.name === 'TimeoutError') {
      console.error('⏰ درخواست timeout خورد');
    }
    
    if (error.name === 'AbortError') {
      console.error('🚫 درخواست cancel شد');
    }
    
    return null;
  }
}

// متادیتا داینامیک برای SEO
export async function generateMetadata({ params }: PageProps) {
  // await کردن params
  const { uniqueId } = await params;
  
  try {
    const serviceData = await getServiceData(uniqueId);
    
    if (!serviceData) {
      return {
        title: 'سرویس یافت نشد',
        description: 'صفحه مورد نظر وجود ندارد',
      };
    }
    
    return {
      title: serviceData.name || 'سرویس',
      description: serviceData.short_description || 'توضیحات سرویس',
      openGraph: {
        title: serviceData.name || 'سرویس',
        description: serviceData.short_description || 'توضیحات سرویس',
        images: serviceData.image_main_url ? [serviceData.image_main_url] : [],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: serviceData.name || 'سرویس',
        description: serviceData.short_description || 'توضیحات سرویس',
        images: serviceData.image_main_url ? [serviceData.image_main_url] : [],
      },
    };
  } catch (error) {
    return {
      title: 'سرویس',
      description: 'صفحه سرویس',
    };
  }
}

// هندلینگ viewport
export async function generateViewport({ params }: PageProps) {
  // await کردن params
  const { uniqueId } = await params;
  return {
    width: 'device-width',
    initialScale: 1,
  };
}

export default async function ServicePage({ params }: PageProps) {
  // await کردن params
  const { uniqueId } = await params;
  const serviceData = await getServiceData(uniqueId);
  
  // اگر داده‌ای یافت نشد، صفحه 404 نمایش داده شود
  if (!serviceData) {
    notFound();
  }
  
  // اطلاعات دیباگ (فقط در محیط توسعه)
  if (process.env.NODE_ENV === 'development') {
    console.log('📦 اطلاعات صفحه:', {
      uniqueId,
      name: serviceData.name,
      generatedAt: new Date().toISOString(),
      revalidateIn: '۷ روز',
    });
  }
  
  // ترکیب داده‌های API با داده‌های استاتیک از فایل JSON
  const combinedData = {
    ...serviceData,
    WorkInstance: services[0]?.WorkInstance || [] // استفاده از WorkInstance از فایل json
  };
  
  return <ServiceTemplate {...combinedData} />;
}