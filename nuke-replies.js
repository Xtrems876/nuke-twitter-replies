async function bulkDeleteTwitterReplies(handle, limit = 312) {
    if (!handle) return console.error("Provide your handle (e.g., 'Xtrems876')");
    
    const handleClean = handle.replace('@', '');
    const userStatusPath = `/${handleClean}/status/`;
    let deletedCount = 0;

    for (let i = 0; i < limit; i++) {
        const findTarget = () => Array.from(document.querySelectorAll('article'))
            .find(a => a.querySelector(`a[href^="${userStatusPath}"]`));

        let target = findTarget();
        if (!target) {
            window.scrollBy(0, 1000);
            await new Promise(r => setTimeout(r, 2000));
            target = findTarget();
            if (!target) break;
        }

        try {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            await new Promise(r => setTimeout(r, 500));

            const moreBtn = target.querySelector('[aria-label="Więcej"], [aria-label="More"]');
            if (!moreBtn) continue;
            moreBtn.click();
            await new Promise(r => setTimeout(r, 800));

            const menuItems = Array.from(document.querySelectorAll('[role="menuitem"]'));
            const deleteMenuBtn = menuItems.find(el => 
                (el.innerText.includes('Delete') || el.innerText.includes('Usuń'))
            );

            if (deleteMenuBtn) {
                deleteMenuBtn.click();
                await new Promise(r => setTimeout(r, 1000));

                const confirmBtn = Array.from(document.querySelectorAll('button, [role="button"]')).find(b => {
                    const text = b.innerText.trim();
                    return (text === 'Delete' || text === 'Usuń') && !b.closest('article');
                });

                if (confirmBtn) {
                    confirmBtn.click();
                    deletedCount++;
                    console.log(`Deleted: ${deletedCount}/${limit}`);
                    await new Promise(r => setTimeout(r, 2000));
                }
            } else {
                // Not your tweet or menu failed, close and skip
                document.body.click();
                await new Promise(r => setTimeout(r, 500));
            }
        } catch (err) {
            console.error("Error skipping...", err);
            document.body.click();
        }
    }
    console.log(`Finished! Total deleted: ${deletedCount}`);
}

bulkDeleteTwitterReplies('@Xtrems876');
