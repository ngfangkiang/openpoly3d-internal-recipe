// Asset: buckler_steel_boss | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
// Front face +Z, central vertical grip bar at [0,0,0], sculpted steel umbo boss + rear straps.

export const meta = {
    id: 'buckler_steel_boss',
    name: 'Buckler Steel Boss',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['shield', 'buckler', 'steel', 'boss', 'paladin', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.24, min: 0.19, max: 0.30, step: 0.02 },
        bossDepth: { type: 'number', group: 'proportion', default: 0.095, min: 0.065, max: 0.135, step: 0.015 },
        rimStyle: { type: 'select', group: 'structure', default: 'studded', options: ['smooth', 'studded', 'spiked'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Steel Buckler', values: { rarity: 'epic', accentColor: '', shieldRadius: 0.24, bossDepth: 0.095, rimStyle: 'studded', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Duelist Smooth Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.19, bossDepth: 0.065, rimStyle: 'smooth', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Spiked Aegis', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.30, bossDepth: 0.135, rimStyle: 'spiked', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Nightward Buckler', values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.25, bossDepth: 0.105, rimStyle: 'studded', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brawler Parry Buckler', values: { rarity: 'legendary', accentColor: '#FF9E2C', shieldRadius: 0.26, bossDepth: 0.120, rimStyle: 'spiked', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'golden_vinyl_ranger', 'medieval_armory_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.19, 0.30, 0.24);
    const bossDepth = clamp(options.bossDepth, 0.065, 0.135, 0.095);
    const rimStyle = pick(options.rimStyle, ['smooth', 'studded', 'spiked'], 'studded');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, bossDepth, rimStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#C2CDD8', iron: '#3A414A', trim: '#98A4B3', wood: '#845935', leather: '#523520', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#B8C4D0', iron: '#343A46', trim: '#D4A24C', wood: '#7A4F2B', leather: '#5A3A22', cloth: '#C93B4B', glow: '#A371F7' },
        legendary: { steel: '#DCE4EC', iron: '#2C313A', trim: '#E0B04E', wood: '#6E4726', leather: '#4B2E1A', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldRadius * S;
    const bossD = bossDepth * S;
    const L = strictLayout({
        S,
        rShield,
        rWoodOuter: rShield - 0.016 * S,
        rRimInner: rShield - 0.028 * S,
        rBossFlange: rShield * 0.48,
        rBossDome: rShield * 0.34,
        bossD,
        zPlateBack: 0.030 * S,
        zPlateFront: 0.056 * S,
        zBossBase: 0.068 * S,
        zBossTip: 0.068 * S + bossD,
        gripHalfH: 0.068 * S,
        rGrip: 0.017 * S
    });

    const matSteel = makeMat('mat_buckler_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_buckler_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_buckler_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_buckler_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_buckler_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_buckler_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_steel) matByName.mat_buckler_steel.color.set(p.steel);
        if (matByName.mat_buckler_iron) matByName.mat_buckler_iron.color.set(p.iron);
        if (matByName.mat_buckler_trim) matByName.mat_buckler_trim.color.set(p.trim);
        if (matByName.mat_buckler_wood) matByName.mat_buckler_wood.color.set(p.wood);
        if (matByName.mat_buckler_cloth) matByName.mat_buckler_cloth.color.set(p.cloth);
        if (matByName.mat_buckler_gem) {
            matByName.mat_buckler_gem.color.set(g);
            setDayEmissive(matByName.mat_buckler_gem, g, 0.32);
            setNightEmissive(matByName.mat_buckler_gem, g, 1.45);
        }
    });

    // 1. Primary Shield Body (dished wood core with recessed rear knuckle dome)
    const bodyGeo = makeLatheProfile([
        [0, L.zPlateBack + 0.016 * S],
        [L.rBossDome * 0.65, L.zPlateBack + 0.014 * S],
        [L.rBossDome * 0.92, L.zPlateBack],
        [L.rWoodOuter * 0.95, L.zPlateBack],
        [L.rWoodOuter, L.zPlateBack + 0.008 * S],
        [L.rWoodOuter, L.zPlateFront - 0.004 * S],
        [L.rWoodOuter * 0.92, L.zPlateFront + 0.002 * S],
        [L.rBossFlange * 1.15, L.zPlateFront + 0.008 * S],
        [L.rBossFlange * 0.80, L.zPlateFront + 0.012 * S],
        [0, L.zPlateFront + 0.014 * S]
    ], 28);
    const bodyMesh = markNamedPart(makeMesh('shield_wood_body', bodyGeo, matWood));
    bodyMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Heavy Rolled Steel Rim Band
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimInner, L.zPlateBack - 0.004 * S],
        [L.rShield - 0.008 * S, L.zPlateBack - 0.008 * S],
        [L.rShield, L.zPlateBack + 0.004 * S],
        [L.rShield + 0.004 * S, (L.zPlateBack + L.zPlateFront) * 0.5],
        [L.rShield, L.zPlateFront + 0.006 * S],
        [L.rShield - 0.010 * S, L.zPlateFront + 0.012 * S],
        [L.rRimInner, L.zPlateFront + 0.008 * S],
        [L.rRimInner - 0.004 * S, L.zPlateFront - 0.002 * S],
        [L.rRimInner - 0.004 * S, L.zPlateBack + 0.002 * S],
        [L.rRimInner, L.zPlateBack - 0.004 * S]
    ], 32), 0.14);
    const rimMesh = markNamedPart(makeMesh('shield_steel_rim', rimGeo, matSteel));
    rimMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 3. Concentric Brass Inlay Trim Ring
    const trimRingR = L.rShield * 0.72;
    const trimRingGeo = new THREE.TorusGeometry(trimRingR, 0.0065 * S, 8, 28);
    const trimRingMesh = makeMesh('shield_brass_ring', trimRingGeo, matTrim);
    trimRingMesh.position.set(0, 0, L.zPlateFront + 0.007 * S);
    animGroup.add(trimRingMesh);
    trimRingGeo.dispose();

    // 4. Central Steel Boss Flange & Sculpted Umbo Dome (+Z Hero Focal)
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zPlateFront + 0.004 * S],
        [L.rBossFlange, L.zPlateFront + 0.004 * S],
        [L.rBossFlange + 0.005 * S, L.zPlateFront + 0.012 * S],
        [L.rBossFlange - 0.006 * S, L.zBossBase + 0.008 * S],
        [L.rBossDome * 1.05, L.zBossBase + 0.012 * S],
        [0, L.zBossBase + 0.012 * S]
    ], 24), 0.15);
    const flangeMesh = markNamedPart(makeMesh('boss_steel_flange', flangeGeo, matIron));
    flangeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zBossBase],
        [L.rBossDome, L.zBossBase],
        [L.rBossDome * 0.96, L.zBossBase + L.bossD * 0.24],
        [L.rBossDome * 0.82, L.zBossBase + L.bossD * 0.54],
        [L.rBossDome * 0.58, L.zBossBase + L.bossD * 0.80],
        [0.036 * S, L.zBossTip - 0.006 * S],
        [0.028 * S, L.zBossTip],
        [0, L.zBossTip]
    ], 28), 0.16);
    const domeMesh = markNamedPart(makeMesh('boss_steel_dome', domeGeo, matSteel));
    domeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // Boss stepped brass collar ring
    const bossCollarGeo = new THREE.TorusGeometry(L.rBossDome * 0.98, 0.009 * S, 8, 24);
    const bossCollar = makeMesh('boss_collar_ring', bossCollarGeo, matTrim);
    bossCollar.position.set(0, 0, L.zBossBase + 0.010 * S);
    animGroup.add(bossCollar);
    bossCollarGeo.dispose();

    // 8 Oversized Chunky Boss Flange Rivets
    const bossRivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
    const rBossRivet = (L.rBossDome + L.rBossFlange) * 0.52;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const riv = makeMesh(`boss_rivet_${i + 1}`, bossRivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * rBossRivet, Math.sin(ang) * rBossRivet, L.zBossBase + 0.009 * S);
        riv.scale.set(1, 1, 0.72);
        animGroup.add(riv);
    }
    bossRivetGeo.dispose();

    // 5. Energy Core Apex Finial under core_pivot
    const bezelGeo = new THREE.TorusGeometry(0.027 * S, 0.0075 * S, 8, 16);
    const bezelMesh = makeMesh('boss_apex_bezel', bezelGeo, matTrim);
    bezelMesh.position.set(0, 0, L.zBossTip - 0.002 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.zBossTip + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const gemMesh = makeMesh('boss_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1, 1, 0.78);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 6. 4 Cardinal Forged Steel Reinforcing Straps + Rim Clasps
    const strapLen = L.rShield - L.rBossFlange * 0.88;
    const strapMidR = L.rBossFlange * 0.88 + strapLen * 0.5;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.032 * S, 0.015 * S, 0.004 * S, 2, 2.4));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.046 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);
        const strap = makeMesh(`front_strap_${i + 1}`, strapGeo, matIron);
        strap.position.set(cx * strapMidR, cy * strapMidR, L.zPlateFront + 0.009 * S);
        strap.rotation.z = ang;
        animGroup.add(strap);

        const clasp = makeMesh(`rim_clasp_${i + 1}`, claspGeo, matTrim);
        clasp.position.set(cx * (L.rShield - 0.006 * S), cy * (L.rShield - 0.006 * S), (L.zPlateBack + L.zPlateFront) * 0.5 + 0.002 * S);
        clasp.rotation.z = ang;
        animGroup.add(clasp);
    }
    strapGeo.dispose();
    claspGeo.dispose();

    // 7. Hero Asymmetry: Upper-Left Heraldic Crest Plate + Unobstructed 256px Medallion Decal
    const crestAngle = Math.PI * 0.25;
    const rCrest = (L.rBossFlange + L.rRimInner) * 0.53;
    const crestSize = Math.min(0.068 * S, (L.rRimInner - L.rBossFlange) * 0.78);
    const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-crestSize * 0.48, crestSize * 0.48],
        [crestSize * 0.48, crestSize * 0.48],
        [crestSize * 0.48, -crestSize * 0.10],
        [0, -crestSize * 0.52],
        [-crestSize * 0.48, -crestSize * 0.10]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const crestPlate = markNamedPart(makeMesh('heraldic_crest_plate', crestPlateGeo, matTrim));
    crestPlate.position.set(Math.cos(crestAngle) * rCrest, Math.sin(crestAngle) * rCrest, L.zPlateFront + 0.014 * S);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_buckler_heraldry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.24, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('buckler_crest_decal', crestPlate, crestDecalMat, [crestSize * 0.68, crestSize * 0.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Structure Knob: Rim Style ('smooth' | 'studded' | 'spiked')
    if (rimStyle === 'studded') {
        const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const rStud = L.rShield - 0.012 * S;
        for (let i = 0; i < 12; i++) {
            if (i % 3 === 0) continue;
            const ang = (i / 12) * Math.PI * 2;
            const stud = makeMesh(`rim_stud_${i + 1}`, studGeo, matTrim);
            stud.position.set(Math.cos(ang) * rStud, Math.sin(ang) * rStud, L.zPlateFront + 0.012 * S);
            stud.scale.set(1, 1, 0.75);
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else if (rimStyle === 'spiked') {
        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.012 * S, 0.008 * S], [0.006 * S, 0.032 * S], [0, 0.048 * S]
        ], 8), 0.15);
        const collarGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.012 * S, 8);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const cx = Math.cos(ang);
            const cy = Math.sin(ang);
            const rBase = L.rShield - 0.004 * S;
            const zMid = (L.zPlateBack + L.zPlateFront) * 0.5 + 0.002 * S;
            const collar = makeMesh(`rim_spike_collar_${i + 1}`, collarGeo, matIron);
            collar.position.set(cx * rBase, cy * rBase, zMid);
            collar.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(collar);

            const spike = makeMesh(`rim_spike_${i + 1}`, spikeGeo, matSteel);
            spike.position.set(cx * (rBase + 0.002 * S), cy * (rBase + 0.002 * S), zMid);
            spike.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spike);
        }
        spikeGeo.dispose();
        collarGeo.dispose();

        const crownGeo = new THREE.TorusGeometry(L.rBossDome * 0.62, 0.008 * S, 6, 16);
        const crownRing = makeMesh('boss_spike_crown', crownGeo, matIron);
        crownRing.position.set(0, 0, L.zBossBase + L.bossD * 0.68);
        animGroup.add(crownRing);
        crownGeo.dispose();
    }

    // 9. Rear (-Z) Ergonomics: Central Grip Bar at [0,0,0], Battens, Leather Pads & Wrist Strap
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripHalfH],
        [L.rGrip * 1.15, -L.gripHalfH],
        [L.rGrip * 1.05, -L.gripHalfH * 0.55],
        [L.rGrip * 1.12, 0],
        [L.rGrip * 1.05, L.gripHalfH * 0.55],
        [L.rGrip * 1.15, L.gripHalfH],
        [0, L.gripHalfH]
    ], 14);
    const gripCore = markNamedPart(makeMesh('rear_grip_bar', gripCoreGeo, matIron));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.10, -L.gripHalfH * 0.82, L.gripHalfH * 0.82, {
        turns: 4.5, samples: 40, thickness: 0.004 * S, width: 0.014 * S, embed: 0.001 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('rear_grip_leather_wrap', wrapGeo, matLeather));
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.056 * S, 0.005 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const bracket = makeMesh(`grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matIron);
        bracket.position.set(0, sy * (L.gripHalfH + 0.008 * S), 0.018 * S);
        animGroup.add(bracket);
    }
    bracketGeo.dispose();

    // Rear horizontal wood/iron stiffening battens
    const battenW = L.rWoodOuter * 1.56;
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenW, 0.030 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    for (const sy of [-1, 1]) {
        const batten = makeMesh(`rear_batten_${sy > 0 ? 'top' : 'bot'}`, battenGeo, matIron);
        batten.position.set(0, sy * (L.rShield * 0.48), L.zPlateBack - 0.004 * S);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    // Rear quilted leather knuckle/forearm pads + brass corner studs
    const padGeo = makeRoundedBox(L.rShield * 0.36, L.rShield * 0.68, 0.018 * S, 0.007 * S, 2, 2.4);
    const rearStudGeo = new THREE.SphereGeometry(0.0075 * S, 6, 6);
    for (const sx of [-1, 1]) {
        const padX = sx * (L.rShield * 0.44);
        const pad = makeMesh(`rear_leather_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matLeather);
        pad.position.set(padX, 0, L.zPlateBack - 0.005 * S);
        animGroup.add(pad);
        for (const sy of [-1, 1]) {
            const rStudMesh = makeMesh(`rear_pad_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearStudGeo, matTrim);
            rStudMesh.position.set(padX, sy * (L.rShield * 0.24), L.zPlateBack - 0.013 * S);
            animGroup.add(rStudMesh);
        }
    }
    padGeo.dispose();
    rearStudGeo.dispose();

    // Rear curved leather wrist-retention strap + brass buckles
    const wristX = -L.rShield * 0.44;
    const wristStrapGeo = makeTaperedTube([
        [wristX, 0.068 * S, L.zPlateBack - 0.006 * S],
        [wristX, 0.044 * S, -0.024 * S],
        [wristX, 0, -0.036 * S],
        [wristX, -0.044 * S, -0.024 * S],
        [wristX, -0.068 * S, L.zPlateBack - 0.006 * S]
    ], 0.012 * S, 18, 8, { profile: 'strap', aspect: 0.32, normalHint: [1, 0, 0] });
    const wristStrap = markNamedPart(makeMesh('rear_wrist_strap', wristStrapGeo, matLeather));
    animGroup.add(wristStrap);
    wristStrapGeo.dispose();

    const buckleGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.003 * S, 2, 2.2);
    for (const sy of [-1, 1]) {
        const buckle = makeMesh(`wrist_buckle_${sy > 0 ? 't' : 'b'}`, buckleGeo, matTrim);
        buckle.position.set(wristX, sy * 0.068 * S, L.zPlateBack - 0.010 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // 10. Bottom-Rear Parry Lanyard Ring & Skinned Cloth Tassel (<= 0.13m)
    const lanyardRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const lanyardRing = makeMesh('rear_lanyard_ring', lanyardRingGeo, matTrim);
    lanyardRing.position.set(0, -L.rShield + 0.006 * S, L.zPlateBack - 0.002 * S);
    animGroup.add(lanyardRing);
    lanyardRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.rShield - 0.002 * S, L.zPlateBack - 0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('buckler_parry_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.055 * S, -0.010 * S],
        [0.010 * S, -0.118 * S, -0.018 * S]
    ], [0.013 * S, 0.020 * S, 0.007 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 11. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.zBossTip + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}