import MediaCrudList from '../components/MediaCrudList'

export default function FilmsPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Learning</p>
        <h1 className="font-display text-4xl">Films</h1>
      </header>
      <MediaCrudList
        table="films_list"
        heading="Films & series"
        fields={[
          { name: 'title', placeholder: 'Title', required: true },
          { name: 'director', placeholder: 'Director' },
          { name: 'year', placeholder: 'Year', type: 'number' }
        ]}
      />
    </div>
  )
}
