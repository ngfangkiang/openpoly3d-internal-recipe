// Asset: wide_beam_line_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Industrial sci-fi wide-beam plasma line gun with T-head collimator, prismatic recoil slide, and modular attachments.
// Ranged firearm rig: grip at [0,0,0], muzzle +Z unobstructed, recoil_slide_pivot (-Z), core_pivot energy cell.

export const meta = {
    id: 'wide_beam_line_gun',
    name: 'Wide Beam Line Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'scifi', 'line_gun', 'plasma', 'rifle', 'industrial', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial', options: ['industrial', 'tactical', 'elite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        emitterWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.38, step: 0.03 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_rig', options: ['stripped', 'optic_only', 'full_rig'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Cutter MK-IV', values: { colorway: 'industrial', accentColor: '', barrelLength: 0.48, emitterWidth: 0.28, attachmentStyle: 'full_rig', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Carbine', values: { colorway: 'tactical', accentColor: '', barrelLength: 0.36, emitterWidth: 0.20, attachmentStyle: 'stripped', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Projector', values: { colorway: 'elite', accentColor: '', barrelLength: 0.62, emitterWidth: 0.38, attachmentStyle: 'full_rig', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Rig', values: { colorway: 'industrial', accentColor: '#00E5FF', barrelLength: 0.50, emitterWidth: 0.30, attachmentStyle: 'optic_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Arc Tactical', values: { colorway: 'tactical', accentColor: '#FF9E2C', barrelLength: 0.44, emitterWidth: 0.36, attachmentStyle: 'optic_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plasma_cutter_pistol', 'scifi_power_cell_pickup', 'heavy_mining_rig_suit', 'plasma_beam_vfx_arc'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial', 'tactical', 'elite'], 'industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const emitterWidth = clamp(options.emitterWidth, 0.20, 0.38, 0.28);
    const attachmentStyle = pick(options.attachmentStyle, ['stripped', 'optic_only', 'full_rig'], 'full_rig');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, emitterWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: colorway === 'elite' ? 'legendary' : (colorway === 'tactical' ? 'epic' : 'rare')
    });

    const PALETTES = {
        industrial: { hull: '#DF9B34', frame: '#363E4A', steel: '#A8B5C4', brass: '#CF8E42', grip: '#262B32', glow: '#00E5FF', stripe: '#22262C' },
        tactical: { hull: '#4B5E73', frame: '#292F38', steel: '#B4C0CE', brass: '#9E8252', grip: '#20242A', glow: '#FF9E2C', stripe: '#DCE4EC' },
        elite: { hull: '#DDE4ED', frame: '#2E3A52', steel: '#C2CDD9', brass: '#D4A24C', grip: '#2A303B', glow: '#FF3B6B', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOptic = attachmentStyle === 'optic_only' || attachmentStyle === 'full_rig';
    const hasUnderbarrel = attachmentStyle === 'full_rig';

    const barrelStartZ = 0.18 * S;
    const barrelLen = barrelLength * S;
    const barrelMaxZ = barrelStartZ + barrelLen;

    const L = strictLayout({
        S,
        recW: 0.088 * S, recH: 0.118 * S, recLen: 0.275 * S,
        recY: 0.128 * S, recZ: 0.055 * S,
        barrelStartZ, barrelLen, barrelMaxZ,
        barrelY: 0.132 * S,
        emitterW: emitterWidth * S, emitterH: 0.090 * S, emitterD: 0.086 * S,
        recoilStroke: Math.min(0.055 * S, barrelLen * 0.12),
        foregripZ: barrelStartZ + barrelLen * 0.34,
        stockRearZ: -0.265 * S,
        rCoil: 0.044 * S, rCell: 0.028 * S, rMine: 0.026 * S, rCanister: 0.020 * S, rRivet: 0.008 * S,
        hasOptic: hasOptic ? 1 : 0,
        hasUnderbarrel: hasUnderbarrel ? 1 : 0
    });

    const matHull = makeMat('mat_gun_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_gun_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_gun_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_gun_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_gun_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gun_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_gun_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gun_hull) matByName.mat_gun_hull.color.set(p.hull);
        if (matByName.mat_gun_frame) matByName.mat_gun_frame.color.set(p.frame);
        if (matByName.mat_gun_steel) matByName.mat_gun_steel.color.set(p.steel);
        if (matByName.mat_gun_brass) matByName.mat_gun_brass.color.set(p.brass);
        if (matByName.mat_gun_grip) matByName.mat_gun_grip.color.set(p.grip);
        if (matByName.mat_gun_core) {
            matByName.mat_gun_core.color.set(g);
            setDayEmissive(matByName.mat_gun_core, g, 0.42);
            setNightEmissive(matByName.mat_gun_core, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip & Trigger Assembly (Centered at [0, 0, 0]) ----
    const gripGroup = markNamedPart(makeGroup('weapon_grip_assembly'));
    animGroup.add(gripGroup);

    const gripCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.072 * S], [0.022 * S, -0.072 * S], [0.036 * S, 0.015 * S],
        [0.034 * S, 0.088 * S], [-0.028 * S, 0.088 * S], [-0.044 * S, 0.005 * S]
    ], 0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const gripCore = makeMesh('pistol_grip_core', gripCoreGeo, matGrip);
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripPanelGeo = makeRoundedBox(0.012 * S, 0.112 * S, 0.046 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`pistol_grip_scale_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matFrame);
        panel.position.set(sx * 0.024 * S, -0.004 * S, -0.004 * S);
        panel.rotation.x = 0.14;
        gripGroup.add(panel);
    }
    gripPanelGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.074 * S, 0.007 * S, 2, 2.5));
    const gripCap = makeMesh('pistol_grip_pommel', gripCapGeo, matSteel);
    gripCap.position.set(0, -0.078 * S, -0.008 * S);
    gripGroup.add(gripCap);
    gripCapGeo.dispose();

    const guardLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, 0.076 * S], [0.106 * S, 0.076 * S], [0.106 * S, 0.010 * S],
        [0.024 * S, 0.010 * S], [0.024 * S, 0.024 * S], [0.090 * S, 0.024 * S],
        [0.090 * S, 0.062 * S], [0.024 * S, 0.062 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const triggerGuard = makeMesh('trigger_guard', guardLoopGeo, matFrame);
    gripGroup.add(triggerGuard);
    guardLoopGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.056 * S, 0.068 * S], [0.068 * S, 0.068 * S], [0.062 * S, 0.044 * S],
        [0.052 * S, 0.030 * S], [0.044 * S, 0.036 * S], [0.052 * S, 0.050 * S]
    ], 0.012 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerBlade = makeMesh('trigger_blade', triggerGeo, matBrass);
    gripGroup.add(triggerBlade);
    triggerGeo.dispose();

    // ---- 2. Main Receiver, Armor Shroud, Energy Core & Decals ----
    const receiverGroup = markNamedPart(makeGroup('weapon_receiver'));
    animGroup.add(receiverGroup);

    const recCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.016 * S, 2, 2.55));
    const recCore = makeMesh('receiver_core', recCoreGeo, matFrame);
    recCore.position.set(0, L.recY, L.recZ);
    receiverGroup.add(recCore);
    recCoreGeo.dispose();

    const topShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW + 0.020 * S, 0.054 * S, L.recLen * 0.92, 0.014 * S, 2, 2.55));
    const topShroud = makeMesh('receiver_shroud_top', topShroudGeo, matHull);
    topShroud.position.set(0, L.recY + L.recH * 0.5 + 0.008 * S, L.recZ + 0.006 * S);
    receiverGroup.add(topShroud);
    topShroudGeo.dispose();

    const lowerCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW - 0.014 * S, 0.034 * S, L.recLen * 0.84, 0.009 * S, 2, 2.45));
    const lowerCradle = makeMesh('receiver_lower_cradle', lowerCradleGeo, matSteel);
    lowerCradle.position.set(0, L.recY - L.recH * 0.5 - 0.006 * S, L.recZ + 0.020 * S);
    receiverGroup.add(lowerCradle);
    lowerCradleGeo.dispose();

    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.018 * S, 0.062 * S, 0.155 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bay = makeMesh(`receiver_side_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matHull);
        bay.position.set(sx * (L.recW * 0.5 + 0.007 * S), L.recY - 0.004 * S, L.recZ - 0.004 * S);
        receiverGroup.add(bay);
        bayGeo.dispose();
    }

    // Asymmetric right-side charging lug + left-side hazard stencil plate
    const chargeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.042 * S, 0.006 * S, 2, 2.4));
    const chargeLug = makeMesh('charging_handle_r', chargeLugGeo, matSteel);
    chargeLug.position.set(-(L.recW * 0.5 + 0.018 * S), L.recY + 0.046 * S, L.recZ + 0.055 * S);
    receiverGroup.add(chargeLug);
    chargeLugGeo.dispose();

    // Top-down cooling louver ribs on receiver shroud
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW + 0.008 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const zRib = L.recZ - 0.075 * S + i * 0.032 * S;
        const rib = makeMesh(`receiver_top_louver_${i + 1}`, louverGeo, matFrame);
        rib.position.set(0, L.recY + L.recH * 0.5 + 0.036 * S, zRib);
        receiverGroup.add(rib);
    }
    louverGeo.dispose();

    // Rear Telemetry Display Housing (Back-3/4 hero detail)
    const rearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.45));
    const rearHousing = makeMesh('rear_status_housing', rearHousingGeo, matFrame);
    rearHousing.position.set(0, L.recY + 0.034 * S, L.recZ - L.recLen * 0.5 - 0.006 * S);
    receiverGroup.add(rearHousing);
    rearHousingGeo.dispose();

    const rearScreenMat = makeCanvasDecal('mat_gun_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LINE-04', 28, 66, w - 56);
        ctx2d.fillStyle = '#DF9B34';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('WIDE BEAM', 28, 106, w - 56);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#2D3A46';
            ctx2d.fillRect(28 + b * 40, 128, 30, 38);
        }
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rear_telemetry_decal', rearHousing, rearScreenMat, [L.recW * 0.68, 0.048 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: receiverGroup
    });

    const hazardDecalMat = makeCanvasDecal('mat_gun_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(8, 12, w - 16, 36);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CEC // MK-IV', w * 0.5, 40, w - 32);
        ctx2d.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(18 + i * 40, 62);
            ctx2d.lineTo(38 + i * 40, 62);
            ctx2d.lineTo(24 + i * 40, 114);
            ctx2d.lineTo(4 + i * 40, 114);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 128, transparent: true, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('receiver_hazard_decal', topShroud, hazardDecalMat, [0.115 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, 0], parent: receiverGroup
    });

    // Energy Core Pivot (Spinning Plasma Capacitor Cell)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recY + 0.024 * S, L.recZ + 0.088 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.55);
    corePivot.add(makeMesh('plasma_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.030 * S, 0.005 * S, 6, 12);
    corePivot.add(makeMesh('plasma_core_coil_ring', coreRingGeo, matBrass, false));
    coreRingGeo.dispose();

    const coreWindowGeo = makeRoundedBox(L.recW + 0.024 * S, 0.036 * S, 0.068 * S, 0.008 * S, 2, 2.3);
    const coreWindow = makeMesh('plasma_core_window', coreWindowGeo, matGlass, false);
    coreWindow.position.set(0, L.recY + 0.024 * S, L.recZ + 0.088 * S);
    receiverGroup.add(coreWindow);
    coreWindowGeo.dispose();

    // ---- 3. Rear Buttstock & Power Cell (Strictly z < 0) ----
    const stockGroup = markNamedPart(makeGroup('weapon_rear_stock'));
    animGroup.add(stockGroup);

    const stockArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.072 * S, L.recY + 0.044 * S], [-0.258 * S, L.recY + 0.036 * S],
        [-0.258 * S, L.recY - 0.082 * S], [-0.195 * S, L.recY - 0.082 * S],
        [-0.140 * S, L.recY - 0.032 * S], [-0.072 * S, L.recY - 0.032 * S]
    ], 0.056 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const stockArm = makeMesh('stock_frame', stockArmGeo, matHull);
    stockGroup.add(stockArm);
    stockArmGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.132 * S, 0.026 * S, 0.009 * S, 2, 2.45));
    const buttpad = makeMesh('stock_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, L.recY - 0.022 * S, L.stockRearZ);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.024 * S, 0.125 * S, 0.008 * S, 2, 2.5));
    const cheekPad = makeMesh('stock_cheek_pad', cheekPadGeo, matGrip);
    cheekPad.position.set(0, L.recY + 0.048 * S, -0.172 * S);
    stockGroup.add(cheekPad);
    cheekPadGeo.dispose();

    // Cylindrical Rear Power Cell tucked cleanly under stock arch
    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S], [L.rCell * 0.85, -0.052 * S], [L.rCell, -0.042 * S],
        [L.rCell, 0.042 * S], [L.rCell * 0.85, 0.052 * S], [0, 0.052 * S]
    ], 14));
    cellGeo.rotateX(Math.PI * 0.5);
    const powerCell = makeMesh('rear_power_cell', cellGeo, matSteel);
    powerCell.position.set(0, L.recY - 0.054 * S, -0.148 * S);
    stockGroup.add(powerCell);
    cellGeo.dispose();

    const cellCapGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rCell * 0.65, -0.010 * S], [L.rCell * 0.65, 0.010 * S], [0, 0.010 * S]
    ], 12);
    cellCapGeo.rotateX(Math.PI * 0.5);
    const cellCap = makeMesh('rear_power_cell_cap', cellCapGeo, matBrass);
    cellCap.position.set(0, L.recY - 0.054 * S, -0.200 * S);
    stockGroup.add(cellCap);
    cellCapGeo.dispose();

    // ---- 4. Forward Structural Forend & Ergonomic Foregrip ----
    const forendLen = Math.max(0.16 * S, L.barrelLen - 0.08 * S);
    const forendCenterZ = L.barrelStartZ + forendLen * 0.5 - 0.01 * S;
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, forendLen, 0.010 * S, 2, 2.5));
    const forendSpine = markNamedPart(makeMesh('forend_spine', forendGeo, matFrame));
    forendSpine.position.set(0, L.barrelY - 0.056 * S, forendCenterZ);
    animGroup.add(forendSpine);
    forendGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.095 * S], [0.020 * S, -0.095 * S], [0.032 * S, 0.008 * S],
        [-0.024 * S, 0.008 * S]
    ], 0.044 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.12);
    const foregripMesh = markNamedPart(makeMesh('foregrip_handle', foregripGeo, matGrip));
    foregripMesh.position.set(0, L.barrelY - 0.072 * S, L.foregripZ);
    animGroup.add(foregripMesh);
    foregripGeo.dispose();

    // ---- 5. Recoil Slide Pivot (-Z Prismatic) + Induction Barrel + Wide-Beam Emitter Head ----
    const slideOriginZ = L.barrelStartZ + L.barrelLen * 0.5;
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, slideOriginZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideHost = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    // Twin Parallel Plasma Guide Rails
    const railLen = L.barrelLen - 0.04 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, railLen, 0.006 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`barrel_guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sx * 0.036 * S, 0.012 * S, -0.020 * S);
        slideHost.add(rail);
    }
    railGeo.dispose();

    // Central Plasma Conduit Tube
    const conduitGeo = makeLatheProfile([
        [0, -railLen * 0.5], [0.022 * S, -railLen * 0.5], [0.022 * S, railLen * 0.5], [0, railLen * 0.5]
    ], 14);
    conduitGeo.rotateX(Math.PI * 0.5);
    const conduit = makeMesh('barrel_plasma_conduit', conduitGeo, matFrame);
    conduit.position.set(0, 0, -0.020 * S);
    slideHost.add(conduit);
    conduitGeo.dispose();

    // Chunky Copper Induction Coils along Barrel
    const coilCount = barrelLength >= 0.52 ? 4 : 3;
    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rCoil * 0.72, -0.016 * S], [L.rCoil, -0.008 * S],
        [L.rCoil, 0.008 * S], [L.rCoil * 0.72, 0.016 * S], [0, 0.016 * S]
    ], 16));
    coilGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < coilCount; i++) {
        const t = (i + 0.5) / coilCount;
        const zLocal = -L.barrelLen * 0.44 + t * (L.barrelLen * 0.64);
        const coil = makeMesh(`barrel_induction_coil_${i + 1}`, coilGeo, matBrass);
        coil.position.set(0, 0, zLocal);
        slideHost.add(coil);
    }
    coilGeo.dispose();

    // Signature Wide-Beam Horizontal T-Head Collimator (Strictly ends at localZ = +L.barrelLen * 0.5 => world L.barrelMaxZ)
    const headLocalZ = L.barrelLen * 0.5 - L.emitterD * 0.5;
    const emitterHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitterW, L.emitterH, L.emitterD, 0.016 * S, 2, 2.6));
    const emitterHead = markNamedPart(makeMesh('emitter_head_main', emitterHeadGeo, matHull));
    emitterHead.position.set(0, 0, headLocalZ);
    slideHost.add(emitterHead);
    emitterHeadGeo.dispose();

    // Upper & Lower Heavy Collimator Clamp Plates
    const clampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitterW * 0.86, 0.018 * S, L.emitterD * 0.78, 0.005 * S, 2, 2.45));
    for (const sy of [-1, 1]) {
        const plate = makeMesh(`emitter_clamp_${sy > 0 ? 'top' : 'bot'}`, clampPlateGeo, matFrame);
        plate.position.set(0, sy * (L.emitterH * 0.5 + 0.005 * S), headLocalZ - 0.004 * S);
        slideHost.add(plate);
    }
    clampPlateGeo.dispose();

    // Twin Heavy Outer Stabilizer Forks (Flush with barrelMaxZ, zero forward bore obstruction)
    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.emitterH * 1.18, L.emitterD * 1.06, 0.010 * S, 2, 2.55));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const fork = makeMesh(`emitter_fork_${sx > 0 ? 'l' : 'r'}`, forkGeo, matSteel);
        fork.position.set(sx * (L.emitterW * 0.5 + 0.012 * S), 0, headLocalZ - 0.003 * S);
        slideHost.add(fork);

        // Mechanical diagonal strut bridging barrel rail to outer fork
        makeStrutBetween(
            `emitter_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.036 * S, 0, headLocalZ - 0.115 * S],
            [sx * (L.emitterW * 0.44), 0, headLocalZ - 0.018 * S],
            0.012 * S, matFrame, { embed: 0.014 * S, parent: slideHost }
        );

        // Oversized chunky dome rivets on outer forks
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`emitter_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.emitterW * 0.5 + 0.030 * S), sy * (L.emitterH * 0.34), headLocalZ);
            slideHost.add(riv);
        }
    }
    forkGeo.dispose();
    rivetGeo.dispose();

    // Recessed Wide-Beam Aperture Face (+Z Muzzle Slit)
    const apertureGeo = makeRecessedPanel(L.emitterW * 0.84, 0.048 * S, 0.018 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' });
    const aperture = makeMesh('emitter_aperture_bay', apertureGeo, matFrame);
    aperture.position.set(0, 0, L.barrelLen * 0.5 - 0.009 * S);
    slideHost.add(aperture);
    apertureGeo.dispose();

    // Glowing Wide-Beam Horizontal Slit Bar + 3 Plasma Emitter Nodes
    const slitGeo = makeRoundedBox(L.emitterW * 0.72, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.3);
    const slitMesh = makeMesh('emitter_beam_slit', slitGeo, matCore, false);
    slitMesh.position.set(0, 0, L.barrelLen * 0.5 - 0.010 * S);
    slideHost.add(slitMesh);
    slitGeo.dispose();

    const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    for (const [idx, nx] of [-0.30, 0, 0.30].entries()) {
        const node = makeMesh(`emitter_plasma_node_${idx + 1}`, nodeGeo, matCore, false);
        node.position.set(nx * L.emitterW, 0, L.barrelLen * 0.5 - 0.008 * S);
        slideHost.add(node);
    }
    nodeGeo.dispose();

    const lensStripGeo = makeRoundedBox(L.emitterW * 0.76, 0.026 * S, 0.005 * S, 0.002 * S, 2, 2.2);
    const lensStrip = makeMesh('emitter_collimator_lens', lensStripGeo, matGlass, false);
    lensStrip.position.set(0, 0, L.barrelLen * 0.5 - 0.004 * S);
    slideHost.add(lensStrip);
    lensStripGeo.dispose();

    // ---- 6. Structure Knob Attachments (Holo Sight & Underbarrel Mine Launcher) ----
    const topRailY = L.recY + L.recH * 0.5 + 0.044 * S;

    if (hasOptic) {
        const opticGroup = markNamedPart(makeGroup('weapon_holo_sight'));
        animGroup.add(opticGroup);

        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.135 * S, 0.004 * S, 2, 2.4));
        const railBase = makeMesh('holo_sight_base', railBaseGeo, matFrame);
        railBase.position.set(0, topRailY + 0.004 * S, L.recZ + 0.025 * S);
        opticGroup.add(railBase);
        railBaseGeo.dispose();

        const hoodSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.056 * S, 0.088 * S, 0.004 * S, 2, 2.45));
        for (const sx of [-1, 1]) {
            const wall = makeMesh(`holo_sight_hood_${sx > 0 ? 'l' : 'r'}`, hoodSideGeo, matHull);
            wall.position.set(sx * 0.038 * S, topRailY + 0.036 * S, L.recZ + 0.025 * S);
            opticGroup.add(wall);
        }
        hoodSideGeo.dispose();

        const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.014 * S, 0.082 * S, 0.005 * S, 2, 2.45));
        const hoodTop = makeMesh('holo_sight_top', hoodTopGeo, matFrame);
        hoodTop.position.set(0, topRailY + 0.064 * S, L.recZ + 0.025 * S);
        opticGroup.add(hoodTop);
        hoodTopGeo.dispose();

        const reticleLensGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.006 * S, 0.002 * S, 2, 2.2);
        const reticleLens = makeMesh('holo_sight_lens', reticleLensGeo, matGlass, false);
        reticleLens.position.set(0, topRailY + 0.036 * S, L.recZ + 0.025 * S);
        opticGroup.add(reticleLens);
        reticleLensGeo.dispose();

        const reticleBarGeo = makeRoundedBox(0.048 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.0);
        const reticleBar = makeMesh('holo_sight_reticle_line', reticleBarGeo, matCore, false);
        reticleBar.position.set(0, topRailY + 0.036 * S, L.recZ + 0.025 * S);
        opticGroup.add(reticleBar);
        reticleBarGeo.dispose();
    }

    if (hasUnderbarrel) {
        const underGroup = markNamedPart(makeGroup('weapon_mine_launcher'));
        animGroup.add(underGroup);

        const mineLen = Math.min(0.19 * S, L.barrelLen * 0.44);
        const mineCenterZ = L.barrelStartZ + L.barrelLen * 0.56;
        const mineY = L.barrelY - 0.098 * S;

        const mineTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -mineLen * 0.5], [L.rMine, -mineLen * 0.5], [L.rMine * 1.08, -mineLen * 0.35],
            [L.rMine * 1.08, mineLen * 0.35], [L.rMine * 0.92, mineLen * 0.5], [0, mineLen * 0.5]
        ], 14));
        mineTubeGeo.rotateX(Math.PI * 0.5);
        const mineTube = makeMesh('mine_launcher_tube', mineTubeGeo, matSteel);
        mineTube.position.set(0, mineY, mineCenterZ);
        underGroup.add(mineTube);
        mineTubeGeo.dispose();

        const mineShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, mineLen * 0.68, 0.010 * S, 2, 2.5));
        const mineShroud = makeMesh('mine_launcher_shroud', mineShroudGeo, matHull);
        mineShroud.position.set(0, mineY + 0.014 * S, mineCenterZ - 0.010 * S);
        underGroup.add(mineShroud);
        mineShroudGeo.dispose();

        const mineMuzzleRingGeo = new THREE.TorusGeometry(L.rMine * 0.92, 0.006 * S, 6, 12);
        const mineMuzzleRing = makeMesh('mine_launcher_ring', mineMuzzleRingGeo, matBrass);
        mineMuzzleRing.position.set(0, mineY, mineCenterZ + mineLen * 0.5 - 0.004 * S);
        underGroup.add(mineMuzzleRing);
        mineMuzzleRingGeo.dispose();

        // Twin Side Plasma Canisters on Forward Receiver Flanks
        const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.056 * S], [L.rCanister * 0.85, -0.056 * S], [L.rCanister, -0.044 * S],
            [L.rCanister, 0.044 * S], [L.rCanister * 0.85, 0.056 * S], [0, 0.056 * S]
        ], 12));
        canGeo.rotateX(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const can = makeMesh(`side_plasma_canister_${sx > 0 ? 'l' : 'r'}`, canGeo, matBrass);
            can.position.set(sx * (L.recW * 0.5 + L.rCanister + 0.006 * S), L.recY - 0.018 * S, L.recZ + 0.095 * S);
            underGroup.add(can);
        }
        canGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.118 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.barrelMaxZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, topRailY + (hasOptic ? 0.074 * S : 0.006 * S), L.recZ + 0.025 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([gripGroup, receiverGroup, stockGroup, forendSpine], { name: 'col_weapon_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([emitterHead], { name: 'col_weapon_emitter', type: 'box', parentNode: recoilPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}