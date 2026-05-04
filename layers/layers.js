var wms_layers = [];

var format_communes_geopackagecommunes1000m20250108_0 = new ol.format.GeoJSON();
var features_communes_geopackagecommunes1000m20250108_0 = format_communes_geopackagecommunes1000m20250108_0.readFeatures(json_communes_geopackagecommunes1000m20250108_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_geopackagecommunes1000m20250108_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_geopackagecommunes1000m20250108_0.addFeatures(features_communes_geopackagecommunes1000m20250108_0);
var lyr_communes_geopackagecommunes1000m20250108_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_geopackagecommunes1000m20250108_0, 
                style: style_communes_geopackagecommunes1000m20250108_0,
                popuplayertitle: 'communes_geopackage — communes1000m20250108',
                interactive: true,
    title: 'communes_geopackage — communes1000m20250108<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_0.png" /> 0<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_1.png" /> 1 à 9<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_2.png" /> 10 à 24<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_3.png" /> 25 à 49<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_4.png" /> 50 à 124<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_5.png" /> 125 à 299<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_6.png" /> 300 à 749<br />\
    <img src="styles/legend/communes_geopackagecommunes1000m20250108_0_7.png" /> 750 et plus<br />' });

lyr_communes_geopackagecommunes1000m20250108_0.setVisible(true);
var layersList = [lyr_communes_geopackagecommunes1000m20250108_0];
lyr_communes_geopackagecommunes1000m20250108_0.set('fieldAliases', {'fid': 'fid', 'code': 'code', 'nom': 'nom', 'departement': 'departement', 'region': 'region', 'commune': 'commune', 'plm': 'plm', 'epci': 'epci', 'communes_FFRS_commune': 'communes_FFRS_commune', 'communes_FFRS_valeurs': 'communes_FFRS_valeurs', 'val_clean': 'val_clean', 'nom_clean': 'nom_clean', 'label_final': 'label_final', });
lyr_communes_geopackagecommunes1000m20250108_0.set('fieldImages', {'fid': 'TextEdit', 'code': 'TextEdit', 'nom': 'TextEdit', 'departement': 'TextEdit', 'region': 'TextEdit', 'commune': 'TextEdit', 'plm': 'CheckBox', 'epci': 'TextEdit', 'communes_FFRS_commune': 'TextEdit', 'communes_FFRS_valeurs': 'Range', 'val_clean': 'Range', 'nom_clean': 'TextEdit', 'label_final': 'TextEdit', });
lyr_communes_geopackagecommunes1000m20250108_0.set('fieldLabels', {'fid': 'no label', 'code': 'no label', 'nom': 'no label', 'departement': 'hidden field', 'region': 'hidden field', 'commune': 'hidden field', 'plm': 'no label', 'epci': 'no label', 'communes_FFRS_commune': 'no label', 'communes_FFRS_valeurs': 'no label', 'val_clean': 'no label', 'nom_clean': 'hidden field', 'label_final': 'inline label - always visible', });
lyr_communes_geopackagecommunes1000m20250108_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});