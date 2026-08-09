import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:goelf_customer/core/theme/app_colors.dart';
import 'package:goelf_customer/core/theme/app_theme.dart';
import 'package:goelf_customer/core/widgets/gf_widgets.dart';
import 'package:goelf_customer/main.dart';

void main() {
  testWidgets('app boots + dark mode otomatis (system)', (tester) async {
    tester.platformDispatcher.platformBrightnessTestValue = Brightness.dark;
    addTearDown(tester.platformDispatcher.clearPlatformBrightnessTestValue);
    await tester.pumpWidget(const GoElfApp());
    expect(find.text('GoElf'), findsOneWidget);
    final ctx = tester.element(find.text('GoElf'));
    expect(Theme.of(ctx).brightness, Brightness.dark);
  });

  test('light tokens sama persis DESIGN BAG 1', () {
    final scheme = buildLightTheme().colorScheme;
    expect(scheme.primary, const Color(0xFF1B6A4A));
    expect(scheme.primaryContainer, const Color(0xFFC9EBCF));
    expect(scheme.secondary, const Color(0xFF395E72));
    expect(scheme.surfaceContainerLowest, const Color(0xFFF7F8F5));
    expect(GfColors.light.border, const Color(0xFFDBE0DC));
    expect(GfColors.light.warning, const Color(0xFFE5A200));
    expect(scheme.error, const Color(0xFFBA1A1A));
    expect(buildDarkTheme().colorScheme.primary, const Color(0xFF9BE3B7));
    expect(
      buildDarkTheme().colorScheme.surfaceContainerLowest,
      const Color(0xFF141C17),
    );
  });

  testWidgets('komponen dasar render', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: buildLightTheme(),
        home: Scaffold(
          body: Column(
            children: [
              GfButton.primary(onPressed: () {}, label: 'Pesan Elf'),
              const GfChip(label: 'All-In', selected: true),
              const GfBadge.success(label: 'Selesai'),
              const GfSkeleton(),
            ],
          ),
        ),
      ),
    );
    expect(find.text('Pesan Elf'), findsOneWidget);
    expect(find.text('All-In'), findsOneWidget);
    expect(find.text('Selesai'), findsOneWidget);
    expect(find.byType(GfSkeleton), findsOneWidget);
    await tester.pump(const Duration(milliseconds: 1600)); // shimmer loop aman
  });
}
