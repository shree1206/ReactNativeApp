import { View } from "react-native";
import AppText from "../../../components/ui/AppText";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <AppText variant="heading">
        My Business App
      </AppText>

      <AppText variant="subheading">
        My Business App
      </AppText>

      <AppText variant="body">
        My Business App
      </AppText>

      <AppText variant="caption">
        My Business App
      </AppText>
    </View>
  );
}