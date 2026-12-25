import { Text, TextProps } from "react-native";

type AppTextProps = TextProps & {
  variant?: "heading" | "subheading" | "body" | "caption";
  children: React.ReactNode;
};

export default function AppText({
  variant = "body",
  children,
  ...props
}: AppTextProps) {
  const styles = {
    heading: "text-2xl font-bold text-heading",
    subheading: "text-lg font-semibold text-heading",
    body: "text-base text-body",
    caption: "text-sm text-muted",
  };

  return (
    <Text className={styles[variant]} {...props}>
      {children}
    </Text>
  );
}