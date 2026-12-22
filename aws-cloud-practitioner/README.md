# AWS Cloud Practitioner, Station by Station

**Open the notes:** https://akashjoshi650.github.io/NotesHub/aws-cloud-practitioner/

Notes for the AWS Certified Cloud Practitioner exam (CLF-C02), following Stéphane Maarek's Udemy course. Stations without a file in `content/` show as "coming soon".

## Add a station

1. Find the station's `id` in `route.json`.
2. Write `content/<id>.md`. The extra syntax is listed at the top of `build.py`.
3. Run `pip install -r requirements.txt`, then `python build.py`, and commit the built files too. The Notes Hub deploy doesn't run the build.
