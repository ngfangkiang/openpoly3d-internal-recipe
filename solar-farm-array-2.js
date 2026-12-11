// Asset: solar_farm_array | Pack: green_energy | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'solar_farm_array',
    name: 'Solar Farm Array',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['solar_generation', 'rotary_machinery', 'electrical_nodes'],
    sceneTags: ['solar', 'energy', 'panels', 'tracking', 'generator', 'eco', 'green_energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_silicon', options: ['clean_silicon', 'desert_dust', 'cyber_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelTilt: { type: 'number', group: 'proportion', default: 25, min: 0, max: 45, step: 5 },
        panelsCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasBatteryPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Active Silicon Array', values: { colorway: 'clean_silicon', accentColor: '', panelTilt: 25, panelsCount: 4, hasBatteryPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Offgrid Unit', values: { colorway: 'clean_silicon', accentColor: '', panelTilt: 15, panelsCount: 3, hasBatteryPack: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Industrial Tracking Grid', values: { colorway: 'cyber_neon', accentColor: '', panelTilt: 35, panelsCount: 6, hasBatteryPack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Standby Matrix', values: { colorway: 'clean_silicon', accentColor: '#00E5FF', panelTilt: 0, panelsCount: 4, hasBatteryPack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arid Desert Station', values: { colorway: 'desert_dust', accentColor: '#FF9E2C', panelTilt: 45, panelsCount: 5, hasBatteryPack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clean_energy_turbine', 'hydro_electric_dam', 'bio_dome_generator', 'geothermal_well_head'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clean_silicon', 'desert_dust', 'cyber_neon'], 'clean_silicon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelTilt = clamp(options.panelTilt, 0, 45, 25);
    const panelsCount = clampInt(options.panelsCount, 3, 6, 4);
    const hasBatteryPack = options.hasBatteryPack !== undefined ? Boolean(options.hasBatteryPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelTilt, panelsCount, hasBatteryPack, nightMode, scale: S });

    const PALETTES = {
        clean_silicon: { framework: '#4A5260', cells: '#1E3A8A', base: '#3A414A', glow: '#60A5FA' },
        desert_dust: { framework: '#6E5D4F', cells: '#2E4C5E', base: '#4E433B', glow: '#F59E0B' },
        cyber_neon: { framework: '#1F2937', cells: '#06B6D4', base: '#111827', glow: '#EC4899' }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_silicon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.4 * S,
        baseH: 0.16 * S,
        baseD: 1.1 * S,
        columnH: 0.72 * S,
        panelW: 1.35 * S,
        panelD: 0.14 * S
    });

    // Five PBR roughness/metalness settings
    const matBase = makeMat('mat_solar_base', 'stone_mineral', { color: pal.base, roughness: 0.85, metalness: 0.05 });
    const matMetal = makeMat('mat_solar_metal', 'metal_hardware', { color: pal.framework, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.86 });
    const matCells = makeMat('mat_solar_cells', 'glass_clear', { color: pal.cells, roughness: 0.12, metalness: 0.40, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_silicon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.base);
        if (matByName.mat_solar_metal) matByName.mat_solar_metal.color.set(p.framework);
        if (matByName.mat_solar_cells) matByName.mat_solar_cells.color.set(p.cells);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.25);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.6);
        }
    });

    // 1. Concrete Ground Base
    const baseSlab = markNamedPart(makeMesh('solar_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    // 2. Central Structural Pivot Columns
    const colGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.075 * S, L.columnH], [0, L.columnH]], 12);
    const centerCol = makeMesh('solar_column', colGeo, matMetal);
    centerCol.position.set(0, L.baseH, 0);
    animGroup.add(centerCol);
    colGeo.dispose();

    // 3. Tracking Pivot Rotator (X & Y axis simulated)
    const trackerPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.baseH + L.columnH, 0], {
        role: 'vfx_spinner', order: 'YXZ', axes: ['y', 'x'],
        limitsDeg: { y: [-60, 60], x: [-15, 45] },
        idleMotion: { spinRpm: 1.5, spinAxis: 'y', bobAmpMeters: 0.01 * S, bobHz: 0.15 }
    }));

    // Panel Frame Crossbars
    const crossbarGeo = makeRoundedBox(L.panelW * 1.05, 0.07 * S, 0.07 * S, 0.014 * S, 1, 2.2);
    const crossbar = makeMesh('solar_crossbar', crossbarGeo, matMetal);
    crossbar.rotation.x = panelTilt * (Math.PI / 180);
    trackerPivot.add(crossbar);
    crossbarGeo.dispose();

    // Secondary Support struts underneath
    const strutGeo = makeRoundedBox(0.04 * S, 0.32 * S, 0.04 * S, 0.008 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const strut = makeMesh(`solar_support_strut_${sx > 0 ? 'l' : 'r'}`, strutGeo, matMetal);
        strut.position.set(sx * 0.28 * S, -0.12 * S, -0.10 * S);
        strut.rotation.x = Math.PI * 0.15;
        trackerPivot.add(strut);
    }
    strutGeo.dispose();

    // 4. Photovoltaic Panels Generation Loops (Big-Medium-Small detailing)
    const subPanelW = (L.panelW * 0.92) / panelsCount;
    const subPanelD = 0.58 * S;
    const subPanelH = 0.035 * S;

    const panelFrameGeo = makeRoundedBox(subPanelW * 0.96, subPanelH, subPanelD, 0.010 * S, 1, 2.2);
    const siliconCellGeo = makeRoundedBox(subPanelW * 0.88, subPanelH * 0.70, subPanelD * 0.92, 0.005 * S, 1, 2.2);

    for (let i = 0; i < panelsCount; i++) {
        const xOffset = (i - (panelsCount - 1) / 2) * subPanelW;
        
        // Host Frame for the subpanel segment
        const subFrame = makeMesh(`solar_subframe_${i + 1}`, panelFrameGeo, matMetal);
        subFrame.position.set(xOffset, 0.04 * S, 0);
        subFrame.rotation.x = panelTilt * (Math.PI / 180);
        trackerPivot.add(subFrame);

        // Nested Glossy Blue Silicon Grid Interior
        const siliconCell = makeMesh(`solar_cell_${i + 1}`, siliconCellGeo, matCells);
        siliconCell.position.set(0, subPanelH * 0.2, 0);
        subFrame.add(siliconCell);
    }
    panelFrameGeo.dispose();
    siliconCellGeo.dispose();

    // 5. Status Decals and System Gauges
    const matTelemetry = makeCanvasDecal('mat_solar_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111827';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F3F4F6';
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillText('GEN ACTIVE', 25, 60, w - 50);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(25, 90, w - 50, 20);
        ctx2d.strokeStyle = '#D1D5DB';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(30, 180);
        ctx2d.lineTo(90, 140);
        ctx2d.lineTo(150, 200);
        ctx2d.lineTo(220, 130);
        ctx2d.stroke();
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    const screenHousing = makeMesh('solar_telemetry_box', makeRoundedBox(0.24 * S, 0.24 * S, 0.07 * S, 0.01 * S, 1, 2.5), matMetal);
    screenHousing.position.set(-0.35 * S, L.baseH + 0.08 * S, 0.35 * S);
    screenHousing.rotation.x = -Math.PI * 0.15;
    animGroup.add(screenHousing);
    mountSurfaceDecal('solar_telemetry_display', screenHousing, matTelemetry, [0.18 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.038 * S, parent: animGroup });

    // 6. Optional Battery Storage/Power Bank block on the Base
    if (hasBatteryPack) {
        const battW = 0.36 * S;
        const battH = 0.28 * S;
        const battD = 0.34 * S;
        const batteryBlock = makeMesh('solar_battery_bank', bakeConvexEdgeHighlight(makeRoundedBox(battW, battH, battD, 0.015 * S, 2, 2.4)), matMetal);
        batteryBlock.position.set(0.38 * S, L.baseH + battH * 0.5, -0.32 * S);
        animGroup.add(batteryBlock);

        // Power cables to the central column
        const cableGeo = makeRoundedBox(0.14 * S, 0.03 * S, 0.03 * S, 0.008 * S, 1, 2.2);
        const cable = makeMesh('solar_power_cable', cableGeo, matBase);
        cable.position.set(0.18 * S, L.baseH + 0.015 * S, -0.16 * S);
        cable.rotation.y = Math.PI * 0.25;
        animGroup.add(cable);
        cableGeo.dispose();
    }

    // 7. Active Status Indicator Beacon on the top structural framework
    const beaconBase = makeMesh('solar_beacon_base', makeLatheProfile([[0.045 * S, 0], [0.045 * S, 0.02 * S], [0.03 * S, 0.04 * S], [0, 0.04 * S]], 10), matMetal);
    beaconBase.position.set(0, 0.12 * S, 0);
    trackerPivot.add(beaconBase);

    const beacon = makeMesh('solar_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beacon.position.set(0, 0.17 * S, 0);
    trackerPivot.add(beacon);

    // Standard structural anchor bolts
    const boltGeo = makeRoundedBox(0.045 * S, 0.03 * S, 0.045 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`solar_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.012 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Standard high-voltage output socket points
    addSocket('port_a', animGroup, [0, L.baseH + 0.12 * S, -0.48 * S], [0, Math.PI, 0], { accepts: ['high_voltage_bus'] });
    addAutoCollider(animGroup, { name: 'col_solar_panel_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}