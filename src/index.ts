import { crawlSiteAsync } from "./crawl";
import {writeCSVReport} from "./report";

async function main() {
    const args = process.argv.slice(2);

    if (args < 3) {
        console.log("not enough arguments provided");
        console.log(
            "usage: node dist/index.js <baseURL> <maxConcurrency> <maxPages>",
        );
        process.exit(1);
    }
    if (args > 3) {
        console.log("too many arguments provided");
        process.exit(1);
    }

    const baseURL = args[0];
    const maxConcurrency = Number(args[1]);
    const maxPages = Number(args[2]);

    if (!Number.isFinite(maxConcurrency) || maxConcurrency <= 0) {
        console.log("invalid maxConcurrency");
        process.exit(1);
    }
    if (!Number.isFinite(maxPages) || maxPages <= 0) {
        console.log("invalid maxPages");
        process.exit(1);
    }

    console.log(
        `starting crawl of: ${baseURL} (concurrency=${maxConcurrency}, maxPages=${maxPages})...`,
    );

    const pages = await crawlSiteAsync(baseURL, maxConcurrency, maxPages);

    console.log("Finished crawling.");
    const firstPage = Object.values(pages)[0];
    if (firstPage) {
        console.log(`First page record: ${firstPage["url"]} - ${firstPage["h1"]}`);
    }

    writeCSVReport(pages, "report.csv");

    process.exit(0);
}

await main();
