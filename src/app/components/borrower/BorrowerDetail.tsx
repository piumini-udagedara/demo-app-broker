"use client";
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { LoadingSpinner } from '../ui/loading-spinner';
import { useToast } from '../ui/toast';
import { AlertTriangle, FileText, Home, CreditCard, TrendingUp } from 'lucide-react';
import { formatCurrency, formatPhone } from '../../lib/utils';
import { useAppStore } from '../../store/appStore';
import { useAsyncAction } from '../../hooks/useApi';
import { apiService } from '../../services/api';

export function BorrowerDetail() {
  const { activeBorrower } = useAppStore();
  const { showToast } = useToast();
  const { loading: actionLoading, execute } = useAsyncAction();

  if (!activeBorrower) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-64">
          <p className="text-gray-500">Select a borrower to view details</p>
        </CardContent>
      </Card>
    );
  }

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

  const handleRequestDocuments = async () => {
    const result = await execute(() => apiService.requestDocuments(activeBorrower.id));
    if (result) {
      showToast(result.message, 'success');
    }
  };

  const handleSendToValuer = async () => {
    const result = await execute(() => apiService.sendToValuer(activeBorrower.id));
    if (result) {
      showToast(result.message, 'success');
    }
  };

  const handleApproveLoan = async () => {
    const result = await execute(() => apiService.approveLoan(activeBorrower.id));
    if (result) {
      showToast(result.message, 'success');
    }
  };

  const handleEscalate = async () => {
    const result = await execute(() => apiService.escalateToCommittee(activeBorrower.id));
    if (result) {
      showToast(result.message, 'success');
    }
  };

  const hasAiFlags = activeBorrower.ai_flags && activeBorrower.ai_flags.length > 0;
  const hasRiskSignal = activeBorrower.risk_signal && activeBorrower.risk_signal.trim() !== '';
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">{activeBorrower.name}</CardTitle>
              <div className="mt-2 space-y-1">
                <p className="text-gray-600">{activeBorrower.email}</p>
                <p className="text-gray-600">{formatPhone(activeBorrower.phone)}</p>
              </div>
            </div>
            <Badge variant={getStatusVariant(activeBorrower.status)} className="text-sm px-3 py-1">
              {activeBorrower.status}
            </Badge>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-blue-600">
              {formatCurrency(activeBorrower.loan_amount)}
            </p>
            <p className="text-sm text-gray-600">Loan Application</p>
          </div>
        </CardHeader>
      </Card>

      {/* AI Explainability Accordion */}
      <Card>
        <CardContent className="p-0">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="ai-explainability">
              <AccordionTrigger className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  <span>AI Explainability</span>
                  {hasAiFlags && (
                    <Badge variant="warning" className="ml-2">
                      {activeBorrower.ai_flags.length} Warning{activeBorrower.ai_flags.length > 1 ? 's' : ''}
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                <div className="space-y-4">
                  {hasAiFlags ? (
                    activeBorrower.ai_flags.map((flag, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-red-800">AI Warning</h4>
                          <p className="text-sm text-red-700">{flag}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="h-5 w-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                        <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-800">No AI Warnings</h4>
                        <p className="text-sm text-green-700">All automated checks passed successfully</p>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button 
                      size="sm" 
                      className="flex items-center gap-2"
                      onClick={handleRequestDocuments}
                      disabled={actionLoading}
                    >
                      {actionLoading ? <LoadingSpinner size="sm" /> : <FileText className="h-4 w-4" />}
                      Request Documents
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex items-center gap-2"
                      onClick={handleSendToValuer}
                      disabled={actionLoading}
                    >
                      {actionLoading ? <LoadingSpinner size="sm" /> : <Home className="h-4 w-4" />}
                      Send to Valuer
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={handleApproveLoan}
                      disabled={actionLoading}
                    >
                      Approve
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      {/* Loan Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Employment Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Employer</p>
              <p className="font-semibold">{activeBorrower.employment}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Annual Income</p>
              <p className="font-semibold">{formatCurrency(activeBorrower.income)}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Credit Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-gray-600">Credit Score</p>
              <p className="font-semibold text-2xl">{activeBorrower.credit_score}</p>
            </div>
            {activeBorrower.existing_loan > 0 && (
              <>
                <div>
                  <p className="text-sm text-gray-600">Existing Loan</p>
                  <p className="font-semibold">{formatCurrency(activeBorrower.existing_loan)}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Source of Funds</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-semibold">{activeBorrower.source_of_funds}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Risk Signals</CardTitle>
          </CardHeader>
          <CardContent>
            {hasRiskSignal ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-red-700">{activeBorrower.risk_signal}</span>
                  </div>
              </div>
            ) : (
              <p className="text-green-600 font-semibold">No risk signals detected</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Escalate Button */}
      <Card className="mt-6">
        <CardContent className="p-6">
          <div className="flex justify-center">
            <Button 
              size="lg" 
              variant="destructive" 
              className="w-full md:w-auto px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
              onClick={handleEscalate}
              disabled={actionLoading}
            >
              {actionLoading && <LoadingSpinner size="sm" className="mr-2" />}
              Escalate to Credit Committee
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}