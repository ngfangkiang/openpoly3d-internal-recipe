// Asset: carved_wooden_totem | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi stacked spirit totem with tiered carved masks, swept wings, mossy plinth & hanging lantern.
// Zeroed static_diorama rig, localized day/night spirit emissives, and full 4-view carved relief detail.

export const meta = {
    id: 'carved_wooden_totem',
    name: 'Carved Wooden Totem',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_totem', 'night_runes', 'equippable_sockets'],
    sceneTags: ['totem', 'wood', 'carved', 'shrine', 'forest', 'spirit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_spirit', options: ['cedar_spirit', 'ebony_jade', 'ochre_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        totemTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.05, step: 0.2 },
        hasSideLanternAndCharms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Spirit Totem', values: { colorway: 'cedar_spirit', accentColor: '', totemTiers: 3, wingSpan: 1.65, hasSideLanternAndCharms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trail Waymarker', values: { colorway: 'cedar_spirit', accentColor: '', totemTiers: 2, wingSpan: 1.25, hasSideLanternAndCharms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Elder Totem', values: { colorway: 'ochre_crimson', accentColor: '', totemTiers: 4, wingSpan: 2.05, hasSideLanternAndCharms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Spirit Shrine', values: { colorway: 'ebony_jade', accentColor: '#00E5FF', totemTiers: 3, wingSpan: 1.85, hasSideLanternAndCharms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Narrow Guardian', values: { colorway: 'ochre_crimson', accentColor: '#FF9E2C', totemTiers: 4, wingSpan: 1.45, hasSideLanternAndCharms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ancient_stone_shrine', 'forest_spirit_lantern', 'mossy_offering_altar', 'tribal_drum_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, makeFeatherGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_spirit', 'ebony_jade', 'ochre_crimson'], 'cedar_spirit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const totemTiers = clampInt(options.totemTiers, 2, 4, 3);
    const wingSpan = clamp(options.wingSpan, 1.25, 2.05, 1.65);
    const hasSideLanternAndCharms = options.hasSideLanternAndCharms !== undefined ? Boolean(options.hasSideLanternAndCharms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, totemTiers, wingSpan, hasSideLanternAndCharms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_spirit: { wood: '#9C6B3F', woodDark: '#5E3B20', paint: '#2E7D78', paintAlt: '#C84B31', stone: '#757E8A', moss: '#4E9A42', glow: '#FF9E2C' },
        ebony_jade: { wood: '#5A4638', woodDark: '#362921', paint: '#2A8F6B', paintAlt: '#D4A24C', stone: '#68717C', moss: '#3F8652', glow: '#00E5FF' },
        ochre_crimson: { wood: '#A8743E', woodDark: '#643A1E', paint: '#B83B3B', paintAlt: '#2F6C8F', stone: '#7D7972', moss: '#619A3E', glow: '#FFB833' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_spirit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totemTiers,
        hasSideLanternAndCharms,
        rPlinth: 0.86 * S,
        plinthH: 0.22 * S,
        plinthStepH: 0.14 * S,
        rPlinthStep: 0.64 * S,
        rShaftBot: 0.34 * S,
        rShaftTop: 0.27 * S,
        tierH: 0.82 * S,
        rootCollarH: 0.24 * S,
        shaftH: (0.24 + totemTiers * 0.82 + 0.16) * S,
        wingSpan: wingSpan * S,
        rEye: 0.056 * S,
        rCharm: 0.13 * S,
        rLantern: 0.13 * S
    });

    const matWood = makeMat('mat_totem_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matPaint = makeMat('mat_totem_paint', 'secondary_trim', { color: pal.paint, roughness: 0.56, metalness: 0.04, microKind: 'wood' });
    const matPaintAlt = makeMat('mat_totem_paint_alt', 'cloth_accent', { color: pal.paintAlt, roughness: 0.58, metalness: 0.04, microKind: 'wood' });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_totem_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matBone = makeMat('mat_totem_bone', 'secondary_trim', { color: '#EFE5D2', roughness: 0.44, metalness: 0.04, microKind: 'horn_bone' });
    const matRope = makeMat('mat_totem_rope', 'cloth_accent', { color: '#BA9A6C', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', { color: '#C99A45', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_totem_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_spirit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
        if (matByName.mat_totem_paint) matByName.mat_totem_paint.color.set(p.paint);
        if (matByName.mat_totem_paint_alt) matByName.mat_totem_paint_alt.color.set(p.paintAlt);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.24);
            setNightEmissive(matByName.mat_totem_glow, g, 1.55);
        }
    });

    const backRuneMat = makeCanvasDecal('mat_totem_back_rune', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(28, 20, w - 56, h - 40);
        ctx2d.strokeStyle = pal.paint;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(46, 38, w - 92, h - 76);
        ctx2d.strokeStyle = '#EFE5D2';
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 84);
        ctx2d.lineTo(w * 0.5, h - 84);
        ctx2d.moveTo(w * 0.26, h * 0.34);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.74, h * 0.34);
        ctx2d.moveTo(w * 0.26, h * 0.66);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.74, h * 0.66);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.paintAlt;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 384, roughness: 0.62, metalness: 0.04 });

    const charmRuneMat = makeCanvasDecal('mat_totem_charm_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C99A45';
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.18, h * 0.5);
        ctx2d.lineTo(w * 0.82, h * 0.5);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.12 });

    // 1. Stepped Mossy Stone Plinth
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 1.02, L.plinthH * 0.35],
        [L.rPlinth * 0.94, L.plinthH * 0.92], [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
    ], 10)));
    const plinthBase = markNamedPart(makeMesh('totem_plinth_base', plinthBaseGeo, matStone));
    animGroup.add(plinthBase);

    const plinthTopY = L.plinthH + L.plinthStepH;
    const plinthStepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rPlinthStep, L.plinthH - 0.02 * S],
        [L.rPlinthStep * 0.96, plinthTopY - 0.02 * S], [L.rPlinthStep * 0.88, plinthTopY], [0, plinthTopY]
    ], 10)));
    const plinthStep = markNamedPart(makeMesh('totem_plinth_step', plinthStepGeo, matStone));
    animGroup.add(plinthStep);

    // Clamped moss puffs & plinth stones (strictly inside plinth radius)
    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.15 });
    for (const [mi, ang, rad, sc] of [
        [1, 0.55, 0.58 * S, 1.0],
        [2, 2.35, 0.56 * S, 0.92],
        [3, -1.25, 0.59 * S, 1.05],
        [4, -2.55, 0.54 * S, 0.85]
    ]) {
        const moss = makeMesh(`totem_plinth_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(Math.cos(ang) * rad, L.plinthH + 0.05 * S, Math.sin(ang) * rad);
        moss.rotation.y = ang + (rand() - 0.5) * 0.4;
        moss.scale.setScalar(sc);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 2. Flared Root Collar & Continuous Core Timber Shaft
    const shaftBaseY = plinthTopY - 0.02 * S;
    const shaftTopY = shaftBaseY + L.shaftH;
    const rootCollarGeo = makeLatheProfile([
        [0, shaftBaseY], [L.rShaftBot * 1.44, shaftBaseY],
        [L.rShaftBot * 1.32, shaftBaseY + L.rootCollarH * 0.45],
        [L.rShaftBot * 1.06, shaftBaseY + L.rootCollarH], [0, shaftBaseY + L.rootCollarH]
    ], 14);
    const rootCollar = markNamedPart(makeMesh('totem_root_collar', rootCollarGeo, matWoodDark));
    animGroup.add(rootCollar);

    const shaftPts = [[0, shaftBaseY], [L.rShaftBot, shaftBaseY]];
    for (let k = 0; k <= 12; k++) {
        const u = k / 12;
        const y = shaftBaseY + u * L.shaftH;
        const r = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * u + Math.sin(u * Math.PI * totemTiers * 2) * 0.014 * S;
        shaftPts.push([r, y]);
    }
    shaftPts.push([0, shaftTopY]);
    const coreShaft = markNamedPart(makeMesh('totem_core_shaft', makeLatheProfile(shaftPts, 16), matWood));
    animGroup.add(coreShaft);

    // 3. Stacked Carved Spirit Mask Tiers
    const eyeOrbGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.05, scaleY: 1.05, scaleZ: 0.72 });
    const toothGeo = makeRoundedBox(0.052 * S, 0.072 * S, 0.042 * S, 0.012 * S, 1, 2.4);
    const rivetGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.65 });

    let topTierCenterY = shaftBaseY + L.rootCollarH + L.tierH * 0.5;
    let midTierY = topTierCenterY;
    let midTierR = L.rShaftBot;

    for (let t = 0; t < totemTiers; t++) {
        const isTop = t === totemTiers - 1;
        const tierFrac = t / Math.max(1, totemTiers - 1);
        const tierCenterY = shaftBaseY + L.rootCollarH + (t + 0.5) * L.tierH;
        if (isTop) topTierCenterY = tierCenterY;
        if (t === Math.floor((totemTiers - 1) * 0.5)) {
            midTierY = tierCenterY;
            midTierR = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * tierFrac;
        }

        const rTier = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * tierFrac;
        const maskW = rTier * (isTop ? 2.12 : 2.24);
        const maskH = L.tierH * 0.84;
        const maskD = rTier * 1.96;
        const maskZ = 0.06 * S;
        const maskFrontZ = maskZ + maskD * 0.5;

        const maskMat = t % 2 === 0 ? matWood : matWoodDark;
        const trimMat = t % 2 === 0 ? matPaint : matPaintAlt;

        const maskGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskW, maskH, maskD, 0.065 * S, 2, 2.35, isTop ? 0.92 : 0.96));
        const maskMesh = markNamedPart(makeMesh(`totem_tier_${t + 1}_mask`, maskGeo, maskMat));
        maskMesh.position.set(0, tierCenterY, maskZ);
        maskMesh.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(maskMesh);

        // Carved Brow Ridge
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskW * 1.06, maskH * 0.16, 0.15 * S, 0.03 * S, 2, 2.35));
        const browMesh = makeMesh(`totem_tier_${t + 1}_brow`, browGeo, trimMat);
        browMesh.position.set(0, tierCenterY + maskH * 0.27, maskFrontZ + 0.025 * S);
        browMesh.rotation.x = 0.12;
        animGroup.add(browMesh);

        // Carved Eyes (Socket Frame + Glowing Spirit Orb)
        const eyeFrameGeo = makeRoundedBox(L.rEye * 2.55, L.rEye * 2.15, 0.065 * S, 0.022 * S, 2, 2.35);
        for (const sgn of [-1, 1]) {
            const ex = sgn * maskW * 0.24;
            const ey = tierCenterY + maskH * 0.09;
            const frame = makeMesh(`totem_tier_${t + 1}_eye_frame_${sgn > 0 ? 'l' : 'r'}`, eyeFrameGeo, matWoodDark);
            frame.position.set(ex, ey, maskFrontZ + 0.006 * S);
            frame.rotation.z = sgn * (isTop ? 0.14 : -0.08);
            const orb = makeMesh(`totem_tier_${t + 1}_eye_orb_${sgn > 0 ? 'l' : 'r'}`, eyeOrbGeo, matGlow, false);
            orb.position.set(ex, ey, maskFrontZ + 0.036 * S);
            animGroup.add(frame, orb);
        }
        eyeFrameGeo.dispose();

        // Nose or Hooked Avian Beak
        if (isTop) {
            const beakPts = [
                [-0.04 * S, 0.07 * S], [0.16 * S, 0.04 * S], [0.22 * S, -0.03 * S],
                [0.18 * S, -0.13 * S], [0.10 * S, -0.06 * S], [-0.04 * S, -0.05 * S]
            ];
            const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakPts, 0.13 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S }));
            const beakMesh = markNamedPart(makeMesh(`totem_tier_${t + 1}_beak`, beakGeo, matBone));
            beakMesh.position.set(0, tierCenterY - 0.02 * S, maskFrontZ + 0.01 * S);
            animGroup.add(beakMesh);
        } else {
            const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(maskW * 0.34, maskH * 0.24, 0.14 * S, 0.03 * S, 2, 2.35, 0.84));
            const snoutMesh = makeMesh(`totem_tier_${t + 1}_snout`, snoutGeo, t === 0 ? matWoodDark : matPaintAlt);
            snoutMesh.position.set(0, tierCenterY - maskH * 0.02, maskFrontZ + 0.035 * S);
            animGroup.add(snoutMesh);
        }

        // Recessed Carved Mouth & Bone Teeth
        const mouthW = maskW * 0.58;
        const mouthH = maskH * 0.21;
        const mouthD = 0.11 * S;
        const mouthPanel = makeMesh(
            `totem_tier_${t + 1}_mouth`,
            makeRecessedPanel(mouthW, mouthH, mouthD, 0.032 * S, 0.055 * S, 0.014 * S),
            matWoodDark
        );
        mouthPanel.position.set(0, tierCenterY - maskH * 0.24, maskFrontZ + 0.018 * S);
        animGroup.add(mouthPanel);

        for (const tx of [-mouthW * 0.24, 0, mouthW * 0.24]) {
            const tooth = makeMesh(`totem_tier_${t + 1}_tooth_${tx < 0 ? 'r' : tx > 0 ? 'l' : 'c'}`, toothGeo, matBone);
            tooth.position.set(tx, tierCenterY - maskH * 0.23, maskFrontZ + 0.042 * S);
            animGroup.add(tooth);
        }

        // Back-3/4 Carved Relief Plaque + Rune Decal
        const backPlate = makeMesh(
            `totem_tier_${t + 1}_back_relief`,
            bakeConvexEdgeHighlight(makeRoundedBox(maskW * 0.56, maskH * 0.72, 0.09 * S, 0.022 * S, 2, 2.4)),
            trimMat
        );
        backPlate.position.set(0, tierCenterY, -(rTier + 0.018 * S));
        animGroup.add(backPlate);
        mountSurfaceDecal(`totem_tier_${t + 1}_back_decal`, backPlate, backRuneMat, [maskW * 0.44, maskH * 0.58], {
            face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Side Carved Ear Planks on Lower & Middle Tiers
        if (!isTop) {
            const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, maskH * 0.56, 0.20 * S, 0.024 * S, 2, 2.4, 0.90));
            for (const sgn of [-1, 1]) {
                const ear = makeMesh(`totem_tier_${t + 1}_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, trimMat);
                ear.position.set(sgn * (maskW * 0.5 + 0.025 * S), tierCenterY + maskH * 0.04, maskZ - 0.02 * S);
                ear.rotation.z = sgn * (0.08 + (rand() - 0.5) * 0.04);
                animGroup.add(ear);
            }
            earGeo.dispose();
        }

        // Braided Rope & Brass Divider Collar Between Tiers
        if (t > 0) {
            const seamY = tierCenterY - L.tierH * 0.5;
            const rBand = rTier * 1.18;
            const ropeGeo = makeLatheProfile([
                [0, seamY - 0.042 * S], [rBand * 0.96, seamY - 0.042 * S],
                [rBand * 1.05, seamY], [rBand * 0.96, seamY + 0.042 * S], [0, seamY + 0.042 * S]
            ], 16);
            animGroup.add(makeMesh(`totem_tier_${t + 1}_rope_band`, ropeGeo, matRope));

            const brassRingGeo = makeLatheProfile([
                [0, seamY - 0.016 * S], [rBand * 1.06, seamY - 0.016 * S],
                [rBand * 1.08, seamY], [rBand * 1.06, seamY + 0.016 * S], [0, seamY + 0.016 * S]
            ], 16);
            animGroup.add(makeMesh(`totem_tier_${t + 1}_brass_ring`, brassRingGeo, matBrass));

            for (const az of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5]) {
                const rv = makeMesh(`totem_tier_${t + 1}_rivet_${Math.round(az * 10)}`, rivetGeo, matBrass);
                rv.position.set(Math.sin(az) * (rBand * 1.07), seamY, Math.cos(az) * (rBand * 1.07));
                rv.rotation.y = az;
                animGroup.add(rv);
            }
        }
    }
    eyeOrbGeo.dispose();
    toothGeo.dispose();
    rivetGeo.dispose();

    // 4. Top-Tier Swept Carved Thunderbird Wings (No negative scale: explicit mirrored profiles)
    const halfSpan = L.wingSpan * 0.5;
    const wingInnerX = L.rShaftTop * 0.88;
    const wingLen = Math.max(0.32 * S, halfSpan - wingInnerX);
    const wingBaseY = topTierCenterY + 0.02 * S;

    const buildWingProfile = (sgn) => {
        const raw = [
            [0, -0.22 * S],
            [wingLen * 0.36, -0.26 * S],
            [wingLen * 0.68, -0.14 * S],
            [wingLen * 0.86, -0.02 * S],
            [wingLen, 0.16 * S],
            [wingLen * 0.94, 0.28 * S],
            [wingLen * 0.56, 0.26 * S],
            [wingLen * 0.22, 0.22 * S],
            [0, 0.18 * S]
        ];
        return sgn > 0 ? raw : raw.map(([x, y]) => [-x, y]).reverse();
    };

    const wingMeshes = [];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const shoulder = makeMesh(
            `totem_wing_bracket_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.32 * S, 0.22 * S, 0.03 * S, 2, 2.4)),
            matWoodDark
        );
        shoulder.position.set(sgn * (L.rShaftTop + 0.03 * S), wingBaseY, -0.02 * S);
        animGroup.add(shoulder);

        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildWingProfile(sgn), 0.095 * S, 0.018 * S, { cornerRadius: 0.016 * S }));
        const wingMesh = markNamedPart(makeMesh(`totem_wing_${side}`, wingGeo, matWood));
        wingMesh.position.set(sgn * wingInnerX, wingBaseY, -0.02 * S);
        wingMesh.rotation.y = -sgn * 0.14;
        wingMesh.rotation.z = sgn * 0.08;
        animGroup.add(wingMesh);
        wingMeshes.push(wingMesh);

        // Layered front & back carved plumage trim bars
        for (const [ri, fracY, fracW, matR] of [
            [1, 0.14 * S, 0.78, matPaint],
            [2, -0.02 * S, 0.64, matPaintAlt],
            [3, -0.14 * S, 0.44, matBone]
        ]) {
            const barGeo = makeRoundedBox(wingLen * fracW, 0.072 * S, 0.125 * S, 0.016 * S, 1, 2.4);
            const bar = makeMesh(`totem_wing_feather_${side}_${ri}`, barGeo, matR);
            bar.position.set(sgn * (wingLen * fracW * 0.5 + 0.04 * S), fracY, 0);
            bar.rotation.z = sgn * 0.12;
            wingMesh.add(bar);
        }
    }

    // 5. Crown Crest, Curved Spirit Horns & Faceted Top Gem (Top-Down Hero Detail)
    const crownPts = [
        [-0.28 * S, -0.04 * S], [-0.34 * S, 0.12 * S], [-0.18 * S, 0.24 * S],
        [0, 0.34 * S], [0.18 * S, 0.24 * S], [0.34 * S, 0.12 * S], [0.28 * S, -0.04 * S]
    ];
    const crownMesh = markNamedPart(makeMesh(
        'totem_crown_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.14 * S, 0.022 * S, { cornerRadius: 0.018 * S })),
        matPaint
    ));
    crownMesh.position.set(0, shaftTopY - 0.03 * S, 0.02 * S);
    animGroup.add(crownMesh);

    for (const sgn of [-1, 1]) {
        const hornGeo = makeTaperedTube([
            [sgn * 0.16 * S, shaftTopY - 0.03 * S, 0.01 * S],
            [sgn * 0.32 * S, shaftTopY + 0.14 * S, -0.02 * S],
            [sgn * 0.36 * S, shaftTopY + 0.34 * S, -0.05 * S],
            [sgn * 0.26 * S, shaftTopY + 0.44 * S, -0.04 * S]
        ], [0.056 * S, 0.044 * S, 0.028 * S, 0.012 * S], 12, 8);
        animGroup.add(makeMesh(`totem_crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
    }

    const gemBezel = makeMesh('totem_crown_bezel', makeRoundedBox(0.16 * S, 0.16 * S, 0.10 * S, 0.03 * S, 2, 2.4), matBrass);
    gemBezel.position.set(0, shaftTopY + 0.14 * S, 0.075 * S);
    gemBezel.rotation.z = Math.PI * 0.25;
    const crownGem = markNamedPart(makeMesh(
        'totem_crown_gem',
        makeFaceted(makeSmoothBlob(0.068 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleY: 1.2, scaleZ: 0.85 })),
        matGlow,
        false
    ));
    crownGem.position.set(0, shaftTopY + 0.14 * S, 0.105 * S);
    animGroup.add(gemBezel, crownGem);

    // 6. Hero Asymmetry: Side Spirit Lantern Arm (+X), Talisman Charm (-X) & Plinth Offering Cairn
    if (hasSideLanternAndCharms) {
        const armY = midTierY + 0.26 * S;
        const armTipX = midTierR + 0.56 * S;
        const armTipY = armY + 0.11 * S;
        const armZ = 0.10 * S;

        const armGeo = makeTaperedTube([
            [midTierR * 0.65, armY - 0.02 * S, 0.02 * S],
            [midTierR + 0.26 * S, armY + 0.08 * S, armZ * 0.7],
            [armTipX, armTipY, armZ],
            [armTipX + 0.06 * S, armTipY + 0.05 * S, armZ]
        ], [0.055 * S, 0.046 * S, 0.036 * S, 0.024 * S], 12, 8);
        animGroup.add(markNamedPart(makeMesh('totem_lantern_arm', armGeo, matWoodDark)));

        makeStrutBetween(
            'totem_lantern_brace',
            [midTierR * 0.85, armY - 0.26 * S, 0.04 * S],
            [midTierR + 0.30 * S, armY + 0.06 * S, armZ * 0.8],
            0.026 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S }
        );

        const lanternCenterY = armTipY - 0.34 * S;
        for (const dz of [-0.045 * S, 0.045 * S]) {
            makeStrutBetween(
                `totem_lantern_chain_${dz > 0 ? 'f' : 'b'}`,
                [armTipX, armTipY, armZ + dz],
                [armTipX, lanternCenterY + 0.14 * S, armZ + dz],
                0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const lanternCapGeo = makeLatheProfile([
            [0, lanternCenterY + 0.10 * S], [L.rLantern * 1.28, lanternCenterY + 0.10 * S],
            [L.rLantern * 0.68, lanternCenterY + 0.19 * S], [0, lanternCenterY + 0.21 * S]
        ], 8);
        const lanternCupGeo = makeLatheProfile([
            [0, lanternCenterY - 0.16 * S], [L.rLantern * 0.85, lanternCenterY - 0.14 * S],
            [L.rLantern * 1.05, lanternCenterY - 0.09 * S], [0, lanternCenterY - 0.09 * S]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('totem_lantern_cap', lanternCapGeo, matWoodDark));
        lanternCap.position.set(armTipX, 0, armZ);
        const lanternCup = makeMesh('totem_lantern_cup', lanternCupGeo, matBrass);
        lanternCup.position.set(armTipX, 0, armZ);

        const lanternCore = markNamedPart(makeMesh(
            'totem_lantern_core',
            makeRoundedBox(L.rLantern * 1.45, 0.21 * S, L.rLantern * 1.45, 0.03 * S, 2, 2.3),
            matGlow,
            false
        ));
        lanternCore.position.set(armTipX, lanternCenterY, armZ);
        animGroup.add(lanternCap, lanternCup, lanternCore);

        // Opposite Side (-X) Carved Talisman Medallion & Hanging Feathers
        const charmX = -(midTierR + 0.12 * S);
        const charmY = midTierY - 0.24 * S;
        const charmZ = 0.08 * S;
        const cordGeo = makeTaperedTube([
            [-(midTierR * 0.85), charmY + 0.22 * S, 0.02 * S],
            [charmX - 0.02 * S, charmY + 0.12 * S, charmZ],
            [charmX, charmY + L.rCharm * 0.85, charmZ]
        ], [0.015 * S, 0.013 * S, 0.012 * S], 8, 6);
        animGroup.add(makeMesh('totem_charm_cord', cordGeo, matRope));

        const discGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rCharm, -0.026 * S], [L.rCharm, 0.026 * S], [0, 0.026 * S]
        ], 16);
        const charmDisc = markNamedPart(makeMesh('totem_charm_disc', discGeo, matWoodDark));
        charmDisc.position.set(charmX, charmY, charmZ);
        charmDisc.rotation.x = Math.PI * 0.5;
        charmDisc.rotation.z = -0.18;
        animGroup.add(charmDisc);
        mountSurfaceDecal('totem_charm_decal', charmDisc, charmRuneMat, [L.rCharm * 1.72, L.rCharm * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: charmDisc
        });

        for (const [fi, fx, rotZ, fMat] of [[1, -0.04 * S, 0.22, matPaint], [2, 0.04 * S, -0.16, matPaintAlt]]) {
            const fGeo = makeFeatherGeo(0.22 * S, 0.062 * S, 0.016 * S, { side: fi === 1 ? 'r' : 'l', style: 'avian_organic' });
            const fMesh = makeMesh(`totem_charm_feather_${fi}`, fGeo, fMat);
            fMesh.position.set(charmX + fx, charmY - L.rCharm * 0.85, charmZ);
            fMesh.rotation.set(Math.PI * 0.5, 0, rotZ);
            animGroup.add(fMesh);
        }

        // Clamped Plinth Offering Pebble Cairn (+X, +Z inside plinth)
        const cairnX = 0.44 * S, cairnZ = 0.42 * S;
        const pebbleBot = makeMesh('totem_offering_stone_1', makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.62 })), matStone);
        pebbleBot.position.set(cairnX, L.plinthH + 0.055 * S, cairnZ);
        const pebbleTop = makeMesh('totem_offering_stone_2', makeFaceted(makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.68 })), matBone);
        pebbleTop.position.set(cairnX - 0.01 * S, L.plinthH + 0.135 * S, cairnZ + 0.01 * S);
        animGroup.add(pebbleBot, pebbleTop);
    }

    // 7. Standard Sockets & Analytical Colliders
    const crownTopY = shaftTopY + 0.34 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, plinthStep], { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([coreShaft, crownMesh], { name: 'col_totem_column', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wingMeshes, { name: 'col_totem_wings', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}