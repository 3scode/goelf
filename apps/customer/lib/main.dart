import 'package:flutter/material.dart';

import 'core/theme/app_theme.dart';

void main() {
  runApp(const GoElfApp());
}

/// Root app — theme M3 #1B6A4A + dark mode otomatis (ThemeMode.system).
class GoElfApp extends StatelessWidget {
  const GoElfApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'GoElf',
      debugShowCheckedModeBanner: false,
      theme: buildLightTheme(),
      darkTheme: buildDarkTheme(),
      themeMode: ThemeMode.system,
      home: const _PlaceholderHome(),
    );
  }
}

// ponytail: placeholder sampai T-07 (Splash/Login) menggantikan home.
class _PlaceholderHome extends StatelessWidget {
  const _PlaceholderHome();

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.directions_bus_filled, size: 56, color: scheme.primary),
            const SizedBox(height: 12),
            Text('GoElf', style: Theme.of(context).textTheme.headlineLarge),
            const SizedBox(height: 4),
            Text(
              'Travel rombongan no-ribet',
              style: Theme.of(context).textTheme.bodyMedium,
            ),
          ],
        ),
      ),
    );
  }
}
