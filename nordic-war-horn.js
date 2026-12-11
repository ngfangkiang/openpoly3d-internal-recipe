// Asset: nordic_war_horn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'nordic_war_horn',
    name: 'Nordic Battle War Horn',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'battle_horn', 'energy_core'],
    sceneTags: ['war_horn', 'horn', 'viking', 'nordic', 'instrument', 'weapon', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.76, step: 0.04 },
        bellFlare: { type: 'number', group: 'proportion', default: 0.145, min: 0.11, max: 0.185, step: 0.015 },
        hasBattleTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jarl War Horn', values: { rarity: 'legendary', accentColor: '', hornLength: 0.62, bellFlare: 0.145, hasBattleTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Signal Horn', values: { rarity: 'rare', accentColor: '', hornLength: 0.48, bellFlare: 0.11, hasBattleTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Gjallarhorn', values: { rarity: 'legendary', accentColor: '', hornLength: 0.76, bellFlare: 0.185, hasBattleTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frost Rune Horn', values: { rarity: 'epic', accentColor: '#00E5FF', hornLength: 0.66, bellFlare: 0.15, hasBattleTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Siege Horn', values: { rarity: 'epic', accentColor: '#FF9E2C', hornLength: 0.56, bellFlare: 0.175, hasBattleTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_battle_axe', 'nordic_round_shield', 'viking_horned_helmet', 'nordic_mead_tankard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLoftSurface, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.48, 0.76, 0.62);
    const bellFlare = clamp(options.bellFlare, 0.11, 0.185, 0.145);
    const hasBattleTassel = options.hasBattleTassel !== undefined ? Boolean(options.hasBattleTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, hornLength, bellFlare, hasBattleTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { horn: '#E4D6BE', bronze: '#9AA5B4', iron: '#3A414A', grip: '#4D3322', tassel: '#2F6FD6', glow: '#38BDF8', throat: '#25211E' },
        epic: { horn: '#D8CDB8', bronze: '#7E6498', iron: '#2B303A', grip: '#3C2836', tassel: '#A371F7', glow: '#A371F7', throat: '#1F1B24' },
        legendary: { horn: '#EDE0C8', bronze: '#D4A24C', iron: '#3B424C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C', throat: '#261F1B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornLen: hornLength * S,
        rBell: bellFlare * S,
        rMouth: 0.020 * S,
        rGrip: 0.033 * S,
        gripHalfH: 0.072 * S,
        rMedallion: 0.032 * S,
        rGem: 0.025 * S,
        rRivet: 0.0085 * S,
        rRing: 0.019 * S,
        tasselLen: 0.142 * S
    });

    const matHorn = makeMat('mat_horn_body', 'organic_skin', {
        color: pal.horn, roughness: 0.54, metalness: 0.03,
        microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_horn_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_horn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_horn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04,
        microTexture: true, microKind: 'leather'
    });
    const matTassel = makeMat('mat_horn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matThroat = makeMat('mat_horn_throat', 'stone_mineral', {
        color: pal.throat, roughness: 0.88, metalness: 0.04
    });
    const matGem = makeMat('mat_horn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_body) matByName.mat_horn_body.color.set(p.horn);
        if (matByName.mat_horn_bronze) matByName.mat_horn_bronze.color.set(p.bronze);
        if (matByName.mat_horn_iron) matByName.mat_horn_iron.color.set(p.iron);
        if (matByName.mat_horn_grip) matByName.mat_horn_grip.color.set(p.grip);
        if (matByName.mat_horn_tassel) matByName.mat_horn_tassel.color.set(p.tassel);
        if (matByName.mat_horn_gem) {
            matByName.mat_horn_gem.color.set(g);
            setDayEmissive(matByName.mat_horn_gem, g, 0.35);
            setNightEmissive(matByName.mat_horn_gem, g, 1.50);
        }
    });

    const U_GRIP = 0.34;
    const upAxis = new THREE.Vector3(0, 1, 0);

    const evalHornPoint = (u) => {
        const t = u - U_GRIP;
        const y = L.hornLen * (0.72 * t + 0.14 * t * t - 0.18 * t * t * t);
        const z = L.hornLen * (0.82 * t * t);
        return [0, y, z];
    };

    const evalHornTangent = (u) => {
        const eps = 0.004;
        const pA = evalHornPoint(Math.max(0, u - eps));
        const pB = evalHornPoint(Math.min(1, u + eps));
        return new THREE.Vector3(pB[0] - pA[0], pB[1] - pA[1], pB[2] - pA[2]).normalize();
    };

    const evalHornRadius = (u) => {
        if (u <= U_GRIP) {
            const k = u / U_GRIP;
            return L.rMouth + (L.rGrip - L.rMouth) * Math.pow(k, 1.15);
        }
        const k = (u - U_GRIP) / (1 - U_GRIP);
        const baseGrow = L.rGrip + (L.rBell * 0.72 - L.rGrip) * Math.pow(k, 1.45);
        const flare = L.rBell * 0.28 * Math.pow(Math.max(0, (k - 0.55) / 0.45), 2.1);
        const organicRipple = 0.0022 * S * Math.sin(u * 24) * Math.sin(u * Math.PI);
        return baseGrow + flare + organicRipple;
    };

    const orientNodeToU = (node, u, invert = false) => {
        const p = evalHornPoint(u);
        const tan = evalHornTangent(u);
        if (invert) tan.negate();
        node.position.set(p[0], p[1], p[2]);
        node.quaternion.setFromUnitVectors(upAxis, tan);
    };

    // 1. Primary sculpted curved horn body
    const hornSteps = 18;
    const hornPath = [];
    const hornStations = [];
    for (let i = 0; i <= hornSteps; i++) {
        const u = 0.03 + (i / hornSteps) * 0.96;
        hornPath.push(evalHornPoint(u));
        const r = evalHornRadius(u);
        hornStations.push({ t: i / hornSteps, profile: 'circle', scaleX: r * 0.95, scaleY: r * 1.02 });
    }
    const hornBodyGeo = makeLoftSurface(hornPath, hornStations, {
        tubularSeg: lodSeg(22, 14),
        radialSeg: lodSeg(16, 12),
        normalHint: [1, 0, 0],
        smoothCapNormals: true
    });
    const hornBody = markNamedPart(makeMesh('horn_body_shell', hornBodyGeo, matHorn));
    animGroup.add(hornBody);
    hornBodyGeo.dispose();

    // 2. Sculpted flared bell rim collar + deep acoustic throat
    const rBellOuter = L.rBell * 1.07;
    const rBellInner = L.rBell * 0.80;
    const bellRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBellInner, 0.022 * S],
        [rBellInner + 0.012 * S, 0.034 * S],
        [rBellOuter + 0.008 * S, 0.028 * S],
        [rBellOuter + 0.012 * S, 0.010 * S],
        [rBellOuter, -0.018 * S],
        [L.rBell * 0.90, -0.044 * S],
        [L.rBell * 0.82, -0.040 * S],
        [rBellInner, 0.022 * S]
    ], lodSeg(20, 14)), 0.14);
    const bellRim = markNamedPart(makeMesh('horn_bell_rim', bellRimGeo, matBronze));
    orientNodeToU(bellRim, 0.99);
    animGroup.add(bellRim);
    bellRimGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, -0.115 * S],
        [rBellInner * 0.28, -0.105 * S],
        [rBellInner * 0.56, -0.060 * S],
        [rBellInner * 0.96, 0.016 * S],
        [rBellInner * 0.92, 0.022 * S],
        [0, -0.095 * S]
    ], lodSeg(18, 12));
    const bellThroat = markNamedPart(makeMesh('horn_bell_throat', throatGeo, matThroat));
    orientNodeToU(bellThroat, 0.99);
    animGroup.add(bellThroat);
    throatGeo.dispose();

    // 3. Turned bronze mouthpiece cup & ferrule at u = 0
    const mpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rMouth * 1.18, -0.024 * S],
        [L.rMouth * 1.26, -0.012 * S],
        [L.rMouth * 0.88, 0.004 * S],
        [L.rMouth * 0.78, 0.026 * S],
        [L.rMouth * 1.24, 0.042 * S],
        [L.rMouth * 1.30, 0.068 * S],
        [L.rMouth * 1.14, 0.082 * S],
        [0, 0.082 * S]
    ], lodSeg(16, 12)), 0.13);
    const mouthpiece = markNamedPart(makeMesh('horn_mouthpiece', mpGeo, matBronze));
    orientNodeToU(mouthpiece, 0.02);
    animGroup.add(mouthpiece);
    mpGeo.dispose();

    const mpBoreGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rMouth * 0.62, -0.026 * S],
        [L.rMouth * 0.50, -0.006 * S],
        [0, -0.004 * S]
    ], lodSeg(12, 8));
    const mpBore = makeMesh('horn_mouthpiece_bore', mpBoreGeo, matThroat);
    orientNodeToU(mpBore, 0.02);
    animGroup.add(mpBore);
    mpBoreGeo.dispose();

    // 4. Spiral leather grip centered strictly at [0, 0, 0] + flanking ferrules
    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip + 0.002 * S + Math.max(0, y) * 0.04,
        -L.gripHalfH,
        L.gripHalfH,
        { turns: 5.5, samples: 40, thickness: 0.0055 * S, width: 0.017 * S, embed: 0.0012 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('horn_leather_grip', gripWrapGeo, matGrip));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const makeCollarBand = (name, uPos, bandH, thick, mat) => {
        const rBase = evalHornRadius(uPos);
        const rIn = rBase * 0.90;
        const rOut = rBase + thick;
        const hh = bandH * 0.5;
        const geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rIn, -hh],
            [rOut * 0.97, -hh],
            [rOut, -hh * 0.55],
            [rOut + 0.0045 * S, 0],
            [rOut, hh * 0.55],
            [rOut * 0.97, hh],
            [rIn, hh],
            [rIn, -hh]
        ], lodSeg(18, 12)), 0.14);
        const mesh = markNamedPart(makeMesh(name, geo, mat));
        orientNodeToU(mesh, uPos);
        animGroup.add(mesh);
        geo.dispose();
        return { mesh, rOut };
    };

    makeCollarBand('horn_grip_ferrule_low', 0.21, 0.024 * S, 0.008 * S, matBronze);
    makeCollarBand('horn_grip_ferrule_high', 0.47, 0.026 * S, 0.009 * S, matBronze);
    const bandMid = makeCollarBand('horn_iron_band_mid', 0.64, 0.048 * S, 0.011 * S, matIron);
    const bandUpper = makeCollarBand('horn_bronze_band_upper', 0.84, 0.052 * S, 0.012 * S, matBronze);

    // 5. Domed rivets around mid iron band and bell rim collar
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const placeRivetRing = (prefix, uPos, rRingPos, count, mat) => {
        const p = evalHornPoint(uPos);
        const tan = evalHornTangent(uPos);
        const q = new THREE.Quaternion().setFromUnitVectors(upAxis, tan);
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2 + Math.PI / count;
            const localOff = new THREE.Vector3(Math.cos(ang) * rRingPos, 0, Math.sin(ang) * rRingPos).applyQuaternion(q);
            const riv = makeMesh(`${prefix}_${i}`, rivetGeo, mat);
            riv.position.set(p[0] + localOff.x, p[1] + localOff.y, p[2] + localOff.z);
            animGroup.add(riv);
        }
    };
    placeRivetRing('horn_rivet_mid', 0.64, bandMid.rOut + 0.002 * S, 6, matBronze);
    placeRivetRing('horn_rivet_bell', 0.975, rBellOuter + 0.004 * S, 8, matIron);
    rivetGeo.dispose();

    // 6. Dorsal Nordic ridge crest (visible on back-3/4 & top-down) + core_pivot energy gem
    const pCrestA = evalHornPoint(0.58);
    const pCrestB = evalHornPoint(0.88);
    const crestCenterY = (pCrestA[1] + pCrestB[1]) * 0.5;
    const crestCenterZ = (pCrestA[2] + pCrestB[2]) * 0.5;
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, -0.075 * S],
        [-0.025 * S, -0.095 * S],
        [0.035 * S, -0.040 * S],
        [0.078 * S, 0.055 * S],
        [0.055 * S, 0.092 * S],
        [-0.015 * S, 0.075 * S],
        [-0.072 * S, 0.032 * S],
        [-0.095 * S, -0.020 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const dorsalCrest = markNamedPart(makeMesh('horn_dorsal_crest', crestGeo, matIron));
    dorsalCrest.position.set(0, crestCenterY + 0.016 * S, crestCenterZ - 0.035 * S);
    animGroup.add(dorsalCrest);
    crestGeo.dispose();

    // Sculpted bezel socket & spinning energy core_pivot on upper dorsal crest
    const pGemBase = evalHornPoint(0.84);
    const tanGem = evalHornTangent(0.84);
    const rGemBand = bandUpper.rOut;
    const dorsalDir = new THREE.Vector3(0, tanGem.z, -tanGem.y).normalize();
    const gemPos = [
        0,
        pGemBase[1] + dorsalDir.y * (rGemBand + 0.014 * S),
        pGemBase[2] + dorsalDir.z * (rGemBand + 0.014 * S)
    ];

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rGem * 1.18, -0.014 * S],
        [L.rGem * 1.28, 0.002 * S],
        [L.rGem * 1.05, 0.012 * S],
        [L.rGem * 0.85, 0.006 * S],
        [0, 0.004 * S]
    ], lodSeg(14, 10)), 0.14);
    const gemBezel = markNamedPart(makeMesh('horn_gem_bezel', bezelGeo, matBronze));
    gemBezel.position.set(gemPos[0], gemPos[1], gemPos[2]);
    gemBezel.quaternion.setFromUnitVectors(upAxis, dorsalDir);
    animGroup.add(gemBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
        gemPos[0],
        gemPos[1] + dorsalDir.y * 0.014 * S,
        gemPos[2] + dorsalDir.z * 0.014 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('horn_rune_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    // 7. Side Nordic rune medallion + 256px circular canvas decal (asymmetric focal accent)
    const pMed = evalHornPoint(0.64);
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rMedallion * 1.06, -0.010 * S],
        [L.rMedallion * 1.10, 0.004 * S],
        [L.rMedallion * 0.96, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(16, 12)), 0.12);
    const medallion = markNamedPart(makeMesh('horn_rune_medallion', medGeo, matBronze));
    medallion.position.set(bandMid.rOut - 0.003 * S, pMed[1], pMed[2]);
    medallion.rotation.z = -Math.PI * 0.5;
    animGroup.add(medallion);
    medGeo.dispose();

    const runeDecalMat = makeCanvasDecal('mat_horn_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('horn_medallion_decal', medallion, runeDecalMat, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Optional carrying strap rings, braided sling & skinned battle tassel
    if (hasBattleTassel) {
        const pLugLow = evalHornPoint(0.21);
        const rLugLow = evalHornRadius(0.21);
        const pLugHigh = evalHornPoint(0.84);
        const rLugHigh = bandUpper.rOut;

        const lugLowPos = [0, pLugLow[1] - 0.006 * S, pLugLow[2] + rLugLow + 0.012 * S];
        const lugHighPos = [0, pLugHigh[1] - 0.022 * S, pLugHigh[2] + rLugHigh * 0.85 + 0.010 * S];

        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, -0.012 * S], [0.014 * S, -0.012 * S],
            [0.010 * S, 0.016 * S], [-0.010 * S, 0.016 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);

        const lugLow = makeMesh('horn_sling_lug_low', lugGeo, matIron);
        lugLow.position.set(lugLowPos[0], lugLowPos[1], lugLowPos[2] - 0.008 * S);
        animGroup.add(lugLow);

        const lugHigh = makeMesh('horn_sling_lug_high', lugGeo, matIron);
        lugHigh.position.set(lugHighPos[0], lugHighPos[1], lugHighPos[2] - 0.008 * S);
        animGroup.add(lugHigh);
        lugGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0052 * S, 6, 12);
        const ringLow = markNamedPart(makeMesh('horn_sling_ring_low', ringGeo, matBronze));
        ringLow.position.set(lugLowPos[0], lugLowPos[1] - 0.010 * S, lugLowPos[2] + 0.006 * S);
        ringLow.rotation.y = Math.PI * 0.5;
        animGroup.add(ringLow);

        const ringHigh = markNamedPart(makeMesh('horn_sling_ring_high', ringGeo, matBronze));
        ringHigh.position.set(lugHighPos[0], lugHighPos[1] - 0.010 * S, lugHighPos[2] + 0.006 * S);
        ringHigh.rotation.y = Math.PI * 0.5;
        animGroup.add(ringHigh);
        ringGeo.dispose();

        const slingGeo = makeTaperedTube([
            [0, ringLow.position.y, ringLow.position.z],
            [-0.022 * S, (ringLow.position.y + ringHigh.position.y) * 0.42 - 0.045 * S, (ringLow.position.z + ringHigh.position.z) * 0.52 + 0.055 * S],
            [-0.014 * S, (ringLow.position.y + ringHigh.position.y) * 0.72 - 0.020 * S, (ringLow.position.z + ringHigh.position.z) * 0.76 + 0.042 * S],
            [0, ringHigh.position.y, ringHigh.position.z]
        ], [0.0085 * S, 0.0095 * S, 0.0095 * S, 0.0085 * S], lodSeg(18, 12), 8, {
            profile: 'strap', aspect: 0.42, normalHint: [1, 0, 0]
        });
        const slingStrap = markNamedPart(makeMesh('horn_carrying_sling', slingGeo, matGrip));
        animGroup.add(slingStrap);
        slingGeo.dispose();

        const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.012 * S],
            [0.014 * S, 0.010 * S],
            [0.017 * S, -0.006 * S],
            [0.012 * S, -0.014 * S],
            [0, -0.014 * S]
        ], lodSeg(12, 8)), 0.12);
        const tasselCap = makeMesh('horn_tassel_cap', tasselCapGeo, matBronze);
        tasselCap.position.set(0, ringLow.position.y - 0.018 * S, ringLow.position.z);
        animGroup.add(tasselCap);
        tasselCapGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [
            0, ringLow.position.y - 0.024 * S, ringLow.position.z
        ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('horn_battle_tassel', [
            [0, 0, 0],
            [0.006 * S, -L.tasselLen * 0.48, 0.010 * S],
            [0.010 * S, -L.tasselLen, 0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 9. Sockets & analytical physics collider
    const bellTipPos = evalHornPoint(1.0);
    const bellTan = evalHornTangent(1.0);
    const bellFxPos = [
        bellTipPos[0],
        bellTipPos[1] + bellTan.y * 0.032 * S,
        bellTipPos[2] + bellTan.z * 0.032 * S
    ];
    const bellPitchX = Math.atan2(bellTan.z, bellTan.y);

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, bellFxPos, [bellPitchX, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_war_horn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}