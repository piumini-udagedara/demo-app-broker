"use client";
import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Card, CardContent } from '../ui/card';
import { LoadingState, ErrorState } from '../ui/loading-spinner';
import { formatCurrency } from '../../lib/utils';
import { useAppStore } from '../../store/appStore';
import { TabValue } from '../../types';
import { PipelineBorrower } from '../../types/api';
import { useApi } from '../../hooks/useApi';
import { apiService } from '../../services/api';

export function BorrowerPipeline() {
  const { activeTab, setActiveTab } = useAppStore();
  
  const { data: pipelineData, loading, error, refetch } = useApi(
    () => apiService.getBorrowerPipeline()
  );

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'New':
        return 'default';
      case 'In Review':
        return 'warning';
      case 'Approved':
        return 'success';
      default:
        return 'secondary';
    }
  };

  const getFilteredBorrowers = (tab: TabValue): PipelineBorrower[] => {
    if (!pipelineData) return [];
    
    switch (tab) {
      case 'new':
        return pipelineData.new;
      case 'in-review':
        return pipelineData.in_review;
      case 'approved':
        return pipelineData.approved;
      default:
        return [];
    }
  };

  const handleBorrowerClick = async (borrower: PipelineBorrower) => {
    try {
      const borrowerDetail = await apiService.getBorrowerDetail(borrower.id);
      useAppStore.getState().setActiveBorrower(borrowerDetail);
    } catch (error) {
      console.error('Failed to fetch borrower details:', error);
    }
  };

  if (loading) {
    return <LoadingState>Loading borrower pipeline...</LoadingState>;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="new">New</TabsTrigger>
          <TabsTrigger value="in-review">In Review</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
        </TabsList>
        
        {(['new', 'in-review', 'approved'] as const).map((tab) => (
          <TabsContent key={tab} value={tab} className="space-y-3">
            {getFilteredBorrowers(tab).length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No borrowers in this category
              </div>
            ) : (
              getFilteredBorrowers(tab).map((borrower) => (
              <Card
                key={borrower.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleBorrowerClick(borrower)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900">{borrower.name}</h3>
                    <Badge variant={getStatusVariant(borrower.status)}>
                      {borrower.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{borrower.loan_type}</p>
                  <p className="text-lg font-bold text-right text-blue-600">
                    {formatCurrency(borrower.amount)}
                  </p>
                </CardContent>
              </Card>
              ))
            )}
          </TabsContent>
        ))}
      </Tabs>

      <div className="mt-8">
        <h3 className="text-sm font-medium text-gray-700 mb-3">F-SANITISED ACTIVE</h3>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="option-one" />
            <label htmlFor="option-one" className="text-sm">Active Pipeline</label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <label htmlFor="option-two" className="text-sm">Historical Data</label>
          </div>
        </RadioGroup>
      </div>
    </div>
  );
}