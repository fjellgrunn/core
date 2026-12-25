# Connecting @fjell/core

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Where it fits

Share the vocabulary for reading an Item and classifying a failure when two backends sit behind one service. A common operation name cannot make two stores share a transaction or return an equally fresh result.

The [example](usage.md) makes one point observable. The same public API offers exact and normalized key comparisons. Choose deliberately at a wire boundary. The two clubs in this exercise have different registration keys. A normalized match can combine identifiers. The comparison does not change the types in storage.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/types](https://getfjell.com/types.html?language=typescript) | Record the Item kind and its nearest parent in the type of the key. |
| [@fjell/validation](https://getfjell.com/validation.html?language=typescript) | Enforce the same order when accepting an untyped HTTP payload. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/package.json) are listed below.

[@fjell/logging](https://getfjell.com/logging.html?language=typescript), [@fjell/types](https://getfjell.com/types.html?language=typescript), [@fjell/validation](https://getfjell.com/validation.html?language=typescript).

## Try the boundary in your application

Read a missing key and then disconnect a test reader. A service outage must remain distinguishable from an absent row.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-identity) or [run the focused checks](playbooks.md).
