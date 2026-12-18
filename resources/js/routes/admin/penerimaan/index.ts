import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::index
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:20
* @route '/admin/penerimaan'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/penerimaan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::index
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:20
* @route '/admin/penerimaan'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::index
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:20
* @route '/admin/penerimaan'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::index
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:20
* @route '/admin/penerimaan'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::index
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:20
* @route '/admin/penerimaan'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::index
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:20
* @route '/admin/penerimaan'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::index
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:20
* @route '/admin/penerimaan'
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

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::store
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:37
* @route '/admin/penerimaan'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/penerimaan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::store
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:37
* @route '/admin/penerimaan'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::store
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:37
* @route '/admin/penerimaan'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::store
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:37
* @route '/admin/penerimaan'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PenerimaanProdukController::store
* @see app/Http/Controllers/Admin/PenerimaanProdukController.php:37
* @route '/admin/penerimaan'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const penerimaan = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
}

export default penerimaan