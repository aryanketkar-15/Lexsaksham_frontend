import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  Sankey,
  ScatterChart,
  Scatter,
} from "recharts";
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Target,
  Download,
  RefreshCw,
  Calendar,
  Filter,
  Zap,
  Eye,
  Shield,
  Clock,
} from "lucide-react";

const riskDistribution = [
  {
    name: "Low Risk",
    value: 65,
    color: "#10b981",
    contracts: 267,
  },
  {
    name: "Medium Risk",
    value: 25,
    color: "#f59e0b",
    contracts: 102,
  },
  {
    name: "High Risk",
    value: 8,
    color: "#ef4444",
    contracts: 33,
  },
  {
    name: "Critical Risk",
    value: 2,
    color: "#dc2626",
    contracts: 8,
  },
];

const contractTrends = [
  { month: "Jan", uploaded: 45, reviewed: 42, approved: 38 },
  { month: "Feb", uploaded: 52, reviewed: 48, approved: 45 },
  { month: "Mar", uploaded: 48, reviewed: 51, approved: 47 },
  { month: "Apr", uploaded: 61, reviewed: 55, approved: 52 },
  { month: "May", uploaded: 55, reviewed: 58, approved: 55 },
  { month: "Jun", uploaded: 67, reviewed: 62, approved: 59 },
];

const clauseAnalysis = [
  { type: "Payment Terms", compliant: 85, non_compliant: 15 },
  { type: "Termination", compliant: 78, non_compliant: 22 },
  { type: "Confidentiality", compliant: 92, non_compliant: 8 },
  { type: "Liability", compliant: 71, non_compliant: 29 },
  {
    type: "Intellectual Property",
    compliant: 88,
    non_compliant: 12,
  },
];

const riskOverTime = [
  { month: "Jan", high: 12, medium: 28, low: 85 },
  { month: "Feb", high: 15, medium: 22, low: 89 },
  { month: "Mar", high: 8, medium: 31, low: 92 },
  { month: "Apr", high: 11, medium: 25, low: 96 },
  { month: "May", high: 7, medium: 19, low: 98 },
  { month: "Jun", high: 9, medium: 23, low: 102 },
];

const contractComparison = [
  { contract: "Employment A", similarity: 95, risk_score: 2.1 },
  { contract: "Employment B", similarity: 87, risk_score: 3.4 },
  { contract: "Vendor C", similarity: 78, risk_score: 5.2 },
  { contract: "Service D", similarity: 92, risk_score: 1.8 },
  { contract: "NDA E", similarity: 88, risk_score: 2.9 },
];

const predictiveData = [
  { month: "Jul", predicted_uploads: 72, confidence: 85 },
  { month: "Aug", predicted_uploads: 68, confidence: 78 },
  { month: "Sep", predicted_uploads: 75, confidence: 82 },
  { month: "Oct", predicted_uploads: 71, confidence: 79 },
  { month: "Nov", predicted_uploads: 69, confidence: 76 },
  { month: "Dec", predicted_uploads: 73, confidence: 81 },
];

const complianceMetrics = [
  { category: "Data Protection", score: 94, trend: "up" },
  { category: "Employment Law", score: 87, trend: "stable" },
  { category: "Commercial Terms", score: 91, trend: "up" },
  { category: "Liability Clauses", score: 78, trend: "down" },
  { category: "IP Protection", score: 89, trend: "up" },
];

