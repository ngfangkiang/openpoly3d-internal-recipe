// Asset: order_titan_statue | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: 24.5-33.5m
// Monumental armored Order Titan with planted greatsword, Aegis tower shield, and radiant halo

export const meta = {
    id: 'order_titan_statue',
    name: 'Order Titan Statue Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'statue', 'titan', 'order', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_gold', options: ['ivory_gold', 'obsidian_cyan', 'bronze_patina'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasRadiantHalo: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory & Gold Order Titan',
            values: { colorway: 'ivory_gold', accentColor: '', statueRatio: 1.0, hasRadiantHalo: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Bronze Sentinel',
            values: { colorway: 'bronze_patina', accentColor: '', statueRatio: 0.9, hasRadiantHalo: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Sovereign Colossus',
            values: { colorway: 'ivory_gold', accentColor: '', statueRatio: 1.15, hasRadiantHalo: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Obsidian Night Vigil',
            values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', statueRatio: 1.05, hasRadiantHalo: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Haloed Plaza Monument',
            values: { colorway: 'bronze_patina', accentColor: '#FF9E2C', statueRatio: 1.0, hasRadiantHalo: true, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_plaza_fountain', 'order_sanctum_archway', 'golden_city_asphalt_road', 'civic_honor_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeDiamondBlade, makeSubdividedSheet, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_gold', 'obsidian_cyan', 'bronze_patina'], 'ivory_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueRatio = clamp(options.statueRatio, 0.9, 1.15, 1.0);
    const hasRadiantHalo = options.hasRadiantHalo !== undefined ? Boolean(options.hasRadiantHalo) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, statueRatio, hasRadiantHalo, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ivory_gold: { stone: '#E8E1D3', dark: '#4B525E', armor: '#DDD5C5', trim: '#D4A24C', cape: '#2F6FD6', glow: '#FF9E2C' },
        obsidian_cyan: { stone: '#363E4D', dark: '#1F242D', armor: '#475163', trim: '#B8C4D0', cape: '#2B4C7E', glow: '#00E5FF' },
        bronze_patina: { stone: '#C4B79F', dark: '#433D35', armor: '#6E7F72', trim: '#C68E4E', cape: '#7C3E3A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * statueRatio;
    const L = strictLayout({
        S,
        H,
        stepW: 12.2 * S,
        stepH: 0.55 * S,
        plinthW: 10.6 * S,
        plinthH: 1.85 * S,
        tier2W: 8.2 * S,
        tier2H: 2.85 * S,
        daisW: 6.4 * S,
        daisH: 0.85 * S,
        stanceX: 1.48 * S,
        legH: 9.0 * H,
        pelvisH: 1.75 * H,
        torsoW: 4.9 * S,
        torsoH: 5.55 * H,
        torsoD: 2.65 * S,
        headH: 2.85 * H,
        crestH: 2.05 * H,
        rHalo: 3.65 * S,
        hasRadiantHalo,
        hasFloodlights
    });

    const matStone = makeMat('mat_titan_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matDark = makeMat('mat_titan_dark', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.04 });
    const matArmor = makeMat('mat_titan_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.34,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_titan_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCape = makeMat('mat_titan_cape', 'cloth_accent', {
        color: pal.cape, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_titan_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_titan_stone) matByName.mat_titan_stone.color.set(p.stone);
        if (matByName.mat_titan_dark) matByName.mat_titan_dark.color.set(p.dark);
        if (matByName.mat_titan_armor) matByName.mat_titan_armor.color.set(p.armor);
        if (matByName.mat_titan_trim) matByName.mat_titan_trim.color.set(p.trim);
        if (matByName.mat_titan_cape) matByName.mat_titan_cape.color.set(p.cape);
        if (matByName.mat_titan_glow) {
            matByName.mat_titan_glow.color.set(g);
            setDayEmissive(matByName.mat_titan_glow, g, 0.35);
            setNightEmissive(matByName.mat_titan_glow, g, 1.65);
        }
    });

    const plinthGroup = makeGroup('landmark_plinth_group');
    const statueGroup = makeGroup('landmark_statue_group');
    animGroup.add(plinthGroup, statueGroup);

    const baseStep = markNamedPart(makeMesh('titan_base_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.12 * S, 2, 2.5), matStone));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    plinthGroup.add(baseStep);

    const plinthY0 = L.stepH - 0.04 * S;
    const plinth = markNamedPart(makeMesh('titan_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5, 0.96), matDark));
    plinth.position.set(0, plinthY0 + L.plinthH * 0.5, 0);
    plinthGroup.add(plinth);

    const tier2Y0 = plinthY0 + L.plinthH - 0.04 * S;
    const tier2 = markNamedPart(makeMesh('titan_plinth_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.14 * S, 2, 2.5, 0.93), matStone));
    tier2.position.set(0, tier2Y0 + L.tier2H * 0.5, 0);
    plinthGroup.add(tier2);

    const cornice = markNamedPart(makeMesh('titan_tier2_cornice', makeRoundedBox(L.tier2W + 0.42 * S, 0.36 * S, L.tier2W + 0.42 * S, 0.08 * S, 1, 2.5), matTrim));
    cornice.position.set(0, tier2Y0 + L.tier2H - 0.12 * S, 0);
    plinthGroup.add(cornice);

    const daisY0 = tier2Y0 + L.tier2H - 0.04 * S;
    const dais = markNamedPart(makeMesh('titan_dais_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisW, 0.12 * S, 2, 2.5, 0.94)), matDark));
    dais.position.set(0, daisY0 + L.daisH * 0.5, 0);
    plinthGroup.add(dais);
    const daisTopY = daisY0 + L.daisH;

    const entryPortal = markNamedPart(makeMesh('titan_entry_portal', makeRecessedPanel(2.6 * S, 2.05 * S, 0.68 * S, 0.30 * S, 0.44 * S, 0.06 * S), matDark));
    entryPortal.position.set(0, tier2Y0 + 1.02 * S, L.tier2W * 0.5 + 0.04 * S);
    plinthGroup.add(entryPortal);

    const rearRelief = makeMesh('titan_rear_sanctum_panel', makeRecessedPanel(2.8 * S, 1.95 * S, 0.56 * S, 0.28 * S, 0.34 * S, 0.05 * S, { upAxis: '-z' }), matDark);
    rearRelief.position.set(0, tier2Y0 + 1.15 * S, -L.tier2W * 0.5 - 0.02 * S);
    plinthGroup.add(rearRelief);

    for (let si = 0; si < 3; si++) {
        const sw = (3.4 + si * 0.52) * S;
        const sh = (0.48 - si * 0.04) * S;
        const sd = 0.62 * S;
        const step = makeMesh(`titan_entry_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.06 * S, 1, 2.5), matStone);
        step.position.set(0, plinthY0 + (2 - si) * 0.46 * S + sh * 0.5, L.plinthW * 0.5 + 0.12 * S + si * 0.54 * S);
        plinthGroup.add(step);
    }

    const matPlaque = makeCanvasDecal('mat_titan_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORDER TITAN', w * 0.5, h * 0.38, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(96, h * 0.66, w - 192, 18);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('titan_plaque_sign', tier2, matPlaque, [2.75 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.94 * S], surfaceOffset: 0.020 * S, parent: plinthGroup
    });

    const pilGeo = makeRoundedBox(0.62 * S, L.tier2H - 0.16 * S, 0.62 * S, 0.08 * S, 1, 2.5);
    const bolGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`titan_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.tier2W * 0.46), tier2Y0 + L.tier2H * 0.5 - 0.04 * S, sz * (L.tier2W * 0.46));
            plinthGroup.add(pil);
            const bol = makeMesh(`titan_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.44), plinthY0 + L.plinthH + 0.42 * S, sz * (L.plinthW * 0.44));
            plinthGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    const bootH = 1.65 * H;
    const greaveH = 3.85 * H;
    const thighH = 3.65 * H;
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.55 * S, bootH, 2.45 * S, 0.22 * S, 2, 2.5, 0.86));
    const toeGeo = makeRoundedBox(1.38 * S, 0.78 * H, 0.95 * S, 0.18 * S, 2, 2.4, 0.78);
    const greaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, greaveH, 1.56 * S, 0.22 * S, 2, 2.5, 1.12));
    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 1.15 * H, 0.72 * S, 0.16 * S, 2, 2.4, 0.84));
    const thighGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, thighH, 1.68 * S, 0.24 * S, 2, 2.5, 1.08));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.stanceX;
        const footYaw = sx * 0.14;

        const boot = markNamedPart(makeMesh(`titan_boot_${tag}`, bootGeo, matArmor));
        boot.position.set(lx, daisTopY + bootH * 0.5 - 0.12 * S, 0.22 * S);
        boot.rotation.y = footYaw;
        statueGroup.add(boot);

        const toe = makeMesh(`titan_boot_toecap_${tag}`, toeGeo, matTrim);
        toe.position.set(lx + sx * 0.12 * S, daisTopY + 0.42 * H - 0.06 * S, 1.28 * S);
        toe.rotation.y = footYaw;
        statueGroup.add(toe);

        const greave = markNamedPart(makeMesh(`titan_greave_${tag}`, greaveGeo, matArmor));
        greave.position.set(lx, daisTopY + bootH + greaveH * 0.5 - 0.28 * S, 0.04 * S);
        greave.rotation.y = footYaw * 0.5;
        statueGroup.add(greave);

        const knee = makeMesh(`titan_knee_guard_${tag}`, kneeGeo, matTrim);
        knee.position.set(lx, daisTopY + bootH + greaveH - 0.20 * H, 0.78 * S);
        statueGroup.add(knee);

        const thigh = makeMesh(`titan_thigh_${tag}`, thighGeo, matArmor);
        thigh.position.set(lx * 0.90, daisTopY + bootH + greaveH + thighH * 0.5 - 0.42 * S, -0.02 * S);
        statueGroup.add(thigh);
    }
    bootGeo.dispose(); toeGeo.dispose(); greaveGeo.dispose(); kneeGeo.dispose(); thighGeo.dispose();

    const hipY = daisTopY + L.legH - 0.24 * S;
    const pelvis = markNamedPart(makeMesh('titan_pelvis_block', makeRoundedBox(3.85 * S, L.pelvisH, 2.35 * S, 0.24 * S, 2, 2.5, 0.94), matDark));
    pelvis.position.set(0, hipY + L.pelvisH * 0.5, 0);
    statueGroup.add(pelvis);

    const belt = markNamedPart(makeMesh('titan_waist_belt', makeRoundedBox(4.15 * S, 0.88 * H, 2.58 * S, 0.16 * S, 2, 2.5), matTrim));
    belt.position.set(0, hipY + L.pelvisH - 0.12 * H, 0);
    statueGroup.add(belt);

    const buckle = makeMesh('titan_belt_buckle', makeRoundedBox(1.18 * S, 1.05 * H, 0.42 * S, 0.10 * S, 2, 2.4), matArmor);
    buckle.position.set(0, hipY + L.pelvisH - 0.10 * H, 1.26 * S);
    statueGroup.add(buckle);

    const tabard = makeMesh('titan_front_tabard', makeSubdividedSheet(1.75 * S, 4.35 * H, 0.24 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.08, curveZ: 0.28 * S, pleatAmp: 0.06 * S, pleatCount: 2, centered: false
    }), matCape);
    tabard.position.set(0, hipY + L.pelvisH - 0.32 * H, 1.22 * S);
    statueGroup.add(tabard);

    const torsoY0 = hipY + L.pelvisH - 0.18 * H;
    const cuirass = markNamedPart(makeMesh('titan_cuirass_torso', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.34 * S, 2, 2.5, 1.22)), matArmor));
    cuirass.position.set(0, torsoY0 + L.torsoH * 0.5, 0);
    statueGroup.add(cuirass);

    const chestPlate = makeMesh('titan_breastplate_relief', bakeConvexEdgeHighlight(makeRoundedBox(3.55 * S, 3.15 * H, 0.86 * S, 0.18 * S, 2, 2.4, 1.12)), matTrim);
    chestPlate.position.set(0, torsoY0 + L.torsoH * 0.62, L.torsoD * 0.44);
    statueGroup.add(chestPlate);

    const matCrest = makeCanvasDecal('mat_titan_chest_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.5);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.moveTo(-12, -36);
            ctx2d.lineTo(0, -w * 0.36);
            ctx2d.lineTo(12, -36);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45 });
    mountSurfaceDecal('titan_chest_emblem', chestPlate, matCrest, [1.52 * S, 1.52 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.020 * S, parent: statueGroup
    });

    const gorget = makeMesh('titan_neck_gorget', makeRoundedBox(2.95 * S, 0.92 * H, 2.35 * S, 0.22 * S, 2, 2.5, 0.88), matTrim);
    gorget.position.set(0, torsoY0 + L.torsoH - 0.14 * H, 0);
    statueGroup.add(gorget);

    const capeH = (torsoY0 + L.torsoH - 0.45 * H) - (daisTopY + 0.35 * S);
    const dorsalCape = markNamedPart(makeMesh('titan_dorsal_cape', makeSubdividedSheet(4.35 * S, capeH, 0.26 * S, {
        segX: 10, segY: 12, topWidthRatio: 0.72, bottomWidthRatio: 1.18, curveZ: -0.78 * S, slopeZ: -1.15 * S, wrapCurvX: 0.35, pleatAmp: 0.14 * S, pleatCount: 4, centered: false
    }), matCape));
    dorsalCape.position.set(0, torsoY0 + L.torsoH - 0.45 * H, -L.torsoD * 0.52);
    statueGroup.add(dorsalCape);

    const shoulderY = torsoY0 + L.torsoH - 0.65 * H;
    const shoulderX = L.torsoW * 0.58;
    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.35 * S, 1.85 * H, 2.48 * S, 0.34 * S, 2, 2.45, 0.82));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pld = markNamedPart(makeMesh(`titan_pauldron_${tag}`, pauldronGeo, matArmor));
        pld.position.set(sx * (shoulderX + 0.22 * S), shoulderY + 0.24 * H, 0);
        pld.rotation.z = -sx * 0.22;
        statueGroup.add(pld);

        const trimBand = makeMesh(`titan_pauldron_trim_${tag}`, makeRoundedBox(2.48 * S, 0.36 * H, 2.56 * S, 0.08 * S, 1, 2.5), matTrim);
        trimBand.position.set(sx * (shoulderX + 0.36 * S), shoulderY - 0.52 * H, 0);
        trimBand.rotation.z = -sx * 0.22;
        statueGroup.add(trimBand);
    }
    pauldronGeo.dispose();

    const heroFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.95 * S, 0.25 * H], [1.25 * S, 1.65 * H], [0.42 * S, 1.95 * H], [-0.12 * S, 0.65 * H]
    ], 0.28 * S, 0.06 * S, { axis: 'z', bevelSegments: 2 }));
    const leftShoulderCrest = markNamedPart(makeMesh('titan_left_shoulder_crest', heroFinGeo, matTrim));
    leftShoulderCrest.position.set(shoulderX + 0.45 * S, shoulderY + 0.88 * H, 0);
    statueGroup.add(leftShoulderCrest);
    heroFinGeo.dispose();

    const rShoulderPos = [-shoulderX - 0.15 * S, shoulderY - 0.55 * H, 0.05 * S];
    const rElbowPos = [-shoulderX - 0.72 * S, shoulderY - 3.35 * H, 0.95 * S];
    const rHandPos = [-1.95 * S, daisTopY + 7.25 * H, 2.28 * S];

    const rUpperArm = makeStrutBetween('titan_upper_arm_r', rShoulderPos, rElbowPos, [0.74 * S, 0.66 * S], matArmor, { embed: 0.22 * S, radialSeg: 10, parent: statueGroup });
    const rElbowGuard = makeMesh('titan_elbow_guard_r', makeRoundedBox(1.12 * S, 1.05 * H, 1.12 * S, 0.22 * S, 2, 2.4), matTrim);
    rElbowGuard.position.set(rElbowPos[0], rElbowPos[1], rElbowPos[2]);
    statueGroup.add(rElbowGuard);
    const rForearm = makeStrutBetween('titan_forearm_r', rElbowPos, rHandPos, [0.68 * S, 0.60 * S], matArmor, { embed: 0.22 * S, radialSeg: 10, parent: statueGroup });
    const rGauntlet = markNamedPart(makeMesh('titan_gauntlet_r', makeRoundedBox(1.22 * S, 1.18 * H, 1.28 * S, 0.22 * S, 2, 2.4), matTrim));
    rGauntlet.position.set(rHandPos[0], rHandPos[1], rHandPos[2]);
    statueGroup.add(rGauntlet);

    const swordX = rHandPos[0];
    const swordZ = rHandPos[2];
    const swordBladeH = (rHandPos[1] - 1.35 * H) - (daisTopY - 0.22 * S);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(swordBladeH, 0.98 * S, 1.26 * S, 0.34 * S, 0.16));
    const swordBlade = markNamedPart(makeMesh('titan_greatsword_blade', bladeGeo, matArmor));
    swordBlade.position.set(swordX, daisTopY - 0.22 * S + swordBladeH, swordZ);
    swordBlade.rotation.z = Math.PI;
    statueGroup.add(swordBlade);
    bladeGeo.dispose();

    const swordFuller = makeMesh('titan_greatsword_fuller', makeRoundedBox(0.24 * S, swordBladeH * 0.72, 0.42 * S, 0.05 * S, 1, 2.4), matGlow, false);
    swordFuller.position.set(swordX, daisTopY + swordBladeH * 0.56, swordZ);
    statueGroup.add(swordFuller);

    const crossguard = markNamedPart(makeMesh('titan_greatsword_guard', bakeConvexEdgeHighlight(makeRoundedBox(3.15 * S, 0.58 * H, 0.78 * S, 0.12 * S, 2, 2.4)), matTrim));
    crossguard.position.set(swordX, rHandPos[1] - 1.32 * H, swordZ);
    statueGroup.add(crossguard);

    const swordGrip = makeMesh('titan_greatsword_grip', makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, 2.25 * H], [0, 2.25 * H]
    ], 10), matDark);
    swordGrip.position.set(swordX, rHandPos[1] - 1.05 * H, swordZ);
    statueGroup.add(swordGrip);

    const swordPommel = makeMesh('titan_greatsword_pommel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.56 * S, 0))), matTrim);
    swordPommel.position.set(swordX, rHandPos[1] + 1.35 * H, swordZ);
    statueGroup.add(swordPommel);

    const lShoulderPos = [shoulderX + 0.15 * S, shoulderY - 0.55 * H, 0.05 * S];
    const lElbowPos = [shoulderX + 0.88 * S, shoulderY - 3.05 * H, 0.65 * S];
    const lHandPos = [shoulderX + 0.65 * S, shoulderY - 2.35 * H, 2.35 * S];

    const lUpperArm = makeStrutBetween('titan_upper_arm_l', lShoulderPos, lElbowPos, [0.74 * S, 0.66 * S], matArmor, { embed: 0.22 * S, radialSeg: 10, parent: statueGroup });
    const lElbowGuard = makeMesh('titan_elbow_guard_l', makeRoundedBox(1.12 * S, 1.05 * H, 1.12 * S, 0.22 * S, 2, 2.4), matTrim);
    lElbowGuard.position.set(lElbowPos[0], lElbowPos[1], lElbowPos[2]);
    statueGroup.add(lElbowGuard);
    const lForearm = makeStrutBetween('titan_forearm_l', lElbowPos, lHandPos, [0.68 * S, 0.60 * S], matArmor, { embed: 0.22 * S, radialSeg: 10, parent: statueGroup });
    const lGauntlet = markNamedPart(makeMesh('titan_gauntlet_l', makeRoundedBox(1.22 * S, 1.18 * H, 1.28 * S, 0.22 * S, 2, 2.4), matTrim));
    lGauntlet.position.set(lHandPos[0], lHandPos[1], lHandPos[2]);
    statueGroup.add(lGauntlet);

    const shieldCenter = [lHandPos[0] + 0.32 * S, lHandPos[1] - 0.65 * H, lHandPos[2] + 0.72 * S];
    const shieldPts = [
        [0, -3.55 * H], [1.55 * S, -1.65 * H], [1.75 * S, 2.45 * H],
        [0.95 * S, 3.05 * H], [-0.95 * S, 3.05 * H], [-1.75 * S, 2.45 * H], [-1.55 * S, -1.65 * H]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.46 * S, 0.10 * S, { axis: 'z', bevelSegments: 2 }));
    const aegisShield = markNamedPart(makeMesh('titan_aegis_shield', shieldGeo, matArmor));
    aegisShield.position.set(shieldCenter[0], shieldCenter[1], shieldCenter[2]);
    aegisShield.rotation.y = 0.24;
    statueGroup.add(aegisShield);
    shieldGeo.dispose();

    const shieldBoss = makeMesh('titan_shield_boss', bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, 2.25 * H, 0.34 * S, 0.14 * S, 2, 2.4)), matTrim);
    shieldBoss.position.set(shieldCenter[0] + 0.08 * S, shieldCenter[1] + 0.20 * H, shieldCenter[2] + 0.28 * S);
    shieldBoss.rotation.y = 0.24;
    statueGroup.add(shieldBoss);

    makeStrutBetween('titan_shield_grip_brace', lHandPos, [shieldCenter[0] - 0.04 * S, shieldCenter[1] + 0.45 * H, shieldCenter[2]], 0.28 * S, matDark, { embed: 0.12 * S, radialSeg: 8, parent: statueGroup });

    const neckY = torsoY0 + L.torsoH + 0.18 * H;
    const neck = makeMesh('titan_neck_column', makeLatheProfile([
        [0, 0], [1.05 * S, 0], [0.92 * S, 1.05 * H], [0, 1.05 * H]
    ], 12), matDark);
    neck.position.set(0, neckY - 0.25 * H, 0);
    statueGroup.add(neck);

    const headCenterY = neckY + 0.52 * H + L.headH * 0.5;
    const helm = markNamedPart(makeMesh('titan_greathelm', bakeConvexEdgeHighlight(makeRoundedBox(2.25 * S, L.headH, 2.45 * S, 0.48 * S, 2, 2.45, 0.90)), matArmor));
    helm.position.set(0, headCenterY, 0.06 * S);
    statueGroup.add(helm);

    const visorSlit = markNamedPart(makeMesh('titan_visor_glow', makeRoundedBox(1.62 * S, 0.34 * H, 0.32 * S, 0.08 * S, 1, 2.4), matGlow, false));
    visorSlit.position.set(0, headCenterY + 0.12 * H, 1.18 * S);
    statueGroup.add(visorSlit);

    const cheekGeo = makeRoundedBox(0.46 * S, 1.45 * H, 0.96 * S, 0.10 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`titan_helm_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * 0.98 * S, headCenterY - 0.38 * H, 0.72 * S);
        statueGroup.add(cheek);
    }
    cheekGeo.dispose();

    const helmTopY = headCenterY + L.headH * 0.5;
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-1.35 * S, -0.15 * H], [1.05 * S, -0.15 * H], [1.28 * S, L.crestH * 0.85],
        [0.15 * S, L.crestH], [-1.55 * S, L.crestH * 0.72]
    ], 0.36 * S, 0.07 * S, { axis: 'x', bevelSegments: 2 }));
    const helmCrest = markNamedPart(makeMesh('titan_helm_crest', crestGeo, matTrim));
    helmCrest.position.set(0, helmTopY - 0.16 * H, -0.04 * S);
    statueGroup.add(helmCrest);
    crestGeo.dispose();

    const spireApexY = helmTopY + L.crestH;
    const apexBeacon = makeMesh('titan_apex_beacon', new THREE.SphereGeometry(0.36 * S, 10, 8), matGlow, false);
    apexBeacon.position.set(0, spireApexY + 0.20 * S, 0.10 * S);
    statueGroup.add(apexBeacon);

    let roofTopY = spireApexY + 0.56 * S;
    if (L.hasRadiantHalo) {
        const haloCenterY = headCenterY + 0.45 * H;
        const haloZ = -1.25 * S;
        const ringPts = [];
        const segCount = 24;
        for (let i = 0; i < segCount; i++) {
            const ang = (i / segCount) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * L.rHalo, haloCenterY + Math.sin(ang) * L.rHalo, haloZ]);
        }
        const haloGeo = makeTaperedTube(ringPts, 0.24 * S, 36, 10, { closed: true, profile: 'rect', aspect: 1.35 });
        const haloRing = markNamedPart(makeMesh('titan_radiant_halo', haloGeo, matTrim));
        statueGroup.add(haloRing);
        haloGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`titan_halo_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 1.15 * S, torsoY0 + L.torsoH - 0.55 * H, -0.85 * S], [sx * (L.rHalo * 0.62), haloCenterY - L.rHalo * 0.74, haloZ], 0.24 * S, matDark, { embed: 0.16 * S, radialSeg: 8, parent: statueGroup });
        }

        const rayGeo = makeRoundedBox(0.24 * S, 1.45 * S, 0.18 * S, 0.05 * S, 1, 2.4, 0.45);
        for (let ri = 0; ri < 7; ri++) {
            const ang = -Math.PI * 0.38 + (ri / 6) * Math.PI * 0.76;
            const ray = makeMesh(`titan_halo_ray_${ri + 1}`, rayGeo, ri % 2 === 0 ? matTrim : matGlow, ri % 2 === 0);
            ray.position.set(Math.sin(ang) * (L.rHalo + 0.68 * S), haloCenterY + Math.cos(ang) * (L.rHalo + 0.68 * S), haloZ);
            ray.rotation.z = -ang;
            statueGroup.add(ray);
        }
        rayGeo.dispose();
        roofTopY = Math.max(roofTopY, haloCenterY + L.rHalo + 1.42 * S);
    }

    if (L.hasFloodlights) {
        const pedGeo = makeRoundedBox(0.72 * S, 1.05 * S, 0.72 * S, 0.09 * S, 1, 2.5, 0.88);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.56 * S, 0.36 * S], [0.46 * S, 0.42 * S], [0, 0.30 * S]
        ], 10);
        const flameGeo = new THREE.SphereGeometry(0.28 * S, 8, 6);
        for (const [fx, fz] of [[-0.82, 0.82], [0.82, 0.82], [-0.82, -0.82], [0.82, -0.82]]) {
            const ped = makeMesh(`titan_brazier_ped_${fx}_${fz}`, pedGeo, matDark);
            placeOnPlinth(ped, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            plinthGroup.add(ped);
            const bowl = makeMesh(`titan_brazier_bowl_${fx}_${fz}`, bowlGeo, matTrim);
            bowl.position.set(ped.position.x, ped.position.y + 0.48 * S, ped.position.z);
            plinthGroup.add(bowl);
            const flame = makeMesh(`titan_brazier_flame_${fx}_${fz}`, flameGeo, matGlow, false);
            flame.position.set(ped.position.x, ped.position.y + 0.88 * S, ped.position.z);
            plinthGroup.add(flame);
        }
        pedGeo.dispose(); bowlGeo.dispose(); flameGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, plinthY0 + L.plinthH, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_titan_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(statueGroup, { name: 'col_titan_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}