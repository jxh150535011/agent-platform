// 业务逻辑存储模块

// 业务逻辑接口
export interface BusinessLogic {
  id: string;
  name: string;
  description: string;
  logic: string;
  createdAt: string;
  updatedAt: string;
}

// 业务逻辑存储
class BusinessLogicStorage {
  private storageKey = 'agent-platform-business-logic';

  // 加载所有业务逻辑
  loadAll(): BusinessLogic[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load business logic:', error);
      return [];
    }
  }

  // 保存业务逻辑
  save(businessLogic: BusinessLogic): void {
    try {
      const allLogic = this.loadAll();
      const existingIndex = allLogic.findIndex(l => l.id === businessLogic.id);
      
      if (existingIndex >= 0) {
        // 更新现有业务逻辑
        allLogic[existingIndex] = {
          ...businessLogic,
          updatedAt: new Date().toISOString(),
        };
      } else {
        // 添加新业务逻辑
        allLogic.push({
          ...businessLogic,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
      
      localStorage.setItem(this.storageKey, JSON.stringify(allLogic));
    } catch (error) {
      console.error('Failed to save business logic:', error);
    }
  }

  // 删除业务逻辑
  delete(id: string): void {
    try {
      const allLogic = this.loadAll();
      const filtered = allLogic.filter(l => l.id !== id);
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete business logic:', error);
    }
  }

  // 加载单个业务逻辑
  loadById(id: string): BusinessLogic | undefined {
    try {
      const allLogic = this.loadAll();
      return allLogic.find(l => l.id === id);
    } catch (error) {
      console.error('Failed to load business logic by id:', error);
      return undefined;
    }
  }
}

// 导出单例实例
export const businessLogicStorage = new BusinessLogicStorage();

// 初始化默认业务逻辑
export const initializeDefaultBusinessLogic = () => {
  const existingLogic = businessLogicStorage.loadAll();
  
  // 如果没有业务逻辑，创建默认业务逻辑
  if (existingLogic.length === 0) {
    const now = new Date().toISOString();
    const defaultLogic: BusinessLogic = {
      id: 'default-organization',
      name: '组织结构',
      description: '系统的组织结构逻辑',
      logic: `{
  "organization": {
    "departments": [
      {
        "id": "1",
        "name": "技术部",
        "roles": ["前端开发", "后端开发", "测试工程师", "运维工程师"]
      },
      {
        "id": "2",
        "name": "产品部",
        "roles": ["产品经理", "UX设计师", "UI设计师"]
      },
      {
        "id": "3",
        "name": "运营部",
        "roles": ["内容运营", "用户运营", "活动运营"]
      }
    ]
  }
}`,
      createdAt: now,
      updatedAt: now,
    };
    
    businessLogicStorage.save(defaultLogic);
  }
};