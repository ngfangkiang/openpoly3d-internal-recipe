// Asset: ficus_indoor_tree | Pack: interior | OpenPoly3D V1.0 Recipe
// Mid-century potted indoor ficus tree with braided branching trunk, tiered vinyl-chibi foliage, and localized fairy lights.

export const meta = {
    id: 'ficus_indoor_tree',
    name: 'Ficus Indoor Tree',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interior_decor', 'botanical_focal', 'night_accent_lights'],
    sceneTags: ['ficus', 'indoor_tree', 'potted_plant', 'interior', 'botanical', 'planter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_walnut', options: ['terracotta_walnut', 'ivory_ceramic', 'sage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPlantStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Walnut Ficus', values: { colorway: 'terracotta_walnut', accentColor: '', canopyTiers: 3, hasPlantStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tabletop Ficus', values: { colorway: 'ivory_ceramic', accentColor: '', canopyTiers: 2, hasPlantStand: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Lobby Ficus', values: { colorway: 'sage_brass', accentColor: '', canopyTiers: 4, hasPlantStand: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Warm Fairy-Lit Ficus', values: { colorway: 'terracotta_walnut', accentColor: '#FFBE55', canopyTiers: 3, hasPlantStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Floor Ceramic Ficus', values: { colorway: 'ivory_ceramic', accentColor: '#FF9E2C', canopyTiers: 4, hasPlantStand: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mid_century_lounge_chair', 'ceramic_table_lamp', 'walnut_sideboard_cabinet', 'monstera_floor_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile,
        makeBeveledExtrude, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        makeBranchingTree, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_walnut', 'ivory_ceramic', 'sage_brass'], 'terracotta_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasPlantStand = options.hasPlantStand !== undefined ? Boolean(options.hasPlantStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyTiers, hasPlantStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_walnut: {
            pot: '#C66A46', potTrim: '#A95232', wood: '#7A4E2D', brass: '#D4A24C',
            leafDark: '#2A633A', leafMid: '#3E884B', leafFresh: '#6AB555',
            pebble: '#CFC7BA', glow: '#FFAE42'
        },
        ivory_ceramic: {
            pot: '#F2ECE1', potTrim: '#DDD3C2', wood: '#C59E6E', brass: '#CFA052',
            leafDark: '#265E3D', leafMid: '#3B8450', leafFresh: '#68B45E',
            pebble: '#9AA1A8', glow: '#FFC966'
        },
        sage_brass: {
            pot: '#7E9985', potTrim: '#5E7866', wood: '#5A3A24', brass: '#DFB158',
            leafDark: '#235936', leafMid: '#387D49', leafFresh: '#72BC59',
            pebble: '#D8CFC0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const potBaseY = hasPlantStand ? 0.21 * S : 0.036 * S;
    const potH = 0.35 * S;
    const trunkH = (0.58 + canopyTiers * 0.11) * S;

    const L = strictLayout({
        S,
        canopyTiers,
        hasPlantStand,
        standH: 0.40 * S,
        standSpread: 0.215 * S,
        standCradleY: 0.215 * S,
        rStandLeg: 0.017 * S,
        potBaseY,
        potH,
        potTopY: potBaseY + potH,
        rPotBot: 0.145 * S,
        rPotBelly: 0.205 * S,
        rPotTop: 0.192 * S,
        soilY: potBaseY + potH - 0.032 * S,
        trunkH,
        rTrunkBase: 0.044 * S,
        rPebble: 0.024 * S,
        rBulb: 0.013 * S
    });

    const matPot = makeMat('mat_ficus_pot', 'primary_surface', {
        color: pal.pot,
        roughness: colorway === 'terracotta_walnut' ? 0.72 : 0.34,
        metalness: 0.03,
        aoMode: 'warm'
    });
    const matPotTrim = makeMat('mat_ficus_pot_trim', 'secondary_trim', {
        color: pal.potTrim,
        roughness: colorway === 'terracotta_walnut' ? 0.76 : 0.38,
        metalness: 0.04
    });
    const matWood = makeMat('mat_ficus_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_ficus_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBark = makeMat('mat_ficus_bark', 'wood_natural', {
        color: '#6E4C32', roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matSoil = makeMat('mat_ficus_soil', 'stone_mineral', {
        color: '#3D2B1F', roughness: 0.92, metalness: 0.01
    });
    const matPebble = makeMat('mat_ficus_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.82, metalness: 0.02
    });
    const matLeafDark = makeMat('mat_ficus_leaf_dark', 'primary_surface', {
        color: pal.leafDark, roughness: 0.44, metalness: 0.03, aoMode: 'warm'
    });
    const matLeafMid = makeMat('mat_ficus_leaf_mid', 'secondary_trim', {
        color: pal.leafMid, roughness: 0.40, metalness: 0.03, aoMode: 'warm'
    });
    const matLeafFresh = makeMat('mat_ficus_leaf_fresh', 'cloth_accent', {
        color: pal.leafFresh, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_ficus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ficus_pot) {
            matByName.mat_ficus_pot.color.set(p.pot);
            setBasePbr(matByName.mat_ficus_pot, { roughness: applied.colorway === 'terracotta_walnut' ? 0.72 : 0.34 });
        }
        if (matByName.mat_ficus_pot_trim) matByName.mat_ficus_pot_trim.color.set(p.potTrim);
        if (matByName.mat_ficus_wood) matByName.mat_ficus_wood.color.set(p.wood);
        if (matByName.mat_ficus_brass) matByName.mat_ficus_brass.color.set(p.brass);
        if (matByName.mat_ficus_pebble) matByName.mat_ficus_pebble.color.set(p.pebble);
        if (matByName.mat_ficus_leaf_dark) matByName.mat_ficus_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_ficus_leaf_mid) matByName.mat_ficus_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_ficus_leaf_fresh) matByName.mat_ficus_leaf_fresh.color.set(p.leafFresh);
        if (matByName.mat_ficus_glow) {
            matByName.mat_ficus_glow.color.set(g);
            setDayEmissive(matByName.mat_ficus_glow, g, 0.16);
            setNightEmissive(matByName.mat_ficus_glow, g, 1.65);
        }
    });

    const baseGroup = makeGroup('ficus_base_group');
    animGroup.add(baseGroup);

    if (hasPlantStand) {
        const legGeo = makeLatheProfile([
            [0, 0], [L.rStandLeg * 0.72, 0], [L.rStandLeg * 0.85, 0.055 * S],
            [L.rStandLeg, L.standH * 0.88], [L.rStandLeg * 0.82, L.standH], [0, L.standH]
        ], 10);
        const ferGeo = makeLatheProfile([
            [0, 0], [L.rStandLeg * 0.78, 0], [L.rStandLeg * 0.90, 0.052 * S], [0, 0.052 * S]
        ], 10);
        const standAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (let i = 0; i < 4; i++) {
            const ang = standAngles[i];
            const lx = Math.cos(ang) * L.standSpread;
            const lz = Math.sin(ang) * L.standSpread;
            const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`stand_ferrule_${i + 1}`, ferGeo, matBrass);
            fer.position.set(lx, 0, lz);
            baseGroup.add(leg, fer);
        }
        legGeo.dispose();
        ferGeo.dispose();

        const barLen = L.standSpread * 2.02;
        const railA = markNamedPart(makeMesh('stand_cradle_rail_a', bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.4)), matWood));
        railA.position.set(0, L.standCradleY, 0);
        railA.rotation.y = Math.PI * 0.25;
        const railB = markNamedPart(makeMesh('stand_cradle_rail_b', bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.4)), matWood));
        railB.position.set(0, L.standCradleY - 0.012 * S, 0);
        railB.rotation.y = -Math.PI * 0.25;
        baseGroup.add(railA, railB);

        const collarY = L.potBaseY + L.potH * 0.42;
        for (let i = 0; i < 4; i++) {
            const ang = standAngles[i];
            const pOuter = [Math.cos(ang) * L.standSpread, collarY, Math.sin(ang) * L.standSpread];
            const pInner = [Math.cos(ang) * (L.rPotBelly - 0.018 * S), collarY, Math.sin(ang) * (L.rPotBelly - 0.018 * S)];
            makeStrutBetween(`stand_grip_arm_${i + 1}`, pOuter, pInner, 0.013 * S, matWood, { parent: baseGroup, embed: 0.014 * S });
        }
    } else {
        const saucerGeo = makeLatheProfile([
            [0, 0.006 * S], [L.rPotBot * 1.18, 0.006 * S], [L.rPotBot * 1.28, 0.044 * S],
            [L.rPotBot * 1.20, 0.048 * S], [L.rPotBot * 1.10, 0.022 * S], [0, 0.022 * S]
        ], 18);
        const saucer = markNamedPart(makeMesh('planter_floor_saucer', saucerGeo, matPotTrim));
        baseGroup.add(saucer);
        saucerGeo.dispose();

        const padGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 8);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.3;
            const pad = makeMesh(`saucer_cork_pad_${i + 1}`, padGeo, matWood);
            pad.position.set(Math.cos(ang) * L.rPotBot * 0.92, 0, Math.sin(ang) * L.rPotBot * 0.92);
            baseGroup.add(pad);
        }
        padGeo.dispose();
    }

    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rPotBot, 0],
        [L.rPotBot * 1.18, L.potH * 0.14],
        [L.rPotBelly, L.potH * 0.46],
        [L.rPotBelly * 0.98, L.potH * 0.78],
        [L.rPotTop * 1.04, L.potH * 0.90],
        [L.rPotTop * 1.05, L.potH * 0.98],
        [L.rPotTop * 0.96, L.potH],
        [L.rPotTop * 0.88, L.potH * 0.95],
        [L.rPotTop * 0.85, L.potH * 0.74],
        [0, L.potH * 0.74]
    ], 22);
    const potMesh = markNamedPart(makeMesh('ficus_planter_pot', potGeo, matPot));
    potMesh.position.set(0, L.potBaseY, 0);
    baseGroup.add(potMesh);
    potGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rPotBelly * 0.96, L.potH * 0.80],
        [L.rPotBelly * 1.015, L.potH * 0.81],
        [L.rPotBelly * 1.015, L.potH * 0.865],
        [L.rPotBelly * 0.96, L.potH * 0.875]
    ], 22);
    const potBand = markNamedPart(makeMesh('planter_brass_band', bandGeo, matBrass));
    potBand.position.set(0, L.potBaseY, 0);
    baseGroup.add(potBand);
    bandGeo.dispose();

    const flutePts = [
        [0, L.potH * 0.14, L.rPotBot * 1.16],
        [0, L.potH * 0.46, L.rPotBelly - 0.002 * S],
        [0, L.potH * 0.76, L.rPotBelly * 0.97]
    ];
    const fluteGeo = makeTaperedTube(flutePts, [0.009 * S, 0.013 * S, 0.010 * S], 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const flute = makeMesh(`planter_flute_${i + 1}`, fluteGeo, matPotTrim);
        flute.position.set(0, L.potBaseY, 0);
        flute.rotation.y = ang;
        baseGroup.add(flute);
    }
    fluteGeo.dispose();

    const badgePts = [];
    const rBadge = 0.044 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        badgePts.push([Math.cos(a) * rBadge, Math.sin(a) * rBadge]);
    }
    const badgeGeo = makeBeveledExtrude(badgePts, 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S });
    const badgeMesh = markNamedPart(makeMesh('planter_botanical_badge', badgeGeo, matBrass));
    badgeMesh.position.set(0, L.potBaseY + L.potH * 0.52, L.rPotBelly + 0.002 * S);
    baseGroup.add(badgeMesh);
    badgeGeo.dispose();

    const badgeDecalMat = makeCanvasDecal('mat_ficus_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3A2E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6BE6A';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#6AB555';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.40, w * 0.5, h * 0.62);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.40, w * 0.5, h * 0.22);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.65);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FICUS', w * 0.5, h * 0.76, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });
    mountSurfaceDecal('planter_badge_decal', badgeMesh, badgeDecalMat, [rBadge * 1.72, rBadge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: baseGroup
    });

    const soilGeo = makeSmoothBlob(L.rPotTop * 0.88, { wSeg: 14, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11 });
    const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilY - 0.012 * S, 0);
    baseGroup.add(soilMesh);
    soilGeo.dispose();

    const pebbleGeo = makeSmoothBlob(L.rPebble, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 23 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.4;
        const rad = (0.085 + (i % 2) * 0.038) * S;
        const peb = makeMesh(`soil_pebble_${i + 1}`, pebbleGeo, matPebble);
        peb.position.set(Math.cos(ang) * rad, L.soilY + 0.008 * S, Math.sin(ang) * rad);
        peb.rotation.set((rand() - 0.5) * 0.12, ang + rand() * 1.5, (rand() - 0.5) * 0.12);
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 37 });
    const mossSpots = [
        [-0.125 * S, L.potTopY - 0.006 * S, 0.105 * S, 1.0],
        [-0.168 * S, L.potTopY - 0.018 * S, 0.095 * S, 0.82],
        [-0.185 * S, L.potTopY - 0.056 * S, 0.098 * S, 0.70]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const [mx, my, mz, ms] = mossSpots[i];
        const moss = makeMesh(`planter_trailing_moss_${i + 1}`, mossGeo, i === 0 ? matLeafDark : matLeafFresh);
        moss.position.set(mx, my, mz);
        moss.scale.setScalar(ms);
        baseGroup.add(moss);
    }
    mossGeo.dispose();

    const stakeA = [0.115 * S, L.soilY - 0.02 * S, 0.088 * S];
    const stakeB = [0.145 * S, L.soilY + 0.165 * S, 0.108 * S];
    makeStrutBetween('brass_moisture_probe', stakeA, stakeB, [0.006 * S, 0.004 * S], matBrass, { parent: baseGroup, embed: 0.012 * S });
    const finialGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 5 });
    const stakeFinial = makeMesh('brass_probe_finial', finialGeo, matBrass);
    stakeFinial.position.set(stakeB[0], stakeB[1] + 0.008 * S, stakeB[2]);
    baseGroup.add(stakeFinial);
    finialGeo.dispose();

    const uplightBezelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.028 * S], [0.018 * S, 0.028 * S], [0, 0.018 * S]], 10);
    const uplightBezel = makeMesh('pot_rim_uplight_bezel', uplightBezelGeo, matBrass);
    uplightBezel.position.set(-0.025 * S, L.soilY + 0.002 * S, 0.128 * S);
    uplightBezel.rotation.x = -0.35;
    const uplightLens = makeMesh('pot_rim_uplight_lens', makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.45 }), matGlow, false);
    uplightLens.position.set(-0.025 * S, L.soilY + 0.024 * S, 0.120 * S);
    uplightLens.rotation.x = -0.35;
    baseGroup.add(uplightBezel, uplightLens);
    uplightBezelGeo.dispose();

    const tree = makeBranchingTree('ficus_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.55,
        branchCount: 4 + canopyTiers,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    tree.group.position.set(0, L.soilY - 0.032 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let b = 0; b < 2; b++) {
        const phase = b * Math.PI;
        const braidPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const ang = phase + t * Math.PI * 1.85;
            const rWrap = L.rTrunkBase * (0.98 - t * 0.45);
            braidPts.push([Math.cos(ang) * rWrap, t * L.trunkH * 0.66, Math.sin(ang) * rWrap]);
        }
        const braidGeo = makeTaperedTube(braidPts, [L.rTrunkBase * 0.46, L.rTrunkBase * 0.34, L.rTrunkBase * 0.22], 12, 6);
        const braidMesh = makeMesh(`ficus_braided_stem_${b + 1}`, braidGeo, matBark);
        tree.group.add(braidMesh);
        braidGeo.dispose();
    }

    const leafMaterials = [matLeafDark, matLeafMid, matLeafFresh];
    const canopyGroup = makeGroup('ficus_canopy_group');
    tree.group.add(canopyGroup);

    const puffGeoBase = makeSmoothBlob(0.165 * S, { wSeg: 12, hSeg: 9, amp: 0.14, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.12, seed: 71 });
    const crownPuff = markNamedPart(makeMesh('ficus_canopy_crown', puffGeoBase, matLeafMid));
    crownPuff.position.set(tree.canopyCenter[0], tree.canopyCenter[1] + 0.14 * S, tree.canopyCenter[2]);
    crownPuff.scale.set(1.22, 1.05, 1.18);
    canopyGroup.add(crownPuff);

    const tips = tree.branchTips;
    const maxPuffs = Math.min(tips.length, 4 + canopyTiers * 3);
    for (let i = 0; i < maxPuffs; i++) {
        const tip = tips[i];
        const tierFrac = i / Math.max(1, maxPuffs - 1);
        const matChoice = leafMaterials[i % leafMaterials.length];
        const puff = makeMesh(`ficus_canopy_puff_${i + 1}`, puffGeoBase, matChoice);
        puff.position.set(tip.pos[0], tip.pos[1] + 0.025 * S, tip.pos[2]);
        const sc = (0.78 + (1 - tierFrac * 0.28) * 0.38) * (0.92 + rand() * 0.16);
        puff.scale.set(sc * 1.08, sc * 0.86, sc);
        puff.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        canopyGroup.add(puff);
    }

    for (let t = 0; t < canopyTiers; t++) {
        const tierY = L.trunkH * (0.62 + (t / Math.max(1, canopyTiers)) * 0.44);
        const ringR = (0.20 - t * 0.032) * S;
        const count = t === canopyTiers - 1 ? 3 : 4;
        for (let k = 0; k < count; k++) {
            const ang = (k / count) * Math.PI * 2 + t * 0.85;
            const puff = makeMesh(`ficus_tier_${t + 1}_cluster_${k + 1}`, puffGeoBase, leafMaterials[(t + k) % 3]);
            puff.position.set(
                tree.canopyCenter[0] + Math.cos(ang) * ringR,
                tierY + (rand() - 0.5) * 0.04 * S,
                tree.canopyCenter[2] + Math.sin(ang) * ringR
            );
            const sc = (0.96 - t * 0.11) * (0.92 + rand() * 0.14);
            puff.scale.set(sc * 1.12, sc * 0.82, sc);
            puff.rotation.set((rand() - 0.5) * 0.15, ang, (rand() - 0.5) * 0.15);
            canopyGroup.add(puff);
        }
    }
    puffGeoBase.dispose();

    const leafPts = [
        [0, 0], [0.028 * S, 0.026 * S], [0.036 * S, 0.068 * S],
        [0.018 * S, 0.105 * S], [0, 0.128 * S], [-0.018 * S, 0.105 * S],
        [-0.036 * S, 0.068 * S], [-0.028 * S, 0.026 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.25;
        const hFrac = 0.68 + (i % 3) * 0.16;
        const rad = (0.24 - (i % 3) * 0.04) * S;
        const sprout = makeMesh(`ficus_accent_leaf_${i + 1}`, leafGeo, i % 2 === 0 ? matLeafFresh : matLeafMid);
        sprout.position.set(
            tree.canopyCenter[0] + Math.cos(ang) * rad,
            L.trunkH * hFrac,
            tree.canopyCenter[2] + Math.sin(ang) * rad
        );
        sprout.rotation.set(0.65 + (rand() - 0.5) * 0.25, ang + Math.PI * 0.5, (rand() - 0.5) * 0.22);
        canopyGroup.add(sprout);
    }
    leafGeo.dispose();

    const bulbGeo = makeSmoothBlob(L.rBulb, { wSeg: 8, hSeg: 6, amp: 0.04 });
    const bulbCount = 8;
    for (let i = 0; i < bulbCount; i++) {
        const ang = (i / bulbCount) * Math.PI * 2 + 0.15;
        const hFrac = 0.66 + (i % 3) * 0.15;
        const rad = (0.255 - (i % 3) * 0.035) * S;
        const bulb = makeMesh(`ficus_fairy_bulb_${i + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(
            tree.canopyCenter[0] + Math.cos(ang) * rad,
            L.trunkH * hFrac,
            tree.canopyCenter[2] + Math.sin(ang) * rad
        );
        canopyGroup.add(bulb);
    }
    bulbGeo.dispose();

    addSocket('interior_socket', animGroup, [0.06 * S, L.soilY + 0.02 * S, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_status', animGroup, [tree.canopyCenter[0], L.soilY + L.trunkH * 1.15, tree.canopyCenter[2]], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_ficus_planter', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyGroup, { name: 'col_ficus_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}