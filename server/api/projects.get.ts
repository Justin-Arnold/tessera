import { db } from '~~/server/database/client';
import { projects } from '~~/server/database/schema';

export default defineEventHandler(async () => {
    const [allUserProjects] = await db
        .select()
        .from(projects);

    return {
        projects: allUserProjects
    };
});