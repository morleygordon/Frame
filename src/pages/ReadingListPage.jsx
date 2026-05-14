import MediaCrudList from '../components/MediaCrudList'

export default function ReadingListPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Learning</p>
        <h1 className="font-display text-4xl">Reading list</h1>
      </header>
      <MediaCrudList
        table="reading_list"
        heading="Books"
        fields={[
          { name: 'title', placeholder: 'Title', required: true },
          { name: 'author', placeholder: 'Author' },
          { name: 'category', placeholder: 'Category' }
        ]}
      />
    </div>
  )
}
