// Asset: heavy_fluted_rifle_barrel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'heavy_fluted_rifle_barrel',
    name: 'Heavy Fluted Rifle Barrel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'modular_barrel', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'rifle', 'barrel', 'fluted', 'heavy', 'scifi_trooper', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'gunmetal', options: ['gunmetal', 'titanium', 'bronze_match'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.92, step: 0.08 },
        fluteCount: { type: 'select', group: 'structure', default: '6', options: ['4', '6', '8'] },
        hasMuzzleBrake: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Match Heavy Fluted', values: { finish: 'gunmetal', accentColor: '', barrelLength: 0.72, fluteCount: '6', hasMuzzleBrake: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Carbine Bull Barrel', values: { finish: 'titanium', accentColor: '', barrelLength: 0.52, fluteCount: '4', hasMuzzleBrake: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Range Sniper', values: { finish: 'bronze_match', accentColor: '', barrelLength: 0.92, fluteCount: '8', hasMuzzleBrake: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Thermal Overheat', values: { finish: 'gunmetal', accentColor: '#FF6B00', barrelLength: 0.76, fluteCount: '6', hasMuzzleBrake: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'CQB Match Shroud', values: { finish: 'titanium', accentColor: '#00E5FF', barrelLength: 0.60, fluteCount: '8', hasMuzzleBrake: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_marksman_rifle', 'modular_bipod_mount', 'holo_reflex_optic', 'heavy_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferEquipmentRoleProfile,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['gunmetal', 'titanium', 'bronze_match'], 'gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.52, 0.92, 0.72);
    const fluteCount = pick(String(options.fluteCount ?? '6'), ['4', '6', '8'], '6');
    const hasMuzzleBrake = options.hasMuzzleBrake !== undefined ? Boolean(options.hasMuzzleBrake) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, fluteCount, hasMuzzleBrake, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        gunmetal: { steel: '#9AA8B8', core: '#2E343E', brass: '#D4A24C', grip: '#3A3E46', glow: '#00E5FF' },
        titanium: { steel: '#C8D3DE', core: '#3D4450', brass: '#C8A868', grip: '#32363E', glow: '#38BDF8' },
        bronze_match: { steel: '#B9986E', core: '#2C2926', brass: '#E0AF54', grip: '#4A3A2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const fluteNum = parseInt(fluteCount, 10);
    const barrelLenScaled = barrelLength * S;
    const barrelStartZ = 0.046 * S;
    const barrelEndZ = barrelStartZ + barrelLenScaled;
    const muzzleBaseZ = barrelEndZ - 0.016 * S;
    const muzzleTipZ = hasMuzzleBrake ? (muzzleBaseZ + 0.132 * S) : (muzzleBaseZ + 0.056 * S);

    const L = strictLayout({
        S,
        fluteNum,
        trunnionW: 0.104 * S,
        trunnionH: 0.110 * S,
        trunnionD: 0.122 * S,
        trunnionCenterZ: 0.006 * S,
        breechLen: 0.128 * S,
        rBreech: 0.036 * S,
        barrelStartZ,
        barrelLen: barrelLenScaled,
        barrelEndZ,
        rBarrelRear: 0.033 * S,
        rBarrelMid: 0.029 * S,
        rBarrelFront: 0.025 * S,
        fluteStartZ: barrelStartZ + 0.040 * S,
        fluteEndZ: barrelStartZ + barrelLenScaled * 0.59,
        gasBlockZ: barrelStartZ + barrelLenScaled * 0.66,
        muzzleBaseZ,
        muzzleTipZ,
        recoilStroke: 0.032 * S,
        rBolt: 0.011 * S
    });

    const matSteel = makeMat('mat_barrel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_barrel_core', 'primary_surface', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_barrel_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_barrel_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matLens = makeMat('mat_barrel_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_barrel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barrel_steel) matByName.mat_barrel_steel.color.set(p.steel);
        if (matByName.mat_barrel_core) matByName.mat_barrel_core.color.set(p.core);
        if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
        if (matByName.mat_barrel_grip) matByName.mat_barrel_grip.color.set(p.grip);
        if (matByName.mat_barrel_glow) {
            matByName.mat_barrel_glow.color.set(g);
            setDayEmissive(matByName.mat_barrel_glow, g, 0.26);
            setNightEmissive(matByName.mat_barrel_glow, g, 1.40);
        }
    });

    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trunnionW, L.trunnionH, L.trunnionD, 0.014 * S, 2, 2.45), 0.14);
    const trunnionMesh = markNamedPart(makeMesh('barrel_trunnion_block', trunnionGeo, matCore));
    trunnionMesh.position.set(0, 0, L.trunnionCenterZ);
    animGroup.add(trunnionMesh);
    trunnionGeo.dispose();

    const gripWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trunnionW * 1.12, L.trunnionH * 0.72, 0.064 * S, 0.012 * S, 2, 2.4));
    const gripWrap = markNamedPart(makeMesh('trunnion_knurled_collar', gripWrapGeo, matGrip));
    gripWrap.position.set(0, -0.014 * S, 0);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const wingShape = [
        [-0.044 * S, -0.022 * S], [0.046 * S, -0.028 * S],
        [0.052 * S, 0.016 * S], [0.020 * S, 0.036 * S], [-0.038 * S, 0.026 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingShape, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const wing = makeMesh(`trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, wingGeo, matSteel);
        wing.position.set(sx * (L.trunnionW * 0.50 + 0.004 * S), 0.010 * S, L.trunnionCenterZ);
        animGroup.add(wing);
    }
    wingGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`trunnion_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.trunnionW * 0.50 + 0.011 * S), 0.010 * S, L.trunnionCenterZ + sz * 0.030 * S);
            animGroup.add(bolt);
        }
    }

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, L.trunnionD * 0.92, 0.005 * S, 2, 2.5), 0.12);
    const topRail = markNamedPart(makeMesh('trunnion_top_rail', railGeo, matSteel));
    topRail.position.set(0, L.trunnionH * 0.50 + 0.008 * S, L.trunnionCenterZ);
    animGroup.add(topRail);
    railGeo.dispose();

    const slotGeo = makeRoundedBox(0.048 * S, 0.009 * S, 0.012 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const lug = makeMesh(`trunnion_rail_lug_${i}`, slotGeo, matCore);
        lug.position.set(0, L.trunnionH * 0.50 + 0.019 * S, L.trunnionCenterZ - 0.038 * S + i * 0.025 * S);
        animGroup.add(lug);
    }
    slotGeo.dispose();

    const plateMat = makeCanvasDecal('mat_barrel_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-338 MATCH', w * 0.5, h * 0.42, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(`FLUTED x${fluteCount}`, w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('trunnion_spec_decal_l', trunnionMesh, plateMat, [0.068 * S, 0.032 * S], { face: '+x', offsetUV: [0, 0.024 * S], surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('trunnion_spec_decal_r', trunnionMesh, plateMat, [0.068 * S, 0.032 * S], { face: '-x', offsetUV: [0, 0.024 * S], surfaceOffset: 0.0045 * S, parent: animGroup });

    const breechGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBreech * 0.78, 0],
        [L.rBreech * 0.88, 0.014 * S],
        [L.rBreech * 0.88, 0.048 * S],
        [L.rBreech * 1.06, 0.056 * S],
        [L.rBreech * 1.06, 0.088 * S],
        [L.rBreech * 0.94, 0.096 * S],
        [L.rBreech * 0.94, L.breechLen],
        [0, L.breechLen]
    ], 18, null, 38), 0.14);
    const breechMesh = markNamedPart(makeMesh('barrel_breech_extension', breechGeo, matSteel));
    breechMesh.rotation.x = Math.PI * 0.5;
    breechMesh.position.set(0, 0, L.trunnionCenterZ - L.trunnionD * 0.50 - L.breechLen + 0.016 * S);
    animGroup.add(breechMesh);
    breechGeo.dispose();

    const chamberRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBreech * 1.15, 0], [L.rBreech * 1.18, 0.010 * S],
        [L.rBreech * 1.18, 0.024 * S], [L.rBreech * 1.12, 0.032 * S], [0, 0.032 * S]
    ], 16, null, 35), 0.12);
    const chamberRing = makeMesh('breech_chamber_ring', chamberRingGeo, matBrass);
    chamberRing.rotation.x = Math.PI * 0.5;
    chamberRing.position.set(0, 0, L.trunnionCenterZ - L.trunnionD * 0.50 - 0.042 * S);
    animGroup.add(chamberRing);
    chamberRingGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.026 * S, 0.003 * S, 2, 2.4));
    const breechRearZ = L.trunnionCenterZ - L.trunnionD * 0.50 - L.breechLen + 0.022 * S;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`breech_locking_lug_${i}`, lugGeo, matCore);
        lug.position.set(Math.cos(ang) * (L.rBreech * 0.86), Math.sin(ang) * (L.rBreech * 0.86), breechRearZ);
        lug.rotation.z = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.trunnionH * 0.36, L.trunnionCenterZ + L.trunnionD * 0.44], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('thermal_sensor_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.021 * S, 12, 8);
    const lensMesh = makeMesh('thermal_sensor_lens', lensGeo, matLens, false);
    lensMesh.position.set(0, L.trunnionH * 0.36, L.trunnionCenterZ + L.trunnionD * 0.44);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const coreBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBarrelRear * 1.16, 0],
        [L.rBarrelRear * 1.16, 0.036 * S],
        [L.rBarrelRear * 0.94, 0.044 * S],
        [L.rBarrelMid * 0.94, L.barrelLen * 0.60],
        [L.rBarrelMid * 1.06, L.barrelLen * 0.62],
        [L.rBarrelMid * 1.06, L.barrelLen * 0.72],
        [L.rBarrelFront, L.barrelLen * 0.74],
        [L.rBarrelFront * 0.94, L.barrelLen - 0.012 * S],
        [L.rBarrelFront * 0.42, L.barrelLen],
        [0, L.barrelLen - 0.010 * S]
    ], 20, null, 38), 0.12);
    const coreBarrel = markNamedPart(makeMesh('barrel_inner_core', coreBarrelGeo, matCore));
    coreBarrel.rotation.x = Math.PI * 0.5;
    coreBarrel.position.set(0, 0, L.barrelStartZ);
    recoilSlidePivot.add(coreBarrel);
    coreBarrelGeo.dispose();

    const rearCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrelRear * 1.38, 0], [L.rBarrelRear * 1.42, 0.010 * S],
        [L.rBarrelRear * 1.36, 0.034 * S], [L.rBarrelRear * 1.22, 0.042 * S], [0, 0.042 * S]
    ], 16, null, 36), 0.14);
    const rearCollar = markNamedPart(makeMesh('barrel_nut_collar', rearCollarGeo, matSteel));
    rearCollar.rotation.x = Math.PI * 0.5;
    rearCollar.position.set(0, 0, L.barrelStartZ + 0.008 * S);
    recoilSlidePivot.add(rearCollar);
    rearCollarGeo.dispose();

    const fluteLen = L.fluteEndZ - L.fluteStartZ;
    const fluteMidZ = (L.fluteStartZ + L.fluteEndZ) * 0.5;
    const landW = (fluteNum === 8 ? 0.011 : fluteNum === 6 ? 0.014 : 0.018) * S;
    const landH = 0.013 * S;
    const landGeo = bakeConvexEdgeHighlight(makeRoundedBox(landW, landH, fluteLen, 0.0035 * S, 2, 2.35), 0.16);
    const ventGeo = makeRoundedBox(0.004 * S, 0.004 * S, fluteLen * 0.72, 0.0012 * S, 1, 2.2);
    const rFluteOrbit = L.rBarrelRear * 0.88;
    const rVentOrbit = L.rBarrelMid * 0.90;

    for (let i = 0; i < fluteNum; i++) {
        const ang = (i / fluteNum) * Math.PI * 2;
        const land = makeMesh(`barrel_flute_land_${i}`, landGeo, matSteel);
        land.position.set(Math.cos(ang) * rFluteOrbit, Math.sin(ang) * rFluteOrbit, fluteMidZ);
        land.rotation.z = ang - Math.PI * 0.5;
        recoilSlidePivot.add(land);

        const ventAng = ((i + 0.5) / fluteNum) * Math.PI * 2;
        const vent = makeMesh(`barrel_flute_vent_${i}`, ventGeo, matGlow, false);
        vent.position.set(Math.cos(ventAng) * rVentOrbit, Math.sin(ventAng) * rVentOrbit, fluteMidZ);
        vent.rotation.z = ventAng - Math.PI * 0.5;
        recoilSlidePivot.add(vent);
    }
    landGeo.dispose();
    ventGeo.dispose();

    const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrelMid * 1.28, 0], [L.rBarrelMid * 1.32, 0.008 * S],
        [L.rBarrelMid * 1.32, 0.024 * S], [L.rBarrelMid * 1.24, 0.032 * S], [0, 0.032 * S]
    ], 16, null, 36), 0.12);
    const midRing = makeMesh('flute_transition_ring', midRingGeo, matBrass);
    midRing.rotation.x = Math.PI * 0.5;
    midRing.position.set(0, 0, L.fluteEndZ - 0.006 * S);
    recoilSlidePivot.add(midRing);
    midRingGeo.dispose();

    const gasBlockProfile = [
        [-0.042 * S, -0.038 * S], [0.042 * S, -0.038 * S],
        [0.036 * S, 0.056 * S], [-0.036 * S, 0.056 * S]
    ];
    const gasBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gasBlockProfile, 0.068 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const gasBlock = markNamedPart(makeMesh('barrel_gas_block', gasBlockGeo, matCore));
    gasBlock.position.set(0, 0.012 * S, L.gasBlockZ);
    recoilSlidePivot.add(gasBlock);
    gasBlockGeo.dispose();

    const gasRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.072 * S, 0.004 * S, 2, 2.4));
    const gasRail = makeMesh('gas_block_top_rail', gasRailGeo, matSteel);
    gasRail.position.set(0, 0.074 * S, L.gasBlockZ);
    recoilSlidePivot.add(gasRail);
    gasRailGeo.dispose();

    const bipodLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.058 * S, 0.006 * S, 2, 2.4));
    const bipodLug = makeMesh('gas_block_bipod_lug', bipodLugGeo, matGrip);
    bipodLug.position.set(0, -0.036 * S, L.gasBlockZ);
    recoilSlidePivot.add(bipodLug);
    bipodLugGeo.dispose();

    for (const sx of [-1, 1]) {
        const gBolt = makeMesh(`gas_block_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        gBolt.position.set(sx * 0.036 * S, -0.018 * S, L.gasBlockZ);
        recoilSlidePivot.add(gBolt);
    }
    boltGeo.dispose();

    makeStrutBetween(
        'barrel_gas_tube',
        [0, 0.048 * S, L.gasBlockZ - 0.022 * S],
        [0, 0.042 * S, L.trunnionCenterZ + L.trunnionD * 0.42],
        0.0085 * S,
        matSteel,
        { embed: 0.016 * S, radialSeg: 10, parent: recoilSlidePivot }
    );

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBarrelFront * 1.48, Math.sin(a) * L.rBarrelFront * 1.48]);
    }
    const nutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.026 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const jamNut = markNamedPart(makeMesh('muzzle_jam_nut', nutGeo, matBrass));
    jamNut.position.set(0, 0, L.muzzleBaseZ + 0.006 * S);
    recoilSlidePivot.add(jamNut);
    nutGeo.dispose();

    if (hasMuzzleBrake) {
        const brakeLen = 0.112 * S;
        const brakeZ = L.muzzleBaseZ + 0.068 * S;
        const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, brakeLen, 0.012 * S, 2, 2.45), 0.15);
        const brakeMesh = markNamedPart(makeMesh('muzzle_compensator_body', brakeGeo, matSteel));
        brakeMesh.position.set(0, 0, brakeZ);
        recoilSlidePivot.add(brakeMesh);
        brakeGeo.dispose();

        for (const sx of [-1, 1]) {
            const portGeo = makeRecessedPanel(0.016 * S, 0.044 * S, 0.082 * S, 0.008 * S, 0.010 * S, 0.003 * S, {
                upAxis: sx > 0 ? '+x' : '-x'
            });
            const port = makeMesh(`muzzle_blast_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matCore);
            port.position.set(sx * (0.044 * S + 0.005 * S), 0, brakeZ);
            recoilSlidePivot.add(port);
            portGeo.dispose();
        }

        const finGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.014 * S, 0.0025 * S, 2, 2.4);
        for (let i = 0; i < 3; i++) {
            const fin = makeMesh(`muzzle_top_baffle_${i}`, finGeo, matCore);
            fin.position.set(0, 0.036 * S, brakeZ - 0.030 * S + i * 0.030 * S);
            recoilSlidePivot.add(fin);
        }
        finGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.030 * S, 0.014 * S],
            [0.022 * S, 0.020 * S], [0.012 * S, 0.018 * S], [0, 0.008 * S]
        ], 16, null, 38), 0.14);
        const crown = makeMesh('muzzle_brake_crown', crownGeo, matCore);
        crown.rotation.x = Math.PI * 0.5;
        crown.position.set(0, 0, L.muzzleBaseZ + 0.112 * S);
        recoilSlidePivot.add(crown);
        crownGeo.dispose();
    } else {
        const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBarrelFront * 1.24, 0], [L.rBarrelFront * 1.28, 0.008 * S],
            [L.rBarrelFront * 1.28, 0.034 * S], [L.rBarrelFront * 1.12, 0.044 * S],
            [L.rBarrelFront * 0.45, 0.044 * S], [0, 0.032 * S]
        ], 18, null, 38), 0.14);
        const sleeve = markNamedPart(makeMesh('muzzle_thread_protector', sleeveGeo, matGrip));
        sleeve.rotation.x = Math.PI * 0.5;
        sleeve.position.set(0, 0, L.muzzleBaseZ + 0.012 * S);
        recoilSlidePivot.add(sleeve);
        sleeveGeo.dispose();

        const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBarrelFront * 1.18, 0], [L.rBarrelFront * 1.18, 0.010 * S],
            [L.rBarrelFront * 0.46, 0.012 * S], [0, 0.004 * S]
        ], 16, null, 35), 0.14);
        const crownRing = makeMesh('muzzle_target_crown', crownRingGeo, matSteel);
        crownRing.rotation.x = Math.PI * 0.5;
        crownRing.position.set(0, 0, L.muzzleBaseZ + 0.044 * S);
        recoilSlidePivot.add(crownRing);
        crownRingGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, -0.038 * S, L.gasBlockZ - 0.04 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.trunnionH * 0.50 + 0.024 * S, L.trunnionCenterZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('muzzle_fx', animGroup, [0, 0, L.muzzleTipZ + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_barrel_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(trunnionMesh, { name: 'col_barrel_trunnion', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}