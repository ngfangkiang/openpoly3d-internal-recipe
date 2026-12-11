// Asset: tribal_totem_pole | Pack: nature | OpenPoly3D V1.0 Recipe
// Stacked carved cedar spirit totem (Bear, Owl, Thunderbird) on a stepped stone ritual plinth with painted motifs and night-glow eyes.

export const meta = {
    id: 'tribal_totem_pole',
    name: 'Tribal Totem Pole',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_glow', 'equippable_sockets'],
    sceneTags: ['totem', 'tribal', 'pole', 'carved', 'wood', 'monument', 'shrine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_turquoise', options: ['cedar_turquoise', 'crimson_obsidian', 'sun_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        totemTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasThunderbirdWings: { type: 'boolean', group: 'structure', default: true },
        poleHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.2, step: 0.4 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Spirit Totem', values: { colorway: 'cedar_turquoise', accentColor: '', totemTiers: 3, hasThunderbirdWings: true, poleHeight: 3.4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Waymarker', values: { colorway: 'sun_ochre', accentColor: '', totemTiers: 2, hasThunderbirdWings: false, poleHeight: 2.6, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Chief Totem', values: { colorway: 'crimson_obsidian', accentColor: '', totemTiers: 3, hasThunderbirdWings: true, poleHeight: 4.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Spirit Glow', values: { colorway: 'cedar_turquoise', accentColor: '#00E5FF', totemTiers: 3, hasThunderbirdWings: true, poleHeight: 3.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winged Twin-Mask', values: { colorway: 'crimson_obsidian', accentColor: '#FF9E2C', totemTiers: 2, hasThunderbirdWings: true, poleHeight: 3.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tribal_campfire_pit', 'carved_tiki_torch', 'stone_ritual_altar', 'woven_tribal_hut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeFeatherGeo, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_turquoise', 'crimson_obsidian', 'sun_ochre'], 'cedar_turquoise');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const totemTiers = clampInt(options.totemTiers, 2, 3, 3);
    const hasThunderbirdWings = options.hasThunderbirdWings !== undefined ? Boolean(options.hasThunderbirdWings) : true;
    const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, totemTiers, hasThunderbirdWings, poleHeight, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_turquoise: { wood: '#9C6B3F', darkWood: '#5E3B20', paintA: '#2A9D8F', paintB: '#C93B4B', bone: '#F2E7D3', stone: '#7A828E', glow: '#00E5FF' },
        crimson_obsidian: { wood: '#7D4E32', darkWood: '#3D271C', paintA: '#B8323C', paintB: '#2E3845', bone: '#EDE0C8', stone: '#68707A', glow: '#FF9E2C' },
        sun_ochre: { wood: '#A87643', darkWood: '#6A4423', paintA: '#D98B2B', paintB: '#2F6FD6', bone: '#F5ECDA', stone: '#847E74', glow: '#FFD147' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_turquoise;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH1 = 0.22 * S;
    const plinthH2 = 0.16 * S;
    const plinthTopY = plinthH1 + plinthH2;
    const trunkH = poleHeight * S;
    const poleBaseY = plinthTopY - 0.04 * S;
    const poleTopY = poleBaseY + trunkH;

    const L = strictLayout({
        S,
        totemTiers,
        plinthH1,
        plinthH2,
        plinthTopY,
        rPlinthBot: 1.12 * S,
        rPlinthTop: 0.86 * S,
        poleBaseY,
        trunkH,
        poleTopY,
        rTrunkBase: 0.44 * S,
        rTrunkMid: 0.34 * S,
        rTrunkTop: 0.31 * S,
        rRope: 0.036 * S,
        rEye: 0.062 * S,
        wingSpan: 1.18 * S
    });

    const matWood = makeMat('mat_totem_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matDarkWood = makeMat('mat_totem_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matPaintA = makeMat('mat_totem_paint_a', 'primary_surface', { color: pal.paintA, roughness: 0.46, metalness: 0.04 });
    const matPaintB = makeMat('mat_totem_paint_b', 'secondary_trim', { color: pal.paintB, roughness: 0.48, metalness: 0.04 });
    const matBone = makeMat('mat_totem_bone', 'cloth_accent', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matMoss = makeMat('mat_totem_moss', 'primary_surface', { color: '#4E9A44', roughness: 0.86, metalness: 0.02 });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_turquoise;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_dark_wood) matByName.mat_totem_dark_wood.color.set(p.darkWood);
        if (matByName.mat_totem_paint_a) matByName.mat_totem_paint_a.color.set(p.paintA);
        if (matByName.mat_totem_paint_b) matByName.mat_totem_paint_b.color.set(p.paintB);
        if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.24);
            setNightEmissive(matByName.mat_totem_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Stone Ritual Plinth ----
    const plinthLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 0.98, L.plinthH1 * 0.85],
        [L.rPlinthBot * 0.92, L.plinthH1],
        [0, L.plinthH1]
    ], 10));
    const plinthLower = markNamedPart(makeMesh('totem_plinth_base', plinthLowerGeo, matStone));
    animGroup.add(plinthLower);

    const plinthUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH1 - 0.015 * S],
        [L.rPlinthTop * 1.04, L.plinthH1 - 0.015 * S],
        [L.rPlinthTop, L.plinthTopY * 0.96],
        [L.rPlinthTop * 0.94, L.plinthTopY],
        [0, L.plinthTopY]
    ], 10));
    const plinthUpper = markNamedPart(makeMesh('totem_plinth_upper', plinthUpperGeo, matStone));
    animGroup.add(plinthUpper);

    // ---- 2. Sculpted Cedar Totem Trunk (Watertight Lathe with Tier Waists) ----
    const trunkProfile = [[0, 0], [L.rTrunkBase * 1.24, 0], [L.rTrunkBase * 1.12, 0.06 * L.trunkH], [L.rTrunkBase * 0.96, 0.14 * L.trunkH]];
    if (totemTiers === 3) {
        trunkProfile.push(
            [L.rTrunkMid * 1.06, 0.28 * L.trunkH],
            [L.rTrunkMid * 0.92, 0.36 * L.trunkH],
            [L.rTrunkMid * 1.05, 0.50 * L.trunkH],
            [L.rTrunkMid * 0.90, 0.63 * L.trunkH],
            [L.rTrunkTop * 1.08, 0.78 * L.trunkH],
            [L.rTrunkTop * 0.96, 0.94 * L.trunkH],
            [L.rTrunkTop * 0.86, L.trunkH],
            [0, L.trunkH]
        );
    } else {
        trunkProfile.push(
            [L.rTrunkMid * 1.08, 0.34 * L.trunkH],
            [L.rTrunkMid * 0.91, 0.49 * L.trunkH],
            [L.rTrunkTop * 1.09, 0.70 * L.trunkH],
            [L.rTrunkTop * 0.96, 0.93 * L.trunkH],
            [L.rTrunkTop * 0.86, L.trunkH],
            [0, L.trunkH]
        );
    }
    const trunkMesh = markNamedPart(makeMesh('totem_cedar_trunk', makeLatheProfile(trunkProfile, 16), matWood));
    trunkMesh.position.set(0, L.poleBaseY, 0);
    animGroup.add(trunkMesh);

    const evalTrunkR = (fracY) => {
        const t = Math.max(0, Math.min(1, fracY));
        return L.rTrunkBase * (1 - t) + L.rTrunkTop * t;
    };

    // Carved Collar Rope Rings & Back Spine Ridge (4-view detail)
    const ropeFracs = totemTiers === 3 ? [0.08, 0.36, 0.63, 0.92] : [0.08, 0.49, 0.91];
    for (const [ri, rf] of ropeFracs.entries()) {
        const ry = L.poleBaseY + rf * L.trunkH;
        const rr = evalTrunkR(rf) * 0.97 + L.rRope * 0.45;
        const ringPts = [];
        for (let k = 0; k < 14; k++) {
            const ang = (k / 14) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * rr, ry, Math.sin(ang) * rr]);
        }
        const ropeMesh = makeMesh(`totem_rope_ring_${ri + 1}`, makeTaperedTube(ringPts, L.rRope, 18, 8, { closed: true }), ri % 2 === 0 ? matDarkWood : matBone);
        animGroup.add(ropeMesh);
    }

    const backSpine = markNamedPart(makeMesh('totem_back_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.trunkH * 0.82, 0.14 * S, 0.03 * S, 2, 2.4, 0.88)), matDarkWood));
    backSpine.position.set(0, L.poleBaseY + L.trunkH * 0.48, -(L.rTrunkMid * 0.92));
    animGroup.add(backSpine);

    // ---- 3. Tier 1 (Base): Bear Guardian Mask ----
    const bearY = L.poleBaseY + (totemTiers === 3 ? 0.22 : 0.29) * L.trunkH;
    const bearR = evalTrunkR(totemTiers === 3 ? 0.22 : 0.29);

    const bearBrowPts = [
        [-0.28 * S, bearY + 0.10 * S, bearR * 0.72],
        [-0.14 * S, bearY + 0.18 * S, bearR + 0.08 * S],
        [0, bearY + 0.14 * S, bearR + 0.11 * S],
        [0.14 * S, bearY + 0.18 * S, bearR + 0.08 * S],
        [0.28 * S, bearY + 0.10 * S, bearR * 0.72]
    ];
    animGroup.add(markNamedPart(makeMesh('bear_brow_ridge', makeTaperedTube(bearBrowPts, [0.035 * S, 0.055 * S, 0.062 * S, 0.055 * S, 0.035 * S], 14, 8), matPaintA)));

    const bearMuzzle = markNamedPart(makeMesh('bear_muzzle', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.26 * S, 0.26 * S, 0.06 * S, 2, 2.3)), matDarkWood));
    bearMuzzle.position.set(0, bearY - 0.05 * S, bearR + 0.05 * S);
    animGroup.add(bearMuzzle);

    const bearNose = makeMesh('bear_nose', makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.9 }), matPaintB);
    bearNose.position.set(0, bearY + 0.02 * S, bearR + 0.18 * S);
    animGroup.add(bearNose);

    const bearMouth = makeMesh('bear_mouth_frame', makeRoundedBox(0.30 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5), matPaintB);
    bearMouth.position.set(0, bearY - 0.11 * S, bearR + 0.15 * S);
    animGroup.add(bearMouth);

    const toothGeo = makeRoundedBox(0.042 * S, 0.065 * S, 0.042 * S, 0.01 * S, 1, 2.4);
    for (const [ti, tx] of [-0.095 * S, -0.032 * S, 0.032 * S, 0.095 * S].entries()) {
        const tooth = makeMesh(`bear_tooth_${ti + 1}`, toothGeo, matBone);
        tooth.position.set(tx, bearY - 0.11 * S, bearR + 0.185 * S);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const eyeRingGeo = makeLatheProfile([[0, 0], [L.rEye * 1.35, 0], [L.rEye * 1.25, 0.04 * S], [0, 0.04 * S]], 12);
    const eyeCoreGeo = makeSmoothBlob(L.rEye * 0.78, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.65 });
    const earGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.10 * S, 0.045 * S, 2, 2.3);
    const pawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.22 * S, 0.04 * S, 2, 2.35));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ring = makeMesh(`bear_eye_ring_${tag}`, eyeRingGeo, matBone);
        ring.position.set(sgn * 0.13 * S, bearY + 0.085 * S, bearR + 0.015 * S);
        ring.rotation.set(Math.PI * 0.5, 0, -sgn * 0.24);
        const core = makeMesh(`bear_eye_glow_${tag}`, eyeCoreGeo, matGlow, false);
        core.position.set(sgn * 0.135 * S, bearY + 0.085 * S, bearR + 0.055 * S);
        core.rotation.y = sgn * 0.24;

        const ear = makeMesh(`bear_ear_${tag}`, earGeo, matDarkWood);
        ear.position.set(sgn * (bearR * 0.78), bearY + 0.23 * S, bearR * 0.25);
        ear.rotation.z = -sgn * 0.35;

        const paw = makeMesh(`bear_paw_${tag}`, pawGeo, matPaintA);
        paw.position.set(sgn * (bearR * 0.82), bearY - 0.23 * S, bearR * 0.58);
        paw.rotation.y = sgn * 0.45;
        animGroup.add(ring, core, ear, paw);
    }

    // ---- 4. Tier 2 (Middle, Optional): Owl / Raven Spirit Mask ----
    if (totemTiers >= 3) {
        const owlY = L.poleBaseY + 0.50 * L.trunkH;
        const owlR = evalTrunkR(0.50);

        const owlDisc = markNamedPart(makeMesh('owl_face_disc', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.42 * S, 0.22 * S, 0.09 * S, 2, 2.25)), matPaintB));
        owlDisc.position.set(0, owlY + 0.02 * S, owlR * 0.72);
        animGroup.add(owlDisc);

        const owlBeakPts = [
            [-0.04 * S, 0.09 * S],
            [0.16 * S, 0.04 * S],
            [0.24 * S, -0.07 * S],
            [0.12 * S, -0.10 * S],
            [-0.04 * S, -0.05 * S]
        ];
        const owlBeak = markNamedPart(makeMesh('owl_carved_beak', makeBeveledExtrude(owlBeakPts, 0.13 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S }), matBone));
        owlBeak.position.set(0, owlY - 0.02 * S, owlR + 0.04 * S);
        animGroup.add(owlBeak);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ring = makeMesh(`owl_eye_ring_${tag}`, eyeRingGeo, matPaintA);
            ring.position.set(sgn * 0.14 * S, owlY + 0.06 * S, owlR + 0.02 * S);
            ring.rotation.set(Math.PI * 0.5, 0, -sgn * 0.22);
            const core = makeMesh(`owl_eye_glow_${tag}`, eyeCoreGeo, matGlow, false);
            core.position.set(sgn * 0.145 * S, owlY + 0.06 * S, owlR + 0.062 * S);
            core.rotation.y = sgn * 0.22;

            const browPts = [
                [sgn * 0.04 * S, owlY + 0.12 * S, owlR + 0.08 * S],
                [sgn * 0.18 * S, owlY + 0.20 * S, owlR + 0.05 * S],
                [sgn * 0.30 * S, owlY + 0.25 * S, owlR * 0.68]
            ];
            const brow = makeMesh(`owl_ear_tuft_${tag}`, makeTaperedTube(browPts, [0.03 * S, 0.048 * S, 0.022 * S], 10, 7), matDarkWood);
            animGroup.add(ring, core, brow);
        }
    }

    // ---- 5. Tier 3 (Top): Thunderbird Chief Mask & Headdress ----
    const birdY = L.poleBaseY + (totemTiers === 3 ? 0.79 : 0.72) * L.trunkH;
    const birdR = evalTrunkR(totemTiers === 3 ? 0.79 : 0.72);

    const birdCheek = markNamedPart(makeMesh('thunderbird_mask_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.24 * S, 0.08 * S, 2, 2.3)), matPaintA));
    birdCheek.position.set(0, birdY, birdR * 0.72);
    animGroup.add(birdCheek);

    const birdBeakPts = [
        [-0.05 * S, 0.12 * S],
        [0.24 * S, 0.09 * S],
        [0.36 * S, -0.04 * S],
        [0.28 * S, -0.14 * S],
        [0.16 * S, -0.08 * S],
        [-0.05 * S, -0.07 * S]
    ];
    const birdBeak = markNamedPart(makeMesh('thunderbird_hooked_beak', makeBeveledExtrude(birdBeakPts, 0.15 * S, 0.024 * S, { axis: 'x', cornerRadius: 0.018 * S }), matBone));
    birdBeak.position.set(0, birdY - 0.02 * S, birdR + 0.05 * S);
    animGroup.add(birdBeak);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ring = makeMesh(`bird_eye_ring_${tag}`, eyeRingGeo, matPaintB);
        ring.position.set(sgn * 0.14 * S, birdY + 0.08 * S, birdR + 0.025 * S);
        ring.rotation.set(Math.PI * 0.5, 0, -sgn * 0.25);
        const core = makeMesh(`bird_eye_glow_${tag}`, eyeCoreGeo, matGlow, false);
        core.position.set(sgn * 0.145 * S, birdY + 0.08 * S, birdR + 0.068 * S);
        core.rotation.y = sgn * 0.25;

        const hornPts = [
            [sgn * 0.16 * S, birdY + 0.16 * S, birdR * 0.55],
            [sgn * 0.26 * S, birdY + 0.30 * S, birdR * 0.25],
            [sgn * 0.30 * S, birdY + 0.42 * S, -birdR * 0.05]
        ];
        const horn = makeMesh(`thunderbird_horn_${tag}`, makeTaperedTube(hornPts, [0.052 * S, 0.042 * S, 0.018 * S], 10, 7), matDarkWood);
        animGroup.add(ring, core, horn);
    }

    eyeRingGeo.dispose();
    eyeCoreGeo.dispose();
    earGeo.dispose();
    pawGeo.dispose();

    // Crown Headdress Plumes (Top-Down Focal Silhouette)
    const crownCap = markNamedPart(makeMesh('totem_crown_cap', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTrunkTop * 1.12, 0],
        [L.rTrunkTop * 1.04, 0.10 * S],
        [L.rTrunkTop * 0.72, 0.16 * S],
        [0, 0.18 * S]
    ], 14)), matDarkWood));
    crownCap.position.set(0, L.poleTopY - 0.02 * S, 0);
    animGroup.add(crownCap);

    for (let pi = 0; pi < 5; pi++) {
        const ang = ((pi - 2) / 2) * 0.62;
        const len = (pi === 2 ? 0.52 : (pi === 1 || pi === 3 ? 0.44 : 0.36)) * S;
        const plumeGeo = makeFeatherGeo(len, 0.13 * S, 0.026 * S, { droop: 0.05 * S, style: 'plume_phoenix' });
        const plumeMat = pi === 2 ? matPaintB : (pi % 2 === 1 ? matPaintA : matBone);
        const plume = makeMesh(`crown_plume_${pi + 1}`, plumeGeo, plumeMat);
        plume.position.set(Math.sin(ang) * 0.12 * S, L.poleTopY + 0.09 * S, -0.04 * S);
        plume.rotation.set(-Math.PI * 0.5 - 0.14, 0, -ang);
        animGroup.add(plume);
    }

    // ---- 6. Outstretched Carved Thunderbird Wings (Structure Toggle) ----
    if (hasThunderbirdWings) {
        const wingY = birdY + 0.02 * S;
        const wingPts = [
            [0, -0.14 * S],
            [0.42 * S, -0.18 * S],
            [L.wingSpan * 0.92, 0.02 * S],
            [L.wingSpan, 0.22 * S],
            [0.52 * S, 0.20 * S],
            [0, 0.14 * S]
        ];
        const wingGeoL = makeBeveledExtrude(wingPts, 0.11 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S });
        const wingPtsR = wingPts.map(([x, y]) => [-x, y]);
        const wingGeoR = makeBeveledExtrude(wingPtsR, 0.11 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S });

        const wingL = markNamedPart(makeMesh('thunderbird_wing_l', wingGeoL, matWood));
        wingL.position.set(birdR * 0.68, wingY, -0.02 * S);
        wingL.rotation.set(0, -0.14, 0.08);
        const wingR = markNamedPart(makeMesh('thunderbird_wing_r', wingGeoR, matWood));
        wingR.position.set(-birdR * 0.68, wingY, -0.02 * S);
        wingR.rotation.set(0, 0.14, -0.08);
        animGroup.add(wingL, wingR);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            // Carved painted inlay bar on wing face
            const inlay = makeMesh(`wing_inlay_${tag}`, makeRoundedBox(L.wingSpan * 0.66, 0.10 * S, 0.135 * S, 0.02 * S, 1, 2.5), matPaintA);
            inlay.position.set(sgn * (birdR * 0.68 + L.wingSpan * 0.44), wingY + 0.08 * S, -0.02 * S - 0.06 * S);
            inlay.rotation.set(0, -sgn * 0.14, sgn * 0.12);
            animGroup.add(inlay);

            // Layered outer carved feather tips
            for (let fi = 0; fi < 3; fi++) {
                const fLen = (0.48 - fi * 0.07) * S;
                const fGeo = makeFeatherGeo(fLen, 0.11 * S, 0.024 * S, { side: tag, droop: 0.03 * S });
                const fMesh = makeMesh(`wing_feather_${tag}_${fi + 1}`, fGeo, fi === 0 ? matPaintB : (fi === 1 ? matBone : matPaintA));
                fMesh.position.set(sgn * (birdR * 0.68 + (0.62 + fi * 0.12) * L.wingSpan * 0.72), wingY + (0.14 - fi * 0.11) * S, -0.08 * S);
                fMesh.rotation.set(0, sgn * (Math.PI * 0.5 - 0.18), sgn * (0.12 - fi * 0.12));
                animGroup.add(fMesh);
            }

            // Rear structural brace strut so back_34 looks crafted and grounded
            makeStrutBetween(
                `wing_rear_brace_${tag}`,
                [sgn * (birdR * 0.65), wingY - 0.24 * S, -birdR * 0.55],
                [sgn * (birdR * 0.68 + L.wingSpan * 0.45), wingY + 0.02 * S, -0.09 * S],
                0.034 * S, matDarkWood, { parent: animGroup, embed: 0.035 * S }
            );
        }
    }

    // ---- 7. 512px Tribal Ovoid Motif Medallions (Front Base & Rear Back) ----
    const tribalDecalMat = makeCanvasDecal('mat_tribal_medallion', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.paintA;
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, w * 0.30, h * 0.22, 0, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.paintB;
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, w * 0.16, h * 0.12, 0, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.025;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * h * 0.32);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.10 });

    const frontPlaque = makeMesh('totem_front_plaque', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.05 * S], [0, 0.05 * S]], 16), matDarkWood);
    frontPlaque.position.set(0, L.poleBaseY + 0.06 * L.trunkH + 0.16 * S, L.rTrunkBase * 0.94);
    frontPlaque.rotation.x = Math.PI * 0.5;
    animGroup.add(frontPlaque);
    mountSurfaceDecal('totem_front_medallion_decal', frontPlaque, tribalDecalMat, [0.36 * S, 0.36 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: frontPlaque });

    const backPlaque = makeMesh('totem_back_plaque', makeLatheProfile([[0, 0], [0.20 * S, 0], [0.18 * S, 0.05 * S], [0, 0.05 * S]], 16), matDarkWood);
    backPlaque.position.set(0, L.poleBaseY + 0.50 * L.trunkH, -(L.rTrunkMid * 0.94 + 0.04 * S));
    backPlaque.rotation.x = -Math.PI * 0.5;
    animGroup.add(backPlaque);
    mountSurfaceDecal('totem_back_medallion_decal', backPlaque, tribalDecalMat, [0.32 * S, 0.32 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: backPlaque });

    // ---- 8. Hero Asymmetric Plinth Storytelling (Offering Bowl, Rocks, Moss & Charm Post) ----
    // Asymmetric Left-Front: Stone Offering Bowl with Glowing Spirit Crystal
    const bowlX = 0.50 * S, bowlZ = 0.46 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.20 * S, 0.12 * S], [0.18 * S, 0.17 * S],
        [0.14 * S, 0.17 * S], [0.12 * S, 0.09 * S], [0, 0.08 * S]
    ], 12);
    const offeringBowl = markNamedPart(makeMesh('ritual_offering_bowl', bowlGeo, matStone));
    offeringBowl.position.set(bowlX, L.plinthTopY - 0.015 * S, bowlZ);
    animGroup.add(offeringBowl);

    const spiritOrb = makeMesh('offering_spirit_orb', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.15 }), matGlow, false);
    spiritOrb.position.set(bowlX, L.plinthTopY + 0.13 * S, bowlZ);
    animGroup.add(spiritOrb);

    // Asymmetric Right: Tilted Ceremonial Charm Staff with Brass Ring & Hanging Feather
    const charmBase = [-0.54 * S, L.plinthTopY - 0.02 * S, 0.36 * S];
    const charmTop = [-0.66 * S, L.plinthTopY + 0.94 * S, 0.42 * S];
    makeStrutBetween('ritual_charm_staff', charmBase, charmTop, [0.032 * S, 0.022 * S], matDarkWood, { parent: animGroup, embed: 0.025 * S });

    const charmArmEnd = [-0.84 * S, L.plinthTopY + 0.88 * S, 0.46 * S];
    makeStrutBetween('ritual_charm_arm', [-0.64 * S, L.plinthTopY + 0.86 * S, 0.41 * S], charmArmEnd, 0.018 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });

    const charmRingPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        charmRingPts.push([charmArmEnd[0] + Math.cos(a) * 0.075 * S, charmArmEnd[1] - 0.10 * S + Math.sin(a) * 0.075 * S, charmArmEnd[2]]);
    }
    animGroup.add(makeMesh('ritual_charm_ring', makeTaperedTube(charmRingPts, 0.014 * S, 14, 6, { closed: true }), matBrass));

    const charmFeather = makeMesh('ritual_charm_feather', makeFeatherGeo(0.24 * S, 0.065 * S, 0.015 * S, { droop: 0.015 * S }), matBone);
    charmFeather.position.set(charmArmEnd[0], charmArmEnd[1] - 0.17 * S, charmArmEnd[2]);
    charmFeather.rotation.set(Math.PI * 0.5, 0, 0.12);
    animGroup.add(charmFeather);

    // Grounded Rocks & Moss Clumps (Strictly Clamped Inside Plinth)
    const rockSpecs = [
        [0.54 * S, -0.34 * S, 0.18 * S, 1.2, 0.72, 1.05],
        [-0.48 * S, -0.44 * S, 0.15 * S, 1.15, 0.68, 1.1],
        [-0.24 * S, 0.56 * S, 0.13 * S, 1.3, 0.62, 0.95]
    ];
    for (const [ri, [rx, rz, rRad, sx, sy, sz]] of rockSpecs.entries()) {
        const rockGeo = makeSmoothBlob(rRad, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + ri * 7 });
        const rock = makeMesh(`plinth_rock_${ri + 1}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthTopY + rRad * sy * 0.42, rz);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    const mossSpecs = [
        [0.44 * S, -0.18 * S, 0.16 * S],
        [-0.44 * S, -0.22 * S, 0.15 * S],
        [0.24 * S, 0.52 * S, 0.12 * S]
    ];
    for (const [mi, [mx, mz, mRad]] of mossSpecs.entries()) {
        const mossGeo = makeSmoothBlob(mRad, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.15, seed: 31 + mi * 5 });
        const moss = makeMesh(`plinth_moss_${mi + 1}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthTopY + mRad * 0.28, mz);
        animGroup.add(moss);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinthTop + 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.poleTopY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_totem_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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