import { Link } from 'react-router-dom'
import { useLanguage } from './LanguageContext'
import { EditIcon, TrashIcon } from './Icons'

// Edit / Delete shown as two small icon buttons.
// editTo   -> where the edit page lives (omit to hide the edit icon)
// onDelete -> function to run when the trash icon is clicked (omit to hide it)
function RowActions({ editTo, onDelete }) {
  const { t } = useLanguage()

  return (
    <div className="row-actions">
      {editTo && (
        <Link
          to={editTo}
          className="icon-btn"
          title={t('editBtn')}
          aria-label={t('editBtn')}
        >
          <EditIcon />
        </Link>
      )}
      {onDelete && (
        <button
          type="button"
          className="icon-btn icon-btn--danger"
          onClick={onDelete}
          title={t('deleteBtn')}
          aria-label={t('deleteBtn')}
        >
          <TrashIcon />
        </button>
      )}
    </div>
  )
}

export default RowActions