import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useMedia } from '../../context/AudioContext';

const More = () => {
	const { permission } = useMedia();

	return (
		<View>
			<Text>More</Text>
			<Text>{permission?.status}</Text>
		</View>
	)
}

export default More

const styles = StyleSheet.create({})