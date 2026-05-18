from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Smart Resume Analyzer API"
    debug: bool = Field(default=True, alias="APP_DEBUG")
    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/smart_resume_db"
    client_origin: str = "http://localhost:5173"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
