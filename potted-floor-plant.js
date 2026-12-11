// Asset: potted_floor_plant | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi ceramic planter with optional mid-century wood stand, layered tropical foliage, river pebbles & warm uplight.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'potted_floor_plant',
    name: 'Potted Floor Plant',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interior_decor', 'botanical_accent', 'ambient_uplight'],
    sceneTags: ['plant', 'planter', 'interior', 'furniture', 'botanical', 'ceramic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_monstera', options: ['terracotta_monstera', 'nordic_ceramic', 'jade_botanical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        potHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.56, step: 0.04 },
        foliageDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWoodStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Studio Monstera', values: { colorway: 'terracotta_monstera', accentColor: '', potHeight: 0.42, foliageDensity: 2, hasWoodStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Planter', values: { colorway: 'nordic_ceramic', accentColor: '', potHeight: 0.32, foliageDensity: 1, hasWoodStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lush Jade Conservatory', values: { colorway: 'jade_botanical', accentColor: '', potHeight: 0.56, foliageDensity: 3, hasWoodStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Warm Evening Uplight', values: { colorway: 'terracotta_monstera', accentColor: '#FF9E2C', potHeight: 0.44, foliageDensity: 2, hasWoodStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Floor Ceramic', values: { colorway: 'nordic_ceramic', accentColor: '#00E5FF', potHeight: 0.48, foliageDensity: 3, hasWoodStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mid_century_armchair', 'ceramic_table_lamp', 'woven_floor_basket', 'wooden_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_monstera', 'nordic_ceramic', 'jade_botanical'], 'terracotta_monstera');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const potHeight = clamp(options.potHeight, 0.32, 0.56, 0.42);
    const foliageDensity = clampInt(options.foliageDensity, 1, 3, 2);
    const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, potHeight, foliageDensity, hasWoodStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_monstera: {
            pot: '#C86D4B', trim: '#EEDCC8', wood: '#8B5A32', hardware: '#D4A24C',
            soil: '#3D2E24', pebble: '#D8CFC2', stem: '#3D7A43', leaf: '#2E7D44',
            leafYoung: '#56A846', glow: '#FF9E2C'
        },
        nordic_ceramic: {
            pot: '#EDE7DC', trim: '#8F9AA6', wood: '#C9A476', hardware: '#B8C4D0',
            soil: '#382C25', pebble: '#AEB7C0', stem: '#3A7448', leaf: '#2D6F47',
            leafYoung: '#529E56', glow: '#FFE082'
        },
        jade_botanical: {
            pot: '#2F6E65', trim: '#E6D5B8', wood: '#6E4726', hardware: '#D4A24C',
            soil: '#352A22', pebble: '#C9C0B1', stem: '#346E3C', leaf: '#276B3E',
            leafYoung: '#5EB24D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_monstera;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        potH: potHeight * S,
        rPotBot: 0.145 * S,
        rPotBelly: 0.215 * S,
        rPotRim: 0.205 * S,
        rSaucer: 0.195 * S,
        standLift: (hasWoodStand ? 0.165 : 0.018) * S,
        rStandLegBot: 0.016 * S,
        rStandLegTop: 0.022 * S,
        rMedallion: 0.042 * S,
        soilY: ((hasWoodStand ? 0.165 : 0.018) + potHeight * 0.83) * S,
        foliageDensity,
        hasWoodStand
    });

    const matPot = makeMat('mat_planter_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm', aoAxis: 'y'
    });
    const matTrim = makeMat('mat_planter_rim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSoil = makeMat('mat_soil_bed', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm'
    });
    const matPebble = makeMat('mat_pebble_stone', 'stone_mineral', {
        color: pal.pebble, roughness: 0.62, metalness: 0.02
    });
    const matStem = makeMat('mat_stem_green', 'organic_skin', {
        color: pal.stem, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_leaf_primary', 'organic_skin', {
        color: pal.leaf, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.16, clearcoatRoughness: 0.32, aoMode: 'warm'
    });
    const matLeafYoung = makeMat('mat_leaf_young', 'cloth_accent', {
        color: pal.leafYoung, roughness: 0.38, metalness: 0.03,
        clearcoat: 0.12, clearcoatRoughness: 0.36, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_uplight_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_pot_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#2E6F40';
        ctx.beginPath();
        ctx.ellipse(w * 0.44, h * 0.46, w * 0.12, w * 0.22, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(w * 0.58, h * 0.50, w * 0.10, w * 0.19, 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6E4726';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('FLORA', w * 0.5, h * 0.80, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_monstera;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_planter_pot) matByName.mat_planter_pot.color.set(p.pot);
        if (matByName.mat_planter_rim) matByName.mat_planter_rim.color.set(p.trim);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_pebble_stone) matByName.mat_pebble_stone.color.set(p.pebble);
        if (matByName.mat_stem_green) matByName.mat_stem_green.color.set(p.stem);
        if (matByName.mat_leaf_primary) matByName.mat_leaf_primary.color.set(p.leaf);
        if (matByName.mat_leaf_young) matByName.mat_leaf_young.color.set(p.leafYoung);
        if (matByName.mat_uplight_glow) {
            matByName.mat_uplight_glow.color.set(g);
            setDayEmissive(matByName.mat_uplight_glow, g, 0.18);
            setNightEmissive(matByName.mat_uplight_glow, g, 1.45);
        }
    });

    const baseGroup = makeGroup('planter_base_group');
    const canopyGroup = makeGroup('plant_canopy_group');
    animGroup.add(baseGroup, canopyGroup);

    // 1. Mid-Century Wooden Stand OR Ceramic Drip Saucer
    if (L.hasWoodStand) {
        const legH = L.standLift + L.potH * 0.56;
        const rStand = L.rPotBelly * 1.03;
        const legGeo = makeLatheProfile([
            [0, 0], [L.rStandLegBot, 0], [L.rStandLegBot * 1.08, 0.05 * S],
            [L.rStandLegTop, legH - 0.016 * S], [L.rStandLegTop * 0.72, legH], [0, legH]
        ], 12);
        const ferruleGeo = makeLatheProfile([
            [0, 0], [L.rStandLegBot * 1.06, 0], [L.rStandLegBot * 1.14, 0.052 * S], [0, 0.052 * S]
        ], 12);
        const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
        const legCoords = [];
        for (let i = 0; i < 4; i++) {
            const ang = legAngles[i];
            const lx = Math.sin(ang) * rStand;
            const lz = Math.cos(ang) * rStand;
            legCoords.push([lx, lz]);
            const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`stand_ferrule_${i + 1}`, ferruleGeo, matHardware);
            ferrule.position.set(lx, 0, lz);
            baseGroup.add(leg, ferrule);

            makeStrutBetween(
                `stand_cradle_peg_${i + 1}`,
                [lx, legH - 0.036 * S, lz],
                [Math.sin(ang) * (L.rPotBelly * 0.84), legH - 0.036 * S, Math.cos(ang) * (L.rPotBelly * 0.84)],
                0.013 * S, matHardware, { parent: baseGroup, embed: 0.014 * S }
            );
        }
        legGeo.dispose();
        ferruleGeo.dispose();

        const spanDiag = rStand * 2.02;
        const barA = markNamedPart(makeMesh('stand_stretcher_a', makeRoundedBox(spanDiag, 0.026 * S, 0.032 * S, 0.006 * S, 2, roleProfile.smoothness), matWood));
        barA.position.set(0, L.standLift - 0.012 * S, 0);
        barA.rotation.y = Math.PI * 0.25;
        const barB = markNamedPart(makeMesh('stand_stretcher_b', makeRoundedBox(spanDiag, 0.026 * S, 0.032 * S, 0.006 * S, 2, roleProfile.smoothness), matWood));
        barB.position.set(0, L.standLift - 0.024 * S, 0);
        barB.rotation.y = -Math.PI * 0.25;
        const centerHub = makeMesh('stand_center_hub', makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.052 * S, 0.018 * S], [0.048 * S, 0.040 * S], [0, 0.040 * S]
        ], 14), matHardware);
        centerHub.position.set(0, L.standLift - 0.038 * S, 0);
        baseGroup.add(barA, barB, centerHub);
    } else {
        const saucerGeo = makeLatheProfile([
            [0, 0], [L.rSaucer * 0.86, 0], [L.rSaucer, 0.016 * S],
            [L.rSaucer * 1.03, 0.044 * S], [L.rSaucer * 0.96, 0.046 * S],
            [L.rSaucer * 0.90, 0.016 * S], [0, 0.016 * S]
        ], 20);
        const saucer = markNamedPart(makeMesh('planter_drip_saucer', saucerGeo, matTrim));
        baseGroup.add(saucer);
    }

    // 2. Sculpted Ceramic Planter, Relief Bands, Front Badge & Rear Kiln Stamp
    const potBaseY = L.standLift - 0.006 * S;
    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rPotBot * 0.90, 0],
        [L.rPotBot, 0.024 * S],
        [L.rPotBelly * 0.94, L.potH * 0.28],
        [L.rPotBelly, L.potH * 0.56],
        [L.rPotRim * 0.97, L.potH * 0.86],
        [L.rPotRim * 1.06, L.potH * 0.93],
        [L.rPotRim * 1.04, L.potH],
        [L.rPotRim * 0.88, L.potH],
        [L.rPotRim * 0.84, L.potH * 0.80],
        [0, L.potH * 0.80]
    ], 22);
    const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matPot));
    potMesh.position.set(0, potBaseY, 0);
    baseGroup.add(potMesh);

    const dippedBaseGeo = makeLatheProfile([
        [0, 0], [L.rPotBot * 0.91, 0], [L.rPotBot * 1.04, 0.026 * S],
        [L.rPotBelly * 0.955, L.potH * 0.24], [L.rPotBelly * 0.86, L.potH * 0.24], [0, L.potH * 0.22]
    ], 22);
    const dippedBase = markNamedPart(makeMesh('planter_dipped_base', dippedBaseGeo, matTrim));
    dippedBase.position.set(0, potBaseY + 0.004 * S, 0);
    baseGroup.add(dippedBase);

    const rimBandGeo = makeLatheProfile([
        [0, 0], [L.rPotRim * 1.075, 0], [L.rPotRim * 1.09, 0.012 * S],
        [L.rPotRim * 1.075, 0.024 * S], [0, 0.024 * S]
    ], 22);
    const rimBand = markNamedPart(makeMesh('planter_rim_collar', rimBandGeo, matTrim));
    rimBand.position.set(0, potBaseY + L.potH * 0.87, 0);
    baseGroup.add(rimBand);

    const badgeGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.016 * S],
        [L.rMedallion * 0.92, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const frontBadge = markNamedPart(makeMesh('planter_front_badge', badgeGeo, matHardware));
    frontBadge.rotation.x = Math.PI * 0.5;
    frontBadge.position.set(0, potBaseY + L.potH * 0.56, L.rPotBelly - 0.008 * S);
    baseGroup.add(frontBadge);

    mountSurfaceDecal('planter_badge_decal', frontBadge, matBadgeDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: baseGroup
    });

    const rearStamp = makeMesh('planter_rear_kiln_stamp', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matHardware);
    rearStamp.position.set(0, potBaseY + L.potH * 0.28, -(L.rPotBelly * 0.93));
    baseGroup.add(rearStamp);

    // 3. Soil Bed, River Pebbles, Plant Marker Tag & Warm Uplight
    const soilGeo = makeSmoothBlob(L.rPotRim * 0.85, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.6, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11 });
    const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilY - 0.012 * S, 0);
    baseGroup.add(soilMesh);

    const pebbleCount = 8;
    for (let i = 0; i < pebbleCount; i++) {
        const ang = (i / pebbleCount) * Math.PI * 2 + 0.35;
        const dist = L.rPotRim * (0.48 + (i % 3) * 0.11);
        const rPeb = (0.022 + (i % 3) * 0.006) * S;
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.2, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: 30 + i * 7 });
        const peb = makeMesh(`soil_pebble_${i + 1}`, pebGeo, matPebble);
        peb.position.set(Math.sin(ang) * dist, L.soilY + 0.004 * S, Math.cos(ang) * dist);
        peb.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
        baseGroup.add(peb);
    }

    // Asymmetric Brass Botanical Name Stake (Left-Front)
    const stakeX = 0.095 * S, stakeZ = 0.088 * S;
    makeStrutBetween('plant_marker_stake', [stakeX, L.soilY - 0.025 * S, stakeZ], [stakeX + 0.014 * S, L.soilY + 0.095 * S, stakeZ + 0.012 * S], 0.0045 * S, matHardware, { parent: baseGroup });
    const markerPlate = markNamedPart(makeMesh('plant_marker_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.008 * S, 0.004 * S, 1, 2.6)), matHardware));
    markerPlate.position.set(stakeX + 0.016 * S, L.soilY + 0.098 * S, stakeZ + 0.014 * S);
    markerPlate.rotation.set(-0.32, 0.62, -0.08);
    baseGroup.add(markerPlate);

    // Compact Botanical Uplight (Right-Front)
    const lampX = -0.092 * S, lampZ = 0.092 * S;
    const uplightHousing = markNamedPart(makeMesh('planter_uplight_body', makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.036 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 12), matHardware));
    uplightHousing.position.set(lampX, L.soilY - 0.008 * S, lampZ);
    uplightHousing.rotation.set(-0.26, 0, -0.24);
    const uplightLens = markNamedPart(makeMesh('planter_uplight_lens', makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.016 * S, 0.012 * S], [0, 0.014 * S]
    ], 12), matGlow, false));
    uplightLens.position.set(lampX + 0.009 * S, L.soilY + 0.030 * S, lampZ - 0.009 * S);
    uplightLens.rotation.set(-0.26, 0, -0.24);
    baseGroup.add(uplightHousing, uplightLens);

    // 4. Sculpted Basal Stems & Multi-Tier Monstera / Fiddle-Leaf Canopy
    for (let b = 0; b < 3; b++) {
        const bAng = (b / 3) * Math.PI * 2 + 0.4;
        const bx = Math.sin(bAng) * 0.028 * S;
        const bz = Math.cos(bAng) * 0.028 * S;
        const trunkPts = [
            [bx, L.soilY - 0.035 * S, bz],
            [bx * 1.15, L.soilY + 0.045 * S, bz * 1.15],
            [bx * 0.85, L.soilY + 0.125 * S, bz * 0.85]
        ];
        const trunk = markNamedPart(makeMesh(`plant_base_stalk_${b + 1}`, makeTaperedTube(trunkPts, [0.022 * S, 0.018 * S, 0.014 * S], 6, 8), matStem));
        canopyGroup.add(trunk);
    }

    const leafShapePts = (w, len) => [
        [0, 0],
        [-w * 0.24, len * 0.06],
        [-w * 0.48, len * 0.24],
        [-w * 0.50, len * 0.48],
        [-w * 0.36, len * 0.56],
        [-w * 0.42, len * 0.68],
        [-w * 0.24, len * 0.88],
        [0, len],
        [w * 0.24, len * 0.88],
        [w * 0.42, len * 0.68],
        [w * 0.36, len * 0.56],
        [w * 0.50, len * 0.48],
        [w * 0.48, len * 0.24],
        [w * 0.24, len * 0.06]
    ];

    const tiers = [
        { name: 'outer', count: 3 + L.foliageDensity, hMin: 0.34, hMax: 0.46, rSpread: 0.25, leafW: 0.20, leafL: 0.28, droop: 0.56, young: false, azOff: 0.20 },
        { name: 'mid', count: 2 + L.foliageDensity, hMin: 0.48, hMax: 0.62, rSpread: 0.17, leafW: 0.18, leafL: 0.25, droop: 0.32, young: false, azOff: 0.85 },
        { name: 'inner', count: 1 + L.foliageDensity, hMin: 0.60, hMax: 0.74, rSpread: 0.09, leafW: 0.13, leafL: 0.19, droop: 0.06, young: true, azOff: 1.45 }
    ];

    let leafIdx = 0;
    for (const tier of tiers) {
        for (let i = 0; i < tier.count; i++) {
            leafIdx++;
            const az = tier.azOff + (i / tier.count) * Math.PI * 2 + (rand() - 0.5) * 0.28;
            const sinA = Math.sin(az);
            const cosA = Math.cos(az);
            const stemH = (tier.hMin + (tier.hMax - tier.hMin) * ((i % 3) / 2)) * S;
            const spread = tier.rSpread * (0.88 + rand() * 0.24) * S;
            const rBase = 0.025 * S;

            const p0 = [sinA * rBase, L.soilY + 0.02 * S, cosA * rBase];
            const p1 = [sinA * (spread * 0.38), L.soilY + stemH * 0.46, cosA * (spread * 0.38)];
            const p2 = [sinA * (spread * 0.78), L.soilY + stemH * 0.86, cosA * (spread * 0.78)];
            const p3 = [sinA * spread, L.soilY + stemH, cosA * spread];

            const stemGeo = makeTaperedTube([p0, p1, p2, p3], [0.011 * S, 0.0085 * S, 0.0065 * S, 0.0055 * S], 8, 7);
            const stemMesh = makeMesh(`plant_stem_${leafIdx}`, stemGeo, matStem);
            canopyGroup.add(stemMesh);

            const lW = tier.leafW * (0.90 + rand() * 0.20) * S;
            const lL = tier.leafL * (0.90 + rand() * 0.20) * S;
            const leafHost = makeGroup(`plant_leaf_host_${leafIdx}`);
            leafHost.position.set(p3[0] - sinA * 0.008 * S, p3[1] - 0.006 * S, p3[2] - cosA * 0.008 * S);
            leafHost.rotation.order = 'YXZ';
            leafHost.rotation.set(tier.droop + (rand() - 0.5) * 0.16, az, (rand() - 0.5) * 0.22);

            const bladeGeo = makeBeveledExtrude(leafShapePts(lW, lL), 0.008 * S, 0.004 * S, {
                axis: 'y', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
            });
            const bladeMesh = markNamedPart(makeMesh(`plant_leaf_${tier.name}_${i + 1}`, bladeGeo, tier.young ? matLeafYoung : matLeaf));
            leafHost.add(bladeMesh);

            const midribGeo = makeTaperedTube([
                [0, 0.002 * S, -0.008 * S],
                [0, 0.004 * S, lL * 0.38],
                [0, 0.003 * S, lL * 0.78]
            ], [0.006 * S, 0.0042 * S, 0.002 * S], 5, 5);
            const midribMesh = makeMesh(`plant_midrib_${leafIdx}`, midribGeo, matStem);
            leafHost.add(midribMesh);

            canopyGroup.add(leafHost);
        }
    }

    // Unfurling Baby Shoots for Lush Asymmetric Focal Detail
    if (L.foliageDensity >= 2) {
        const shootAngles = [0.68, -2.15];
        for (let s = 0; s < shootAngles.length; s++) {
            const ang = shootAngles[s];
            const sH = (0.34 + s * 0.10) * S;
            const shootPts = [
                [Math.sin(ang) * 0.02 * S, L.soilY + 0.01 * S, Math.cos(ang) * 0.02 * S],
                [Math.sin(ang) * 0.055 * S, L.soilY + sH * 0.55, Math.cos(ang) * 0.055 * S],
                [Math.sin(ang) * 0.085 * S, L.soilY + sH, Math.cos(ang) * 0.085 * S],
                [Math.sin(ang) * 0.068 * S, L.soilY + sH + 0.035 * S, Math.cos(ang) * 0.068 * S]
            ];
            const shoot = markNamedPart(makeMesh(`plant_unfurling_shoot_${s + 1}`, makeTaperedTube(shootPts, [0.009 * S, 0.012 * S, 0.010 * S, 0.003 * S], 8, 7), matLeafYoung));
            canopyGroup.add(shoot);
        }
    }

    // 5. Sockets & Analytical Colliders
    addSocket('interior_socket', animGroup, [0, L.soilY + 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.soilY + 0.72 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_planter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyGroup, { name: 'col_plant_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}