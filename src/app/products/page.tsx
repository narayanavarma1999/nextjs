import Link from 'next/link'
import React from 'react'

function ProductList() {
    return (
        <>
            <div>ProductList</div>
            <h2><Link href="/products/1">Product 1</Link></h2>
            <h2><Link href="/products/2">Product 2</Link></h2>
            <h2><Link href="/products/3">Product 3</Link></h2>
        </>
    )
}

export default ProductList