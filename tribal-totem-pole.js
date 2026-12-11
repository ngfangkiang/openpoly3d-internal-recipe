// Asset: tribal_totem_pole | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi carved cedar tribal totem pole on stepped stone altar plinth with stacked spirit masks, Thunderbird wings, and ritual brazier.
// Rig: static_diorama (bottom-center, bottom-only) | Sockets: front_entry, roof_mount, vfx_emitter.

export const meta = {
    id: 'tribal_totem_pole',
    name: 'Tribal Totem Pole',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_glow_eyes', 'equippable_sockets'],
    sceneTags: ['totem', 'tribal', 'wood', 'carved', 'monument', 'tiki', 'island', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_turquoise', options: ['cedar_turquoise', 'obsidian_ember', 'sunlit_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poleWidth: { type: 'number', group: 'proportion', default: 0.72, min: 0.60, max: 0.84, step: 0.06 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasWingsAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Thunderbird Totem', values: { colorway: 'cedar_turquoise', accentColor: '', poleWidth: 0.72, tierCount: 3, hasWingsAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Village Marker', values: { colorway: 'sunlit_ochre', accentColor: '', poleWidth: 0.60, tierCount: 2, hasWingsAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Chieftain Monument', values: { colorway: 'cedar_turquoise', accentColor: '', poleWidth: 0.84, tierCount: 4, hasWingsAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spirit Fire Ritual', values: { colorway: 'obsidian_ember', accentColor: '#00E5FF', poleWidth: 0.78, tierCount: 3, hasWingsAndBraziers: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Monolith Pillar', values: { colorway: 'sunlit_ochre', accentColor: '#FF9E2C', poleWidth: 0.84, tierCount: 4, hasWingsAndBraziers: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['island_tiki_torch', 'tribal_drum_altar', 'carved_wooden_mask_shield', 'tropical_palm_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_turquoise', 'obsidian_ember', 'sunlit_ochre'], 'cedar_turquoise');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poleWidth = clamp(options.poleWidth, 0.60, 0.84, 0.72);
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const hasWingsAndBraziers = options.hasWingsAndBraziers !== undefined ? Boolean(options.hasWingsAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poleWidth, tierCount, hasWingsAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_turquoise: {
            wood: '#8F5B34', woodDark: '#59361C', paintA: '#2CA59D', paintB: '#D9533F',
            stone: '#737B84', rope: '#B89562', brass: '#D4A24C', bone: '#F2E7D3',
            foliage: '#469A4A', glow: '#00E5FF', ember: '#FF8A2B'
        },
        obsidian_ember: {
            wood: '#4B3A32', woodDark: '#2E221E', paintA: '#C93B4B', paintB: '#E09A3E',
            stone: '#555C66', rope: '#8F7350', brass: '#C79244', bone: '#E8DEC8',
            foliage: '#387A46', glow: '#FF5E3A', ember: '#FF9E2C'
        },
        sunlit_ochre: {
            wood: '#A66F3B', woodDark: '#6B421F', paintA: '#D98A2B', paintB: '#2F6FD6',
            stone: '#8C8476', rope: '#C7A66B', brass: '#DEB052', bone: '#FFF4DF',
            foliage: '#58A846', glow: '#FFBE3B', ember: '#FF7A29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_turquoise;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShaft = poleWidth * 0.5 * S;
    const tierH = 0.86 * S;
    const plinthH1 = 0.22 * S;
    const plinthH2 = 0.16 * S;
    const plinthTopY = plinthH1 + plinthH2;
    const baseCollarH = 0.20 * S;
    const poleBodyStartY = plinthTopY + baseCollarH * 0.72;
    const poleTopY = poleBodyStartY + tierCount * tierH + 0.14 * S;

    const L = strictLayout({
        S,
        tierCount,
        rShaft,
        tierH,
        plinthH1,
        plinthH2,
        plinthTopY,
        rPlinthBot: Math.max(1.12 * S, rShaft * 2.55),
        rPlinthTop: Math.max(0.88 * S, rShaft * 2.05),
        baseCollarH,
        poleBodyStartY,
        poleTopY,
        crestH: 0.36 * S,
        wingSpan: (1.05 + poleWidth * 0.65) * S,
        wingH: 0.66 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_totem_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle', aoBottom: 0.58
    });
    const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matPaintA = makeMat('mat_totem_paint_a', 'primary_surface', {
        color: pal.paintA, roughness: 0.44, metalness: 0.05
    });
    const matPaintB = makeMat('mat_totem_paint_b', 'secondary_trim', {
        color: pal.paintB, roughness: 0.46, metalness: 0.05
    });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: 'subtle', aoBottom: 0.52
    });
    const matRope = makeMat('mat_totem_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBone = makeMat('mat_totem_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matFoliage = makeMat('mat_totem_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02, aoBottom: 0.50
    });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_totem_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.18, metalness: 0.06,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_turquoise;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
        if (matByName.mat_totem_paint_a) matByName.mat_totem_paint_a.color.set(p.paintA);
        if (matByName.mat_totem_paint_b) matByName.mat_totem_paint_b.color.set(p.paintB);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_rope) matByName.mat_totem_rope.color.set(p.rope);
        if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
        if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
        if (matByName.mat_totem_foliage) matByName.mat_totem_foliage.color.set(p.foliage);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.24);
            setNightEmissive(matByName.mat_totem_glow, g, 1.55);
        }
        if (matByName.mat_totem_ember) {
            matByName.mat_totem_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_totem_ember, p.ember, 0.35);
            setNightEmissive(matByName.mat_totem_ember, p.ember, 1.65);
        }
    });

    // 1. Stepped Ceremonial Stone Plinth & Grounding
    const plinthGroup = makeGroup('totem_plinth_group');
    animGroup.add(plinthGroup);

    const plinthBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot * 1.03, 0],
        [L.rPlinthBot, L.plinthH1 * 0.16],
        [L.rPlinthBot * 0.94, L.plinthH1 * 0.86],
        [L.rPlinthBot * 0.88, L.plinthH1],
        [0, L.plinthH1]
    ], 8));
    const plinthBot = markNamedPart(makeMesh('totem_plinth_base', plinthBotGeo, matStone));
    plinthBot.rotation.y = Math.PI / 8;
    plinthGroup.add(plinthBot);

    const plinthTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH1 - 0.015 * S],
        [L.rPlinthTop, L.plinthH1 - 0.015 * S],
        [L.rPlinthTop * 0.97, L.plinthH1 + L.plinthH2 * 0.78],
        [L.rPlinthTop * 0.90, L.plinthTopY],
        [0, L.plinthTopY]
    ], 8));
    const plinthTop = markNamedPart(makeMesh('totem_plinth_tier', plinthTopGeo, matStone));
    plinthTop.rotation.y = Math.PI / 8;
    plinthGroup.add(plinthTop);

    // Front altar rune stone plaque (for tribal emblem decal)
    const plaqueW = 0.44 * S;
    const plaqueH = 0.28 * S;
    const plaqueD = 0.10 * S;
    const frontPlaque = markNamedPart(makeMesh(
        'totem_altar_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.025 * S, 2, L.smooth, 0.92)),
        matStone
    ));
    frontPlaque.position.set(0, L.plinthH1 + plaqueH * 0.42, L.rPlinthTop * 0.86);
    frontPlaque.rotation.x = -0.14;
    plinthGroup.add(frontPlaque);

    const tribalEmblemMat = makeCanvasDecal('mat_totem_tribal_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.woodDark, primaryColor: pal.paintA, accentColor: pal.brass
        });
        ctx2d.save();
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.paintB;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.085, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.12, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    mountSurfaceDecal('totem_altar_emblem_decal', frontPlaque, tribalEmblemMat, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: frontPlaque
    });

    // Grounding river boulders & tropical moss clumps around the plinth
    const rockAngles = [0.68, 2.35, -0.78, -2.28];
    for (let i = 0; i < rockAngles.length; i++) {
        const ang = rockAngles[i];
        const rDist = L.rPlinthBot * 0.78;
        const rRad = (0.14 + (i % 2) * 0.04) * S;
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 101 + i * 17
        })));
        const rock = makeMesh(`totem_plinth_rock_${i + 1}`, rockGeo, matStone);
        rock.position.set(Math.sin(ang) * rDist, L.plinthH1 * 0.76 + rRad * 0.32, Math.cos(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.12, ang + rand() * 0.4, (rand() - 0.5) * 0.12);
        plinthGroup.add(rock);
    }

    const mossPositions = [
        [L.rPlinthTop * 0.74, L.plinthTopY + 0.04 * S, L.rPlinthTop * 0.34, 0.16 * S],
        [-L.rPlinthTop * 0.68, L.plinthTopY + 0.04 * S, -L.rPlinthTop * 0.44, 0.18 * S],
        [L.rPlinthTop * 0.22, L.plinthTopY + 0.03 * S, -L.rPlinthTop * 0.76, 0.15 * S]
    ];
    for (let i = 0; i < mossPositions.length; i++) {
        const [mx, my, mz, mr] = mossPositions[i];
        const mossGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 7, amp: 0.15, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.18, seed: 303 + i * 29 });
        const moss = makeMesh(`totem_moss_tuft_${i + 1}`, mossGeo, matFoliage);
        moss.position.set(mx, my, mz);
        plinthGroup.add(moss);
    }

    // 2. Main Carved Cedar Shaft with Flared Root Collar
    const shaftGroup = makeGroup('totem_shaft_group');
    animGroup.add(shaftGroup);

    const shaftProfile = [
        [0, L.plinthTopY - 0.04 * S],
        [L.rShaft * 1.34, L.plinthTopY - 0.04 * S],
        [L.rShaft * 1.24, L.plinthTopY + L.baseCollarH * 0.45],
        [L.rShaft * 1.06, L.poleBodyStartY]
    ];
    for (let t = 0; t < L.tierCount; t++) {
        const y0 = L.poleBodyStartY + t * L.tierH;
        const taper = 1 - t * 0.045;
        shaftProfile.push([L.rShaft * taper * 1.04, y0 + L.tierH * 0.18]);
        shaftProfile.push([L.rShaft * taper * 0.98, y0 + L.tierH * 0.56]);
        shaftProfile.push([L.rShaft * taper * 1.03, y0 + L.tierH * 0.88]);
        shaftProfile.push([L.rShaft * taper * 0.93, y0 + L.tierH]);
    }
    const topTaper = 1 - (L.tierCount - 1) * 0.045;
    shaftProfile.push([L.rShaft * topTaper * 0.86, L.poleTopY - 0.04 * S]);
    shaftProfile.push([L.rShaft * topTaper * 0.62, L.poleTopY]);
    shaftProfile.push([0, L.poleTopY]);

    const mainShaft = markNamedPart(makeMesh('totem_cedar_shaft', makeLatheProfile(shaftProfile, 16), matWood));
    shaftGroup.add(mainShaft);

    // Flared carved wooden root buttresses anchoring shaft into stone plinth
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.18 * S, 0],
        [0.12 * S, L.baseCollarH * 0.68],
        [0, L.baseCollarH * 1.08]
    ], 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
        const rootB = makeMesh(`totem_root_buttress_${b + 1}`, buttressGeo, matWoodDark);
        rootB.position.set(Math.sin(ang) * (L.rShaft * 0.96), L.plinthTopY - 0.02 * S, Math.cos(ang) * (L.rShaft * 0.96));
        rootB.rotation.y = ang;
        shaftGroup.add(rootB);
    }
    buttressGeo.dispose();

    // 3. Stacked Carved Spirit Mask Tiers (Primary + Secondary + Tertiary Detail)
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
    ], 8);
    const fangGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.024 * S, -0.055 * S], [0.008 * S, -0.095 * S], [0, -0.105 * S]
    ], 7);
    const eyeOrbGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.32, scaleY: 0.78, scaleZ: 0.62 });
    const cheekFinPts = [
        [0, -0.18 * S],
        [0.18 * S, -0.11 * S],
        [0.21 * S, 0.04 * S],
        [0.14 * S, 0.19 * S],
        [0, 0.22 * S]
    ];
    const cheekFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekFinPts, 0.085 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.024 * S }));

    for (let t = 0; t < L.tierCount; t++) {
        const isTop = t === L.tierCount - 1;
        const taper = 1 - t * 0.045;
        const rTier = L.rShaft * taper;
        const yBot = L.poleBodyStartY + t * L.tierH;
        const yMid = yBot + L.tierH * 0.50;
        const tierPaintMat = t % 2 === 0 ? matPaintA : matPaintB;
        const tierAltMat = t % 2 === 0 ? matPaintB : matPaintA;

        // Braided hemp rope collar separating tiers
        const collarGeo = makeLatheProfile([
            [rTier * 0.90, yBot - 0.045 * S],
            [rTier * 1.11, yBot - 0.032 * S],
            [rTier * 1.14, yBot],
            [rTier * 1.11, yBot + 0.032 * S],
            [rTier * 0.90, yBot + 0.045 * S]
        ], 16);
        const collar = makeMesh(`totem_rope_collar_${t + 1}`, collarGeo, matRope);
        shaftGroup.add(collar);

        // Hammered brass studs around rope collar (4 cardinal points)
        for (let r = 0; r < 4; r++) {
            const ang = (r * Math.PI) * 0.5 + Math.PI * 0.25;
            const stud = makeMesh(`totem_collar_stud_${t + 1}_${r + 1}`, rivetGeo, matBrass);
            stud.position.set(Math.sin(ang) * (rTier * 1.12), yBot, Math.cos(ang) * (rTier * 1.12));
            stud.rotation.set(Math.cos(ang) * Math.PI * 0.5, 0, -Math.sin(ang) * Math.PI * 0.5);
            shaftGroup.add(stud);
        }

        // Sculpted mask brow plate (+Z front face)
        const browW = rTier * 1.78;
        const browH = 0.20 * S;
        const browD = rTier * 0.56;
        const brow = markNamedPart(makeMesh(
            `totem_tier_${t + 1}_brow`,
            bakeConvexEdgeHighlight(makeRoundedBox(browW, browH, browD, 0.038 * S, 2, L.smooth, 0.94)),
            tierPaintMat
        ));
        brow.position.set(0, yMid + 0.22 * S, rTier * 0.78);
        brow.rotation.x = 0.08;
        shaftGroup.add(brow);

        // Forehead geometric diamond inlay on brow
        const gemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.065 * S], [0.055 * S, 0], [0, 0.065 * S], [-0.055 * S, 0]
        ], 0.045 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.008 * S }));
        const foreheadGem = makeMesh(`totem_tier_${t + 1}_rune_gem`, gemGeo, isTop ? matGlow : matBrass, false);
        foreheadGem.position.set(0, yMid + 0.23 * S, rTier * 0.78 + browD * 0.5 + 0.006 * S);
        shaftGroup.add(foreheadGem);
        gemGeo.dispose();

        // Deep-set carved eye sockets + glowing spirit eyes
        const eyeX = rTier * 0.44;
        const eyeY = yMid + 0.06 * S;
        const eyeZ = rTier * 0.92;
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const socketBox = makeMesh(
                `totem_tier_${t + 1}_eye_socket_${side}`,
                makeRoundedBox(0.20 * S, 0.14 * S, 0.12 * S, 0.028 * S, 2, L.smooth),
                matWoodDark
            );
            socketBox.position.set(sgn * eyeX, eyeY, eyeZ);
            socketBox.rotation.y = sgn * 0.26;
            socketBox.rotation.z = sgn * (isTop ? -0.16 : 0.10);
            shaftGroup.add(socketBox);

            const eyeOrb = makeMesh(`totem_tier_${t + 1}_eye_glow_${side}`, eyeOrbGeo, matGlow, false);
            eyeOrb.position.set(sgn * (eyeX + 0.012 * S), eyeY, eyeZ + 0.056 * S);
            eyeOrb.rotation.y = sgn * 0.26;
            eyeOrb.rotation.z = sgn * (isTop ? -0.16 : 0.10);
            shaftGroup.add(eyeOrb);
        }

        // Signature Snout / Hooked Thunderbird Beak & Grinning Mouth
        if (isTop) {
            const beakPts = [
                [0, 0.14 * S],
                [0.34 * S, 0.06 * S],
                [0.42 * S, -0.06 * S],
                [0.36 * S, -0.20 * S],
                [0.24 * S, -0.14 * S],
                [0.16 * S, -0.06 * S],
                [0, -0.10 * S]
            ];
            const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakPts, 0.18 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }));
            const beak = markNamedPart(makeMesh('totem_thunderbird_beak', beakGeo, matBone));
            beak.position.set(0, yMid - 0.04 * S, rTier * 0.84);
            shaftGroup.add(beak);
            beakGeo.dispose();

            const beakBridge = makeMesh(
                'totem_thunderbird_beak_band',
                makeRoundedBox(0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S, 2, L.smooth),
                matBrass
            );
            beakBridge.position.set(0, yMid + 0.06 * S, rTier * 0.94);
            shaftGroup.add(beakBridge);
        } else {
            const snoutW = rTier * (t === 0 ? 1.18 : 0.96);
            const snoutH = 0.18 * S;
            const snoutD = (t === 0 ? 0.28 : 0.24) * S;
            const snout = makeMesh(
                `totem_tier_${t + 1}_snout`,
                bakeConvexEdgeHighlight(makeRoundedBox(snoutW, snoutH, snoutD, 0.036 * S, 2, L.smooth, 0.86)),
                tierAltMat
            );
            snout.position.set(0, yMid - 0.06 * S, rTier * 0.90);
            shaftGroup.add(snout);

            const mouthW = rTier * 1.24;
            const mouthH = 0.20 * S;
            const mouthD = 0.14 * S;
            const mouth = makeMesh(
                `totem_tier_${t + 1}_mouth_recess`,
                makeRecessedPanel(mouthW, mouthH, mouthD, 0.042 * S, 0.075 * S, 0.015 * S),
                matWoodDark
            );
            mouth.position.set(0, yMid - 0.24 * S, rTier * 0.88);
            shaftGroup.add(mouth);

            for (const sgn of [-1, 1]) {
                const fang = makeMesh(`totem_tier_${t + 1}_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matBone);
                fang.position.set(sgn * (mouthW * 0.28), yMid - 0.18 * S, rTier * 0.88 + mouthD * 0.28);
                shaftGroup.add(fang);
            }
        }

        // Side carved ear / cheek fins (±X)
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const fin = makeMesh(`totem_tier_${t + 1}_cheek_fin_${side}`, cheekFinGeo, tierAltMat);
            fin.position.set(sgn * (rTier * 0.86), yMid + 0.04 * S, 0.04 * S);
            fin.rotation.y = sgn > 0 ? 0.18 : Math.PI - 0.18;
            shaftGroup.add(fin);
        }

        // Back-of-pole carved spine rib & painted chevron band (back_34 polish)
        const spineRib = makeMesh(
            `totem_tier_${t + 1}_back_spine`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.tierH * 0.68, 0.12 * S, 0.025 * S, 2, L.smooth)),
            t % 2 === 0 ? matWoodDark : tierPaintMat
        );
        spineRib.position.set(0, yMid, -(rTier * 0.92));
        shaftGroup.add(spineRib);
    }
    rivetGeo.dispose();
    fangGeo.dispose();
    eyeOrbGeo.dispose();
    cheekFinGeo.dispose();

    // Back-face carved tribal medallion (mid-pole -Z) for rich back_34 view
    const backMedallionY = L.poleBodyStartY + L.tierH * 0.5;
    const backMedallion = makeMesh(
        'totem_back_medallion',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.20 * S, 0.05 * S], [0.17 * S, 0.068 * S], [0, 0.068 * S]
        ], 12)),
        matBrass
    );
    backMedallion.position.set(0, backMedallionY, -(L.rShaft * 0.96));
    backMedallion.rotation.x = -Math.PI * 0.5;
    shaftGroup.add(backMedallion);

    // 4. Thunderbird Crown Plume Crest (Top-down & Hero Silhouette)
    const crownBaseY = L.poleTopY - 0.05 * S;
    const featherCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.06 * S, 0],
        [0.06 * S, 0],
        [0.09 * S, L.crestH * 0.65],
        [0.02 * S, L.crestH],
        [-0.08 * S, L.crestH * 0.72]
    ], 0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S }));

    for (let f = -2; f <= 2; f++) {
        const crownMat = f === 0 ? matBone : (Math.abs(f) === 1 ? matPaintA : matPaintB);
        const plume = makeMesh(`totem_crown_plume_${f + 3}`, featherCrownGeo, crownMat);
        plume.position.set(f * 0.095 * S, crownBaseY, -Math.abs(f) * 0.035 * S);
        plume.rotation.z = -f * 0.22;
        plume.rotation.x = -0.14 - Math.abs(f) * 0.04;
        shaftGroup.add(plume);
    }
    featherCrownGeo.dispose();

    const crownCap = markNamedPart(makeMesh(
        'totem_crown_cap',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rShaft * 0.88, 0], [L.rShaft * 0.94, 0.08 * S], [L.rShaft * 0.72, 0.14 * S], [0, 0.14 * S]
        ], 12)),
        matPaintB
    ));
    crownCap.position.set(0, L.poleTopY - 0.08 * S, 0);
    shaftGroup.add(crownCap);

    // 5. Optional Structure: Spread Thunderbird Carved Wings & Ritual Brazier / Fetish Staff
    let wingsGroup = null;
    if (hasWingsAndBraziers) {
        wingsGroup = makeGroup('totem_wings_group');
        animGroup.add(wingsGroup);

        const wingY = L.poleBodyStartY + (L.tierCount - 1) * L.tierH + L.tierH * 0.44;
        const topR = L.rShaft * (1 - (L.tierCount - 1) * 0.045);
        const wSpan = L.wingSpan;
        const wH = L.wingH;

        const wingBasePts = [
            [0, -wH * 0.28],
            [wSpan * 0.34, -wH * 0.36],
            [wSpan * 0.62, -wH * 0.24],
            [wSpan * 0.86, -wH * 0.08],
            [wSpan, wH * 0.16],
            [wSpan * 0.88, wH * 0.38],
            [wSpan * 0.48, wH * 0.36],
            [0, wH * 0.26]
        ];
        const wingMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingBasePts, 0.11 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.025 * S }));

        const wingTrimPts = [
            [wSpan * 0.10, -wH * 0.14],
            [wSpan * 0.56, -wH * 0.12],
            [wSpan * 0.84, wH * 0.14],
            [wSpan * 0.76, wH * 0.28],
            [wSpan * 0.36, wH * 0.24],
            [wSpan * 0.08, wH * 0.14]
        ];
        const wingTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingTrimPts, 0.04 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.018 * S }));

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const wingPivot = makeGroup(`totem_wing_mount_${side}`);
            wingPivot.position.set(sgn * (topR * 0.82), wingY, -0.02 * S);
            wingPivot.rotation.y = sgn > 0 ? -0.16 : Math.PI + 0.16;
            wingsGroup.add(wingPivot);

            const tenon = makeMesh(
                `totem_wing_tenon_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.18 * S, 0.03 * S, 2, L.smooth)),
                matWoodDark
            );
            tenon.position.set(0.06 * S, 0, 0);
            wingPivot.add(tenon);

            const wingMain = markNamedPart(makeMesh(`totem_wing_blade_${side}`, wingMainGeo, matWood));
            wingPivot.add(wingMain);

            // Layered painted feather overlay stepped strictly proud (+Z and -Z) for zero Z-fighting
            const trimFront = makeMesh(`totem_wing_paint_f_${side}`, wingTrimGeo, matPaintA);
            trimFront.position.set(0, 0, 0.058 * S);
            const trimBack = makeMesh(`totem_wing_paint_b_${side}`, wingTrimGeo, matPaintB);
            trimBack.position.set(0, 0, -0.058 * S);
            wingPivot.add(trimFront, trimBack);

            const strap = makeMesh(
                `totem_wing_brass_strap_${side}`,
                makeRoundedBox(0.08 * S, wH * 0.52, 0.15 * S, 0.015 * S, 2, L.smooth),
                matBrass
            );
            strap.position.set(0.20 * S, 0.02 * S, 0);
            wingPivot.add(strap);
        }
        wingMainGeo.dispose();
        wingTrimGeo.dispose();

        // Hero Asymmetry 1: Stone Ritual Brazier clamped inside right-front plinth (-X, +Z)
        const rBrazier = 0.21 * S;
        const brazierDist = Math.min(L.rPlinthTop - rBrazier - 0.04 * S, L.rShaft + rBrazier + 0.16 * S);
        const brazierX = -brazierDist * 0.72;
        const brazierZ = brazierDist * 0.68;
        const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rBrazier * 0.78, 0],
            [rBrazier * 0.62, 0.12 * S],
            [rBrazier * 1.02, 0.24 * S],
            [rBrazier * 0.96, 0.32 * S],
            [rBrazier * 0.76, 0.32 * S],
            [rBrazier * 0.66, 0.22 * S],
            [0, 0.22 * S]
        ], 10));
        const brazier = markNamedPart(makeMesh('totem_ritual_brazier', brazierGeo, matStone));
        brazier.position.set(brazierX, L.plinthTopY - 0.02 * S, brazierZ);
        plinthGroup.add(brazier);

        const emberCoal = makeMesh(
            'totem_brazier_embers',
            makeSmoothBlob(rBrazier * 0.56, { wSeg: 10, hSeg: 7, amp: 0.16, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 707 }),
            matEmber, false
        );
        emberCoal.position.set(brazierX, L.plinthTopY + 0.24 * S, brazierZ);
        plinthGroup.add(emberCoal);

        const log1 = makeMesh(
            'totem_brazier_log_1',
            makeTaperedTube([[-0.12 * S, 0, -0.04 * S], [0.12 * S, 0.04 * S, 0.04 * S]], [0.024 * S, 0.020 * S], 6, 7),
            matWoodDark
        );
        log1.position.set(brazierX, L.plinthTopY + 0.26 * S, brazierZ);
        const log2 = makeMesh(
            'totem_brazier_log_2',
            makeTaperedTube([[-0.05 * S, 0.02 * S, 0.11 * S], [0.06 * S, 0.03 * S, -0.11 * S]], [0.022 * S, 0.022 * S], 6, 7),
            matWoodDark
        );
        log2.position.set(brazierX, L.plinthTopY + 0.26 * S, brazierZ);
        plinthGroup.add(log1, log2);

        // Hero Asymmetry 2: Leaning Ceremonial Fetish Staff clamped inside left-rear plinth (+X, -Z)
        const staffFootX = L.rPlinthTop * 0.58;
        const staffFootZ = -L.rPlinthTop * 0.42;
        const staffTopX = L.rPlinthTop * 0.78;
        const staffTopY = L.plinthTopY + 1.38 * S;
        const staffTopZ = -L.rPlinthTop * 0.30;
        makeStrutBetween(
            'totem_fetish_staff',
            [staffFootX, L.plinthTopY - 0.03 * S, staffFootZ],
            [staffTopX, staffTopY, staffTopZ],
            [0.036 * S, 0.024 * S],
            matWoodDark,
            { parent: plinthGroup, embed: 0.02 * S, radialSeg: 8 }
        );

        const staffRing = makeMesh(
            'totem_staff_brass_ring',
            makeLatheProfile([
                [0.022 * S, -0.025 * S], [0.046 * S, -0.025 * S], [0.046 * S, 0.025 * S], [0.022 * S, 0.025 * S]
            ], 10),
            matBrass
        );
        staffRing.position.set(staffTopX - 0.02 * S, staffTopY - 0.14 * S, staffTopZ - 0.01 * S);
        plinthGroup.add(staffRing);

        const charmGeo = makeLatheProfile([
            [0, 0], [0.048 * S, -0.04 * S], [0.036 * S, -0.18 * S], [0, -0.24 * S]
        ], 8);
        const charmA = makeMesh('totem_staff_charm_a', charmGeo, matBone);
        charmA.position.set(staffTopX + 0.04 * S, staffTopY - 0.14 * S, staffTopZ);
        charmA.rotation.z = 0.12;
        const charmB = makeMesh('totem_staff_charm_b', charmGeo, matPaintA);
        charmB.position.set(staffTopX - 0.05 * S, staffTopY - 0.16 * S, staffTopZ + 0.03 * S);
        charmB.rotation.z = -0.14;
        plinthGroup.add(charmA, charmB);
        charmGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinthBot + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.poleTopY + L.crestH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status', 'vfx_impact']
    });
    addSocket('vfx_emitter', animGroup, [0, L.plinthTopY + 0.42 * S, L.rShaft + 0.20 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider(plinthGroup, { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_totem_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    if (wingsGroup) {
        addAutoCollider(wingsGroup, { name: 'col_totem_wings', type: 'box', parentNode: animGroup, layer: 'architecture' });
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