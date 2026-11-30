var expect = require('chai').expect;

describe('Transaction', () => {

    describe('#getStatus()', () => {

        it('should return TRASHED when transaction is trashed', () => {
            let transaction = new Transaction();
            transaction.payload = { trashed: true, posted: true, checked: true };

            expect(transaction.getStatus()).to.equal(TransactionStatus.TRASHED);
        });

        it('should return TRASHED when trashed even if not posted', () => {
            let transaction = new Transaction();
            transaction.payload = { trashed: true, posted: false, checked: false };

            expect(transaction.getStatus()).to.equal(TransactionStatus.TRASHED);
        });

        it('should return DRAFT when not posted and not trashed', () => {
            let transaction = new Transaction();
            transaction.payload = { trashed: false, posted: false, checked: false };

            expect(transaction.getStatus()).to.equal(TransactionStatus.DRAFT);
        });

        it('should return CHECKED when posted and checked and not trashed', () => {
            let transaction = new Transaction();
            transaction.payload = { trashed: false, posted: true, checked: true };

            expect(transaction.getStatus()).to.equal(TransactionStatus.CHECKED);
        });

        it('should return UNCHECKED when posted but not checked and not trashed', () => {
            let transaction = new Transaction();
            transaction.payload = { trashed: false, posted: true, checked: false };

            expect(transaction.getStatus()).to.equal(TransactionStatus.UNCHECKED);
        });

    });

    describe('#setUrls()', () => {

        const sentUrls = (transaction: Transaction) => JSON.parse(JSON.stringify(transaction.payload)).urls;

        it('should send an empty list when clearing urls', () => {
            let transaction = new Transaction();
            transaction.payload = { urls: ['https://a.com'] };

            transaction.setUrls([]);

            expect(sentUrls(transaction)).to.deep.equal([]);
        });

        it('should send an empty list when given no urls', () => {
            let transaction = new Transaction();
            transaction.payload = { urls: ['https://a.com'] };

            transaction.setUrls(null);

            expect(sentUrls(transaction)).to.deep.equal([]);
        });

        it('should replace existing urls', () => {
            let transaction = new Transaction();
            transaction.payload = { urls: ['https://a.com'] };

            transaction.setUrls(['https://b.com']);

            expect(sentUrls(transaction)).to.deep.equal(['https://b.com']);
        });

    });

});
