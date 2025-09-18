import { Batch } from './productionInventoryService';
import { show } from '../contexts/ToastContext';

type BatchStatus = 'on_track' | 'at_risk' | 'delayed' | 'completed';

type BatchTimelineEvent = {
  id: number;
  batchId: number;
  eventType: 'stage_change' | 'quality_check' | 'inventory_update' | 'note';
  title: string;
  description: string;
  timestamp: string;
  userId: string;
  metadata?: Record<string, any>;
};

class BatchTrackingService {
  // Calculate batch status based on timeline and target dates
  static calculateBatchStatus(batch: Batch, timeline: BatchTimelineEvent[]): BatchStatus {
    if (batch.stage === 'completed') return 'completed';
    
    const now = new Date();
    const startDate = new Date(batch.startDate);
    const targetDate = batch.targetDate ? new Date(batch.targetDate) : null;
    
    // If we're past the target date and not completed, it's delayed
    if (targetDate && now > targetDate) {
      return 'delayed';
    }
    
    // Check for any critical issues in the timeline
    const hasCriticalIssues = timeline.some(event => 
      event.eventType === 'quality_check' && 
      event.metadata?.status === 'critical'
    );
    
    if (hasCriticalIssues) {
      return 'at_risk';
    }
    
    // If we're within 3 days of the target date, mark as at risk
    if (targetDate) {
      const threeDaysFromNow = new Date();
      threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);
      
      if (threeDaysFromNow > targetDate) {
        return 'at_risk';
      }
    }
    
