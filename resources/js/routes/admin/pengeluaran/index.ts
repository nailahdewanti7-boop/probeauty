import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::index
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:24
* @route '/admin/pengeluaran'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/pengeluaran',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::index
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:24
* @route '/admin/pengeluaran'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::index
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:24
* @route '/admin/pengeluaran'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::index
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:24
* @route '/admin/pengeluaran'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::index
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:24
* @route '/admin/pengeluaran'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::index
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:24
* @route '/admin/pengeluaran'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::index
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:24
* @route '/admin/pengeluaran'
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
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::store
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:42
* @route '/admin/pengeluaran'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/pengeluaran',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::store
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:42
* @route '/admin/pengeluaran'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::store
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:42
* @route '/admin/pengeluaran'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::store
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:42
* @route '/admin/pengeluaran'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\PengeluaranProdukController::store
* @see app/Http/Controllers/Admin/PengeluaranProdukController.php:42
* @route '/admin/pengeluaran'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const pengeluaran = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
}

export default pengeluaran