# Can You Trust That Refund Citation?

“My parcel arrived damaged. What should I send?” A fluent answer giving a 30-day window sounds plausible. It also points to the wrong policy. In this small search engine, the first thing to test is the document ID.

![Four policy sheets with the second sheet highlighted](../Blog/retrieval-tests.svg)

1. **Question** — damaged photo
1. **Rank passages** — Compare weighted words with R1 through R4.
1. **Select R2** — Damaged items require a photo within seven days.
1. **Check the label** — Expected R2 and retrieved R2 agree.

The example uses synthetic policies. The answer quotes the top passage, so you can inspect each step without a model or an API key.

## Give the search engine a small exam

Policy search has four passages. R1 covers unopened goods, R2 damaged items, R3 card refunds and R4 downloads. The test pairs one question with each known answer. Run these commands in the repository.

~~~
python demo.py damaged photo
python demo.py card refund timing
python demo.py shattered parcel
~~~

The first two queries should return R2 and R3. The third returns `No evidence.` A person might connect “shattered” with “damaged”, but neither “shattered” nor “parcel” appears in the policy text.

## Look at the ranking before rewriting the answer

The program lowercases words, counts them and gives more weight to terms that appear in fewer passages. It normalizes each vector and computes a dot product. This compares the direction of the word weights, so a long passage does not win just by containing more words.

Only positive scores qualify. Try `python demo.py photo download`. Both R2 and R4 now have a reason to match. The program still prints a single citation. A real support agent might need to ask which product the customer means.

## Read a perfect score carefully

Each test has one relevant passage. Recall@1 here is the fraction of questions whose first result is that passage. The recorded run scored 4 out of 4. Running the third command above still prints 1.0 because the score uses the fixed test set, separate from the question you typed.

## Try it yourself

Add “shattered parcel” with expected label R2 to CASES. The baseline should fall to 4/5. Try a synonym mapping and test a different paraphrase before trusting the change.

[Lab source ↗](https://github.com/Ceyit-Amine/policy-search)   [Test output ↗](https://github.com/Ceyit-Amine/policy-search/blob/main/EVIDENCE.md)

[← Portfolio](../README.md)
