import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';
import { PLANS, createCheckoutSession } from '@/services/stripe';

export default function Billing() {
  const { user } = useAuth();
  const [currentPlan, setCurrentPlan] = React.useState<string>('free');

  const handleUpgrade = async (planId: string) => {
    try {
      const { url } = await createCheckoutSession(planId, user!.id);
      // Open Stripe checkout in browser
    } catch (err) {
      console.error('Checkout failed:', err);
    }
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#0F0F1E']} className="flex-1">
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="pt-14 px-6 pb-6">
          <Text className="text-white text-2xl font-bold">Billing</Text>
          <Text className="text-[#A0A0B8] mt-1">Manage your subscription</Text>
        </View>

        {/* Current Plan */}
        <View className="mx-6 mb-6 bg-[#16213E] rounded-2xl p-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-[#A0A0B8] text-sm">Current Plan</Text>
              <Text className="text-white text-xl font-bold mt-1 capitalize">{currentPlan}</Text>
            </View>
            <View className="bg-[#7C3AED]/20 rounded-full px-3 py-1">
              <Text className="text-[#7C3AED] text-sm font-medium">
                {currentPlan === 'free' ? 'Free' : 'Active'}
              </Text>
            </View>
          </View>
        </View>

        {/* Plans */}
        <View className="px-6 gap-4">
          <Text className="text-white text-lg font-bold">Choose a Plan</Text>

          {Object.values(PLANS).map((plan) => (
            <View
              key={plan.id}
              className={`bg-[#16213E] rounded-2xl p-5 ${
                plan.id === 'pro' ? 'border-2 border-[#7C3AED]' : 'border border-[#2D2D44]'
              }`}
            >
              {plan.id === 'pro' && (
                <View className="bg-[#7C3AED] rounded-full px-3 py-1 self-start mb-3">
                  <Text className="text-white text-xs font-bold">MOST POPULAR</Text>
                </View>
              )}
              <View className="flex-row items-end gap-1 mb-1">
                <Text className="text-white text-3xl font-bold">${plan.price}</Text>
                <Text className="text-[#A0A0B8] mb-1">/month</Text>
              </View>
              <Text className="text-white font-bold text-lg mb-3">{plan.name}</Text>

              <View className="gap-2 mb-4">
                {plan.features.map((feature) => (
                  <View key={feature} className="flex-row items-center gap-2">
                    <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                    <Text className="text-[#A0A0B8] text-sm">{feature}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                onPress={() => handleUpgrade(plan.id)}
                className={`rounded-xl py-3 items-center ${
                  currentPlan === plan.id
                    ? 'bg-[#2D2D44]'
                    : plan.id === 'pro'
                    ? 'bg-[#7C3AED]'
                    : 'border border-[#7C3AED]'
                }`}
              >
                <Text
                  className={`font-semibold ${
                    currentPlan === plan.id ? 'text-[#6B6B80]' : 'text-white'
                  }`}
                >
                  {currentPlan === plan.id ? 'Current Plan' : `Upgrade to ${plan.name}`}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

import React from 'react';
