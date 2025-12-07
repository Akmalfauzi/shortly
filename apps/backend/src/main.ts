import { createApplication } from './container';
import { AppConfig } from './config/app.config';

const app = createApplication();

app.listen(AppConfig.PORT);