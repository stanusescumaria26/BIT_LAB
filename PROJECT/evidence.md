# Însemnări de lucru / Work notes · Bit & Byte Lab

Completați numai secțiunile corespunzătoare limbii grupei. Sunt suficiente câteva rânduri pentru fiecare observație.
Complete only the sections for your group's language. A few lines are enough.
Păstrați atât predicția formulată înaintea testului, cât și concluzia de după test, chiar dacă rezultatele vă contrazic predicția.
Keep your prediction before the test and your conclusion afterwards, even if they disagree.

## RO · S05

- Predicția mea înaintea rulării testului (intrare → rezultat așteptat):
- Rezultatul observat și comparația cu predicția:
- Ce am modificat în lab.js și de ce:
- Confirmarea că modificarea apare în repository-ul meu după push:

### Informații necesare pentru reluarea lucrului

- Adresa repository-ului meu (URL):
- Folderul de pe calculator în care lucrez:
- Etapa încheiată și ramura folosită:
- Prima verificare pe care o voi face la următorul seminar:

## RO · S06

- Problema observată (intrare / rezultat așteptat / rezultat obținut):
- Ipoteza mea înainte de a consulta Gemini:
- Resursa consultată: Gemini / răspunsul didactic de rezervă:
- O afirmație precisă din răspunsul consultat:
- Rezultatul pe care îl prezice această afirmație pentru testul ales:
- Testul (intrare / rezultat așteptat / rezultat obținut), înainte și după remediere, dacă este relevant:
- Concluzia mea: ce susțin rezultatele și ce nu pot demonstra:
- Adresa sesizării (issue):
- Adresa cererii de modificare (pull request):
- Confirmarea că am integrat PR-ul, am revenit pe ramura main și am actualizat copia locală prin pull:
- Prima verificare pe care o voi face în S07:

## RO · S07

- Varianta atribuită: A (paritate pară / even) / B (paritate impară / odd):
- Testul 1, intrarea 3 (doi biți cu valoarea 1): rezultat așteptat / rezultat obținut:
- Testul 2, intrarea 7 (trei biți cu valoarea 1): rezultat așteptat / rezultat obținut:
- Testul 3, intrarea invalidă 256: rezultat așteptat / rezultat obținut:
- Instrucțiuni de pornire și limitări relevante (actualizez și README):
- Dacă am solicitat clarificări unui instrument de inteligență artificială în S07: ce informații am folosit și cum le-am verificat:
- Adresa șablonului comun din care am creat repository-ul:

Salvați aceste însemnări înainte de commitul final. După ultimul push, verificați proiectul dintr-o clonă nouă.
În Moodle, consemnați identificatorul SHA al commitului final și rezultatul verificării din clona nouă. Nu înscrieți în acest fișier identificatorul commitului care îl conține: modificarea fișierului ar necesita un alt commit, cu un alt identificator.

## EN-GB · S05

- Prediction before running (input → expected result):
- Prediction before running (input → expected result):
  - 0 → binary 00000000, hex 00
  - 5 → binary 00000101, hex 05
  - 255 → binary 11111111, hex FF
  - Reasoning: A byte has 8 bits, and each group of 4 bits is one hex digit, so i add 0 in front when the result is too short.
- Observed result and comparison with my prediction: 
My values were correct, the same as in the S05 Lesson
At local tests: Bit and Byte Lab, stage S05 the result after "Run tests" before editing is: 26 passed, 0 failed, 5 unimplemented.

0: binary 00000000, hex Not implemented yet
5: binary 00000101, hex Not implemented yet
255: binary 11111111, hex Not implemented yet
Comparison: The hex is not implemented yet because toHex8 is not implemented.
After editing: 31 passed, 0 failed, 0 unimplemented. 0 → 00, 5 → 05, 255 → FF. This matches my corrected predictions.
- What I changed in lab.js and why:
I changed the return null, because it returned nothing.
toString(16) ensures that the input is in base 16 as text. The value doesn't change, only how it's written
toUpperCase() makes it an upper case
padStart(2, "0") adds 0 in front until there are 2 characters
- Confirmation: the change appears in my repository after pushing: Yes, commit 1ab5461 is visible on GitHub and lab.js shows the new return line.
 0 → 00, 5 → 05, 255 → FF, 128 → 80. This matches my initial predictions.


### What I need to resume work

- My repository URL: https://github.com/stanusescumaria26/BIT_LAB
- Local folder: C:\Users\Laptop 1\Desktop\CSIE IE 2026-2027\BIT_Repo\BIT_LAB
- Completed stage and branch: S05, main
- First check at the next seminar: open this folder and run git status