export default function AIAnalytics() {
  const [timeRange, setTimeRange] = useState("6m");
  const [selectedMetric, setSelectedMetric] = useState("risk");

  const refreshData = () => {
    // Simulate data refresh
    setTimeout(() => {
      toast.success("Analytics data refreshed");
    }, 1000);
  };

  const exportData = (format) => {
    toast.success(`Exporting analytics as ${format}...`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>AI Analytics & Insights</h1>
          <p className="text-muted-foreground">
            Advanced contract analytics powered by artificial
            intelligence
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select
            value={timeRange}
            onValueChange={setTimeRange}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">1 Month</SelectItem>
              <SelectItem value="3m">3 Months</SelectItem>
              <SelectItem value="6m">6 Months</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportData("PDF")}
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                AI Accuracy
              </CardTitle>
              <Zap className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                94.2%
              </div>
              <p className="text-xs text-muted-foreground">
                +2.1% from last month
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Processing Speed
              </CardTitle>
              <Clock className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                2.3s
              </div>
              <p className="text-xs text-muted-foreground">
                Average analysis time
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Risk Reduction
              </CardTitle>
              <Shield className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                67%
              </div>
              <p className="text-xs text-muted-foreground">
                Issues prevented
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Cost Savings
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                $127K
              </div>
              <p className="text-xs text-muted-foreground">
                Estimated this quarter
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
          <TabsTrigger value="comparison">
            Comparison
          </TabsTrigger>
          <TabsTrigger value="predictive">
            Predictive
          </TabsTrigger>
          <TabsTrigger value="compliance">
            Compliance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Risk Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
                <CardDescription>
                  Current contract risk assessment breakdown
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={riskDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {riskDistribution.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value, name, props) => [
                        `${props.payload.contracts} contracts (${value}%)`,
                        name,
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Contract Processing Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Processing Trends</CardTitle>
                <CardDescription>
                  Contract upload, review, and approval patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={contractTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="uploaded"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Uploaded"
                    />
                    <Line
                      type="monotone"
                      dataKey="reviewed"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      name="Reviewed"
                    />
                    <Line
                      type="monotone"
                      dataKey="approved"
                      stroke="#10b981"
                      strokeWidth={2}
                      name="Approved"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Clause Compliance Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Clause Compliance Analysis</CardTitle>
              <CardDescription>
                AI-powered analysis of clause compliance across
                contract types
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={clauseAnalysis}
                  layout="horizontal"
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis
                    dataKey="type"
                    type="category"
                    width={120}
                  />
                  <Tooltip />
                  <Bar
                    dataKey="compliant"
                    stackId="a"
                    fill="#10b981"
                    name="Compliant"
                  />
                  <Bar
                    dataKey="non_compliant"
                    stackId="a"
                    fill="#ef4444"
                    name="Non-Compliant"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Risk Trends Over Time */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Trends Over Time</CardTitle>
                <CardDescription>
                  Historical risk level distribution
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={riskOverTime}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="high"
                      stackId="1"
                      stroke="#ef4444"
                      fill="#ef4444"
                    />
                    <Area
                      type="monotone"
                      dataKey="medium"
                      stackId="1"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                    />
                    <Area
                      type="monotone"
                      dataKey="low"
                      stackId="1"
                      stroke="#10b981"
                      fill="#10b981"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Risk Factors */}
            <Card>
              <CardHeader>
                <CardTitle>Top Risk Factors</CardTitle>
                <CardDescription>
                  Most common risk indicators identified by AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      factor: "Unclear termination clauses",
                      frequency: 67,
                      severity: "high",
                    },
                    {
                      factor: "Missing liability caps",
                      frequency: 54,
                      severity: "medium",
                    },
                    {
                      factor: "Vague payment terms",
                      frequency: 43,
                      severity: "medium",
                    },
                    {
                      factor: "Excessive penalties",
                      frequency: 38,
                      severity: "high",
                    },
                    {
                      factor: "Incomplete confidentiality",
                      frequency: 29,
                      severity: "low",
                    },
                  ].map((risk, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-medium">
                          {risk.factor}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Found in {risk.frequency} contracts
                        </p>
                      </div>
                      <Badge
                        className={
                          risk.severity === "high"
                            ? "bg-red-100 text-red-800"
                            : risk.severity === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }
                      >
                        {risk.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>
                Contract Similarity Analysis
              </CardTitle>
              <CardDescription>
                AI-powered comparison of contract similarities
                and risk scores
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart data={contractComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    type="number"
                    dataKey="similarity"
                    name="Similarity %"
                    domain={[70, 100]}
                  />
                  <YAxis
                    type="number"
                    dataKey="risk_score"
                    name="Risk Score"
                    domain={[0, 6]}
                  />
                  <Tooltip
                    cursor={{ strokeDasharray: "3 3" }}
                  />
                  <Scatter
                    dataKey="risk_score"
                    fill="#3b82f6"
                  />
                </ScatterChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-800">
                    Highest Similarity
                  </h4>
                  <p className="text-sm text-blue-600">
                    Employment Contract A - 95% similar
                  </p>
                </div>
                <div className="p-4 bg-red-50 rounded-lg">
                  <h4 className="font-medium text-red-800">
                    Highest Risk
                  </h4>
                  <p className="text-sm text-red-600">
                    Vendor Contract C - Risk Score 5.2
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictive" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Predictive Contract Volume</CardTitle>
              <CardDescription>
                AI forecasting of future contract upload
                patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={predictiveData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="predicted_uploads"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Predicted Uploads"
                  />
                  <Line
                    type="monotone"
                    dataKey="confidence"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Confidence %"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-medium text-purple-800">
                    Avg. Prediction
                  </h4>
                  <p className="text-2xl font-bold text-purple-600">
                    71
                  </p>
                  <p className="text-sm text-purple-600">
                    contracts/month
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-800">
                    Confidence
                  </h4>
                  <p className="text-2xl font-bold text-green-600">
                    80%
                  </p>
                  <p className="text-sm text-green-600">
                    average accuracy
                  </p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-800">
                    Peak Month
                  </h4>
                  <p className="text-2xl font-bold text-blue-600">
                    Sep
                  </p>
                  <p className="text-sm text-blue-600">
                    75 contracts
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Scorecard</CardTitle>
              <CardDescription>
                Track compliance metrics across different legal
                categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {complianceMetrics.map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">
                        {metric.category}
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold">
                          {metric.score}%
                        </span>
                        <Badge
                          className={
                            metric.trend === "up"
                              ? "bg-green-100 text-green-800"
                              : metric.trend === "down"
                                ? "bg-red-100 text-red-800"
                                : "bg-gray-100 text-gray-800"
                          }
                        >
                          {metric.trend === "up"
                            ? "â†‘"
                            : metric.trend === "down"
                              ? "â†“"
                              : "â†’"}
                        </Badge>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          metric.score >= 90
                            ? "bg-green-500"
                            : metric.score >= 80
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                        style={{ width: `${metric.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

