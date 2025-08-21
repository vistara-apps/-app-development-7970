import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/Tabs';
import ButtonExamples from './ButtonExamples';
import FormExamples from './FormExamples';

const ComponentExamples = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">UI Component Examples</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Enhanced UI Components</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="buttons">
            <TabsList>
              <TabsTrigger value="buttons">Buttons</TabsTrigger>
              <TabsTrigger value="forms">Form Components</TabsTrigger>
            </TabsList>
            
            <TabsContent value="buttons">
              <ButtonExamples />
            </TabsContent>
            
            <TabsContent value="forms">
              <FormExamples />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComponentExamples;

