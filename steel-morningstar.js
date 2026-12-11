// Asset: steel_morningstar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged steel morningstar with reinforced oak shaft, open-cage core chamber, and faceted spike rings.

export const meta = {
    id: 'steel_morningstar',
    name: 'Steel Morningstar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'morningstar', 'mace', 'steel', 'medieval', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.80, step: 0.04 },
        spikeDensity: { type: 'select', group: 'structure', default: 'standard', options: ['light', 'standard', 'bristling'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Morningstar', values: { rarity: 'rare', accentColor: '', shaftLength: 0.62, spikeDensity: 'standard', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Spiked Mace', values: { rarity: 'common', accentColor: '', shaftLength: 0.48, spikeDensity: 'light', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign War Morningstar', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.80, spikeDensity: 'bristling', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Morningstar', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.66, spikeDensity: 'standard', hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Runeforged Heavy Flailhead', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.56, spikeDensity: 'bristling', hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tower_kite_shield', 'war_hammer_maul', 'iron_buckler_shield', 'paladin_knight_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.48, 0.80, 0.62);
    const spikeDensity = pick(options.spikeDensity, ['light', 'standard', 'bristling'], 'standard');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, spikeDensity, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { steel: '#AEB8C4', iron: '#3A414A', trim: '#8E99A8', wood: '#6E4726', grip: '#4A3222', tassel: '#525964', glow: '#FF9E2C' },
        rare: { steel: '#C2CEDB', iron: '#333A44', trim: '#C89B48', wood: '#7A4F2B', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#FF9E2C' },
        epic: { steel: '#B4C2D6', iron: '#2A2F3B', trim: '#7E6BA8', wood: '#5C3A28', grip: '#3A2838', tassel: '#A371F7', glow: '#00E5FF' },
        legendary: { steel: '#DCE4EC', iron: '#2E3440', trim: '#D4A24C', wood: '#6E4123', grip: '#5A341E', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const eqSpikeCount = spikeDensity === 'light' ? 6 : (spikeDensity === 'bristling' ? 8 : 6);
    const tierSpikeCount = spikeDensity === 'light' ? 4 : (spikeDensity === 'bristling' ? 6 : 4);
    const hasLowerTier = spikeDensity !== 'light';

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        guardW: 0.165 * S,
        guardThickX: 0.068 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.024 * S,
        rShaftTop: 0.032 * S,
        cageH: 0.105 * S,
        rHead: 0.132 * S,
        spikeLen: (spikeDensity === 'bristling' ? 0.105 : 0.092) * S,
        apexSpikeLen: (spikeDensity === 'bristling' ? 0.145 : 0.125) * S,
        rSpikeBase: 0.024 * S,
        eqSpikeCount,
        tierSpikeCount
    });

    const matSteel = makeMat('mat_ms_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_ms_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ms_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_ms_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_ms_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_ms_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_ms_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ms_steel) matByName.mat_ms_steel.color.set(p.steel);
        if (matByName.mat_ms_iron) matByName.mat_ms_iron.color.set(p.iron);
        if (matByName.mat_ms_trim) matByName.mat_ms_trim.color.set(p.trim);
        if (matByName.mat_ms_wood) matByName.mat_ms_wood.color.set(p.wood);
        if (matByName.mat_ms_grip) matByName.mat_ms_grip.color.set(p.grip);
        if (matByName.mat_ms_tassel) matByName.mat_ms_tassel.color.set(p.tassel);
        if (matByName.mat_ms_core) {
            matByName.mat_ms_core.color.set(g);
            setDayEmissive(matByName.mat_ms_core, g, 0.30);
            setNightEmissive(matByName.mat_ms_core, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'weapon_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.048 * S], [0.026 * S, -0.036 * S], [0.044 * S, -0.012 * S],
        [0.038 * S, 0.014 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
    ], 8), 0.14);
    const pommelCap = markNamedPart(makeMesh('weapon_pommel_weight', pommelGeo, matIron));
    pommelCap.position.set(0, gripRes.pommelBottomY + 0.008 * S, 0);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.016 * S], [-hw * 0.65, -0.024 * S], [0, -0.032 * S],
        [hw * 0.65, -0.024 * S], [hw, 0.016 * S], [hw * 0.72, 0.042 * S],
        [0, 0.048 * S], [-hw * 0.72, 0.042 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_handguard', guardGeo, matTrim));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S], [0.046 * S, -0.028 * S], [0.056 * S, 0],
        [0.048 * S, 0.036 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
    ], 8), 0.12);
    const guardCollar = markNamedPart(makeMesh('weapon_guard_collar', guardCollarGeo, matIron));
    guardCollar.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardCollar);
    guardCollarGeo.dispose();

    const shaftBaseY = guardY + 0.036 * S;
    const shaftTopY = shaftBaseY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rShaftBot, 0], [L.rShaftBot * 0.96, L.shaftLen * 0.35],
        [L.rShaftTop * 0.96, L.shaftLen * 0.78], [L.rShaftTop * 1.08, L.shaftLen], [0, L.shaftLen]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('weapon_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaftTop * 1.18, -0.018 * S], [L.rShaftTop * 1.28, 0],
        [L.rShaftTop * 1.18, 0.018 * S], [0, 0.022 * S]
    ], 8), 0.12);
    for (const [idx, frac] of [0.34, 0.68].entries()) {
        const ferrule = makeMesh(`shaft_ferrule_${idx + 1}`, ferruleGeo, matTrim);
        ferrule.position.set(0, shaftBaseY + L.shaftLen * frac, 0);
        animGroup.add(ferrule);
    }
    ferruleGeo.dispose();

    const langetLen = L.shaftLen * 0.84;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.018 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rMid = (L.rShaftBot + L.rShaftTop) * 0.50;
        const langet = makeMesh(`shaft_langet_${i + 1}`, langetGeo, matIron);
        langet.position.set(Math.cos(ang) * rMid, shaftBaseY + L.shaftLen * 0.50, Math.sin(ang) * rMid);
        langet.rotation.y = -ang;
        animGroup.add(langet);
        for (const [rIdx, frac] of [0.24, 0.76].entries()) {
            const riv = makeMesh(`shaft_rivet_${i + 1}_${rIdx + 1}`, rivetGeo, matSteel);
            riv.position.set(Math.cos(ang) * (rMid + 0.008 * S), shaftBaseY + L.shaftLen * frac, Math.sin(ang) * (rMid + 0.008 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const lowerCollarY = shaftTopY - 0.012 * S;
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [L.rShaftTop * 1.25, -0.020 * S], [0.058 * S, 0.006 * S],
        [0.064 * S, 0.024 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]
    ], 8), 0.14);
    const lowerCollar = markNamedPart(makeMesh('weapon_neck_collar_lower', lowerCollarGeo, matTrim));
    lowerCollar.position.set(0, lowerCollarY, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.068 * S, 0.006 * S, 2, 2.4), 0.12);
    const plaque = markNamedPart(makeMesh('weapon_heraldic_plaque', plaqueGeo, matIron));
    plaque.position.set(0.052 * S, lowerCollarY - 0.036 * S, 0);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_ms_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4;
            const rr = k % 2 === 0 ? w * 0.34 : w * 0.15;
            const px = w * 0.5 + Math.cos(a) * rr;
            const py = h * 0.5 + Math.sin(a) * rr;
            if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_neck_crest', plaque, crestMat, [0.054 * S, 0.054 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const cageCenterY = lowerCollarY + L.cageH * 0.5 + 0.018 * S;
    const upperCollarY = lowerCollarY + L.cageH + 0.024 * S;

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cageCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.12);
    corePivot.add(makeMesh('weapon_forge_core', gemGeo, matCore, false));
    gemGeo.dispose();

    const cageRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * S, -L.cageH * 0.58], [0.058 * S, -L.cageH * 0.42], [0.072 * S, 0],
        [0.068 * S, L.cageH * 0.48], [0.044 * S, L.cageH * 0.62], [0.030 * S, L.cageH * 0.50],
        [0.050 * S, 0], [0.028 * S, -L.cageH * 0.46]
    ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`neck_cage_rib_${i + 1}`, cageRibGeo, matIron);
        rib.position.set(0, cageCenterY, 0);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    cageRibGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [0.064 * S, -0.016 * S], [0.082 * S, 0.008 * S],
        [0.076 * S, 0.026 * S], [0, 0.026 * S]
    ], 8), 0.14);
    const upperCollar = markNamedPart(makeMesh('weapon_neck_collar_upper', upperCollarGeo, matTrim));
    upperCollar.position.set(0, upperCollarY, 0);
    animGroup.add(upperCollar);
    upperCollarGeo.dispose();

    const headCenterY = upperCollarY + L.rHead * 0.92;
    const headPairs = [[0, -L.rHead]];
    const latSteps = 10;
    for (let i = 1; i < latSteps; i++) {
        const t = i / latSteps;
        const phi = -Math.PI * 0.5 + t * Math.PI;
        const bulge = 1.0 + 0.045 * Math.cos(phi * 2);
        headPairs.push([Math.cos(phi) * L.rHead * bulge, Math.sin(phi) * L.rHead]);
    }
    headPairs.push([0, L.rHead]);
    const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(headPairs, 12)), 0.14);
    const headMesh = markNamedPart(makeMesh('weapon_morningstar_head', headGeo, matSteel));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rHead * 1.04, -0.020 * S], [L.rHead * 1.09, 0],
        [L.rHead * 1.04, 0.020 * S], [0, 0.024 * S]
    ], 12), 0.14);
    const eqBand = markNamedPart(makeMesh('head_equator_band', eqBandGeo, matIron));
    eqBand.position.set(0, headCenterY, 0);
    animGroup.add(eqBand);
    eqBandGeo.dispose();

    const merBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHead * 0.985, 0.015 * S, 6, 16), 0.12);
    for (let i = 0; i < 2; i++) {
        const mBand = makeMesh(`head_meridian_band_${i + 1}`, merBandGeo, matTrim);
        mBand.position.set(0, headCenterY, 0);
        mBand.rotation.y = (i * Math.PI) * 0.5;
        animGroup.add(mBand);
    }
    merBandGeo.dispose();

    const makeSpikeGeo = (len, rBase) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.018 * S], [rBase * 1.38, -0.016 * S], [rBase * 1.38, 0.010 * S],
        [rBase * 0.96, 0.016 * S], [rBase * 0.52, len * 0.54], [0.005 * S, len * 0.94], [0, len]
    ], 6)), 0.16);

    const apexGeo = makeSpikeGeo(L.apexSpikeLen, L.rSpikeBase * 1.25);
    const apexSpike = markNamedPart(makeMesh('head_apex_spike', apexGeo, matSteel));
    apexSpike.position.set(0, headCenterY + L.rHead * 0.92, 0);
    animGroup.add(apexSpike);
    apexGeo.dispose();

    const apexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.056 * S, -0.008 * S], [0.048 * S, 0.016 * S], [0, 0.018 * S]
    ], 8), 0.12);
    const apexCollar = makeMesh('head_apex_collar', apexCollarGeo, matTrim);
    apexCollar.position.set(0, headCenterY + L.rHead * 0.90, 0);
    animGroup.add(apexCollar);
    apexCollarGeo.dispose();

    const radialSpikeGeo = makeSpikeGeo(L.spikeLen, L.rSpikeBase);
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const embedR = L.rHead * 0.92;

    const placeSpike = (name, azRad, elevRad) => {
        dirVec.set(Math.cos(elevRad) * Math.sin(azRad), Math.sin(elevRad), Math.cos(elevRad) * Math.cos(azRad)).normalize();
        quat.setFromUnitVectors(upVec, dirVec);
        const sp = makeMesh(name, radialSpikeGeo, matSteel);
        sp.position.set(dirVec.x * embedR, headCenterY + dirVec.y * embedR, dirVec.z * embedR);
        sp.quaternion.copy(quat);
        animGroup.add(sp);
    };

    for (let i = 0; i < L.eqSpikeCount; i++) {
        const az = (i / L.eqSpikeCount) * Math.PI * 2;
        placeSpike(`head_spike_eq_${i + 1}`, az, 0);
        const rivAz = az + Math.PI / L.eqSpikeCount;
        const riv = makeMesh(`head_band_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(Math.sin(rivAz) * (L.rHead * 1.07), headCenterY, Math.cos(rivAz) * (L.rHead * 1.07));
        animGroup.add(riv);
    }

    const upperElev = (40 * Math.PI) / 180;
    for (let i = 0; i < L.tierSpikeCount; i++) {
        const az = ((i + 0.5) / L.tierSpikeCount) * Math.PI * 2;
        placeSpike(`head_spike_upper_${i + 1}`, az, upperElev);
    }

    if (hasLowerTier) {
        const lowerElev = (-38 * Math.PI) / 180;
        for (let i = 0; i < L.tierSpikeCount; i++) {
            const az = ((i + 0.5) / L.tierSpikeCount) * Math.PI * 2;
            placeSpike(`head_spike_lower_${i + 1}`, az, lowerElev);
        }
    }

    radialSpikeGeo.dispose();
    rivetGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.036 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.042 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + L.rHead * 0.92 + L.apexSpikeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_morningstar_head', type: 'sphere', parentNode: animGroup,
        center: [0, headCenterY, 0], radius: L.rHead + L.spikeLen * 0.85, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}