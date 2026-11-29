# SPDX-FileCopyrightText: 2026 The Pretalx project contributors
# SPDX-License-Identifier: AGPL-3.0-only WITH LicenseRef-Pretalx-AGPL-3.0-Terms


def test_api_version_wraps_api_exception(monkeypatch):
    import pytest  # noqa: PLC0415
    from rest_framework.exceptions import APIException  # noqa: PLC0415

    mixins = pytest.importorskip("pretalx.api.views.mixins")
    view = mixins.PretalxViewSetMixin()
    view.request = object()

    def raise_api_exception(_request):
        raise APIException(detail="unsupported API version")

    monkeypatch.setattr(mixins, "get_api_version_from_request", raise_api_exception)

    with pytest.raises(mixins.ApiVersionException) as exc_info:
        _ = view.api_version

    assert str(exc_info.value.detail) == "unsupported API version"
