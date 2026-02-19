/**
 * FeedArticle — Reusable article card for the dashboard feed.
 *
 * Props:
 *   tag        – { label, className }          e.g. { label: 'Agriculture', className: 'dash-tag--agriculture' }
 *   time       – string                        e.g. '2h ago'
 *   title      – string
 *   description – string
 *   trend      – { type, icon, label }         e.g. { type: 'up', icon: 'trending_up', label: '+15%' }
 *   image      – { src, alt, location } | null  (optional hero image)
 *   votes      – number
 *   comments   – number
 *   actions    – array of { type, icon, label } e.g. [{ type: 'outline', icon: 'view_in_ar', label: 'Simulate' }]
 */
const FeedArticle = ({ tag, time, title, description, trend, image, votes, comments, actions }) => {
    const trendClass = trend.type === 'up' ? 'dash-trend-badge--up' : 'dash-trend-badge--stable';

    return (
        <article className="dash-card dash-article">
            <div className="dash-article-body">
                {/* Header: tag + time + more */}
                <div className="dash-article-top">
                    <div className="dash-article-meta">
                        <span className={`dash-tag ${tag.className}`}>{tag.label}</span>
                        <span className="dash-article-time">
                            <span className="dash-article-time-dot" />
                            {time}
                        </span>
                    </div>
                    <button className="dash-more-btn" aria-label="More options">
                        <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                </div>

                {/* Content: text + trend badge */}
                <div className="dash-article-content">
                    <div className="dash-article-text">
                        <h2>{title}</h2>
                        <p>{description}</p>
                    </div>
                    <div className={`dash-trend-badge ${trendClass}`}>
                        <span className="material-symbols-outlined">{trend.icon}</span>
                        <span>{trend.label}</span>
                    </div>
                </div>

                {/* Optional hero image */}
                {image && (
                    <div className="dash-article-img-wrap">
                        <div className="dash-article-img-overlay" />
                        <img src={image.src} alt={image.alt} />
                        {image.location && (
                            <div className="dash-article-img-label">
                                <span className="material-symbols-outlined">location_on</span>
                                {image.location}
                            </div>
                        )}
                    </div>
                )}

                {/* Footer: votes, comments, action buttons */}
                <div className="dash-article-footer">
                    <div className="dash-vote-group">
                        <div className="dash-vote-box">
                            <button className="dash-vote-btn" aria-label="Upvote">
                                <span className="material-symbols-outlined">arrow_upward</span>
                            </button>
                            <span className="dash-vote-count">{votes}</span>
                            <button className="dash-vote-btn" aria-label="Downvote">
                                <span className="material-symbols-outlined">arrow_downward</span>
                            </button>
                        </div>
                        <button className="dash-comment-btn">
                            <span className="material-symbols-outlined">chat_bubble</span>
                            {comments}
                        </button>
                    </div>
                    <div className="dash-article-actions">
                        {actions.map((action, i) => {
                            const btnClass =
                                action.type === 'outline'
                                    ? 'dash-btn-outline'
                                    : `dash-btn-solid ${action.type === 'navy' ? 'dash-btn-navy' : 'dash-btn-primary'}`;
                            return (
                                <button key={i} className={btnClass}>
                                    <span className="material-symbols-outlined">{action.icon}</span>
                                    {action.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </article>
    );
};

export default FeedArticle;
