import 'package:flutter/material.dart';

// Design tokens — DESIGN.md BAG 1 (12 token light + 12 dark)
// Ekstra token (warning, border, hover) tidak ada di ColorScheme M3
// → disimpan di ThemeExtension GfColors.

@immutable
class GfColors extends ThemeExtension<GfColors> {
  const GfColors({
    required this.border,
    required this.warning,
    required this.warningContainer,
    required this.primaryHover,
    required this.primarySoft,
    required this.success,
    required this.successContainer,
  });

  final Color border;
  final Color warning;
  final Color warningContainer;
  final Color primaryHover;
  final Color primarySoft;
  final Color success;
  final Color successContainer;

  static const light = GfColors(
    border: Color(0xFFDBE0DC),
    warning: Color(0xFFE5A200),
    warningContainer: Color(0xFFFFE9BD),
    primaryHover: Color(0xFF155531),
    primarySoft: Color(0xFFE5F2E9),
    success: Color(0xFF1B6A4A),
    successContainer: Color(0xFFC4E8C9),
  );

  static const dark = GfColors(
    border: Color(0xFF3A4A41),
    warning: Color(0xFFFFC94D),
    warningContainer: Color(0xFF514500),
    primaryHover: Color(0xFFB4F0CC),
    primarySoft: Color(0xFF1F3B2D),
    success: Color(0xFF9BE3B7),
    successContainer: Color(0xFF16613C),
  );

  @override
  GfColors copyWith({
    Color? border,
    Color? warning,
    Color? warningContainer,
    Color? primaryHover,
    Color? primarySoft,
    Color? success,
    Color? successContainer,
  }) {
    return GfColors(
      border: border ?? this.border,
      warning: warning ?? this.warning,
      warningContainer: warningContainer ?? this.warningContainer,
      primaryHover: primaryHover ?? this.primaryHover,
      primarySoft: primarySoft ?? this.primarySoft,
      success: success ?? this.success,
      successContainer: successContainer ?? this.successContainer,
    );
  }

  @override
  GfColors lerp(ThemeExtension<GfColors>? other, double t) {
    if (other is! GfColors) return this;
    return GfColors(
      border: Color.lerp(border, other.border, t)!,
      warning: Color.lerp(warning, other.warning, t)!,
      warningContainer: Color.lerp(
        warningContainer,
        other.warningContainer,
        t,
      )!,
      primaryHover: Color.lerp(primaryHover, other.primaryHover, t)!,
      primarySoft: Color.lerp(primarySoft, other.primarySoft, t)!,
      success: Color.lerp(success, other.success, t)!,
      successContainer: Color.lerp(
        successContainer,
        other.successContainer,
        t,
      )!,
    );
  }
}

extension GfColorsX on BuildContext {
  GfColors get gfColors => Theme.of(this).extension<GfColors>()!;
}

// Spacing (4px grid) + radius
abstract final class GfSpace {
  static const xs = 4.0;
  static const sm = 8.0;
  static const md = 16.0;
  static const lg = 24.0;
  static const xl = 32.0;
  static const xl2 = 48.0;
}

abstract final class GfRadius {
  static const sm = 8.0;
  static const md = 12.0;
  static const lg = 20.0;
  static const full = 999.0;
}
