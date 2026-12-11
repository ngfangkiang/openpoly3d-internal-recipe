// Asset: carved_totem_pole | Pack: wild_west | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'carved_totem_pole',
    name: 'Carved Totem Pole',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['totem', 'pole', 'carved', 'wood', 'monument', 'tribal', 'wild_west', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_turquoise', options: ['cedar_turquoise', 'crimson_ochre', 'weathered_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poleHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.2, max: 4.8, step: 0.4 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Thunderbird', values: { colorway: 'cedar_turquoise', accentColor: '', poleHeight: 4.0, tierCount: 3, hasWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Waymarker', values: { colorway: 'weathered_jade', accentColor: '', poleHeight: 3.2, tierCount: 2, hasWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Totem', values: { colorway: 'crimson_ochre', accentColor: '', poleHeight: 4.8, tierCount: 3, hasWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Spirit Vigil', values: { colorway: 'cedar_turquoise', accentColor: '#FF9E2C', poleHeight: 4.0, tierCount: 3, hasWings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Twin-Spirit Winged', values: { colorway: 'crimson_ochre', accentColor: '#00E5FF', poleHeight: 4.4, tierCount: 2, hasWings: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frontier_campfire_ring', 'carved_spirit_archway', 'painted_wooden_signpost', 'stone_cairn_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_turquoise', 'crimson_ochre', 'weathered_jade'], 'cedar_turquoise');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poleHeight = clamp(options.poleHeight, 3.2, 4.8, 4.0);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poleHeight, tierCount, hasWings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_turquoise: {
            wood: '#9C6B3F', woodDark: '#684324', paintPrimary: '#2D9B9E',
            paintAccent: '#D99B38', paintTrim: '#C9443A', stone: '#7C828C',
            moss: '#4F8F46', glow: '#FF9E2C'
        },
        crimson_ochre: {
            wood: '#8F5A34', woodDark: '#59331A', paintPrimary: '#B83932',
            paintAccent: '#E2B44B', paintTrim: '#2A4D69', stone: '#867A70',
            moss: '#6B8B3E', glow: '#FF8C2B'
        },
        weathered_jade: {
            wood: '#7E6A56', woodDark: '#4F4236', paintPrimary: '#3E8A6E',
            paintAccent: '#D9C8A2', paintTrim: '#A85538', stone: '#6E777A',
            moss: '#477D4E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_turquoise;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.34 * S;
    const shaftHVal = poleHeight * S - plinthHVal;
    const tierHVal = shaftHVal / tierCount;
    const L = strictLayout({
        S,
        tierCount,
        hasWings: hasWings ? 1 : 0,
        rPlinthBot: 0.94 * S,
        rPlinthTop: 0.78 * S,
        plinthH: plinthHVal,
        shaftBaseY: plinthHVal - 0.03 * S,
        shaftH: shaftHVal,
        rShaftBase: 0.36 * S,
        rShaftMid: 0.31 * S,
        rShaftTop: 0.27 * S,
        tierH: tierHVal,
        wingSpanHalf: 1.32 * S,
        wingRootY: plinthHVal + shaftHVal - tierHVal * 0.48
    });

    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_totem_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matPaintPrimary = makeMat('mat_totem_paint_primary', 'primary_surface', {
        color: pal.paintPrimary, roughness: 0.50, metalness: 0.04, microKind: 'wood'
    });
    const matPaintAccent = makeMat('mat_totem_paint_accent', 'secondary_trim', {
        color: pal.paintAccent, roughness: 0.46, metalness: 0.05
    });
    const matPaintTrim = makeMat('mat_totem_paint_trim', 'cloth_accent', {
        color: pal.paintTrim, roughness: 0.54, metalness: 0.04
    });
    const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: '#C89B46', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEyeGloss = makeMat('mat_totem_eye_gloss', 'glass_clear', {
        color: '#1E242B', roughness: 0.12, metalness: 0.16
    });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_turquoise;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
        if (matByName.mat_totem_paint_primary) matByName.mat_totem_paint_primary.color.set(p.paintPrimary);
        if (matByName.mat_totem_paint_accent) matByName.mat_totem_paint_accent.color.set(p.paintAccent);
        if (matByName.mat_totem_paint_trim) matByName.mat_totem_paint_trim.color.set(p.paintTrim);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.18);
            setNightEmissive(matByName.mat_totem_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth & Grounding Cairn
    const plinthProfile = [
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.42],
        [L.rPlinthBot - 0.04 * S, L.plinthH * 0.50],
        [L.rPlinthTop + 0.03 * S, L.plinthH * 0.52],
        [L.rPlinthTop + 0.03 * S, L.plinthH * 0.90],
        [L.rPlinthTop - 0.02 * S, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', makeLatheProfile(plinthProfile, lodSeg(14, 10)), matStone));
    animGroup.add(plinthMesh);

    const plinthTablet = markNamedPart(makeMesh('totem_plinth_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matStone));
    plinthTablet.position.set(0, L.plinthH * 0.52, L.rPlinthTop - 0.02 * S);
    animGroup.add(plinthTablet);

    const motifDecalMat = makeCanvasDecal('mat_totem_plinth_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.woodDark, primaryColor: pal.paintAccent, accentColor: pal.paintPrimary
        });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('totem_plinth_motif_decal', plinthTablet, motifDecalMat, [0.46 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rockGeo = makeFaceted(makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11 }));
    const rockAngles = [0.65, 1.38, 2.25, 3.05, 3.85, 4.95, 5.65];
    for (const [ri, ang] of rockAngles.entries()) {
        const dist = L.rPlinthTop - 0.22 * S;
        const rk = makeMesh(`totem_cairn_rock_${ri + 1}`, rockGeo, matStone);
        const rScale = 0.75 + (ri % 3) * 0.16;
        rk.scale.set(rScale, rScale * 0.85, rScale);
        rk.position.set(Math.cos(ang) * dist, L.plinthH + 0.04 * S * rScale, Math.sin(ang) * dist);
        rk.rotation.set((rand() - 0.5) * 0.12, ang + 0.5, (rand() - 0.5) * 0.12);
        animGroup.add(rk);
    }
    rockGeo.dispose();

    const mossGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15, seed: 23 });
    for (const [mi, mx, mz] of [[1, 0.44 * S, 0.36 * S], [2, -0.46 * S, -0.28 * S], [3, 0.18 * S, -0.52 * S]]) {
        const moss = makeMesh(`totem_plinth_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.03 * S, mz);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // Asymmetric Offering Bowl & Glowing Embers on Front-Left Plinth (clamped inside plinth radius)
    const bowlX = 0.42 * S;
    const bowlZ = 0.40 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.15 * S, 0.07 * S], [0.16 * S, 0.13 * S],
        [0.12 * S, 0.13 * S], [0.10 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(12, 8));
    const offeringBowl = markNamedPart(makeMesh('totem_offering_bowl', bowlGeo, matWoodDark));
    offeringBowl.position.set(bowlX, L.plinthH - 0.01 * S, bowlZ);
    animGroup.add(offeringBowl);

    const emberCore = makeMesh('totem_offering_embers', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 7 }), matGlow, false);
    emberCore.position.set(bowlX, L.plinthH + 0.08 * S, bowlZ);
    animGroup.add(emberCore);

    // 2. Main Carved Cedar Shaft + Flared Root Buttresses
    const shaftPts = [[0, 0], [L.rShaftBase * 1.16, 0], [L.rShaftBase * 1.06, L.shaftH * 0.05]];
    const shaftSteps = tierCount * 6;
    for (let i = 1; i <= shaftSteps; i++) {
        const t = i / shaftSteps;
        const y = t * L.shaftH;
        const baseR = L.rShaftBase + (L.rShaftTop - L.rShaftBase) * t;
        const tierPhase = (t * tierCount) % 1;
        const notch = Math.sin(tierPhase * Math.PI);
        const rAtY = baseR * (0.91 + 0.11 * notch);
        shaftPts.push([rAtY, y]);
    }
    shaftPts.push([L.rShaftTop * 0.86, L.shaftH + 0.04 * S], [0, L.shaftH + 0.06 * S]);
    const shaftMesh = markNamedPart(makeMesh('totem_cedar_shaft', makeLatheProfile(shaftPts, lodSeg(18, 12)), matWood));
    shaftMesh.position.set(0, L.shaftBaseY, 0);
    animGroup.add(shaftMesh);

    const rootFinGeo = makeBeveledExtrude([
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.06 * S, 0.42 * S], [0, 0.46 * S]
    ], 0.10 * S, 0.02 * S, { cornerRadius: 0.02 * S });
    for (let rf = 0; rf < 4; rf++) {
        const ang = rf * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`totem_root_buttress_${rf + 1}`, rootFinGeo, matWoodDark);
        fin.position.set(Math.cos(ang) * (L.rShaftBase * 0.82), L.shaftBaseY, Math.sin(ang) * (L.rShaftBase * 0.82));
        fin.rotation.y = -ang;
        animGroup.add(fin);
    }
    rootFinGeo.dispose();

    // Separating Carved Collar Bands + Back-Side Geometric Spine Ribs (360° polish)
    const collarGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rShaftMid * 1.12, -0.055 * S], [L.rShaftMid * 1.18, 0],
        [L.rShaftMid * 1.12, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(16, 10));
    for (let ti = 1; ti < tierCount; ti++) {
        const colY = L.shaftBaseY + ti * L.tierH;
        const colMesh = makeMesh(`totem_tier_collar_${ti}`, collarGeo, ti % 2 === 1 ? matPaintPrimary : matPaintAccent);
        colMesh.position.set(0, colY, 0);
        animGroup.add(colMesh);
    }
    collarGeo.dispose();

    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.shaftH * 0.86, 0.12 * S, 0.025 * S, 2, 2.5));
    const backSpine = markNamedPart(makeMesh('totem_back_carved_spine', backSpineGeo, matWoodDark));
    backSpine.position.set(0, L.shaftBaseY + L.shaftH * 0.48, -(L.rShaftMid * 0.88));
    animGroup.add(backSpine);

    const backNotchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5));
    for (let bn = 0; bn < tierCount * 2; bn++) {
        const t = (bn + 0.5) / (tierCount * 2);
        const by = L.shaftBaseY + L.shaftH * (0.12 + t * 0.76);
        const rHere = L.rShaftBase + (L.rShaftTop - L.rShaftBase) * t;
        const notch = makeMesh(`totem_back_chevron_${bn + 1}`, backNotchGeo, bn % 2 === 0 ? matPaintAccent : matPaintPrimary);
        notch.position.set(0, by, -(rHere * 0.96));
        animGroup.add(notch);
    }
    backNotchGeo.dispose();

    // Shared Eye Socket + Glossy Pupil Helper Values
    const eyeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.11 * S, 0.08 * S, 0.03 * S, 2, 2.4));
    const eyeBallGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.85 });
    const eyePinGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });

    // 3. Tier 1 (Bottom): Guardian Bear Spirit
    const bearY = L.shaftBaseY + L.tierH * 0.50;
    const rBear = L.rShaftBase * 0.96;

    const bearSnout = markNamedPart(makeMesh('totem_bear_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.24 * S, 0.06 * S, 2, 2.35)), matPaintAccent));
    bearSnout.position.set(0, bearY - 0.06 * S, rBear + 0.06 * S);
    animGroup.add(bearSnout);

    const bearNose = makeMesh('totem_bear_nose', makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.35, scaleY: 0.82, scaleZ: 0.9 }), matEyeGloss);
    bearNose.position.set(0, bearY - 0.01 * S, rBear + 0.17 * S);
    animGroup.add(bearNose);

    const bearMouth = makeMesh('totem_bear_mouth', makeRoundedBox(0.24 * S, 0.07 * S, 0.08 * S, 0.02 * S, 1, 2.5), matPaintTrim);
    bearMouth.position.set(0, bearY - 0.13 * S, rBear + 0.14 * S);
    animGroup.add(bearMouth);

    const bearBrow = makeMesh('totem_bear_brow', makeTaperedTube([
        [-0.26 * S, bearY + 0.17 * S, rBear - 0.04 * S],
        [-0.12 * S, bearY + 0.22 * S, rBear + 0.08 * S],
        [0, bearY + 0.18 * S, rBear + 0.10 * S],
        [0.12 * S, bearY + 0.22 * S, rBear + 0.08 * S],
        [0.26 * S, bearY + 0.17 * S, rBear - 0.04 * S]
    ], [0.042 * S, 0.056 * S, 0.050 * S, 0.056 * S, 0.042 * S], lodSeg(14, 8), lodSeg(8, 6)), matPaintPrimary);
    animGroup.add(bearBrow);

    const earGeo = makeLatheProfile([[0, -0.04 * S], [0.10 * S, -0.04 * S], [0.11 * S, 0.02 * S], [0.08 * S, 0.05 * S], [0, 0.05 * S]], lodSeg(10, 8));
    const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.14 * S, 0.045 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const es = makeMesh(`totem_bear_eye_socket_${side}`, eyeSocketGeo, matPaintPrimary);
        es.position.set(sgn * 0.13 * S, bearY + 0.09 * S, rBear + 0.02 * S);
        es.rotation.y = sgn * 0.28;
        const eb = makeMesh(`totem_bear_eye_${side}`, eyeBallGeo, matEyeGloss);
        eb.position.set(sgn * 0.14 * S, bearY + 0.09 * S, rBear + 0.06 * S);
        const ear = makeMesh(`totem_bear_ear_${side}`, earGeo, matWoodDark);
        ear.position.set(sgn * (rBear * 0.84), bearY + 0.26 * S, 0.06 * S);
        ear.rotation.set(Math.PI * 0.5, 0, -sgn * 0.32);
        const paw = makeMesh(`totem_bear_paw_${side}`, pawGeo, matWoodDark);
        paw.position.set(sgn * 0.21 * S, bearY - 0.30 * S, rBear - 0.01 * S);
        paw.rotation.y = sgn * 0.35;
        animGroup.add(es, eb, ear, paw);
    }
    earGeo.dispose(); pawGeo.dispose();

    // 4. Tier 2 (Middle, active when tierCount >= 3): Spirit Owl / Wolf Guardian
    if (tierCount >= 3) {
        const midY = L.shaftBaseY + L.tierH * 1.50;
        const rMid = L.rShaftMid * 0.98;

        const owlMask = markNamedPart(makeMesh('totem_mid_spirit_mask', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.38 * S, 0.14 * S, 0.05 * S, 2, 2.35)), matPaintPrimary));
        owlMask.position.set(0, midY + 0.02 * S, rMid - 0.01 * S);
        animGroup.add(owlMask);

        const owlBeakGeo = makeBeveledExtrude([
            [-0.08 * S, 0.08 * S], [0.08 * S, 0.08 * S], [0.05 * S, -0.06 * S], [0, -0.16 * S], [-0.05 * S, -0.06 * S]
        ], 0.18 * S, 0.02 * S, { cornerRadius: 0.02 * S });
        const owlBeak = markNamedPart(makeMesh('totem_mid_beak', owlBeakGeo, matPaintAccent));
        owlBeak.position.set(0, midY - 0.03 * S, rMid + 0.08 * S);
        owlBeak.rotation.x = 0.22;
        animGroup.add(owlBeak);
        owlBeakGeo.dispose();

        const cheekTuftGeo = makeBeveledExtrude([
            [0, -0.08 * S], [0.22 * S, -0.12 * S], [0.26 * S, 0.04 * S], [0.14 * S, 0.12 * S], [0, 0.08 * S]
        ], 0.08 * S, 0.02 * S, { cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const es = makeMesh(`totem_mid_eye_socket_${side}`, eyeSocketGeo, matPaintAccent);
            es.position.set(sgn * 0.13 * S, midY + 0.09 * S, rMid + 0.04 * S);
            es.rotation.y = sgn * 0.18;
            const eb = makeMesh(`totem_mid_eye_${side}`, eyeBallGeo, matEyeGloss);
            eb.position.set(sgn * 0.135 * S, midY + 0.09 * S, rMid + 0.08 * S);
            const ep = makeMesh(`totem_mid_eye_glow_${side}`, eyePinGeo, matGlow, false);
            ep.position.set(sgn * 0.138 * S, midY + 0.09 * S, rMid + 0.12 * S);

            const tuft = makeMesh(`totem_mid_cheek_tuft_${side}`, cheekTuftGeo, matPaintTrim);
            tuft.position.set(sgn * (rMid * 0.85), midY - 0.02 * S, 0.04 * S);
            if (sgn < 0) tuft.rotation.y = Math.PI;
            animGroup.add(es, eb, ep, tuft);
        }
        cheekTuftGeo.dispose();
    }

    // 5. Top Tier: Thunderbird Crown + Hooked Beak + Swept Horns
    const topY = L.shaftBaseY + L.tierH * (tierCount - 0.48);
    const rTop = L.rShaftTop * 0.98;

    const birdBeakPts = [
        [0, topY + 0.04 * S, rTop - 0.04 * S],
        [0, topY + 0.03 * S, rTop + 0.14 * S],
        [0, topY - 0.04 * S, rTop + 0.28 * S],
        [0, topY - 0.15 * S, rTop + 0.30 * S]
    ];
    const birdBeak = markNamedPart(makeMesh('totem_thunderbird_beak', makeTaperedTube(birdBeakPts, [0.11 * S, 0.09 * S, 0.055 * S, 0.022 * S], lodSeg(12, 8), lodSeg(10, 6)), matPaintAccent));
    animGroup.add(birdBeak);

    const crownCap = markNamedPart(makeMesh('totem_thunderbird_crown', makeLatheProfile([
        [0, 0], [rTop * 1.08, 0], [rTop * 1.14, 0.09 * S], [rTop * 0.92, 0.20 * S],
        [rTop * 0.42, 0.28 * S], [0, 0.30 * S]
    ], lodSeg(14, 10)), matPaintTrim));
    crownCap.position.set(0, L.shaftBaseY + L.shaftH - 0.04 * S, 0);
    animGroup.add(crownCap);

    const crestPlumeGeo = makeBeveledExtrude([
        [-0.06 * S, 0], [0.06 * S, 0], [0.10 * S, 0.26 * S], [0, 0.42 * S], [-0.10 * S, 0.26 * S]
    ], 0.09 * S, 0.02 * S, { cornerRadius: 0.02 * S });
    const crestCenter = markNamedPart(makeMesh('totem_crest_plume_center', crestPlumeGeo, matPaintPrimary));
    crestCenter.position.set(0, L.shaftBaseY + L.shaftH + 0.20 * S, 0);
    animGroup.add(crestCenter);
    crestPlumeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const es = makeMesh(`totem_bird_eye_socket_${side}`, eyeSocketGeo, matPaintPrimary);
        es.position.set(sgn * 0.12 * S, topY + 0.10 * S, rTop + 0.01 * S);
        es.rotation.y = sgn * 0.34;
        const eb = makeMesh(`totem_bird_eye_${side}`, eyeBallGeo, matEyeGloss);
        eb.position.set(sgn * 0.13 * S, topY + 0.10 * S, rTop + 0.05 * S);
        const ep = makeMesh(`totem_bird_eye_glow_${side}`, eyePinGeo, matGlow, false);
        ep.position.set(sgn * 0.135 * S, topY + 0.10 * S, rTop + 0.09 * S);

        const hornPts = [
            [sgn * (rTop * 0.62), L.shaftBaseY + L.shaftH + 0.12 * S, 0.02 * S],
            [sgn * (rTop * 1.12), L.shaftBaseY + L.shaftH + 0.32 * S, -0.06 * S],
            [sgn * (rTop * 1.48), L.shaftBaseY + L.shaftH + 0.48 * S, -0.14 * S]
        ];
        const horn = makeMesh(`totem_crest_horn_${side}`, makeTaperedTube(hornPts, [0.068 * S, 0.048 * S, 0.018 * S], lodSeg(10, 6), lodSeg(8, 6)), matPaintAccent);
        animGroup.add(es, eb, ep, horn);
    }
    eyeSocketGeo.dispose(); eyeBallGeo.dispose(); eyePinGeo.dispose();

    // 6. Outstretched Carved Thunderbird Wings (Structure Knob)
    if (hasWings) {
        const wingBoardGeo = makeBeveledExtrude([
            [0, -0.16 * S],
            [L.wingSpanHalf * 0.45, -0.22 * S],
            [L.wingSpanHalf * 0.92, -0.06 * S],
            [L.wingSpanHalf, 0.18 * S],
            [L.wingSpanHalf * 0.55, 0.24 * S],
            [0, 0.18 * S]
        ], 0.11 * S, 0.022 * S, { cornerRadius: 0.025 * S });

        const featherBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.14 * S, 0.09 * S, 0.025 * S, 2, 2.4));
        const wingRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingSpanHalf * 0.82, 0.08 * S, 0.06 * S, 0.018 * S, 1, 2.5));
        const rivetGeo = makeSmoothBlob(0.026 * S, { wSeg: 6, hSeg: 6, amp: 0.02 });

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const wingGroup = new THREE.Group();
            wingGroup.name = `totem_wing_${side}_group`;
            wingGroup.position.set(sgn * (rTop * 0.78), L.wingRootY, -0.04 * S);
            wingGroup.rotation.set(0, sgn > 0 ? -0.18 : Math.PI + 0.18, sgn > 0 ? 0.10 : -0.10);

            const board = markNamedPart(makeMesh(`totem_wing_spar_${side}`, wingBoardGeo, matWood));
            wingGroup.add(board);

            const frontStripe = makeMesh(`totem_wing_stripe_${side}`, wingRibGeo, matPaintPrimary);
            frontStripe.position.set(L.wingSpanHalf * 0.48, 0.07 * S, 0.055 * S);
            wingGroup.add(frontStripe);

            const backBrace = makeMesh(`totem_wing_back_brace_${side}`, wingRibGeo, matWoodDark);
            backBrace.position.set(L.wingSpanHalf * 0.46, 0.02 * S, -0.055 * S);
            wingGroup.add(backBrace);

            for (let f = 0; f < 4; f++) {
                const fx = L.wingSpanHalf * (0.28 + f * 0.21);
                const fy = -0.22 * S + f * 0.05 * S;
                const blade = makeMesh(`totem_wing_feather_${side}_${f + 1}`, featherBladeGeo, f % 2 === 0 ? matPaintAccent : matPaintTrim);
                blade.position.set(fx, fy, 0.01 * S);
                blade.rotation.z = -0.28 + f * 0.06;
                wingGroup.add(blade);
            }

            for (const rx of [0.22 * S, 0.62 * S]) {
                const rv = makeMesh(`totem_wing_rivet_${side}_${rx > 0.4 * S ? 2 : 1}`, rivetGeo, matBrass);
                rv.position.set(rx, 0.02 * S, -0.085 * S);
                wingGroup.add(rv);
            }
            animGroup.add(wingGroup);
        }
        wingBoardGeo.dispose(); featherBladeGeo.dispose(); wingRibGeo.dispose(); rivetGeo.dispose();
    }

    // 7. Hero Asymmetry: Left-Side Hanging Spirit Lantern + Right-Side Carved Feather Charm
    const bracketY = L.shaftBaseY + L.tierH * (tierCount >= 3 ? 1.88 : 1.02);
    const lanternX = L.rShaftMid + 0.36 * S;
    makeStrutBetween('totem_lantern_bracket_arm', [L.rShaftMid * 0.72, bracketY, 0.04 * S], [lanternX + 0.05 * S, bracketY + 0.06 * S, 0.04 * S], 0.028 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('totem_lantern_bracket_brace', [L.rShaftMid * 0.78, bracketY - 0.24 * S, 0.04 * S], [lanternX - 0.12 * S, bracketY + 0.02 * S, 0.04 * S], 0.022 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('totem_lantern_chain', [lanternX, bracketY + 0.05 * S, 0.04 * S], [lanternX, bracketY - 0.18 * S, 0.04 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.018 * S });

    const lanternCap = makeMesh('totem_lantern_cap', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.05 * S], [0.04 * S, 0.10 * S], [0, 0.11 * S]
    ], lodSeg(10, 8)), matBrass);
    lanternCap.position.set(lanternX, bracketY - 0.24 * S, 0.04 * S);
    const lanternCore = markNamedPart(makeMesh('totem_lantern_core', makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.092 * S, 0.09 * S], [0.075 * S, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(10, 8)), matGlow, false));
    lanternCore.position.set(lanternX, bracketY - 0.42 * S, 0.04 * S);
    const lanternBase = makeMesh('totem_lantern_base', makeLatheProfile([
        [0, 0], [0.06 * S, 0.03 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(10, 8)), matBrass);
    lanternBase.position.set(lanternX, bracketY - 0.48 * S, 0.04 * S);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // Right-Side Hanging Feather Charm (Asymmetric Counter-Accent)
    const charmY = L.shaftBaseY + L.tierH * 0.96;
    const charmX = -(L.rShaftMid + 0.05 * S);
    makeStrutBetween('totem_charm_cord', [-(L.rShaftMid * 0.86), charmY + 0.04 * S, 0.06 * S], [charmX - 0.08 * S, charmY - 0.22 * S, 0.08 * S], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
    const charmFeatherGeo = makeBeveledExtrude([
        [-0.04 * S, 0], [0.04 * S, 0], [0.06 * S, -0.18 * S], [0, -0.32 * S], [-0.06 * S, -0.18 * S]
    ], 0.035 * S, 0.01 * S, { cornerRadius: 0.012 * S });
    for (const [ci, dz, rz, cMat] of [[1, 0.05 * S, 0.16, matPaintPrimary], [2, 0.11 * S, -0.12, matPaintAccent]]) {
        const cf = makeMesh(`totem_charm_feather_${ci}`, charmFeatherGeo, cMat);
        cf.position.set(charmX - 0.08 * S, charmY - 0.20 * S, dz);
        cf.rotation.set(0, 0.4, rz);
        animGroup.add(cf);
    }
    charmFeatherGeo.dispose();

    // 8. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthTop + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.shaftBaseY + L.shaftH + 0.62 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthMesh, plinthTablet], { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, crownCap, crestCenter], { name: 'col_totem_shaft', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}