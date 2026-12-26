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

- Observed problem (input / expected / observed):
- My hypothesis before consulting Gemini:
- I used: Gemini / prepared fallback response:
- One precise claim from that response:
- What the claim predicts for my chosen test:
- Test (input / expected / observed), before and after the fix if relevant:
- My conclusion: what the results support and what they do not prove:
- Issue URL:
- Pull request URL:
- Confirmation: I merged the PR, switched to main and pulled:
- First check in S07:

## EN-GB · S07

- Assigned variant: A (even) / B (odd):
- Test 1, input 3 (two 1 bits): expected / observed result:
- Test 2, input 7 (three 1 bits): expected / observed result:
- Test 3, invalid input 256: expected / observed result:
- Run instructions and relevant limitations (also update README):
- If I requested AI clarification in S07: what I used and how I checked it:
- Address of the shared template from which I created my repository:

Save these notes before the final commit. After the last push, check the project from a fresh clone.
Put the final SHA and fresh-clone result in Moodle. Do not insert this file's own commit SHA here: editing it would create another version.
