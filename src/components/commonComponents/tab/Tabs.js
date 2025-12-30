import * as React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { AuthContext } from '../../../context/AuthProvider';

const initialLayout = { width: Dimensions.get('window').width };




export default function Tabs(props) {
    const { setActiveData, setModifyData, setModify } = props;
    const { isWeb, variable, location, homeScreenScrollEnabled, setHomeScreenScrollEnabled } = React.useContext(AuthContext);

    const [index, setIndex] = React.useState(0);
    const [tabList, setTabList] = React.useState([...props?.tabList]);

    // const generateSceneMap = (tabs) => {
    //     const scenes = {};
    //     tabs.forEach(tab => {
    //         scenes[tab.key] = tab.component;
    //     });
    //     return SceneMap(scenes);
    // };
    const generateSceneMap = (tabs) => {
        const scenes = {};
        tabs.forEach(tab => {
            scenes[tab.key] = () => React.createElement(tab.component, { ...tab.props });
        });
        return scenes;
    };


    const styles = StyleSheet.create({
        tabbar: {
            backgroundColor: 'transparent',
            marginHorizontal: isWeb ? 20 : 10,
            textTransform: "uppercase",
            boxShadow: "none"
        },
        indicator: {
            backgroundColor: variable.color.red,
            // backgroundColor: '#000',
            width: isWeb ? 0.7 : 0.9
        },
        label: {
            color: '#000',
            fontWeight: 'bold',
            fontSize: 13,
            textTransform: "uppercase",
            fontFamily: variable.fontFamily.montserratMedium
        },
        tab: {
            width: "auto", // Fixed width for each tab
            marginHorizontal: isWeb ? 20 : "",
        },
    });

    const renderLabel = ({ route, focused, color }) => (

        <Text style={[styles.label, { color: focused ? variable.color.red : '#000' }]}>
            {route.title}
        </Text>
    );

    // const renderScene = generateSceneMap(props?.tabList);

    const sceneMap = generateSceneMap(tabList);
    const renderScene = SceneMap(sceneMap);

    React.useEffect(() => {
        setTabList(props?.tabList)
    }, [props?.tabList])

    React.useEffect(() => {
        const activeTab = tabList[index];
        setActiveData && setActiveData(activeTab)
    }, [index]);

    return (
        <TabView
            navigationState={{ index, routes: tabList }}
            renderScene={renderScene}
            onIndexChange={(i) => { setIndex(i); setModify({}); setModifyData([]) }}
            initialLayout={initialLayout}
            renderTabBar={props => (
                <TabBar
                    {...props}
                    indicatorStyle={styles.indicator}
                    style={styles.tabbar}
                    pressColor='transparent'
                    pressOpacity={0}
                    labelStyle={styles.label}
                    renderLabel={renderLabel}
                    scrollEnabled
                    tabStyle={styles.tab}
                />
            )}
        />
    );
}
