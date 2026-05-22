import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image, ScrollView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useTheme } from '../../theme';
import { Button } from '../../components/Button';
import { apiClient } from '../../api/client';

const REQUIRED_PHOTOS = ['Frente', 'Traseira', 'Lateral Esquerda', 'Lateral Direita', 'Painel', 'Teto'];

export const InspectionScreen = ({ route, navigation }) => {
  const { reservationId, type: inspectionType } = route?.params || {};
  const actualReservationId = reservationId || 'mocked-res-id';
  const type = inspectionType || 'CHECK_IN';

  const [permission, requestPermission] = useCameraPermissions();
  const [photos, setPhotos] = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const cameraRef = useRef(null);
  const theme = useTheme();
  const s = styles(theme);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={s.center}>
        <Text style={s.title}>Acesso à Câmera Necessário</Text>
        <Text style={s.subtitle}>Precisamos da sua câmera para realizar a vistoria do veículo.</Text>
        <Button title="Conceder Permissão" onPress={requestPermission} />
      </View>
    );
  }

  const handleTakePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      const stepName = REQUIRED_PHOTOS[currentStep];
      
      setPhotos(prev => ({ ...prev, [stepName]: photo.uri }));
      
      if (currentStep < REQUIRED_PHOTOS.length - 1) {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(photos).length < REQUIRED_PHOTOS.length) {
      Alert.alert('Atenção', 'Tire todas as fotos antes de enviar.');
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('type', type);
      formData.append('renterSignatureStatus', 'true');

      // Map our keys to backend expected keys
      const backendKeys = ['frontPhoto', 'backPhoto', 'leftPhoto', 'rightPhoto', 'panelPhoto', 'roofPhoto'];
      
      REQUIRED_PHOTOS.forEach((label, index) => {
        const uri = photos[label];
        const filename = uri.split('/').pop();
        const match = /\.(\w+)$/.exec(filename);
        const fileType = match ? `image/${match[1]}` : `image/jpeg`;

        formData.append(backendKeys[index], {
          uri,
          name: filename,
          type: fileType
        });
      });

      await apiClient.post(`/reservations/${actualReservationId}/inspections`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      Alert.alert('Sucesso', 'Vistoria enviada com sucesso!');
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível enviar a vistoria.');
    } finally {
      setLoading(false);
    }
  };

  const isFinished = currentStep === REQUIRED_PHOTOS.length - 1 && photos[REQUIRED_PHOTOS[currentStep]];

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Text style={s.title}>Vistoria: {type === 'CHECK_IN' ? 'Check-in' : 'Check-out'}</Text>
        <Text style={s.subtitle}>Passo {currentStep + 1} de {REQUIRED_PHOTOS.length}: Foto da {REQUIRED_PHOTOS[currentStep]}</Text>
      </View>

      {!isFinished && (
        <View style={s.cameraContainer}>
          <CameraView style={s.camera} ref={cameraRef} facing="back">
            <View style={s.overlay}>
              <View style={s.frame} />
            </View>
          </CameraView>
          <TouchableOpacity style={s.captureButton} onPress={handleTakePicture}>
            <View style={s.captureInner} />
          </TouchableOpacity>
        </View>
      )}

      {isFinished && (
        <ScrollView style={s.previewContainer}>
          <Text style={s.title}>Resumo da Vistoria</Text>
          <View style={s.grid}>
            {REQUIRED_PHOTOS.map(label => (
              <View key={label} style={s.gridItem}>
                <Image source={{ uri: photos[label] }} style={s.thumb} />
                <Text style={s.thumbLabel}>{label}</Text>
              </View>
            ))}
          </View>
          <Button 
            title="Assinar e Enviar Vistoria" 
            onPress={handleSubmit} 
            loading={loading}
            style={{ marginVertical: theme.spacing.xl }}
          />
        </ScrollView>
      )}
    </View>
  );
};

const styles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
  },
  header: {
    padding: theme.spacing.l,
    paddingTop: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  title: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.bodySecondary,
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  frame: {
    width: '80%',
    height: '60%',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    borderStyle: 'dashed',
    borderRadius: theme.borderRadius.m,
  },
  captureButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
  },
  previewContainer: {
    flex: 1,
    padding: theme.spacing.l,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: theme.spacing.m,
  },
  gridItem: {
    width: '48%',
    marginBottom: theme.spacing.m,
  },
  thumb: {
    width: '100%',
    height: 120,
    borderRadius: theme.borderRadius.m,
    backgroundColor: theme.colors.border,
  },
  thumbLabel: {
    ...theme.typography.caption,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  }
});
