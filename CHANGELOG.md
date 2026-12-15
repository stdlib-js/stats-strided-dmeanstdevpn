# CHANGELOG

> Package changelog.

<section class="release" id="unreleased">

## Unreleased (2026-12-15)

<section class="bug-fixes">

### Bug Fixes

-   [`b09c612`](https://github.com/stdlib-js/stdlib/commit/b09c612f9be0a34d98f1363ef795cb26d4b0525b) - use `offsetOut` when the output stride is negative [(#16735)](https://github.com/stdlib-js/stdlib/pull/16735)

</section>

<!-- /.bug-fixes -->

<section class="breaking-changes">

### BREAKING CHANGES

-   [`12ebec1`](https://github.com/stdlib-js/stdlib/commit/12ebec1a486225e13d28f4eef63394978bd1a428): use separate output arrays

    -   To migrate, users should provide separate output arrays instead of a single array for storing both the mean and variance. This change stems from a desire to unify the API design for strided functions returning multiple scalars values, some of which may require different precision (e.g., returning a count).

</section>

<!-- /.breaking-changes -->

<section class="commits">

### Commits

<details>

-   [`12ebec1`](https://github.com/stdlib-js/stdlib/commit/12ebec1a486225e13d28f4eef63394978bd1a428) - **refactor:** update `stats/strided/dmeanvarpn` to use separate output arrays [(#16966)](https://github.com/stdlib-js/stdlib/pull/16966) _(by Ujjwal Verma, Athan Reines)_
-   [`f82b54b`](https://github.com/stdlib-js/stdlib/commit/f82b54b5e08de9cea9aaf6e6d179960bc583f3e9) - **docs:** update Markdown equation elements _(by stdlib-bot)_
-   [`60fa32a`](https://github.com/stdlib-js/stdlib/commit/60fa32af22c74ab1576032702a40bc7d94329b86) - **docs:** fix C examples [(#16736)](https://github.com/stdlib-js/stdlib/pull/16736) _(by Subham Mahapatra)_
-   [`b09c612`](https://github.com/stdlib-js/stdlib/commit/b09c612f9be0a34d98f1363ef795cb26d4b0525b) - **fix:** use `offsetOut` when the output stride is negative [(#16735)](https://github.com/stdlib-js/stdlib/pull/16735) _(by Subham Mahapatra)_
-   [`2e01a60`](https://github.com/stdlib-js/stdlib/commit/2e01a608e7bf79369cedb902784df5527c764e74) - **bench:** refactor to use dynamic memory allocation in `stats/strided` [(#11700)](https://github.com/stdlib-js/stdlib/pull/11700) _(by Uday Kakade)_
-   [`d6c72a0`](https://github.com/stdlib-js/stdlib/commit/d6c72a042cca76e97759951cdbf89375b784e16a) - **bench:** refactor to use string interpolation in `stats/strided` [(#11359)](https://github.com/stdlib-js/stdlib/pull/11359) _(by Karan Anand)_

</details>

</section>

<!-- /.commits -->

<section class="contributors">

### Contributors

A total of 5 people contributed to this release. Thank you to the following contributors:

-   Athan Reines
-   Karan Anand
-   Subham Mahapatra
-   Uday Kakade
-   Ujjwal Verma

</section>

<!-- /.contributors -->

</section>

<!-- /.release -->

<section class="release" id="v0.1.1">

## 0.1.1 (2026-02-07)

No changes reported for this release.

</section>

<!-- /.release -->

<section class="release" id="v0.1.0">

## 0.1.0 (2026-01-29)

<section class="features">

### Features

-   [`94dff3a`](https://github.com/stdlib-js/stdlib/commit/94dff3ae7ded1d34a02388dd2699caab1d06535c) - add `stats/strided/dmeanstdevpn`

</section>

<!-- /.features -->

<section class="commits">

### Commits

<details>

-   [`2035f34`](https://github.com/stdlib-js/stdlib/commit/2035f344a1a469278042b7532f034dc6119933b3) - **docs:** add function documentation _(by Athan Reines)_
-   [`d87c1e7`](https://github.com/stdlib-js/stdlib/commit/d87c1e7dac3e47d1c9030c1f3f95b1ac260532b9) - **refactor:** update paths _(by Gururaj Gurram)_
-   [`94dff3a`](https://github.com/stdlib-js/stdlib/commit/94dff3ae7ded1d34a02388dd2699caab1d06535c) - **feat:** add `stats/strided/dmeanstdevpn` _(by Gururaj Gurram)_

</details>

</section>

<!-- /.commits -->

<section class="contributors">

### Contributors

A total of 2 people contributed to this release. Thank you to the following contributors:

-   Athan Reines
-   Gururaj Gurram

</section>

<!-- /.contributors -->

</section>

<!-- /.release -->

