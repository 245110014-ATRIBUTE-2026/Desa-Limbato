var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_sungandesalimbato_1 = new ol.format.GeoJSON();
var features_sungandesalimbato_1 = format_sungandesalimbato_1.readFeatures(json_sungandesalimbato_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungandesalimbato_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungandesalimbato_1.addFeatures(features_sungandesalimbato_1);
var lyr_sungandesalimbato_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungandesalimbato_1, 
                style: style_sungandesalimbato_1,
                popuplayertitle: 'sungan desa limbato',
                interactive: true,
                title: '<img src="styles/legend/sungandesalimbato_1.png" /> sungan desa limbato'
            });
var format_jalandesalimbato_2 = new ol.format.GeoJSON();
var features_jalandesalimbato_2 = format_jalandesalimbato_2.readFeatures(json_jalandesalimbato_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesalimbato_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesalimbato_2.addFeatures(features_jalandesalimbato_2);
var lyr_jalandesalimbato_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesalimbato_2, 
                style: style_jalandesalimbato_2,
                popuplayertitle: 'jalan desa limbato',
                interactive: true,
                title: '<img src="styles/legend/jalandesalimbato_2.png" /> jalan desa limbato'
            });
var format_bangunandesalimbato_3 = new ol.format.GeoJSON();
var features_bangunandesalimbato_3 = format_bangunandesalimbato_3.readFeatures(json_bangunandesalimbato_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunandesalimbato_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunandesalimbato_3.addFeatures(features_bangunandesalimbato_3);
var lyr_bangunandesalimbato_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunandesalimbato_3, 
                style: style_bangunandesalimbato_3,
                popuplayertitle: 'bangunan desa limbato',
                interactive: true,
                title: '<img src="styles/legend/bangunandesalimbato_3.png" /> bangunan desa limbato'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_sungandesalimbato_1.setVisible(true);lyr_jalandesalimbato_2.setVisible(true);lyr_bangunandesalimbato_3.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_sungandesalimbato_1,lyr_jalandesalimbato_2,lyr_bangunandesalimbato_3];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', 'foto': 'foto', });
lyr_sungandesalimbato_1.set('fieldAliases', {'id': 'id', 'nama_sngai': 'nama_sngai', });
lyr_jalandesalimbato_2.set('fieldAliases', {'id': 'id', 'nama_jalan': 'nama_jalan', 'keterangan': 'keterangan', });
lyr_bangunandesalimbato_3.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'keterangan': 'keterangan', 'foto': 'foto', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', 'foto': 'ExternalResource', });
lyr_sungandesalimbato_1.set('fieldImages', {'id': 'TextEdit', 'nama_sngai': 'TextEdit', });
lyr_jalandesalimbato_2.set('fieldImages', {'id': 'TextEdit', 'nama_jalan': 'TextEdit', 'keterangan': 'TextEdit', });
lyr_bangunandesalimbato_3.set('fieldImages', {'id': 'TextEdit', 'nama_bgn': 'TextEdit', 'keterangan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', 'foto': 'no label', });
lyr_sungandesalimbato_1.set('fieldLabels', {'id': 'no label', 'nama_sngai': 'no label', });
lyr_jalandesalimbato_2.set('fieldLabels', {'id': 'no label', 'nama_jalan': 'no label', 'keterangan': 'no label', });
lyr_bangunandesalimbato_3.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'keterangan': 'no label', 'foto': 'no label', });
lyr_bangunandesalimbato_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});