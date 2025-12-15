var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_lll_1 = new ol.format.GeoJSON();
var features_lll_1 = format_lll_1.readFeatures(json_lll_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lll_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lll_1.addFeatures(features_lll_1);
var lyr_lll_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lll_1, 
                style: style_lll_1,
                popuplayertitle: 'lll',
                interactive: true,
    title: 'lll<br />\
    <img src="styles/legend/lll_1_0.png" /> fiziska persona<br />\
    <img src="styles/legend/lll_1_1.png" /> juridiska persona<br />\
    <img src="styles/legend/lll_1_2.png" /> pašvaldība<br />\
    <img src="styles/legend/lll_1_3.png" /> valsts<br />\
    <img src="styles/legend/lll_1_4.png" /> bez subjekta<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_lll_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_lll_1];
lyr_lll_1.set('fieldAliases', {'CODE': 'CODE', 'GEOM_ACT_D': 'GEOM_ACT_D', 'OBJECTCODE': 'OBJECTCODE', 'AREA_SCALE': 'AREA_SCALE', 'GROUP_CODE': 'GROUP_CODE', 'Book2 —': 'Book2 —', 'Book2 ��_1': 'Book2 ��_1', 'Book2 ��_2': 'Book2 ��_2', 'Book2 ��_3': 'Book2 ��_3', 'Book2 ��_4': 'Book2 ��_4', 'Book2 ��_5': 'Book2 ��_5', 'Book2 ��_6': 'Book2 ��_6', 'Book2 ��_7': 'Book2 ��_7', 'Book2 ��_8': 'Book2 ��_8', 'Book2 ��_9': 'Book2 ��_9', 'Book2 ��10': 'Book2 ��10', 'Book2 ��11': 'Book2 ��11', });
lyr_lll_1.set('fieldImages', {'CODE': 'TextEdit', 'GEOM_ACT_D': 'DateTime', 'OBJECTCODE': 'TextEdit', 'AREA_SCALE': 'TextEdit', 'GROUP_CODE': 'TextEdit', 'Book2 —': 'DateTime', 'Book2 ��_1': 'TextEdit', 'Book2 ��_2': 'TextEdit', 'Book2 ��_3': 'TextEdit', 'Book2 ��_4': 'TextEdit', 'Book2 ��_5': 'TextEdit', 'Book2 ��_6': 'TextEdit', 'Book2 ��_7': 'TextEdit', 'Book2 ��_8': 'TextEdit', 'Book2 ��_9': 'TextEdit', 'Book2 ��10': 'TextEdit', 'Book2 ��11': 'TextEdit', });
lyr_lll_1.set('fieldLabels', {'CODE': 'no label', 'GEOM_ACT_D': 'no label', 'OBJECTCODE': 'no label', 'AREA_SCALE': 'no label', 'GROUP_CODE': 'no label', 'Book2 —': 'no label', 'Book2 ��_1': 'no label', 'Book2 ��_2': 'no label', 'Book2 ��_3': 'no label', 'Book2 ��_4': 'no label', 'Book2 ��_5': 'no label', 'Book2 ��_6': 'no label', 'Book2 ��_7': 'no label', 'Book2 ��_8': 'no label', 'Book2 ��_9': 'no label', 'Book2 ��10': 'no label', 'Book2 ��11': 'no label', });
lyr_lll_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});