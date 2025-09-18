import { show } from '../contexts/ToastContext';

type QualityParameter = {
  id: number;
  name: string;
  unit: string;
  minValue: number;
  maxValue: number;
  targetValue: number;
};

type QualityMeasurement = {
  id: number;
  batchId: number;
  parameterId: number;
  value: number;
  measuredAt: string;
  measuredBy: string;
  notes?: string;
};

class QualityControlService {
  // List of standard quality parameters for wine production
  static getStandardParameters(): QualityParameter[] {
    return [
      { id: 1, name: 'Сахароза', unit: 'g/L', minValue: 0, maxValue: 250, targetValue: 200 },
      { id: 2, name: 'Киселинност', unit: 'g/L', minValue: 4.5, maxValue: 8.5, targetValue: 6.5 },
      { id: 3, name: 'pH', unit: '', minValue: 2.8, maxValue: 4.0, targetValue: 3.4 },
      { id: 4, name: 'Алкохол', unit: '%', minValue: 11, maxValue: 16, targetValue: 13.5 },
      { id: 5, name: 'Свободен SO₂', unit: 'mg/L', minValue: 20, maxValue: 50, targetValue: 35 },
      { id: 6, name: 'Общ SO₂', unit: 'mg/L', minValue: 100, maxValue: 200, targetValue: 150 },
      { id: 7, name: 'Летливи киселини', unit: 'g/L', minValue: 0.2, maxValue: 1.2, targetValue: 0.6 },
      { id: 8, name: 'Захари', unit: 'g/L', minValue: 0, maxValue: 4, targetValue: 2 },
    ];
  }

  // Get parameters relevant for specific production stage
  static getParametersForStage(stage: string): QualityParameter[] {
    const allParams = this.getStandardParameters();
    
    switch(stage) {
      case 'crush':
        return allParams.filter(p => [1, 2, 3, 7].includes(p.id));
      case 'fermentation':
        return allParams.filter(p => [1, 2, 3, 4, 7].includes(p.id));
      case 'malolactic':
        return allParams.filter(p => [2, 3, 7].includes(p.id));
      case 'aging':
      case 'bottling':
        return allParams.filter(p => [2, 3, 4, 5, 6, 8].includes(p.id));
      default:
        return allParams;
    }
  }

  // Validate measurement against parameter limits
  static validateMeasurement(parameter: QualityParameter, value: number): boolean {
    return value >= parameter.minValue && value <= parameter.maxValue;
  }

  // Get quality status based on measurement
  static getQualityStatus(parameter: QualityParameter, value: number): 'optimal' | 'warning' | 'critical' {
    const tolerance = (parameter.maxValue - parameter.minValue) * 0.2; // 20% tolerance
    
    if (Math.abs(value - parameter.targetValue) <= tolerance) {
      return 'optimal';
    } else if (Math.abs(value - parameter.targetValue) <= tolerance * 2) {
      return 'warning';
    } else {
      return 'critical';
    }
  }

  // Calculate overall batch quality score (0-100)
  static calculateQualityScore(measurements: QualityMeasurement[], parameters: QualityParameter[]): number {
    if (measurements.length === 0) return 0;
    
    let totalScore = 0;
    let maxPossibleScore = 0;
    
    measurements.forEach(measurement => {
      const param = parameters.find(p => p.id === measurement.parameterId);
      if (param) {
        const status = this.getQualityStatus(param, measurement.value);
        maxPossibleScore += 100;
        
        switch(status) {
          case 'optimal':
            totalScore += 100;
            break;
          case 'warning':
            totalScore += 60;
            break;
          case 'critical':
            totalScore += 20;
            break;
        }
      }
    });
    
    return maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;
  }
}

export default QualityControlService;

export type { QualityParameter, QualityMeasurement };
