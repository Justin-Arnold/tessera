<script setup lang="ts">
definePageMeta({
    middleware: ['authenticated'],
	layout: 'dashboard'
})


const { user } = useUserSession()
const projectTitle = ref('')

const { data: projects } = await useFetch('/api/projects')

async function createProject(data) {
    alert(JSON.stringify(data))
}
</script>

<template>
	<UDashboardPanel>
		<template #header>
			<UDashboardNavbar />
			
            <div v-if="!projects?.projects">
                No projects found.

                <UForm @submit="createProject">
                    <UInput v-model="projectTitle" placeholder="Project Title" />
                    <UButton type="submit">Create Project</UButton>
                </UForm>
            </div>
		</template>
	</UDashboardPanel>
</template>