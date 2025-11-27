'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Lightbulb, Code, Copy, Check, Loader2, AlertCircle, ChevronDown, ChevronUp, Edit2, Save, X } from 'lucide-react'

interface IdeaInput {
  productName: string
  description: string
  targetMarket: string
  industryCategory: string
}

interface Competitor {
  name: string
  url: string
  offering: string
  pricingModel: string
  keyStrengths: string[]
  keyWeaknesses: string[]
}

interface ResearchData {
  market_overview: string
  competitors: Competitor[]
  market_gaps: string[]
  opportunity_analysis: string
}

interface Strategy {
  positioning_statement: string
  unique_angles: string[]
  competitive_differentiation: string
  pricing_tiers: Array<{
    name: string
    price: string
    features: string[]
    description: string
  }>
  market_opportunity: string
}

interface LandingPageData {
  heroHeadline: string
  subheading: string
  ctaText: string
  pricingSnippet: string
  features: string[]
}

interface ExecutionStep {
  id: string
  name: string
  status: 'pending' | 'in_progress' | 'completed' | 'error'
  message: string
}

const INDUSTRY_CATEGORIES = [
  'Health & Wellness',
  'E-commerce',
  'SaaS',
  'Fintech',
  'Edtech',
  'Food & Beverage',
  'Travel & Hospitality',
  'Entertainment',
  'Home & Living',
  'Fashion & Retail',
  'Logistics & Shipping',
  'B2B Services',
  'Other'
]

