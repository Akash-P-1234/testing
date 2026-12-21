# TaskFlow — ReleaseOps AI Sample Application

A small two-tier task-management app for testing ReleaseOps AI integrations.

## Architecture
- Frontend: HTML, CSS and vanilla JavaScript
- Backend: Python, FastAPI and SQLite
- API: REST endpoints under `/api/tasks`

## Run locally (Linux / macOS)
```bash
cd taskflow-sample
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn backend.main:app --reload
```
Open http://127.0.0.1:8000

## Run on Windows PowerShell
```powershell
cd taskflow-sample
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn backend.main:app --reload
```
Open http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs
Health check: http://127.0.0.1:8000/health

## API endpoints
- `GET /health`
- `GET /api/tasks`
- `POST /api/tasks` — JSON: `{"title":"Prepare release","description":"..."}`
- `PATCH /api/tasks/{task_id}` — JSON: `{"status":"in_progress"}` or `{"status":"done"}`
- `DELETE /api/tasks/{task_id}`

## Test
```bash
pytest -q
```

## ReleaseOps AI test scenarios
1. Normal change: add a task field or improve task display.
2. Configuration change: change an application setting.
3. Migration change: add a column to the SQLite schema (use a separate branch).
4. Missing tests: intentionally omit or disable a test in a disposable branch to test evidence handling.
5. Failing tests: introduce a deliberate regression and confirm CI blocks the release.

Do not use the intentionally failing scenarios on the default branch. This is a sample integration target, not a production application.
