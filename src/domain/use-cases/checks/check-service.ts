interface CheckServiceUseCase {
    execute(url: string) : Promise<boolean>;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;


export class CheckService implements CheckServiceUseCase {

    constructor(
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {}
    
    public async execute(url: string) {

        try {
            const response = await fetch(url);
            
            if (!response.ok) throw new Error("Failed to fetch URL");

            this.successCallback();
            
            return true;
        } catch (error) {
            this.errorCallback(error as string);
            return false;
        }
    
    }

}