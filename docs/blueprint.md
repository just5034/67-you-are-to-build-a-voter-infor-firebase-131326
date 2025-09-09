# **App Name**: CivicLock

## Core Features:

- Address Lookup: Allows users to input their address and retrieve their relevant civic information (polling place, representatives) using a hardcoded dataset. The tool determines when a matching address is available.
- Information Display: Displays the user's polling place and list of representatives in a clear and organized manner after a successful lookup.
- Save Information: Saves the displayed civic information (polling place, representatives) to the browser's localStorage for persistent access.
- Personalized Portal: Checks localStorage on application start and, if civic information is saved, displays this information directly, skipping the address lookup form.
- Clear Information: Provides a 'Clear My Information' or 'Look up a different address' button to reset the application and clear the saved localStorage data.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5), evoking trust and authority.
- Background color: Very light blue (#E8EAF6), providing a calm and unobtrusive backdrop.
- Accent color: Soft orange (#FFAB40), used sparingly for key interactive elements to draw attention without overwhelming the user.
- Font: 'PT Sans', a humanist sans-serif, for both headlines and body text.
- Use simple, geometric icons to represent polling places and types of representatives.
- Employ a card-based layout to clearly present information, with a distinct separation between the lookup form and saved information display.