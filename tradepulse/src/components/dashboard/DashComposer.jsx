const DashComposer = () => {
    return (
        <div className="dash-card dash-composer">
            <img
                className="dash-composer-avatar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc0SRgzY75xaRQ52fMYRU4oFoeHSb2Bqb9UMQoTRhxS4G02v6Ea89fNaxND79nVI7UXwxd629XoCif27Ugp0RjKawKBfwRmGw06njXfy8h1jkaecfAiSITYVh7dlZqCYEDoAQfNFlQ2aJ_uCU3S1tJhyRDcnPhlYpGPmnjuyXGqZQ91MagpSiEySSgBidXn1yfuIn8Ltqzh96E8BgcWiTyuWDkmgRas_Bk4wwRl8q876tT6ps9wXMJYCN-uoblrToC7ddFx1ei8W9B"
                alt="User Avatar"
            />
            <input
                className="dash-composer-input"
                type="text"
                placeholder="Share a market insight or list a product..."
            />
            <button className="dash-composer-action" aria-label="Add product">
                <span className="material-symbols-outlined">add_shopping_cart</span>
            </button>
            <button className="dash-composer-action" aria-label="Add image">
                <span className="material-symbols-outlined">image</span>
            </button>
        </div>
    );
};

export default DashComposer;
