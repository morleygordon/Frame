import MediaCrudList from '../components/MediaCrudList'

export default function PodcastsPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Learning</p>
        <h1 className="font-display text-4xl">Podcasts</h1>
      </header>
      <MediaCrudList
        table="podcasts_list"
        heading="Shows"
        fields={[
          { name: 'name', placeholder: 'Show name', required: true },
          { name: 'host', placeholder: 'Host' },
          { name: 'platform', placeholder: 'Platform' }
        ]}
      />
    </div>
  )
}
