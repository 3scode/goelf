import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'app_colors.dart';

// ThemeData M3 — seed #1B6A4A (DESIGN.md BAG 1)
// Warna utama diset eksplisit agar sama persis token, bukan hasil tone M3.

const _seed = Color(0xFF1B6A4A);

TextTheme _buildTextTheme(ColorScheme scheme, Brightness brightness) {
  final inter = GoogleFonts.interTextTheme();
  final base =
      (brightness == Brightness.light ? ThemeData.light() : ThemeData.dark())
          .textTheme
          .merge(inter);
  return base.copyWith(
    // h1 32/700 · h2 24/600 · h3 18/700 · body 16/400 · body-sm 14 · label 14/600 · caption 12/500
    displayLarge: base.displayLarge?.copyWith(
      fontSize: 32,
      fontWeight: FontWeight.w700,
    ),
    headlineMedium: base.headlineMedium?.copyWith(
      fontSize: 24,
      fontWeight: FontWeight.w600,
    ),
    titleLarge: base.titleLarge?.copyWith(
      fontSize: 18,
      fontWeight: FontWeight.w700,
    ),
    bodyLarge: base.bodyLarge?.copyWith(
      fontSize: 16,
      fontWeight: FontWeight.w400,
    ),
    bodyMedium: base.bodyMedium?.copyWith(
      fontSize: 14,
      fontWeight: FontWeight.w400,
      color: scheme.onSurfaceVariant,
    ),
    labelLarge: base.labelLarge?.copyWith(
      fontSize: 14,
      fontWeight: FontWeight.w600,
    ),
    labelMedium: base.labelMedium?.copyWith(
      fontSize: 12,
      fontWeight: FontWeight.w500,
    ),
    // angka/harga: 22/800 tabular
    headlineSmall: base.headlineSmall?.copyWith(
      fontSize: 22,
      fontWeight: FontWeight.w800,
      fontFeatures: const [FontFeature.tabularFigures()],
    ),
  );
}

ThemeData _buildTheme(Brightness brightness) {
  final isDark = brightness == Brightness.dark;
  final scheme = (isDark ? ColorScheme.dark() : ColorScheme.light()).copyWith(
    primary: isDark ? const Color(0xFF9BE3B7) : const Color(0xFF1B6A4A),
    onPrimary: isDark ? const Color(0xFF00210D) : Colors.white,
    primaryContainer: isDark
        ? const Color(0xFF16613C)
        : const Color(0xFFC9EBCF),
    onPrimaryContainer: isDark
        ? const Color(0xFFC9EBCF)
        : const Color(0xFF00252D),
    secondary: isDark ? const Color(0xFFAFC8DD) : const Color(0xFF395E72),
    onSecondary: Colors.white,
    surface: isDark ? const Color(0xFF22342A) : const Color(0xFFFFFFFF),
    onSurface: isDark ? const Color(0xFFDDE4DF) : const Color(0xFF1B1F1C),
    // design token `background` (F7F8F5 / 141C17) → surfaceContainer* (getter `background` deprecated)
    surfaceContainerLowest: isDark
        ? const Color(0xFF141C17)
        : const Color(0xFFF7F8F5),
    surfaceContainerHighest: isDark
        ? const Color(0xFF2A3D33)
        : const Color(0xFFF7F8F5),
    error: isDark ? const Color(0xFFFF9B8F) : const Color(0xFFBA1A1A),
    outline: isDark ? const Color(0xFF3A4A41) : const Color(0xFFDBE0DC),
  );

  return ThemeData(
    useMaterial3: true,
    brightness: brightness,
    colorScheme: scheme,
    scaffoldBackgroundColor: scheme.surfaceContainerLowest,
    textTheme: _buildTextTheme(scheme, brightness),
    extensions: [isDark ? GfColors.dark : GfColors.light],
    appBarTheme: AppBarTheme(
      backgroundColor: scheme.surfaceContainerLowest,
      foregroundColor: scheme.onSurface,
      elevation: 0,
      centerTitle: false,
    ),
    cardTheme: CardThemeData(
      color: scheme.surface,
      surfaceTintColor: Colors.transparent,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(GfRadius.md),
        side: BorderSide(
          color: isDark ? GfColors.dark.border : GfColors.light.border,
        ),
      ),
    ),
    chipTheme: ChipThemeData(
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(GfRadius.full),
      ),
      side: BorderSide(
        color: isDark ? GfColors.dark.border : GfColors.light.border,
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: scheme.surface,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(GfRadius.md),
        borderSide: BorderSide(
          color: isDark ? GfColors.dark.border : GfColors.light.border,
        ),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(GfRadius.md),
        borderSide: BorderSide(
          color: isDark ? GfColors.dark.border : GfColors.light.border,
        ),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(GfRadius.md),
        borderSide: const BorderSide(color: _seed, width: 2),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size.fromHeight(52),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(GfRadius.md),
        ),
        textStyle: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
      ),
    ),
  );
}

ThemeData buildLightTheme() => _buildTheme(Brightness.light);
ThemeData buildDarkTheme() => _buildTheme(Brightness.dark);
