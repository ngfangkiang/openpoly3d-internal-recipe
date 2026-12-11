// Asset: totem_carving | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi ancestral wooden totem with tiered spirit masks, hornbill crest, carved wings, and stone offering plinth.
// Zeroed static_diorama rig with day/night emissive inlays, 512px heritage plaques, and analytical colliders.

export const meta = {
    id: 'totem_carving',
    name: 'Ancestral Totem Carving',
    pack: 'southeast_asia',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_shrine', 'night_runes', 'equippable_sockets'],
    sceneTags: ['totem', 'carving', 'wood', 'shrine', 'southeast_asia', 'monument', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_gold', options: ['cedar_gold', 'ebony_jade', 'teak_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        totemHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.2, step: 0.4 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasWingsAndOfferings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Hornbill Totem',
            values: { colorway: 'cedar_gold', accentColor: '', totemHeight: 3.4, tierCount: 3, hasWingsAndOfferings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trail Marker',
            values: { colorway: 'cedar_gold', accentColor: '', totemHeight: 2.6, tierCount: 2, hasWingsAndOfferings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ceremonial Pillar',
            values: { colorway: 'teak_crimson', accentColor: '', totemHeight: 4.2, tierCount: 3, hasWingsAndOfferings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Spirit Lit Shrine',
            values: { colorway: 'ebony_jade', accentColor: '#00E5FF', totemHeight: 3.8, tierCount: 3, hasWingsAndOfferings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Mask Winged Totem',
            values: { colorway: 'teak_crimson', accentColor: '#FF9E2C', totemHeight: 3.0, tierCount: 2, hasWingsAndOfferings: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bamboo_shrine_lantern', 'carved_stone_altar', 'tropical_stilt_pavilion', 'ceremonial_drum_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_gold', 'ebony_jade', 'teak_crimson'], 'cedar_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const totemHeight = clamp(options.totemHeight, 2.6, 4.2, 3.4);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasWingsAndOfferings = options.hasWingsAndOfferings !== undefined ? Boolean(options.hasWingsAndOfferings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, totemHeight, tierCount, hasWingsAndOfferings, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_gold: { wood: '#8B5A33', carved: '#B98352', paint: '#C84B31', cloth: '#B83B3B', stone: '#767E88', bone: '#F3E8D2', moss: '#4F9A44', glow: '#FF9E2C' },
        ebony_jade: { wood: '#4A3B36', carved: '#735B50', paint: '#2A8C72', cloth: '#1F6B59', stone: '#68717C', bone: '#EBE4D4', moss: '#3F8E54', glow: '#00E5FF' },
        teak_crimson: { wood: '#6E4226', carved: '#A46B40', paint: '#A82E38', cloth: '#D49A3A', stone: '#7D7A74', bone: '#F4EAD6', moss: '#5B9442', glow: '#FFB838' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH1 = 0.18 * S;
    const plinthH2 = 0.14 * S;
    const plinthTotalH = plinthH1 + plinthH2;
    const trunkH = (totemHeight - 0.62) * S;
    const trunkBaseY = plinthTotalH - 0.03 * S;
    const trunkTopY = trunkBaseY + trunkH;
    const crownH = 0.44 * S;

    const L = strictLayout({
        S,
        totemHeight,
        tierCount,
        hasWingsAndOfferings: hasWingsAndOfferings ? 1 : 0,
        rPlinth1: 0.84 * S,
        rPlinth2: 0.60 * S,
        plinthH1,
        plinthH2,
        plinthTotalH,
        rTrunkBase: 0.36 * S,
        rTrunkMid: 0.27 * S,
        rTrunkTop: 0.23 * S,
        trunkH,
        trunkBaseY,
        trunkTopY,
        crownH,
        crownTopY: trunkTopY + crownH + 0.10 * S,
        wingSpan: 0.88 * S,
        wingThick: 0.075 * S
    });

    const matWood = makeMat('mat_totem_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'bark' });
    const matCarved = makeMat('mat_totem_carved', 'wood_natural', { color: pal.carved, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matPaint = makeMat('mat_totem_paint', 'primary_surface', { color: pal.paint, roughness: 0.46, metalness: 0.05 });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_totem_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matBone = makeMat('mat_totem_bone', 'secondary_trim', { color: pal.bone, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_totem_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matMoss = makeMat('mat_totem_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_carved) matByName.mat_totem_carved.color.set(p.carved);
        if (matByName.mat_totem_paint) matByName.mat_totem_paint.color.set(p.paint);
        if (matByName.mat_totem_cloth) matByName.mat_totem_cloth.color.set(p.cloth);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
        if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.24);
            setNightEmissive(matByName.mat_totem_glow, g, 1.55);
        }
    });

    // 1. Stepped River-Stone Plinth & Mossy Diorama Base
    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth1, 0],
        [L.rPlinth1 * 1.02, L.plinthH1 * 0.35],
        [L.rPlinth1 * 0.96, L.plinthH1 * 0.85],
        [L.rPlinth1 * 0.88, L.plinthH1],
        [0, L.plinthH1]
    ], 12, null, 28);
    const plinthBase = markNamedPart(makeMesh('totem_plinth_base', bakeConvexEdgeHighlight(plinthBaseGeo, 0.14), matStone));
    animGroup.add(plinthBase);

    const plinthTopGeo = makeLatheProfile([
        [0, L.plinthH1 - 0.012 * S],
        [L.rPlinth2 * 1.04, L.plinthH1 - 0.012 * S],
        [L.rPlinth2, L.plinthTotalH - 0.025 * S],
        [L.rPlinth2 * 0.92, L.plinthTotalH],
        [0, L.plinthTotalH]
    ], 12, null, 28);
    const plinthTop = markNamedPart(makeMesh('totem_plinth_collar', bakeConvexEdgeHighlight(plinthTopGeo, 0.14), matStone));
    animGroup.add(plinthTop);

    const anchorStoneCoords = [
        [0.54 * S, 0.44 * S, 0.14 * S],
        [-0.56 * S, 0.38 * S, 0.13 * S],
        [0.48 * S, -0.48 * S, 0.15 * S],
        [-0.50 * S, -0.46 * S, 0.12 * S]
    ];
    for (const [idx, [sx, sz, rStone]] of anchorStoneCoords.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.08, seed: 31 + idx * 17 })));
        const stone = makeMesh(`plinth_anchor_stone_${idx + 1}`, sGeo, matStone);
        stone.position.set(sx, L.plinthH1 + rStone * 0.42, sz);
        stone.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(stone);
    }

    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15 });
    for (const [mi, mx, mz, ry] of [[1, 0.34 * S, 0.28 * S, 0.4], [2, -0.36 * S, -0.26 * S, -1.1]]) {
        const moss = makeMesh(`plinth_moss_clump_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthTotalH + 0.04 * S, mz);
        moss.rotation.y = ry;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // Front & Back Stone Heritage Tablets with 512px Decals
    const frontTablet = markNamedPart(makeMesh('plinth_front_tablet', makeRecessedPanel(0.42 * S, 0.26 * S, 0.11 * S, 0.036 * S, 0.032 * S, 0.012 * S), matStone));
    frontTablet.position.set(0, L.plinthH1 + 0.09 * S, L.rPlinth2 * 0.96);
    frontTablet.rotation.x = -0.14;
    animGroup.add(frontTablet);

    const motifDecalMat = makeCanvasDecal('mat_totem_heritage_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.wood, primaryColor: '#E8B84E', accentColor: pal.paint });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('totem_front_motif_decal', frontTablet, motifDecalMat, [0.31 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Sculpted Flared-Root Totem Trunk & Carved Collar Rings
    const trunkPts = [[0, L.trunkBaseY]];
    const profileSteps = 18;
    for (let i = 0; i <= profileSteps; i++) {
        const u = i / profileSteps;
        const y = L.trunkBaseY + u * L.trunkH;
        const rootFlare = Math.pow(Math.max(0, 1 - u * 4.2), 2) * 0.12 * S;
        const tierWave = Math.sin(u * Math.PI * tierCount * 2) * 0.016 * S;
        const rBase = L.rTrunkBase * (1 - u) + L.rTrunkTop * u;
        const r = Math.max(0.18 * S, rBase + rootFlare + tierWave);
        trunkPts.push([r, y]);
    }
    trunkPts.push([0, L.trunkTopY]);
    const trunkMesh = markNamedPart(makeMesh('totem_carved_trunk', makeLatheProfile(trunkPts, 18, null, 24), matWood));
    animGroup.add(trunkMesh);

    const evalTrunkR = (u) => {
        const rootFlare = Math.pow(Math.max(0, 1 - u * 4.2), 2) * 0.12 * S;
        const tierWave = Math.sin(u * Math.PI * tierCount * 2) * 0.016 * S;
        return Math.max(0.18 * S, L.rTrunkBase * (1 - u) + L.rTrunkTop * u + rootFlare + tierWave);
    };

    for (let b = 0; b <= tierCount; b++) {
        const uBand = 0.07 + (b / tierCount) * 0.86;
        const yBand = L.trunkBaseY + uBand * L.trunkH;
        const rBand = evalTrunkR(uBand) + 0.022 * S;
        const ringGeo = makeLatheProfile([
            [rBand - 0.032 * S, -0.034 * S],
            [rBand, -0.028 * S],
            [rBand + 0.010 * S, 0],
            [rBand, 0.028 * S],
            [rBand - 0.032 * S, 0.034 * S]
        ], 18, null, 28);
        const ring = makeMesh(`totem_collar_ring_${b + 1}`, ringGeo, b % 2 === 0 ? matCarved : matBrass);
        ring.position.set(0, yBand, 0);
        animGroup.add(ring);
    }

    // Back-3/4 Sculpted Spine Ribbing & Ancestral Seal Plaque
    for (let k = 0; k < tierCount; k++) {
        const uMid = (k + 0.5) / tierCount;
        const yMid = L.trunkBaseY + (0.07 + uMid * 0.86) * L.trunkH;
        const rBack = evalTrunkR(0.07 + uMid * 0.86);
        const spineRib = makeMesh(`totem_back_spine_${k + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, (L.trunkH / tierCount) * 0.62, 0.09 * S, 0.022 * S, 2, 2.4)), matCarved);
        spineRib.position.set(0, yMid, -(rBack - 0.015 * S));
        animGroup.add(spineRib);

        const chevron = makeMesh(`totem_back_chevron_${k + 1}`, makeRoundedBox(0.24 * S, 0.065 * S, 0.07 * S, 0.016 * S, 1, 2.4), matPaint);
        chevron.position.set(0, yMid, -(rBack + 0.012 * S));
        chevron.rotation.z = k % 2 === 0 ? 0.12 : -0.12;
        animGroup.add(chevron);
    }

    const backSealPlate = makeMesh('totem_back_seal_plate', makeRoundedBox(0.26 * S, 0.26 * S, 0.07 * S, 0.02 * S, 2, 2.4), matCarved);
    const backSealU = 0.5;
    backSealPlate.position.set(0, L.trunkBaseY + backSealU * L.trunkH, -(evalTrunkR(backSealU) + 0.01 * S));
    animGroup.add(backSealPlate);
    mountSurfaceDecal('totem_back_seal_decal', backSealPlate, motifDecalMat, [0.19 * S, 0.19 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Tiered Carved Spirit Masks (Guardian -> Ancestor -> Hornbill Crown)
    const eyeGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.72 });
    const eyeSocketGeo = makeRoundedBox(0.13 * S, 0.095 * S, 0.065 * S, 0.022 * S, 2, 2.4);

    for (let t = 0; t < tierCount; t++) {
        const isTop = t === tierCount - 1;
        const isBottom = t === 0;
        const uCenter = 0.07 + ((t + 0.5) / tierCount) * 0.86;
        const yC = L.trunkBaseY + uCenter * L.trunkH;
        const tierH = (L.trunkH * 0.86) / tierCount;
        const rSurf = evalTrunkR(uCenter);
        const zFace = rSurf - 0.02 * S;

        // Carved mask backing plate hugging front +Z
        const maskPlate = markNamedPart(makeMesh(
            `totem_mask_tier_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rSurf * 1.62, tierH * 0.78, 0.16 * S, 0.045 * S, 2, 2.35, 0.92)),
            matCarved
        ));
        maskPlate.position.set(0, yC, zFace + 0.02 * S);
        animGroup.add(maskPlate);

        // Sculpted brow arch
        const brow = makeMesh(
            `totem_mask_brow_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rSurf * 1.76, tierH * 0.18, 0.16 * S, 0.036 * S, 2, 2.3)),
            matPaint
        );
        brow.position.set(0, yC + tierH * 0.24, zFace + 0.07 * S);
        brow.rotation.x = isTop ? 0.12 : 0.06;
        animGroup.add(brow);

        // Paired recessed eye frames + glowing inlaid spirit eyes
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const ex = sgn * rSurf * 0.44;
            const ey = yC + tierH * 0.08;
            const eFrame = makeMesh(`totem_eye_frame_${t + 1}_${sideTag}`, eyeSocketGeo, matWood);
            eFrame.position.set(ex, ey, zFace + 0.095 * S);
            eFrame.rotation.y = sgn * 0.22;
            eFrame.rotation.z = sgn * (isTop ? 0.18 : -0.12);
            animGroup.add(eFrame);

            const eye = makeMesh(`totem_eye_inlay_${t + 1}_${sideTag}`, eyeGeo, matGlow, false);
            eye.position.set(ex, ey, zFace + 0.122 * S);
            eye.rotation.y = sgn * 0.22;
            animGroup.add(eye);
        }

        // Side ear / cheek scroll flanges on ±X
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const earScroll = makeMesh(
                `totem_ear_flange_${t + 1}_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, tierH * 0.42, 0.15 * S, 0.026 * S, 2, 2.4)),
                t % 2 === 0 ? matPaint : matCarved
            );
            earScroll.position.set(sgn * (rSurf + 0.015 * S), yC + tierH * 0.02, 0.04 * S);
            earScroll.rotation.z = sgn * -0.12;
            animGroup.add(earScroll);
        }

        if (isTop) {
            // Iconic Hornbill / Garuda curved carved beak
            const beakPts = [
                [0, yC + tierH * 0.04, zFace + 0.04 * S],
                [0, yC + tierH * 0.02, zFace + 0.22 * S],
                [0, yC - tierH * 0.07, zFace + 0.36 * S],
                [0, yC - tierH * 0.18, zFace + 0.42 * S]
            ];
            const beak = markNamedPart(makeMesh(
                'totem_hornbill_beak',
                bakeConvexEdgeHighlight(makeTaperedTube(beakPts, [0.092 * S, 0.074 * S, 0.045 * S, 0.016 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true })),
                matBone
            ));
            animGroup.add(beak);

            const casque = makeMesh('totem_hornbill_casque', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.19 * S, 0.028 * S, 2, 2.3)), matPaint);
            casque.position.set(0, yC + tierH * 0.14, zFace + 0.17 * S);
            casque.rotation.x = -0.22;
            animGroup.add(casque);
        } else if (isBottom) {
            // Guardian Bear/Boar snout, recessed jaw, and twin ivory tusks
            const snout = makeMesh('totem_guardian_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.16 * S, 0.042 * S, 2, 2.3)), matCarved);
            snout.position.set(0, yC - tierH * 0.06, zFace + 0.12 * S);
            animGroup.add(snout);

            const mouth = makeMesh('totem_guardian_mouth', makeRecessedPanel(0.28 * S, 0.12 * S, 0.09 * S, 0.028 * S, 0.045 * S, 0.012 * S), matWood);
            mouth.position.set(0, yC - tierH * 0.22, zFace + 0.09 * S);
            animGroup.add(mouth);

            for (const sgn of [-1, 1]) {
                const tuskPts = [
                    [sgn * 0.11 * S, yC - tierH * 0.23, zFace + 0.09 * S],
                    [sgn * 0.145 * S, yC - tierH * 0.18, zFace + 0.17 * S],
                    [sgn * 0.155 * S, yC - tierH * 0.09, zFace + 0.19 * S]
                ];
                const tusk = makeMesh(`totem_guardian_tusk_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(tuskPts, [0.026 * S, 0.018 * S, 0.007 * S], 8, 7, { capEnds: true }), matBone);
                animGroup.add(tusk);
            }
        } else {
            // Middle Ancestor Mask: chiseled nose ridge & painted tribal mouth band
            const nose = makeMesh(`totem_ancestor_nose_${t + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, tierH * 0.26, 0.13 * S, 0.026 * S, 2, 2.35)), matCarved);
            nose.position.set(0, yC - tierH * 0.02, zFace + 0.11 * S);
            animGroup.add(nose);

            const mouthPlate = makeMesh(`totem_ancestor_mouth_${t + 1}`, makeRoundedBox(0.25 * S, 0.085 * S, 0.08 * S, 0.022 * S, 2, 2.4), matBone);
            mouthPlate.position.set(0, yC - tierH * 0.22, zFace + 0.10 * S);
            animGroup.add(mouthPlate);
        }
    }
    eyeGeo.dispose();
    eyeSocketGeo.dispose();

    // 4. Stepped Ceremonial Crown Plume & Asymmetric Cloth Sash
    const crownPts = [
        [-0.22 * S, 0],
        [-0.28 * S, L.crownH * 0.34],
        [-0.17 * S, L.crownH * 0.50],
        [-0.20 * S, L.crownH * 0.78],
        [0, L.crownH],
        [0.20 * S, L.crownH * 0.78],
        [0.17 * S, L.crownH * 0.50],
        [0.28 * S, L.crownH * 0.34],
        [0.22 * S, 0]
    ];
    const crownCrest = markNamedPart(makeMesh(
        'totem_crown_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.11 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 })),
        matPaint
    ));
    crownCrest.position.set(0, L.trunkTopY - 0.03 * S, 0);
    animGroup.add(crownCrest);

    const finialCap = makeMesh('totem_crown_finial', makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.075 * S, 0.04 * S], [0.038 * S, 0.11 * S], [0.052 * S, 0.14 * S], [0, 0.19 * S]
    ], 12, null, 24), matBrass);
    finialCap.position.set(0, L.trunkTopY + L.crownH - 0.04 * S, 0);
    animGroup.add(finialCap);

    // Ceremonial cloth sash tied below top mask with asymmetric side drape (+X)
    const sashU = 0.07 + ((tierCount - 1) / tierCount) * 0.86;
    const sashY = L.trunkBaseY + sashU * L.trunkH;
    const rSash = evalTrunkR(sashU) + 0.032 * S;
    const sashRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        sashRingPts.push([Math.cos(a) * rSash, sashY + Math.sin(a * 2) * 0.012 * S, Math.sin(a) * rSash]);
    }
    const sashCollar = makeMesh('totem_cloth_sash', makeTaperedTube(sashRingPts, 0.036 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.65 }), matCloth);
    animGroup.add(sashCollar);

    const sashTail = makeMesh('totem_sash_drape', makeSubdividedSheet(0.13 * S, 0.42 * S, 0.018 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.18, curveZ: 0.04 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
    }), matCloth);
    sashTail.position.set(rSash + 0.01 * S, sashY - 0.01 * S, 0.04 * S);
    sashTail.rotation.set(0.08, Math.PI * 0.42, -0.14);
    animGroup.add(sashTail);

    // 5. Optional Carved Ceremonial Wings, Hanging Shrine Lantern & Plinth Offerings
    let wingL = null;
    let wingR = null;
    if (hasWingsAndOfferings) {
        const wingY = L.trunkBaseY + L.trunkH * 0.76;
        const rWingHost = evalTrunkR(0.76);
        const wingPts = [
            [0, -0.12 * S],
            [0.34 * S, -0.16 * S],
            [0.58 * S, -0.06 * S],
            [L.wingSpan, 0.24 * S],
            [L.wingSpan * 0.86, 0.34 * S],
            [L.wingSpan * 0.68, 0.28 * S],
            [L.wingSpan * 0.56, 0.36 * S],
            [0.24 * S, 0.22 * S],
            [0, 0.14 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.wingThick, 0.018 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
        const featherTipGeo = makeRoundedBox(0.24 * S, 0.09 * S, L.wingThick + 0.014 * S, 0.02 * S, 2, 2.4);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bracket = makeMesh(`totem_wing_bracket_${sideTag}`, makeRoundedBox(0.14 * S, 0.30 * S, 0.15 * S, 0.026 * S, 2, 2.4), matWood);
            bracket.position.set(sgn * (rWingHost - 0.01 * S), wingY, -0.02 * S);
            animGroup.add(bracket);

            const wing = markNamedPart(makeMesh(`totem_carved_wing_${sideTag}`, wingGeo, matCarved));
            wing.position.set(sgn * (rWingHost + 0.02 * S), wingY, -0.02 * S);
            wing.rotation.y = sgn > 0 ? -0.26 : Math.PI + 0.26;
            wing.rotation.z = sgn * 0.08;
            animGroup.add(wing);
            if (sgn > 0) wingL = wing; else wingR = wing;

            const tipAccent = makeMesh(`totem_wing_accent_${sideTag}`, featherTipGeo, matPaint);
            tipAccent.position.set(sgn * (rWingHost + L.wingSpan * 0.68), wingY + 0.22 * S, -0.18 * S);
            tipAccent.rotation.set(0, sgn * -0.26, sgn * 0.32);
            animGroup.add(tipAccent);
        }
        wingGeo.dispose();
        featherTipGeo.dispose();

        // Hero Asymmetry A: Hanging Ceremonial Shrine Lantern suspended from right (-X) wing
        const lanX = -(rWingHost + 0.44 * S);
        const lanHookY = wingY - 0.07 * S;
        const lanZ = -0.10 * S;
        const lanBodyY = lanHookY - 0.34 * S;

        const hookRing = makeMesh('lantern_brass_hook', makeRoundedBox(0.06 * S, 0.08 * S, 0.06 * S, 0.018 * S, 1, 2.4), matBrass);
        hookRing.position.set(lanX, lanHookY, lanZ);
        animGroup.add(hookRing);

        makeStrutBetween('lantern_chain_main', [lanX, lanHookY - 0.02 * S, lanZ], [lanX, lanBodyY + 0.13 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCap = makeMesh('shrine_lantern_cap', makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.10 * S, 0.055 * S], [0.03 * S, 0.09 * S], [0, 0.10 * S]
        ], 8, null, 24), matWood);
        lanCap.position.set(lanX, lanBodyY + 0.09 * S, lanZ);
        animGroup.add(lanCap);

        const lanCore = markNamedPart(makeMesh('shrine_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.032 * S, 2, 2.3), matGlow, false));
        lanCore.position.set(lanX, lanBodyY, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('shrine_lantern_base', makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.014 * S, 1, 2.4), matBrass);
        lanBase.position.set(lanX, lanBodyY - 0.10 * S, lanZ);
        animGroup.add(lanBase);

        // Hero Asymmetry B: Carved Stone Offering Bowl + Glowing Crystals on left (+X) plinth apron
        const bowlX = 0.42 * S;
        const bowlZ = 0.24 * S;
        const bowl = markNamedPart(makeMesh('plinth_offering_bowl', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.16 * S, 0.065 * S], [0.17 * S, 0.11 * S],
            [0.14 * S, 0.11 * S], [0.11 * S, 0.055 * S], [0, 0.055 * S]
        ], 12, null, 26), matStone));
        bowl.position.set(bowlX, L.plinthTotalH - 0.012 * S, bowlZ);
        animGroup.add(bowl);

        for (const [ci, dx, dz, hC, tiltZ] of [[1, -0.025 * S, 0.01 * S, 0.13 * S, 0.18], [2, 0.032 * S, -0.02 * S, 0.10 * S, -0.22]]) {
            const crysGeo = makeFaceted(makeRoundedBox(0.052 * S, hC, 0.052 * S, 0.012 * S, 1, 2.4, 0.52));
            const crys = makeMesh(`offering_crystal_${ci}`, crysGeo, matGlow, false);
            crys.position.set(bowlX + dx, L.plinthTotalH + 0.045 * S + hC * 0.42, bowlZ + dz);
            crys.rotation.set(0.08, ci * 0.9, tiltZ);
            animGroup.add(crys);
        }

        // Ceremonial bamboo scroll bundle resting on opposite front-left plinth apron
        const scrollBundle = makeMesh('plinth_scroll_bundle', makeLatheProfile([
            [0, -0.14 * S], [0.048 * S, -0.14 * S], [0.052 * S, 0], [0.048 * S, 0.14 * S], [0, 0.14 * S]
        ], 10, null, 26), matCarved);
        scrollBundle.position.set(-0.40 * S, L.plinthTotalH + 0.042 * S, 0.28 * S);
        scrollBundle.rotation.set(0.04, 0.62, Math.PI * 0.5);
        animGroup.add(scrollBundle);
    }

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTotalH, L.rPlinth2 * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.crownTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(trunkMesh, { name: 'col_totem_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinthBase, { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasWingsAndOfferings && wingL && wingR) {
        addAutoCollider([wingL, wingR], { name: 'col_totem_wings', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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