import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LaporanPersediaanController::index
* @see app/Http/Controllers/LaporanPersediaanController.php:14
* @route '/laporan-persediaan'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/laporan-persediaan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LaporanPersediaanController::index
* @see app/Http/Controllers/LaporanPersediaanController.php:14
* @route '/laporan-persediaan'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LaporanPersediaanController::index
* @see app/Http/Controllers/LaporanPersediaanController.php:14
* @route '/laporan-persediaan'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LaporanPersediaanController::index
* @see app/Http/Controllers/LaporanPersediaanController.php:14
* @route '/laporan-persediaan'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\LaporanPersediaanController::index
* @see app/Http/Controllers/LaporanPersediaanController.php:14
* @route '/laporan-persediaan'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LaporanPersediaanController::index
* @see app/Http/Controllers/LaporanPersediaanController.php:14
* @route '/laporan-persediaan'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LaporanPersediaanController::index
* @see app/Http/Controllers/LaporanPersediaanController.php:14
* @route '/laporan-persediaan'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

const laporanPersediaan = {
    index: Object.assign(index, index),
}

export default laporanPersediaan