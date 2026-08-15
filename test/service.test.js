import cds from '@sap/cds'

const { GET, expect } = cds.test(import.meta.dirname + '/..')

describe('CatalogService', () => {
  it('serves the OData $metadata document', async () => {
    const { status, data } = await GET`/odata/v4/catalog/$metadata`
    expect(status).to.equal(200)
    expect(data).to.contain('ListOfBooks')
  })

  it('lists books with sample data', async () => {
    const { status, data } = await GET`/odata/v4/catalog/ListOfBooks`
    expect(status).to.equal(200)
    expect(data.value.length).to.be.greaterThan(0)
  })
})
