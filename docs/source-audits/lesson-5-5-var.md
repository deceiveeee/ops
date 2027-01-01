# Value at Risk in Finance Foundations 5.5.7

## Scope and sources

This is a supplementary Investing Studio exercise after the histogram in
*Empirical Properties of Stock Returns*. The existing MIT 15.401 Fall 2008
Lecture 12 credit covers the surrounding lesson. The new material draws on
written sources independently of the lecture, with no new slides or video.

1. [Basel Committee, MAR10.17](https://www.bis.org/committees/bcbs/basel-framework/standard/mar/10/inforce/2022-01-01/published/2019-12-15), published 15 December 2019, effective 1 January 2022. The definition specifies a holding period and a confidence level.
2. [R stats 4.7.0, Sample Quantiles, type 1](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html). The inverse empirical distribution selects the first sorted loss whose cumulative share reaches the chosen level.
3. [Lehman Brothers Holdings Inc., Form 10-Q for 28 February 2007, pp. 70–71](https://www.sec.gov/Archives/edgar/data/806085/000110465907027106/a07-10130_110q.htm). The Value-at-Risk discussion defines the one-day 95% measure, explains its limitations and reports the historical simulation result.

## Coverage and checks

| Learner action | Prerequisite | Evidence and verification |
| --- | --- | --- |
| Read the one-day loss cutoff | Gains, losses and the histogram's left tail | Sources 1 and 3. The confidence level covers outcomes through the cutoff on the loss side. The previous normal interval covers the center of a distribution. |
| Compare 95% and 99% | Rank outcomes from best to worst and count the ones beyond the selected rank | Source 2 and an original Investing Studio example. The 100 scenarios have equal weight. The first 94 lose less than $200 or gain money. The last six lose $200, $240, $300, $360, $450 and $900. The 95th loss has five larger losses and the 99th has one. Both levels leave the $900 loss possible. |
| Interpret a reported estimate independently | Relate the percentage beyond a cutoff to a one-day loss | Source 3. The reported VaR as of 28 February was $75 million. The quarterly average was $63 million. A 95% cutoff leaves about 5% probability above it under the model. Neither a guaranteed maximum nor a probability of losing exactly $75 million follows. Feedback allows retries without changing completion or grading. |

The exercise isolates the effect of confidence while holding the outcomes
fixed. Lehman weighted recent observations more heavily over a four-year
history. The simplified exercise does not reproduce its model. Future losses
can exceed even the largest sample observation.
