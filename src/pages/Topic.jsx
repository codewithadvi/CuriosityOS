import { useEffect, useState, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { explainTopic } from '../lib/groq'
import { cacheTopic, getCachedTopic, recordVisit } from '../lib/store'
import { cleanTopic } from '../lib/cleanTopic'
import { domainAccentStyle } from '../data/domains'
import HookCard from '../components/HookCard'
import DepthSelector from '../components/DepthSelector'
import AnalogyBox from '../components/AnalogyBox'
import MechanismSketch from '../components/MechanismSketch'
import KeyTermsGlossary from '../components/KeyTermsGlossary'
import FunFactsStrip from '../components/FunFactsStrip'
import TakeawaysList from '../components/TakeawaysList'
import SoWhatBox from '../components/SoWhatBox'
import InYourLifeBox from '../components/InYourLifeBox'
import ConnectedTopicsSection from '../components/ConnectedTopicsSection'
import ResourceLinks from '../components/ResourceLinks'
import TopicSkeleton from '../components/TopicSkeleton'
import AtmosphereLayer from '../components/AtmosphereLayer'
import ErrorCard from '../components/ErrorCard'
import EtymologyPopup from '../components/EtymologyPopup'
import TopicHeaderImage from '../components/TopicHeaderImage'
import WikipediaCard from '../components/WikipediaCard'
import DataChips from '../components/DataChips'
import BookSuggestions from '../components/BookSuggestions'
import ResearchPapers from '../components/ResearchPapers'
import VideoEmbed from '../components/VideoEmbed'
import ImageGallery from '../components/ImageGallery'
import MapCard from '../components/MapCard'

export default function Topic() {
  const { slug } = useParams()
  const query = decodeURIComponent(slug ?? '')

  const [status, setStatus] = useState('loading') // loading | success | error
  const [data, setData] = useState(null)
  const [depth, setDepth] = useState('understand')
  const [activeWord, setActiveWord] = useState(null)
  const [activeSeed, setActiveSeed] = useState(null)

  const load = useCallback(
    (force = false) => {
      setDepth('understand')
      const slug = query.toLowerCase().trim()

      if (!force) {
        const cached = getCachedTopic(slug)
        if (cached) {
          setData(cached)
          setStatus('success')
          recordVisit({ topic: query, slug, domain: cached.domain })
          return
        }
      }

      setStatus('loading')
      explainTopic(query)
        .then((result) => {
          setData(result)
          setStatus('success')
          cacheTopic(slug, result)
          recordVisit({ topic: query, slug, domain: result.domain })
        })
        .catch(() => setStatus('error'))
    },
    [query],
  )

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  function openWord(word, seedEntry) {
    setActiveWord(word)
    setActiveSeed(seedEntry ?? data?.key_terms?.find((t) => t.term.toLowerCase() === word.toLowerCase()) ?? null)
  }

  const wrapperStyle = data ? domainAccentStyle(data.domain) : {}
  const termWords = data?.key_terms?.map((t) => t.term) ?? []
  const mediaQuery = cleanTopic(query)

  return (
    <div className="min-h-full px-6 py-16 relative" style={wrapperStyle}>
      {status === 'success' && data && <AtmosphereLayer domain={data.domain} />}
      <div className="max-w-3xl mx-auto relative z-10">
        {status === 'loading' && <TopicSkeleton />}
        {status === 'error' && <ErrorCard onRetry={load} />}
        {status === 'success' && data && (
          <div className="flex flex-col gap-8">
            <TopicHeaderImage topic={mediaQuery} />

            <HookCard hook={data.hook} domain={data.domain} difficulty={data.difficulty} />
            <DepthSelector value={depth} onChange={setDepth} />

            {depth === 'spark' && (
              <p className="reveal reveal-delay-2 font-body text-base" style={{ lineHeight: 'var(--leading-read)' }}>
                {data.spark}
              </p>
            )}

            {(depth === 'understand' || depth === 'deep_dive') && (
              <div className="flex flex-col gap-6">
                <ImageGallery topic={mediaQuery} />
                <AnalogyBox text={data.analogy} terms={termWords} onTermClick={openWord} />
                <MechanismSketch steps={data.mechanism ?? []} terms={termWords} onTermClick={openWord} />
                <KeyTermsGlossary terms={data.key_terms ?? []} onTermClick={openWord} />
                <FunFactsStrip facts={data.fun_facts} />
                <TakeawaysList points={data.takeaways} />
                <VideoEmbed query={data.search_queries?.youtube ?? mediaQuery} />
                <ResourceLinks searchQueries={data.search_queries} topic={mediaQuery} />
              </div>
            )}

            <SoWhatBox text={data.so_what} />
            <InYourLifeBox text={data.real_life_encounter} />

            {depth === 'deep_dive' && (
              <div className="flex flex-col gap-6">
                <div className="font-mono text-xs" style={{ color: 'var(--domain-accent)' }}>
                  Go further — sources, data &amp; maps
                </div>
                <MapCard topic={mediaQuery} domain={data.domain} />
                <WikipediaCard topic={mediaQuery} />
                <DataChips topic={mediaQuery} />
                <BookSuggestions topic={mediaQuery} />
                <ResearchPapers topic={mediaQuery} domain={data.domain} />
              </div>
            )}

            <ConnectedTopicsSection topic={query} fallbackTopics={data.connected_topics ?? []} />
          </div>
        )}

        {activeWord && (
          <EtymologyPopup word={activeWord} seed={activeSeed} onClose={() => setActiveWord(null)} />
        )}
      </div>
    </div>
  )
}
