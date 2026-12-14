/**
 * Common base class for every user in the shopping system.
 * `role` is protected so child classes can use it; loginState is private.
 */
export abstract class User {
    protected role: string;
    private loginState = false;

    constructor(
        public userId: string,
        public name: string,
        public email: string,
        role: string
    ) {
        this.role = role;
    }

    /** Every concrete user must provide its own role description. */
    public abstract displayRole(): string;

    /** Shared concrete method inherited by Customer and Admin. */
    public login(): string {
        this.loginState = true;
        return `${this.name} logged in successfully.`;
    }

    public isLoggedIn(): boolean {
        return this.loginState;
    }

    /** Protected members are available to this class and its subclasses. */
    protected getProfileSummary(): string {
        return `${this.name} (${this.email})`;
    }
}
