import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\RiwayatStokController::index
* @see app/Http/Controllers/RiwayatStokController.php:13
* @route '/riwayat-stok'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/riwayat-stok',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RiwayatStokController::index
* @see app/Http/Controllers/RiwayatStokController.php:13
* @route '/riwayat-stok'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\RiwayatStokController::index
* @see app/Http/Controllers/RiwayatStokController.php:13
* @route '/riwayat-stok'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RiwayatStokController::index
* @see app/Http/Controllers/RiwayatStokController.php:13
* @route '/riwayat-stok'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RiwayatStokController::index
* @see app/Http/Controllers/RiwayatStokController.php:13
* @route '/riwayat-stok'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RiwayatStokController::index
* @see app/Http/Controllers/RiwayatStokController.php:13
* @route '/riwayat-stok'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RiwayatStokController::index
* @see app/Http/Controllers/RiwayatStokController.php:13
* @route '/riwayat-stok'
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

const riwayatStok = {
    index: Object.assign(index, index),
}

export default riwayatStok