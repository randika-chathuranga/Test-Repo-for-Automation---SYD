import { expect, Page } from "@playwright/test"

type QuestionAnswer = {
    question: string;
    answer: string;
};

export default class AttendeeDetails {
    page: Page
    constructor(page: Page){
        this.page = page;
    }
    //locators
    title = () => this.page.getByRole('combobox', { name: 'Title' });
    titleDropdown = (selectedTitle: string) => this.page.getByText(selectedTitle, { exact: true });
    specialInstruction = () => this.page.getByRole('textbox', { name: 'Special Instruction' });
    relationship = () => this.page.getByRole('textbox', { name: 'Relationship' });
    reference = () => this.page.getByRole('textbox', { name: 'Reference' });
    mobile = () => this.page.getByRole('textbox', { name: 'Mobile' });
    lastName = () => this.page.getByRole('textbox', { name: 'Last Name' });
    firstName = () => this.page.getByRole('textbox', { name: 'First Name' });
    email = () => this.page.getByRole('textbox', { name: 'Email', exact: true});
    displayName = () => this.page.getByRole('textbox', { name: 'Displayname' });
    company = () => this.page.getByRole('textbox', { name: 'Company' });
    cateringNote = () => this.page.getByRole('textbox', { name: 'Catering Note' });
    age = () => this.page.getByRole('textbox', { name: 'Age' });
    genderOption = (label: string) => this.page.getByLabel(label, { exact: true });
    continueButton = () => this.page.getByRole('button', {name: 'Continue'});
    bookNowButton = () => this.page.getByRole('button', {name: 'Book now'});

    //locators for questions
    question01 = (label: string) => this.page.getByLabel(label, { exact: true });
    question02 = (label: string) => this.page.getByLabel(label, { exact: true });
    question03 = () => this.page.getByRole('combobox', { name: 'Was there anything you felt was missing' });
    selectedOptionForquestion03 = (selectedOption: string) => this.page.getByText(selectedOption, { exact: true });
    question04 = (label: string) => this.page.getByLabel(label, { exact: true });


    public async checkAvailabilityOfAttendeeFields(clientTestData: any){
        const redirectUrlSubstring = 'EventBooking#/attendee-capture?';  
        
        try {
                await Promise.all([
                    this.page.waitForURL(
                        url => url.toString().includes(redirectUrlSubstring),{ timeout:20000 }
                    )
                ]);
                console.log('Successfully redirected');
            } 
        catch {
                console.log('Failed to redirect');
                return;
            }

        await this.page.waitForLoadState('networkidle');
        const titleDropdownValue = clientTestData.attendeeCaptureProfileFields.titleDropdown.title;
        const specialInstructionInput = clientTestData.attendeeCaptureProfileFields.specialInstruction.inputData;
        const relationshipInput = clientTestData.attendeeCaptureProfileFields.relationship.inputData;
        const referenceInput = clientTestData.attendeeCaptureProfileFields.reference.inputData;
        const mobileInput = clientTestData.attendeeCaptureProfileFields.mobile.inputData;
        const lastNameInput = clientTestData.attendeeCaptureProfileFields.lastName.inputData;
        const firstNameInput = clientTestData.attendeeCaptureProfileFields.firstName.inputData;
        const emailInput = clientTestData.attendeeCaptureProfileFields.email.inputData;
        const displayNameInput = clientTestData.attendeeCaptureProfileFields.displayName.inputData;
        const companyInput = clientTestData.attendeeCaptureProfileFields.company.inputData;
        const cateringNoteInput = clientTestData.attendeeCaptureProfileFields.cateringNote.inputData;
        const ageInput = clientTestData.attendeeCaptureProfileFields.age.inputData;
        const gender = clientTestData.attendeeCaptureProfileFields.gender.selected;


        await this.page.waitForTimeout(20000);
        if (await this.title().isVisible()) {
            await this.title().click();
            await this.titleDropdown(titleDropdownValue).waitFor({ state: 'visible' });
            await this.titleDropdown(titleDropdownValue).click();
        }
        if(await this.specialInstruction().isVisible()){
            await this.specialInstruction().fill(specialInstructionInput);
        }
        if(await this.relationship().isVisible()){
            await this.relationship().fill(relationshipInput);
        }
        if (await this.reference().isVisible()) {
            await this.reference().fill(referenceInput);
        }
        if (await this.mobile().isVisible()) {
            await this.mobile().fill(mobileInput);
        }
        if (await this.lastName().isVisible()) {
            await this.lastName().fill(lastNameInput);
        }
        if (await this.firstName().isVisible()) {
            await this.firstName().fill(firstNameInput);
        }
        if (await this.email().isVisible()) {
            await this.email().fill(emailInput);
        }
        if (await this.displayName().isVisible()) {
            await this.displayName().fill(displayNameInput);
        }
        if (await this.company().isVisible()) {
            await this.company().fill(companyInput);
        }
        if (await this.cateringNote().isVisible()) {
            await this.cateringNote().fill(cateringNoteInput);
        }
        if (await this.age().isVisible()) {
            await this.age().fill(ageInput);
        }
        if (await this.genderOption(gender).count() > 0 && await this.genderOption(gender).isVisible()) {
            await this.genderOption(gender).check();
        }
        if(clientTestData.questionsAndAnswers.length > 0){
            await this.answerForLinkedQuestions(clientTestData.questionsAndAnswers);
        }else {
            console.warn("No linked questions to answer");
        }
        
    }

    

    public async answerForLinkedQuestions(questionsAndAnswers: QuestionAnswer[]){

        if (!Array.isArray(questionsAndAnswers)) {
        throw new Error(
          `questionsAndAnswers must be an array, got: ${typeof questionsAndAnswers}`
        );
        }

        for (const { question, answer } of questionsAndAnswers) {


        if (question === 'Have you ever participated in any programs') {
            const option = this.question01(answer);

            if (await option.count() > 0) {
                await option.waitFor({ state: 'visible' });
                await option.check();
            }
        }


        if (question === 'What interested you') {
            const option = this.question02(answer);

            if (await option.count() > 0) {
                await option.waitFor({ state: 'visible' });
                await option.check();
            }
        }


        if (question === 'What are required ingredients for a cake') {
            const option = this.question04(answer);

            if (await option.count() > 0) {
                await option.waitFor({ state: 'visible' });
                await option.check();
            }
        }
    }

    }


    public async continueAfterAttendeeFormFill(){
        await this.continueButton().click();
    }


    public async clickBookNowButtonFromCartPage(){
        const redirectUrlSubstring = 'EventBooking#/event-cart';  
        
        try {
                await Promise.all([
                    this.page.waitForURL(
                        url => url.toString().includes(redirectUrlSubstring),{ timeout:20000 }
                    )
                ]);
                console.log('[INFO] Successfully redirected to Cart page');
            } 
        catch {
                throw new Error('Failed to redirect');
            }

        await this.bookNowButton().click(); 
    }
}