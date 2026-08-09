import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

/// Komponen dasar GoElf — DESIGN.md BAG 1.

class GfButton extends StatelessWidget {
  const GfButton.primary({
    super.key,
    required this.onPressed,
    required this.label,
    this.loading = false,
  }) : _variant = _GfVariant.primary;
  const GfButton.secondary({
    super.key,
    required this.onPressed,
    this.label = "",
    this.loading = false,
  }) : _variant = _GfVariant.secondary;
  const GfButton.outline({
    super.key,
    required this.onPressed,
    required this.label,
    this.loading = false,
  }) : _variant = _GfVariant.outline;

  final _GfVariant _variant;
  final VoidCallback? onPressed;
  final String label;
  final bool loading;

  @override
  Widget build(BuildContext context) {
    final child = loading
        ? const SizedBox(
            width: 22,
            height: 22,
            child: CircularProgressIndicator(strokeWidth: 2.5),
          )
        : Text(label);
    final style = _variant == _GfVariant.outline
        ? OutlinedButton.styleFrom(
            minimumSize: const Size.fromHeight(52),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(GfRadius.md),
            ),
            side: BorderSide(color: Theme.of(context).colorScheme.outline),
          )
        : FilledButton.styleFrom(
            backgroundColor: _variant == _GfVariant.secondary
                ? Theme.of(context).colorScheme.secondary
                : null,
            minimumSize: const Size.fromHeight(52),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(GfRadius.md),
            ),
          );
    final button = _variant == _GfVariant.outline
        ? OutlinedButton(
            onPressed: loading ? null : onPressed,
            style: style,
            child: child,
          )
        : FilledButton(
            onPressed: loading ? null : onPressed,
            style: style,
            child: child,
          );
    return Semantics(
      button: true,
      enabled: onPressed != null,
      label: label,
      child: button,
    );
  }
}

enum _GfVariant { primary, secondary, outline }

class GfTextField extends StatelessWidget {
  const GfTextField({
    super.key,
    required this.controller,
    this.hint,
    this.label,
    this.obscure = false,
    this.keyboardType,
    this.prefixIcon,
    this.suffix,
  });

  final TextEditingController controller;
  final String? hint;
  final String? label;
  final bool obscure;
  final TextInputType? keyboardType;
  final IconData? prefixIcon;
  final Widget? suffix;

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      obscureText: obscure,
      keyboardType: keyboardType,
      decoration: InputDecoration(
        hintText: hint,
        labelText: label,
        prefixIcon: prefixIcon != null ? Icon(prefixIcon) : null,
        suffixIcon: suffix,
      ),
    );
  }
}

class GfChip extends StatelessWidget {
  const GfChip({
    super.key,
    required this.label,
    this.selected = false,
    this.onSelected,
    this.icon,
  });

  final String label;
  final bool selected;
  final ValueChanged<bool>? onSelected;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return ChoiceChip(
      label: Text(label),
      avatar: icon != null ? Icon(icon, size: 18) : null,
      selected: selected,
      onSelected: onSelected,
      selectedColor: scheme.primaryContainer,
      backgroundColor: scheme.surface,
      labelStyle: TextStyle(
        color: selected ? scheme.onPrimaryContainer : scheme.onSurface,
        fontWeight: FontWeight.w600,
        fontSize: 13,
      ),
    );
  }
}

class GfCard extends StatelessWidget {
  const GfCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(GfSpace.md),
    this.onTap,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final card = Card(
      child: Padding(padding: padding, child: child),
    );
    if (onTap == null) return card;
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(GfRadius.md),
      child: card,
    );
  }
}

/// Bottom sheet standar: rounded 20 top, drag handle.
Future<T?> showGfSheet<T>(
  BuildContext context, {
  required Widget child,
  bool scrollable = false,
}) {
  return showModalBottomSheet<T>(
    context: context,
    backgroundColor: Theme.of(context).colorScheme.surface,
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(GfRadius.lg)),
    ),
    isScrollControlled: scrollable,
    builder: (context) => Padding(
      padding: EdgeInsets.only(
        left: GfSpace.md,
        right: GfSpace.md,
        bottom: MediaQuery.of(context).viewInsets.bottom + GfSpace.md,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const SizedBox(height: GfSpace.sm),
          Container(
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: Theme.of(context).colorScheme.outlineVariant,
              borderRadius: BorderRadius.circular(GfRadius.full),
            ),
          ),
          const SizedBox(height: GfSpace.sm),
          child,
        ],
      ),
    ),
  );
}

/// Shimmer skeleton — loop 1500ms (DESIGN BAG 1).
class GfSkeleton extends StatefulWidget {
  const GfSkeleton({
    super.key,
    this.width = double.infinity,
    this.height = 14,
    this.radius = GfRadius.sm,
  });

  final double width;
  final double height;
  final double radius;

  @override
  State<GfSkeleton> createState() => _GfSkeletonState();
}

class _GfSkeletonState extends State<GfSkeleton>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1500),
  )..repeat();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final base = Theme.of(context).colorScheme.surfaceContainerHighest;
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final t = _controller.value;
        final highlight = base.withValues(
          alpha: 1 - 0.6 * (t < .5 ? t * 2 : (1 - t) * 2),
        );
        return Container(
          width: widget.width,
          height: widget.height,
          decoration: BoxDecoration(
            color: highlight,
            borderRadius: BorderRadius.circular(widget.radius),
          ),
        );
      },
    );
  }
}

/// Badge pill status — success / warning / error / neutral.
class GfBadge extends StatelessWidget {
  const GfBadge.success({super.key, required this.label})
    : _kind = _GfKind.success;
  const GfBadge.warning({super.key, required this.label})
    : _kind = _GfKind.warning;
  const GfBadge.error({super.key, required this.label}) : _kind = _GfKind.error;
  const GfBadge.neutral({super.key, required this.label})
    : _kind = _GfKind.neutral;

  final _GfKind _kind;
  final String label;

  @override
  Widget build(BuildContext context) {
    final gf = context.gfColors;
    final scheme = Theme.of(context).colorScheme;
    final (bg, fg) = switch (_kind) {
      _GfKind.success => (gf.successContainer, gf.success),
      _GfKind.warning => (gf.warningContainer, gf.warning),
      _GfKind.error => (scheme.errorContainer, scheme.onErrorContainer),
      _GfKind.neutral => (
        scheme.surfaceContainerHighest,
        scheme.onSurfaceVariant,
      ),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(GfRadius.full),
      ),
      child: Text(
        label,
        style: TextStyle(color: fg, fontSize: 12, fontWeight: FontWeight.w600),
      ),
    );
  }
}

enum _GfKind { success, warning, error, neutral }
