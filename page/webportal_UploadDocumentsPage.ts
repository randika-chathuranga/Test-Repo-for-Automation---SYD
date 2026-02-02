import { expect, Page } from "@playwright/test"
import ENV from "../utilities/env"
import path from 'path';
const clientTestData = JSON.parse(JSON.stringify(require("../clientTestData/"+ENV.ENV+".json")))

export default class uploadDocuments {
    page:Page

    constructor(page:Page) {
        this.page = page;
    }

    //Locators
    documentTypeField = () => this.page.getByText('Select document type');
    docTypeOption = (option: string) => this.page.getByRole('option', { name: option });
    uploadDocBtn = () => this.page.getByText('Document uploadAdd a file');
    continue = () => this.page.getByRole('button', { name: 'Continue' });

    //upload not/ upload later buttons (When continue is clicked on without uploading docs)
    uploadNow = () => this.page.getByRole('button', { name: 'Upload now' });
    uploadLater = () => this.page.getByRole('button', { name: 'Upload later' });

    //Actions
    async clickDocTypeDropdown () {
        await this.documentTypeField().click();
    }

    async selectDocType (docType: string) {
        await this.docTypeOption(docType).click();
    }

    async uploadDoc (docType: string) {
        console.log('[INFO] Uploading ' + docType + ' document...');
        const [filechooser] = await Promise.all([
            this.page.waitForEvent('filechooser'),
            this.uploadDocBtn().click()
        ]);
        
        const filePath = path.resolve(
            process.cwd(),
            'clientTestData',
            'testDocuments',
            `${docType}.docx`
            );

        await filechooser.setFiles(filePath);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(3000);
    }

    async selectUploadLater () {
        await this.uploadLater().click();
        await this.page.waitForLoadState('networkidle');
    }

    async selectUploadNow () {
        await this.uploadNow().click();
    }

    async clickContinue() {
        await this.continue().click();
        console.log('[INFO] Continuing from the document upload page...');
    }

}
