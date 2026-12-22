export class HomePage {
    constructor(page) {
        this.page = page;
        this.categoryLink = page.locator('[data-test="nav-categories"]');
        this.handToolsLink = page.locator('[data-test="nav-hand-tools"]');
    }
}