import { expect, APIRequestContext, APIResponse } from '@playwright/test'

import { TaskModel } from '../fixtures/task.model'

const BASE_API = process.env.BASE_API

function getBaseApi(): string {
    if (!BASE_API) {
        throw new Error('BASE_API is not defined in the environment')
    }

    return BASE_API
}

export async function deleteTaskByHelper(request: APIRequestContext, taskName: string): Promise<APIResponse> {
    const response = await request.delete(`${getBaseApi()}/helper/tasks/${encodeURIComponent(taskName)}`)
    expect(response.status()).toBe(204)
    return response
}

export async function postTask(request: APIRequestContext, task: TaskModel): Promise<APIResponse> {
    const response = await request.post(`${getBaseApi()}/tasks`, { data: task })
    expect(response.status()).toBe(201)
    return response
}