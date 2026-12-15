import { provideZonelessChangeDetection } from '@angular/core'
import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser'
import { AppComponent } from './app/app.component'
import { config } from './app/app.config.server'

// Source files load from the page's own origin, which serves the build's files as pages are prerendered, too
const bootstrap = (context: BootstrapContext) => bootstrapApplication(AppComponent, {
    ...config,
    providers: [
        provideZonelessChangeDetection(),
        ...config.providers
    ]
}, context)

export default bootstrap