## EN-GB · S06

Firstly, I checked what i did in S05. 
I verified in terminal that the branch is main, the working tree is clean,nothing to comit and everything is up to date.
Run tests gives the same result 31/0/0.

  My predictions for the values:
  for signed, the leftmost bit is -128, so we add -128 when we add the powers of 2.
  0: 00000000 = 0(signed)
  127: 01111111 = 127(signed)
  128: 10000000 = -128(signed)
  129: 10000001 = -127(signed)
  255: 11111111 = -1(signed)
- Observed problem (input / expected / observed): 
128/-128/128 => not correct
The other values give the correct output when tested on PROJECT/index.html.
When i run tests i get 34/2/0
The rows which fail
Signed interpretation 128     	-128       	128	            Fail
Signed: all 256 values	        256/256 correct	       255/256; 128: 128 / -128       	Fail

- My hypothesis before consulting Gemini: I suspect 128 gives the wrong result because  for unsigned values are [0,255] and for unsigned are [-128,127], but the function may consider the leftmost bit always 0. When translating the value 128, it doesnt subtract 256(the diff from 128 and -128) 

My hypothesis before consultation: what i wrote above
Observation that would contradict it: 129 has the output -127
What I know from the run so far: it gives the wrong result for 128
What remains to be checked: the function

- I used: Gemini / prepared fallback response: prepared fallback response
- One precise claim from that response: something is wrong, the condition might use > where it should use >=", because you can check what it means for 128
- What the claim predicts for my chosen test: for input 128 the program shows 128, and for 129 it shows -127
- Test (input / expected / observed), before and after the fix if relevant: 
before: input 128, binary 10000000, expected signed -128, observed signed 128, 127 shows 127, 129 shows -127.
S06 before the fix: 34 passed, 3 failed, 0 unimplemented. My custom test expects -128 and observes 128.
After the fix (changed > to >=): 37 passed, 0 failed, 0 unimplemented. 128 gives -128.
Changing > to >= in asSigned8 made 128 give -128, and all S06 tests passed. 
- My conclusion: what the results support and what they do not prove:I keep my hypothesis because the binary for 128 is correct, but its signed value is wrong. This does not prove which line causes it, and no fix has been tested yet.
- Issue URL: https://github.com/stanusescumaria26/BIT_LAB/issues/1
- Pull request URL: [pending until the PR is created.](https://github.com/stanusescumaria26/BIT_LAB/pull/2)
- Confirmation: I merged the PR, switched to main and pulled: I merged the PR, switched to main and pulled: pending integration check.
- First check in S07: open BIT_LAB on main, run git status, then run the S06 tests.

## EN-GB · S07

- Assigned variant: A (even) / B (odd): B 
The function parityBit8 returns the parity bit. My variant is B (odd) so that means the no of 1s in the byte + the parity bit must be odd. That means for 3 => p=1, for 7 => p=0 and for 256 it should not work cause our byte 
- Test 1, input 3 (two 1 bits): expected / observed result: 
3 = 00000011, k=2, p=1 k+p=3(odd)
expected 1, observed 1
- Test 2, input 7 (three 1 bits): expected / observed result: 
7 = 00000111, k=3, p=0 k+p=3(odd)
expected 0, observed 0
- Test 3, invalid input 256: expected / observed result: 
It should give an error as our byte ranges from 0 to 255
expected rejection, observed rejected
If the number of 1 bits is even, my mode appends 1; if it is odd, it appends 0. The function returns only p.
Before implementation
First run: 38 passed, 0 failed, 7 unimplemented. My three new tests were not included.
Second run: 39 passed, 0 failed, 9 unimplemented.
3: unimplemented
7: unimplemented
256: passed (rejected)

After changing the function : 48 passed, 0 failed, 0 unimplemented.


- Run instructions and relevant limitations (also update README): Variant B (odd parity) implemented. Variant A not implemented.
- If I requested AI clarification in S07: what I used and how I checked it: AI use: I asked Claude to explain the rule, the tests and the helper call. I wrote the return line and checked it with the S07 tests.
- Address of the shared template from which I created my repository: https://github.com/antonioclim/BBS-bit-byte-starter

Save these notes before the final commit. After the last push, check the project from a fresh clone.
Put the final SHA and fresh-clone result in Moodle. Do not insert this file's own commit SHA here: editing it would create another version.
