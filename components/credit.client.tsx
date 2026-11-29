/** @format */

import Link from "next/link";
import { canonicalAuthorName } from "~/lib/author-credits";
import styles from "./credit.client.module.scss";

export default function CreditLink({ author }: { author: string }) {
	author = canonicalAuthorName(author);
	return (
		<Link className={styles["credit-link"]} href={"/credit/" + encodeURI(author)}>
			{author}
		</Link>
	);
}