function IdeaForm({
  idea,
  setIdea,
  onValidateIdea,
  isLoading,
  error
}: {
  idea: IdeaInput
  setIdea: (idea: IdeaInput) => void
  onValidateIdea: () => void
  isLoading: boolean
  error: string | null
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="productName" className="text-gray-700 font-medium">Business Idea Name</Label>
          <Input
            id="productName"
            placeholder="e.g., AI Meal Planning App"
            value={idea.productName}
            onChange={(e) => setIdea({ ...idea, productName: e.target.value })}
            className="bg-white text-gray-900"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="industryCategory" className="text-gray-700 font-medium">Industry Category</Label>
          <select
            id="industryCategory"
            value={idea.industryCategory}
            onChange={(e) => setIdea({ ...idea, industryCategory: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a category</option>
            {INDUSTRY_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-gray-700 font-medium">Problem & Solution (One-Line Description)</Label>
        <Textarea
          id="description"
          placeholder="Describe the core problem you're solving and your solution approach..."
          value={idea.description}
          onChange={(e) => setIdea({ ...idea, description: e.target.value })}
          className="bg-white text-gray-900 min-h-[80px]"
          maxLength={1000}
        />
        <p className="text-xs text-gray-500">{idea.description.length}/1000 characters</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="targetMarket" className="text-gray-700 font-medium">Target Market & Audience</Label>
        <Input
          id="targetMarket"
          placeholder="e.g., Urban professionals aged 25-40, health-conscious professionals"
          value={idea.targetMarket}
          onChange={(e) => setIdea({ ...idea, targetMarket: e.target.value })}
          className="bg-white text-gray-900"
          maxLength={200}
        />
        <p className="text-xs text-gray-500">{idea.targetMarket.length}/200 characters</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <Button
        onClick={onValidateIdea}
        disabled={!idea.productName || !idea.description || !idea.industryCategory || !idea.targetMarket || isLoading}
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Validating Idea...
          </>
        ) : (
          <>
            <Search className="mr-2 h-4 w-4" />
            Validate Idea
          </>
        )}
      </Button>
    </div>
  )
}

function ResearchResults({ data }: { data: ResearchData }) {
  if (!data.competitors || data.competitors.length === 0) {
    return (
      <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200 text-center">
        <AlertCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
        <p className="text-blue-900 font-medium">Blue Ocean Opportunity!</p>
        <p className="text-blue-700 text-sm mt-1">No direct competitors found in this market - you may have identified a unique opportunity.</p>
      </div>
    )
  }

  return (
    <div className="mt-8 space-y-4">
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="text-sm font-semibold text-blue-900 mb-1">Market Overview</h4>
        <p className="text-sm text-blue-800">{data.market_overview}</p>
      </div>

      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Search className="h-5 w-5 text-blue-600" />
          Competitor Analysis
        </h4>
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold text-gray-700">Company</TableHead>
                <TableHead className="font-semibold text-gray-700">Offering</TableHead>
                <TableHead className="font-semibold text-gray-700">Pricing</TableHead>
                <TableHead className="font-semibold text-gray-700">Key Strengths</TableHead>
                <TableHead className="font-semibold text-gray-700">Weaknesses</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.competitors.map((competitor, index) => (
                <TableRow key={index} className="hover:bg-gray-50">
                  <TableCell className="font-medium text-gray-900">
                    {competitor.url ? (
                      <a
                        href={competitor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        {competitor.name}
                      </a>
                    ) : (
                      competitor.name
                    )}
                  </TableCell>
                  <TableCell className="text-gray-700 text-sm">{competitor.offering}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                      {competitor.pricingModel}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600 text-xs max-w-xs">
                    {Array.isArray(competitor.keyStrengths) ? competitor.keyStrengths.join(', ') : competitor.keyStrengths}
                  </TableCell>
                  <TableCell className="text-gray-600 text-xs max-w-xs">
                    {Array.isArray(competitor.keyWeaknesses) ? competitor.keyWeaknesses.join(', ') : competitor.keyWeaknesses}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {data.market_gaps && data.market_gaps.length > 0 && (
        <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
          <h4 className="text-sm font-semibold text-amber-900 mb-2">Market Gaps</h4>
          <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
            {data.market_gaps.map((gap, idx) => (
              <li key={idx}>{gap}</li>
            ))}
          </ul>
        </div>
      )}

      {data.opportunity_analysis && (
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="text-sm font-semibold text-green-900 mb-1">Opportunity Analysis</h4>
          <p className="text-sm text-green-800">{data.opportunity_analysis}</p>
        </div>
      )}
    </div>
  )
}

function StrategyPanel({
  strategy,
  onGenerateCode,
  onRefineStrategy,
  isLoading,
  error
}: {
  strategy: Strategy | null
  onGenerateCode: () => void
  onRefineStrategy: () => void
  isLoading: boolean
  error: string | null
}) {
  if (!strategy) {
    return (
      <div className="p-6 text-gray-500 text-center">
        <Lightbulb className="h-8 w-8 mx-auto mb-2 text-gray-400" />
        <p className="text-sm">Strategy will appear here after research is complete.</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div>
        <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-3">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          Positioning Statement
        </h4>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <p className="text-gray-900 font-semibold text-base italic">&ldquo;{strategy.positioning_statement}&rdquo;</p>
        </div>
      </div>

      <Separator />

      {strategy.unique_angles && strategy.unique_angles.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Unique Angles</h4>
          <ul className="space-y-2">
            {strategy.unique_angles.map((angle, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-800">{angle}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Separator />

      {strategy.competitive_differentiation && (
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Competitive Differentiation</h4>
          <p className="text-sm text-gray-700 p-3 bg-gray-50 rounded-lg">{strategy.competitive_differentiation}</p>
        </div>
      )}

      <Separator />

      {strategy.pricing_tiers && strategy.pricing_tiers.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Recommended Pricing Tiers</h4>
          <div className="grid grid-cols-1 gap-3">
            {strategy.pricing_tiers.map((tier, idx) => (
              <div key={idx} className="border rounded-lg p-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h5 className="font-semibold text-gray-900 text-sm">{tier.name}</h5>
                  <Badge className="bg-blue-100 text-blue-800 text-xs">{tier.price}</Badge>
                </div>
                {tier.description && <p className="text-xs text-gray-600 mb-2">{tier.description}</p>}
                {tier.features && tier.features.length > 0 && (
                  <ul className="text-xs text-gray-700 space-y-1">
                    {tier.features.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                    {tier.features.length > 3 && (
                      <li className="text-gray-600 italic">+{tier.features.length - 3} more features</li>
                    )}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {strategy.market_opportunity && (
        <>
          <Separator />
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Market Opportunity</h4>
            <p className="text-sm text-gray-700 p-3 bg-green-50 rounded-lg border border-green-200">{strategy.market_opportunity}</p>
          </div>
        </>
      )}

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-200">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      <div className="flex gap-2 pt-2">
        <Button
          onClick={onGenerateCode}
          disabled={isLoading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Code'
          )}
        </Button>
        <Button
          onClick={onRefineStrategy}
          variant="outline"
          disabled={isLoading}
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

function LandingPreview({ data }: { data: LandingPageData | null }) {
  if (!data) {
    return (
      <div className="border rounded-lg p-8 bg-gray-100 text-gray-500 text-center">
        <Code className="h-8 w-8 mx-auto mb-2 text-gray-400" />
        <p className="text-sm">Landing page preview will appear here after code generation.</p>
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden bg-gradient-to-b from-blue-600 via-blue-500 to-purple-600">
      <div className="p-8 text-center space-y-6 text-white">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">{data.heroHeadline}</h2>
        <p className="text-lg md:text-xl text-blue-100 max-w-md mx-auto">{data.subheading}</p>
        <Button className="bg-white hover:bg-gray-100 text-blue-600 font-semibold px-8 py-2 h-auto text-base">
          {data.ctaText}
        </Button>

        <Separator className="bg-white/30 my-6" />

        <div className="space-y-4">
          <div className="inline-block">
            <Badge className="bg-white text-blue-600 text-base px-4 py-2">
              {data.pricingSnippet}
            </Badge>
          </div>

          <div className="pt-4">
            <h4 className="font-semibold text-white mb-3 text-sm">Key Features:</h4>
            <ul className="space-y-2 max-w-sm mx-auto">
              {data.features?.slice(0, 4).map((feature, index) => (
                <li key={index} className="text-blue-50 flex items-center gap-2 justify-center text-sm">
                  <Check className="h-4 w-4 text-green-300 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function CodePanel({
  code,
  onGenerateCode,
  isLoading,
  error
}: {
  code: string
  onGenerateCode: () => void
  isLoading: boolean
  error: string | null
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Code className="h-5 w-5 text-purple-500" />
          Generated Code
        </h4>
        <div className="flex gap-2">
          <Button
            onClick={onGenerateCode}
            size="sm"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Code'
            )}
          </Button>
          <Button
            onClick={handleCopy}
            size="sm"
            variant="outline"
            disabled={!code}
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Copy Code
              </>
            )}
          </Button>
        </div>
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
      <ScrollArea className="h-[300px] border rounded-lg">
        <pre className="p-4 text-sm font-mono bg-gray-900 text-gray-100 min-h-full">
          <code>{code || '// Click "Generate Code" to create landing page code...'}</code>
        </pre>
      </ScrollArea>
    </div>
  )
}

function StepIndicator({ step, currentStep }: { step: number; currentStep: number }) {
  const isActive = step <= currentStep
  const isCurrent = step === currentStep

  return (
    <div className={`flex items-center ${step < 3 ? 'flex-1' : ''}`}>
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
          isActive
            ? isCurrent
              ? 'bg-blue-600 text-white ring-4 ring-blue-100'
              : 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-500'
        }`}
      >
        {step}
      </div>
      {step < 3 && (
        <div className="flex-1 mx-2">
          <div
            className={`h-1 rounded ${
              step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          />
        </div>
      )}
    </div>
  )
}

export default function HomePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isResearching, setIsResearching] = useState(false)
  const [isRefining, setIsRefining] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  const [researchError, setResearchError] = useState<string | null>(null)
  const [strategyError, setStrategyError] = useState<string | null>(null)
  const [builderError, setBuilderError] = useState<string | null>(null)

  const [idea, setIdea] = useState<IdeaInput>({
    productName: '',
    description: '',
    targetMarket: '',
    notes: ''
  })

  const [researchData, setResearchData] = useState<ResearchData | null>(null)
  const [strategy, setStrategy] = useState<Strategy | null>(null)
  const [landingPage, setLandingPage] = useState<LandingPageData | null>(null)
  const [generatedCode, setGeneratedCode] = useState('')

  async function handleRunResearch() {
    setIsResearching(true)
    setResearchError(null)

    try {
      const researchInput = {
        productName: idea.productName,
        description: idea.description,
        targetMarket: idea.targetMarket,
        notes: idea.notes
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'researcher',
          message: JSON.stringify(researchInput)
        })
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Research failed')
      }

      const competitors = data.response?.competitors || []
      setResearchData({ competitors })
      setCurrentStep(2)

      await handleGenerateStrategy(researchInput, { competitors })
    } catch (err) {
      console.error('Research error:', err)
      setResearchError(err instanceof Error ? err.message : 'Failed to run research')
    } finally {
      setIsResearching(false)
    }
  }

  async function handleGenerateStrategy(productIdea: IdeaInput, competitorData: ResearchData) {
    setIsRefining(true)
    setStrategyError(null)

    try {
      const strategyInput = {
        productIdea: {
          productName: productIdea.productName,
          description: productIdea.description,
          targetMarket: productIdea.targetMarket,
          notes: productIdea.notes
        },
        competitorData: competitorData
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'strategist',
          message: JSON.stringify(strategyInput)
        })
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Strategy generation failed')
      }

      const strategyData: Strategy = {
        proposedPrice: data.response?.proposedPrice || '$29.99/month',
        usp: data.response?.usp || 'Unique value proposition',
        positioningHeadline: data.response?.positioningHeadline || 'Your Product Headline',
        keyDifferentiators: data.response?.keyDifferentiators || [],
        targetSegment: data.response?.targetSegment || 'Target customers'
      }

      setStrategy(strategyData)

      setLandingPage({
        heroHeadline: strategyData.positioningHeadline,
        subheading: strategyData.usp,
        ctaText: 'Get Started Now',
        pricingSnippet: strategyData.proposedPrice,
        features: strategyData.keyDifferentiators
      })
    } catch (err) {
      console.error('Strategy error:', err)
      setStrategyError(err instanceof Error ? err.message : 'Failed to generate strategy')
    } finally {
      setIsRefining(false)
    }
  }

  async function handleRefineStrategy() {
    if (!researchData) return
    await handleGenerateStrategy(idea, researchData)
  }

  async function handleGenerateCode() {
    if (!strategy) return

    setIsGenerating(true)
    setBuilderError(null)
    setCurrentStep(3)

    try {
      const builderInput = {
        strategy: {
          proposedPrice: strategy.proposedPrice,
          usp: strategy.usp,
          positioningHeadline: strategy.positioningHeadline,
          keyDifferentiators: strategy.keyDifferentiators,
          targetSegment: strategy.targetSegment
        },
        productInfo: {
          productName: idea.productName,
          description: idea.description
        }
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'builder',
          message: JSON.stringify(builderInput)
        })
      })

      const data = await response.json()
      console.log('Builder response:', data)

      if (!data.success) {
        throw new Error(data.error || 'Code generation failed')
      }

      let code = ''
      
      if (typeof data.response === 'object' && data.response?.code) {
        code = data.response.code
      } else if (typeof data.response === 'string') {
        let cleaned = data.response
          .replace(/```json\s*/gi, '')
          .replace(/```\s*/g, '')
          .trim()
        
        try {
          const parsed = JSON.parse(cleaned)
          if (parsed.code) {
            code = parsed.code
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '\r')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
          }
        } catch {
          const codeMatch = cleaned.match(/"code"\s*:\s*"([\s\S]*?)(?:"\s*[,}]|"$)/)
          if (codeMatch) {
            code = codeMatch[1]
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '\r')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
          }
        }
      }
      
      if (code) {
        setGeneratedCode(code)
      } else {
        console.warn('No code found in builder response')
        setBuilderError('Builder returned response but no code was extracted')
      }

      const responseObj = typeof data.response === 'object' ? data.response : null
      if (responseObj?.preview) {
        setLandingPage({
          heroHeadline: responseObj.preview.heroHeadline || strategy.positioningHeadline,
          subheading: responseObj.preview.subheading || strategy.usp,
          ctaText: responseObj.preview.ctaText || 'Get Started',
          pricingSnippet: responseObj.preview.pricingSnippet || strategy.proposedPrice,
          features: responseObj.preview.features || strategy.keyDifferentiators
        })
      }
    } catch (err) {
      console.error('Builder error:', err)
      setBuilderError(err instanceof Error ? err.message : 'Failed to generate code')
    } finally {
      setIsGenerating(false)
    }
  }

  const isStep2Enabled = researchData !== null

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Company-in-a-Box
          </h1>
          <p className="text-gray-600 mt-1">
            Idea → Research → Strategy → Landing Page
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center max-w-2xl mx-auto">
          <StepIndicator step={1} currentStep={currentStep} />
          <StepIndicator step={2} currentStep={currentStep} />
          <StepIndicator step={3} currentStep={currentStep} />
        </div>
        <div className="flex justify-between max-w-2xl mx-auto mt-2 text-sm text-gray-600">
          <span>Research</span>
          <span>Strategy</span>
          <span>Build</span>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <Card className="bg-white">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Search className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-xl text-gray-900">Step 1: Idea & Research</CardTitle>
                <CardDescription className="text-gray-600">
                  Define your product and let the Researcher Agent analyze the market
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <IdeaForm
              idea={idea}
              setIdea={setIdea}
              onRunResearch={handleRunResearch}
              isLoading={isResearching}
              error={researchError}
            />
            {researchData && <ResearchResults data={researchData} />}
          </CardContent>
        </Card>

        <Card className={`bg-white transition-all ${!isStep2Enabled ? 'opacity-50 pointer-events-none' : ''}`}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <Lightbulb className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-xl text-gray-900">Step 2 & 3: Strategy & Landing Page</CardTitle>
                <CardDescription className="text-gray-600">
                  {isStep2Enabled
                    ? 'Review and refine your strategy, then generate your landing page'
                    : 'Complete research to unlock this step'
                  }
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="border rounded-lg p-4 bg-gray-50">
                <StrategyPanel
                  strategy={strategy}
                  onRefineStrategy={handleRefineStrategy}
                  isLoading={isRefining}
                  error={strategyError}
                />
              </div>

              <div className="border rounded-lg p-4 bg-gray-50 space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Generated Landing Page</h4>
                <LandingPreview data={landingPage} />
                <Separator />
                <CodePanel
                  code={generatedCode}
                  onGenerateCode={handleGenerateCode}
                  isLoading={isGenerating}
                  error={builderError}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          Powered by Lyzr AI Agents • Company-in-a-Box
        </div>
      </footer>
    </div>
  )
}
