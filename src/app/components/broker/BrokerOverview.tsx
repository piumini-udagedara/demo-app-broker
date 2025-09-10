"use client";
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { LoadingState, ErrorState } from '../ui/loading-spinner';
import { Phone, Mail, MessageCircle, CheckCircle2, Clock } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { useAppStore } from '../../store/appStore';
import { useApi } from '../../hooks/useApi';
import { apiService } from '../../services/api';

export function BrokerOverview() {
  const { aiAssistantEnabled, toggleAiAssistant } = useAppStore();
  
  const { data: brokerData, loading: brokerLoading, error: brokerError, refetch: refetchBroker } = useApi(
    () => apiService.getBrokerInfo('1')
  );
  
  const { data: workflowData, loading: workflowLoading, error: workflowError, refetch: refetchWorkflow } = useApi(
    () => apiService.getOnboardingWorkflow()
  );

  if (brokerLoading || workflowLoading) {
    return <LoadingState>Loading broker information...</LoadingState>;
  }

  if (brokerError || workflowError) {
    return (
      <ErrorState 
        message={brokerError || workflowError || 'Failed to load data'} 
        onRetry={() => {
          refetchBroker();
          refetchWorkflow();
        }} 
      />
    );
  }

  if (!brokerData || !workflowData) {
    return <ErrorState message="No data available" />;
  }

  return (
    <div className="space-y-6">
      {/* Broker Information Card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Broker Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <img
              src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2"
              alt={brokerData.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-lg">{brokerData.name}</h3>
              <div className="flex gap-4 text-sm text-gray-600 mt-1">
                <span>Deals: <strong>{brokerData.deals}</strong></span>
                <span>Approval: <strong>{brokerData.approval_rate}</strong></span>
              </div>
              <p className="text-sm text-gray-600">
                Pending: <strong>{formatCurrency(brokerData.pending)}</strong>
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button size="sm" className="flex items-center gap-2 flex-1">
              <Phone className="h-4 w-4" />
              Call
            </Button>
            <Button size="sm" variant="outline" className="flex items-center gap-2 flex-1">
              <Mail className="h-4 w-4" />
              Email
            </Button>
            <Button size="sm" variant="outline" className="flex items-center gap-2 flex-1">
              <MessageCircle className="h-4 w-4" />
              Chat
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Onboarding Workflow */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Onboarding Workflow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {workflowData.steps.map((stepTitle, index) => {
              const isCompleted = index < 3; // First 3 steps completed
              const isCurrent = index === 3; // 4th step is current
              
              return (
              <div key={index} className="flex items-center gap-3">
                <div className="relative">
                  {isCompleted ? (
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                  ) : isCurrent ? (
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-gray-600 text-sm font-semibold">{index + 1}</span>
                    </div>
                  )}
                  
                  {index < workflowData.steps.length - 1 && (
                    <div className="absolute top-8 left-4 w-0.5 h-6 bg-gray-300 -translate-x-0.5"></div>
                  )}
                </div>
                
                <div className="flex-1">
                  <p className={`text-sm font-medium ${
                    isCompleted ? 'text-green-700' : 
                    isCurrent ? 'text-blue-700' : 
                    'text-gray-500'
                  }`}>
                    {stepTitle}
                  </p>
                </div>
              </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* AI Assistant Toggle */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">AI Assistant</p>
              <p className="text-sm text-gray-600">Enable intelligent recommendations</p>
            </div>
            <Switch 
              checked={aiAssistantEnabled} 
              onCheckedChange={toggleAiAssistant}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}