    return 'on_track';
  }
  
  // Get the expected duration for each stage (in days)
  private static getStageDurations() {
    return {
      crush: 1,          // 1 day
      fermentation: 14,   // 2 weeks
      malolactic: 30,    // 1 month
      aging: 180,        // 6 months
      bottling: 1,       // 1 day
      completed: 0
    };
  }
  
  // Calculate estimated completion date based on current stage and progress
  static calculateEstimatedCompletion(batch: Batch): Date | null {
    const stageDurations = this.getStageDurations();
    const stages = ['crush', 'fermentation', 'malolactic', 'aging', 'bottling'] as const;
    
    const currentStageIndex = stages.indexOf(batch.stage as any);
    if (currentStageIndex === -1) return null;
    
    let remainingDays = 0;
    
    // Add remaining days for current and future stages
    for (let i = currentStageIndex; i < stages.length; i++) {
      const stage = stages[i];
      remainingDays += stageDurations[stage];
    }
    
    const completionDate = new Date();
    completionDate.setDate(completionDate.getDate() + remainingDays);
    return completionDate;
  }
  
  // Generate a timeline of events for a batch
  static generateBatchTimeline(batch: Batch, measurements: any[]): BatchTimelineEvent[] {
    const timeline: BatchTimelineEvent[] = [];
    
    // Add stage change events
    const stageChanges = this.getStageChangeEvents(batch);
    timeline.push(...stageChanges);
    
    // Add quality measurement events
    const qualityEvents = this.getQualityEvents(batch.id, measurements);
    timeline.push(...qualityEvents);
    
    // Sort by timestamp
    return timeline.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }
  
  private static getStageChangeEvents(batch: Batch): BatchTimelineEvent[] {
    // In a real app, this would come from a database
    const stages = ['crush', 'fermentation', 'malolactic', 'aging', 'bottling', 'completed'] as const;
    const stageLabels = {
      crush: 'Смилане',
      fermentation: 'Ферментация',
      malolactic: 'Малолактична ферментация',
      aging: 'Отлежаване',
      bottling: 'Бутилиране',
      completed: 'Завършено'
    };
    
    const events: BatchTimelineEvent[] = [];
    let currentDate = new Date(batch.startDate);
    
    for (const stage of stages) {
      events.push({
        id: events.length + 1,
        batchId: batch.id,
        eventType: 'stage_change',
        title: `Промяна на етап: ${stageLabels[stage]}`,
        description: `Партидата премина в етап "${stageLabels[stage]}"`,
        timestamp: currentDate.toISOString(),
        userId: 'system',
        metadata: { stage }
      });
      
      if (stage === batch.stage) break;
      
      // Move to next stage (in a real app, this would come from actual stage change dates)
      const stageDurations = this.getStageDurations();
      currentDate = new Date(currentDate);
      currentDate.setDate(currentDate.getDate() + (stageDurations[stage] || 0));
    }
    
    return events;
  }
  
  private static getQualityEvents(batchId: number, measurements: any[]): BatchTimelineEvent[] {
    return measurements
      .filter(m => m.batchId === batchId)
      .map((m, index) => ({
        id: 1000 + index, // Start from 1000 to avoid ID conflicts
        batchId,
        eventType: 'quality_check' as const,
        title: 'Измерване на качеството',
        description: `Измерена стойност: ${m.value} ${m.unit} за параметър ${m.parameterName}`,
        timestamp: m.measuredAt,
        userId: m.measuredBy || 'system',
        metadata: {
          parameterId: m.parameterId,
          value: m.value,
          unit: m.unit,
          status: m.status || 'normal'
        }
      }));
  }
  
  // Get batch statistics
  static getBatchStatistics(batches: Batch[]): {
    totalBatches: number;
    byStatus: Record<BatchStatus, number>;
    byStage: Record<string, number>;
    completionRate: number;
  } {
    const byStatus: Record<BatchStatus, number> = {
      on_track: 0,
      at_risk: 0,
      delayed: 0,
      completed: 0
    };
    
    const byStage: Record<string, number> = {
      crush: 0,
      fermentation: 0,
      malolactic: 0,
      aging: 0,
      bottling: 0,
      completed: 0
    };
    
    let completedBatches = 0;
    
    batches.forEach(batch => {
      const status = this.calculateBatchStatus(batch, []);
      byStatus[status] = (byStatus[status] || 0) + 1;
      byStage[batch.stage] = (byStage[batch.stage] || 0) + 1;
      
      if (batch.stage === 'completed') {
        completedBatches++;
      }
    });
    
    return {
      totalBatches: batches.length,
      byStatus,
      byStage,
      completionRate: batches.length > 0 ? Math.round((completedBatches / batches.length) * 100) : 0
    };
  }
  
  // Generate a production report for a batch
  static generateBatchReport(batch: Batch, timeline: BatchTimelineEvent[]): string {
    let report = `Отчет за партида: ${batch.code}\n`;
    report += `Продукт: ${batch.product}\n`;
    report += `Обем: ${batch.volumeL} л\n`;
    report += `Етап: ${this.getStageLabel(batch.stage)}\n`;
    report += `Начална дата: ${new Date(batch.startDate).toLocaleDateString('bg-BG')}\n`;
    
    if (batch.targetDate) {
      report += `Целева дата: ${new Date(batch.targetDate).toLocaleDateString('bg-BG')}\n`;
    }
    
    const status = this.calculateBatchStatus(batch, timeline);
    report += `Статус: ${this.getStatusLabel(status)}\n\n`;
    
    // Add timeline summary
    report += 'Хронология на събитията:\n';
    timeline.slice(0, 5).forEach(event => {
      const date = new Date(event.timestamp).toLocaleString('bg-BG');
      report += `- [${date}] ${event.title}: ${event.description}\n`;
    });
    
    if (timeline.length > 5) {
      report += `...и още ${timeline.length - 5} събития\n`;
    }
    
    return report;
  }
  
  private static getStageLabel(stage: string): string {
    const labels: Record<string, string> = {
      crush: 'Смилане',
      fermentation: 'Ферментация',
      malolactic: 'Малолактична ферментация',
      aging: 'Отлежаване',
      bottling: 'Бутилиране',
      completed: 'Завършено'
    };
    return labels[stage] || stage;
  }
  
  private static getStatusLabel(status: BatchStatus): string {
    const labels: Record<BatchStatus, string> = {
      on_track: 'В процес',
      at_risk: 'В риск',
      delayed: 'Закъснява',
      completed: 'Завършено'
    };
    return labels[status];
  }
}

export default BatchTrackingService;
export type { BatchStatus, BatchTimelineEvent };
