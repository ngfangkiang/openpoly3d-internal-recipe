// Asset: mech_laser_rifle_barrel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi sci-fi mech laser rifle barrel assembly with prismatic recoil slide & plasma core.

export const meta = {
    id: 'mech_laser_rifle_barrel',
    name: 'Mech Laser Rifle Barrel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'rifle', 'laser', 'mech', 'scifi', 'barrel', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.08 },
        coolingFinCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasPowerConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Pulse Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.92, coolingFinCount: 5, hasPowerConduit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Carbine Barrel', values: { rarity: 'rare', accentColor: '', barrelLength: 0.72, coolingFinCount: 3, hasPowerConduit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Heavy Rail-Laser', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.12, coolingFinCount: 7, hasPowerConduit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Plasma', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.96, coolingFinCount: 6, hasPowerConduit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Thermal Lance', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.80, coolingFinCount: 4, hasPowerConduit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_mech_chassis', 'mech_plasma_energy_cell', 'tactical_holo_optic', 'heavy_mech_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.72, 1.12, 0.92);
    const coolingFinCount = clampInt(options.coolingFinCount, 3, 7, 5);
    const hasPowerConduit = options.hasPowerConduit !== undefined ? Boolean(options.hasPowerConduit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, coolingFinCount, hasPowerConduit, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        rare: { armor: '#CAD4DF', barrel: '#A4B2C2', trim: '#6B7B8E', core: '#2E3440', grip: '#252A32', glow: '#2F81F7' },
        epic: { armor: '#434C5E', barrel: '#8E99A8', trim: '#C98A3A', core: '#20252E', grip: '#1D2128', glow: '#A371F7' },
        legendary: { armor: '#E6ECF2', barrel: '#B8C4D0', trim: '#D4A24C', core: '#2B313B', grip: '#232830', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const slideOriginZ = 0.24 * S;
    const slideLen = Math.max(0.36 * S, (barrelLength - 0.24) * S);
    const muzzleLen = 0.088 * S;

    const L = strictLayout({
        S,
        boreY: 0.138 * S,
        recW: 0.132 * S,
        recH: 0.142 * S,
        recLen: 0.34 * S,
        stockBackZ: -0.255 * S,
        slideOriginZ,
        slideLen,
        muzzleLen,
        muzzleZ: slideOriginZ + slideLen + muzzleLen + 0.012 * S,
        recoilStroke: 0.068 * S,
        rBore: 0.024 * S,
        rShroud: 0.056 * S,
        rCap: 0.032 * S,
        rGauge: 0.024 * S,
        rConduit: 0.011 * S,
        foregripZ: 0.34 * S,
        coolingFinCount
    });

    const matArmor = makeMat('mat_mlr_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
    });
    const matBarrel = makeMat('mat_mlr_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_mlr_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_mlr_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_mlr_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_mlr_cable', 'secondary_trim', {
        color: '#2B3038', roughness: 0.76, metalness: 0.06, microKind: 'rubber'
    });
    const matEmissive = makeMat('mat_mlr_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matEmissive, { pulseHz: 1.2, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mlr_armor) matByName.mat_mlr_armor.color.set(p.armor);
        if (matByName.mat_mlr_barrel) matByName.mat_mlr_barrel.color.set(p.barrel);
        if (matByName.mat_mlr_trim) matByName.mat_mlr_trim.color.set(p.trim);
        if (matByName.mat_mlr_emissive) {
            matByName.mat_mlr_emissive.color.set(g);
            setDayEmissive(matByName.mat_mlr_emissive, g, 0.42);
            setNightEmissive(matByName.mat_mlr_emissive, g, 1.55);
        }
    });

    // 1. Ergonomic Mech Pistol Grip (strictly centered at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.175 * S, 0.072 * S, 0.014 * S, 2, 2.4));
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matGrip));
    gripMesh.position.set(0, 0.002 * S, 0);
    gripMesh.rotation.x = -0.20;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.088 * S, 0.010 * S, 2, 2.4));
    const pommelMesh = makeMesh('rifle_grip_pommel', pommelGeo, matCore);
    pommelMesh.position.set(0, -0.088 * S, -0.016 * S);
    pommelMesh.rotation.x = -0.20;
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.078 * S], [0.118 * S, 0.078 * S], [0.102 * S, 0.006 * S],
        [0.018 * S, 0.006 * S], [0.018 * S, 0.022 * S], [0.086 * S, 0.022 * S],
        [0.098 * S, 0.064 * S], [0.012 * S, 0.064 * S]
    ], 0.036 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const tGuardMesh = makeMesh('rifle_trigger_guard', tGuardGeo, matCore);
    tGuardMesh.position.set(0, 0, 0);
    animGroup.add(tGuardMesh);
    tGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.2);
    const triggerMesh = makeMesh('rifle_trigger', triggerGeo, matTrim);
    triggerMesh.position.set(0, 0.052 * S, 0.056 * S);
    triggerMesh.rotation.x = 0.28;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Rear Mech Docking Breech & Stock (z < 0)
    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recH * 0.82, 0.24 * S, 0.018 * S, 2, 2.45));
    const stockMesh = markNamedPart(makeMesh('rifle_rear_breech', stockGeo, matCore));
    stockMesh.position.set(0, L.boreY - 0.004 * S, -0.125 * S);
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.96, L.recH * 0.90, 0.036 * S, 0.010 * S, 2, 2.4));
    const buttPadMesh = makeMesh('rifle_docking_pad', buttPadGeo, matGrip);
    buttPadMesh.position.set(0, L.boreY - 0.004 * S, L.stockBackZ + 0.014 * S);
    animGroup.add(buttPadMesh);
    buttPadGeo.dispose();

    const rearPortGeo = makeRecessedPanel(0.068 * S, 0.062 * S, 0.022 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
    const rearPortMesh = makeMesh('rifle_rear_power_port', rearPortGeo, matTrim);
    rearPortMesh.position.set(0, L.boreY - 0.004 * S, L.stockBackZ - 0.004 * S);
    animGroup.add(rearPortMesh);
    rearPortGeo.dispose();

    const damperGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.038 * S], [0.010 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const damper = makeMesh(`rifle_rear_damper_${sx > 0 ? 'l' : 'r'}`, damperGeo, matBarrel);
        damper.rotation.x = -Math.PI * 0.5;
        damper.position.set(sx * 0.046 * S, L.boreY + 0.036 * S, -0.22 * S);
        animGroup.add(damper);
    }
    damperGeo.dispose();

    // 3. Central Armored Receiver & Plasma Chamber
    const recCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, L.recH * 0.88, L.recLen, 0.016 * S, 2, 2.45));
    const recCoreMesh = markNamedPart(makeMesh('rifle_receiver_core', recCoreGeo, matCore));
    recCoreMesh.position.set(0, L.boreY, 0.095 * S);
    animGroup.add(recCoreMesh);
    recCoreGeo.dispose();

    const upperCowlingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.06, 0.068 * S, 0.31 * S, 0.016 * S, 2, 2.5));
    const upperCowling = markNamedPart(makeMesh('rifle_upper_cowling', upperCowlingGeo, matArmor));
    upperCowling.position.set(0, L.boreY + 0.052 * S, 0.085 * S);
    animGroup.add(upperCowling);
    upperCowlingGeo.dispose();

    const lowerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.92, 0.046 * S, 0.36 * S, 0.012 * S, 2, 2.4));
    const lowerSpine = makeMesh('rifle_lower_spine', lowerSpineGeo, matArmor);
    lowerSpine.position.set(0, L.boreY - 0.056 * S, 0.14 * S);
    animGroup.add(lowerSpine);
    lowerSpineGeo.dispose();

    const sideCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08 * S, -0.046 * S], [0.16 * S, -0.046 * S], [0.22 * S, -0.014 * S],
        [0.20 * S, 0.038 * S], [-0.04 * S, 0.046 * S], [-0.11 * S, 0.018 * S]
    ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.13);
    const sideVentGeoL = makeRecessedPanel(0.018 * S, 0.046 * S, 0.115 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '+x' });
    const sideVentGeoR = makeRecessedPanel(0.018 * S, 0.046 * S, 0.115 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`rifle_receiver_cheek_${tag}`, sideCheekGeo, matArmor);
        cheek.position.set(sx * (L.recW * 0.48), L.boreY, 0.03 * S);
        animGroup.add(cheek);

        const vent = makeMesh(`rifle_side_intake_${tag}`, sx > 0 ? sideVentGeoL : sideVentGeoR, matCore);
        vent.position.set(sx * (L.recW * 0.56), L.boreY - 0.004 * S, 0.015 * S);
        animGroup.add(vent);
    }
    sideCheekGeo.dispose();
    sideVentGeoL.dispose();
    sideVentGeoR.dispose();

    // Dorsal Optic Rail & Cleats (Top-down detail)
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.30 * S, 0.005 * S, 2, 2.3));
    const railBase = markNamedPart(makeMesh('rifle_optic_rail', railBaseGeo, matCore));
    railBase.position.set(0, L.boreY + 0.094 * S, 0.11 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const cleatGeo = makeRoundedBox(0.054 * S, 0.012 * S, 0.028 * S, 0.003 * S, 2, 2.2);
    for (let i = 0; i < 5; i++) {
        const cleat = makeMesh(`rifle_rail_cleat_${i + 1}`, cleatGeo, matTrim);
        cleat.position.set(0, L.boreY + 0.106 * S, -0.005 * S + i * 0.058 * S);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const sightRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16);
    const rearSight = makeMesh('rifle_rear_ghost_sight', sightRingGeo, matTrim);
    rearSight.position.set(0, L.boreY + 0.122 * S, -0.025 * S);
    animGroup.add(rearSight);
    sightRingGeo.dispose();

    // Asymmetric Hero Details: Left Holo Telemetry Pod + Right Pressure Gauge
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.098 * S, 0.007 * S, 2, 2.35));
    const telemetryPod = markNamedPart(makeMesh('rifle_telemetry_pod_l', podGeo, matCore));
    telemetryPod.position.set(L.recW * 0.56, L.boreY + 0.046 * S, 0.155 * S);
    animGroup.add(telemetryPod);
    podGeo.dispose();

    const holoMat = makeCanvasDecal('mat_mlr_holo_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('LSR-09', 26, 78, w - 52);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CORE 98%', 26, 130, w - 52);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#FF3B6B';
            ctx2d.fillRect(26 + b * 42, 152, 32, 34);
        }
    }, {
        width: 320, height: 210, transparent: false, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_telemetry_screen', telemetryPod, holoMat, [0.078 * S, 0.040 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [L.rGauge * 0.86, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const gaugeHousing = makeMesh('rifle_pressure_gauge_r', gaugeGeo, matTrim);
    gaugeHousing.rotation.z = Math.PI * 0.5;
    gaugeHousing.position.set(-L.recW * 0.50, L.boreY + 0.044 * S, 0.155 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    const dialMat = makeCanvasDecal('mat_mlr_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.12 });
    mountSurfaceDecal('rifle_pressure_dial', gaugeHousing, dialMat, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Energy Core Pivot (Visible inside armored plasma bay)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.boreY, 0.185 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.55);
    corePivot.add(makeMesh('rifle_plasma_crystal', coreCrystalGeo, matEmissive, false));
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 16);
    corePivot.add(makeMesh('rifle_core_ring', coreRingGeo, matTrim));
    coreRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.046 * S, 0.003 * S, 1, 2.2);
    for (let v = 0; v < 4; v++) {
        const ang = (v * Math.PI) * 0.5 + Math.PI * 0.25;
        const vane = makeMesh(`rifle_core_vane_${v + 1}`, vaneGeo, matBarrel);
        vane.position.set(Math.cos(ang) * 0.044 * S, Math.sin(ang) * 0.044 * S, 0);
        vane.rotation.z = ang;
        corePivot.add(vane);
    }
    vaneGeo.dispose();

    // 5. Tactical Offhand Foregrip (under forward handguard)
    const foreMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.11 * S, 0.008 * S, 2, 2.3));
    const foreMount = makeMesh('rifle_foregrip_mount', foreMountGeo, matCore);
    foreMount.position.set(0, L.boreY - 0.072 * S, L.foregripZ);
    animGroup.add(foreMount);
    foreMountGeo.dispose();

    const foreGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.118 * S, 0.056 * S, 0.012 * S, 2, 2.35));
    const foreGripMesh = markNamedPart(makeMesh('rifle_foregrip_handle', foreGripGeo, matGrip));
    foreGripMesh.position.set(0, 0.012 * S, L.foregripZ);
    foreGripMesh.rotation.x = 0.16;
    animGroup.add(foreGripMesh);
    foreGripGeo.dispose();

    // 6. Articulated Recoil Barrel Assembly (strictly -Z prismatic slide)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boreY, L.slideOriginZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    // Inner stepped laser bore tube (embedded -0.05*S into receiver)
    const boreProfile = [
        [0, -0.05 * S], [L.rBore * 1.35, -0.05 * S], [L.rBore * 1.35, L.slideLen * 0.35],
        [L.rBore * 1.12, L.slideLen * 0.38], [L.rBore * 1.12, L.slideLen * 0.84],
        [L.rBore * 1.30, L.slideLen * 0.87], [L.rBore * 1.30, L.slideLen], [0, L.slideLen]
    ];
    const boreGeo = bakeConvexEdgeHighlight(makeLatheProfile(boreProfile, 16), 0.12);
    const boreMesh = markNamedPart(makeMesh('rifle_inner_bore_barrel', boreGeo, matBarrel));
    boreMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boreMesh);
    boreGeo.dispose();

    // Split Upper & Lower Armored Barrel Shrouds
    const shroudLen = L.slideLen * 0.84;
    const upperShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.042 * S, shroudLen, 0.012 * S, 2, 2.5));
    const upperShroud = markNamedPart(makeMesh('rifle_barrel_shroud_top', upperShroudGeo, matArmor));
    upperShroud.position.set(0, 0.044 * S, shroudLen * 0.5);
    recoilPivot.add(upperShroud);
    upperShroudGeo.dispose();

    const lowerShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.090 * S, 0.036 * S, shroudLen * 0.94, 0.010 * S, 2, 2.45));
    const lowerShroud = makeMesh('rifle_barrel_shroud_bot', lowerShroudGeo, matCore);
    lowerShroud.position.set(0, -0.042 * S, shroudLen * 0.47);
    recoilPivot.add(lowerShroud);
    lowerShroudGeo.dispose();

    // Localized glowing flank plasma rails (strictly <= 10% emissive accent)
    const stripGeo = makeRoundedBox(0.010 * S, 0.012 * S, shroudLen * 0.78, 0.003 * S, 1, 2.1);
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`rifle_plasma_channel_${sx > 0 ? 'l' : 'r'}`, stripGeo, matEmissive, false);
        strip.position.set(sx * 0.042 * S, 0.002 * S, shroudLen * 0.48);
        recoilPivot.add(strip);
    }
    stripGeo.dispose();

    // Parametric Cooling Fin Array (structure knob: 3..7 fins)
    const finW = 0.074 * S;
    const finH = 0.068 * S;
    const finPts = [
        [-finW * 0.55, finH], [finW * 0.55, finH], [finW, finH * 0.45],
        [finW, -finH * 0.45], [finW * 0.55, -finH], [-finW * 0.55, -finH],
        [-finW, -finH * 0.45], [-finW, finH * 0.45]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.022 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const finStartZ = 0.08 * S;
    const finEndZ = shroudLen - 0.05 * S;
    for (let f = 0; f < L.coolingFinCount; f++) {
        const t = L.coolingFinCount > 1 ? f / (L.coolingFinCount - 1) : 0.5;
        const fz = finStartZ + t * (finEndZ - finStartZ);
        const fin = makeMesh(`rifle_cooling_fin_${f + 1}`, finGeo, f % 2 === 0 ? matTrim : matBarrel);
        fin.position.set(0, 0, fz);
        recoilPivot.add(fin);
    }
    finGeo.dispose();

    // Twin structural tie-rods spanning through cooling fins
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `rifle_fin_tierod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.056 * S, 0.028 * S, 0.02 * S],
            [sx * 0.056 * S, 0.028 * S, shroudLen + 0.02 * S],
            0.0085 * S, matCore, { embed: 0.015 * S, radialSeg: 8, parent: recoilPivot }
        );
    }

    // Optional Underbarrel Capacitor Cell & Twin Power Conduits (structure knob)
    if (hasPowerConduit) {
        const capLen = 0.24 * S;
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCap * 0.85, 0], [L.rCap, 0.018 * S], [L.rCap, capLen - 0.018 * S],
            [L.rCap * 0.85, capLen], [0, capLen]
        ], 16), 0.12);
        const capMesh = markNamedPart(makeMesh('rifle_underbarrel_capacitor', capGeo, matTrim));
        capMesh.rotation.x = Math.PI * 0.5;
        capMesh.position.set(0, -0.072 * S, 0.18 * S);
        recoilPivot.add(capMesh);
        capGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.064 * S, 0.026 * S, 0.007 * S, 2, 2.3));
        for (const cz of [0.22 * S, 0.37 * S]) {
            const cl = makeMesh(`rifle_cap_clamp_${cz > 0.3 * S ? 'f' : 'r'}`, clampGeo, matCore);
            cl.position.set(0, -0.060 * S, cz);
            recoilPivot.add(cl);
        }
        clampGeo.dispose();

        for (const sx of [-1, 1]) {
            const conduitGeo = makeTaperedTube([
                [sx * 0.028 * S, -0.072 * S, 0.20 * S],
                [sx * 0.068 * S, -0.064 * S, 0.14 * S],
                [sx * 0.074 * S, -0.028 * S, 0.06 * S],
                [sx * 0.052 * S, -0.012 * S, -0.02 * S]
            ], [L.rConduit, L.rConduit * 1.05, L.rConduit, L.rConduit * 0.95], 16, 8);
            recoilPivot.add(makeMesh(`rifle_power_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matCable));
            conduitGeo.dispose();
        }
    }

    // 7. Flared Laser Muzzle Compensator & Recessed Focusing Lens (Zero +Z bore obstruction)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.064 * S, 0.014 * S], [0.064 * S, 0.036 * S], [0.052 * S, 0.044 * S], [0, 0.044 * S]
    ], 16), 0.13);
    const muzzleCollar = markNamedPart(makeMesh('rifle_muzzle_collar', collarGeo, matArmor));
    muzzleCollar.rotation.x = Math.PI * 0.5;
    muzzleCollar.position.set(0, 0, L.slideLen - 0.024 * S);
    recoilPivot.add(muzzleCollar);
    collarGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, L.muzzleLen, 0.006 * S, 2, 2.35));
    const prongAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let p = 0; p < prongAngles.length; p++) {
        const ang = prongAngles[p];
        const prong = makeMesh(`rifle_muzzle_prong_${p + 1}`, prongGeo, matCore);
        prong.position.set(Math.cos(ang) * 0.044 * S, Math.sin(ang) * 0.044 * S, L.slideLen + L.muzzleLen * 0.44);
        prong.rotation.z = ang;
        recoilPivot.add(prong);
    }
    prongGeo.dispose();

    const muzzleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.0085 * S, 8, 18);
    const muzzleRing = makeMesh('rifle_muzzle_crown_ring', muzzleRingGeo, matTrim);
    muzzleRing.position.set(0, 0, L.slideLen + L.muzzleLen * 0.78);
    recoilPivot.add(muzzleRing);
    muzzleRingGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rBore * 0.92, 0.008 * S], [L.rBore * 0.92, 0.014 * S], [0, 0.006 * S]
    ], 16);
    const lensMesh = makeMesh('rifle_emitter_lens', lensGeo, matEmissive, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, 0, L.slideLen - 0.004 * S);
    recoilPivot.add(lensMesh);
    lensGeo.dispose();

    // 8. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.006 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.boreY + 0.114 * S, 0.11 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}