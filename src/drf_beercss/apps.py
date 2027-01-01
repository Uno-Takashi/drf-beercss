from django.apps import AppConfig


class DRFBeerCSSConfig(AppConfig):
    name = "drf_beercss"
    verbose_name = "REST framework in Beer CSS"

    def ready(self) -> None:
        from . import checks  # noqa: F401
