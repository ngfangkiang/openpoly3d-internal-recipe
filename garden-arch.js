// Asset: garden_arch | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi timber & stone garden arch with climbing vines, cloud-puff blooms,
// stepped walkway, hanging brass lantern, side planters, and asymmetric garden birdhouse.

export const meta = {
    id: 'garden_arch',
    name: 'Garden Arch',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['garden', 'arch', 'trellis', 'pergola', 'nature', 'flowers', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_rose', options: ['cedar_rose', 'ivory_wisteria', 'iron_ivy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archWidth: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        archHeight: { type: 'number', group: 'proportion', default: 2.7, min: 2.3, max: 3.1, step: 0.2 },
        hasHangingLanternAndPlanters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Rose Arch',
            values: { colorway: 'cedar_rose', accentColor: '', archWidth: 2.2, archHeight: 2.7, hasHangingLanternAndPlanters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Trellis',
            values: { colorway: 'cedar_rose', accentColor: '', archWidth: 1.8, archHeight: 2.3, hasHangingLanternAndPlanters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Wisteria Pergola',
            values: { colorway: 'ivory_wisteria', accentColor: '', archWidth: 2.6, archHeight: 3.1, hasHangingLanternAndPlanters: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Ivy Arch',
            values: { colorway: 'iron_ivy', accentColor: '#FF9E2C', archWidth: 2.4, archHeight: 2.9, hasHangingLanternAndPlanters: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Open Arbor',
            values: { colorway: 'ivory_wisteria', accentColor: '#FF6B9E', archWidth: 2.4, archHeight: 2.5, hasHangingLanternAndPlanters: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['garden_wooden_bench', 'stone_garden_lantern', 'wooden_planter_box', 'cobblestone_garden_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_rose', 'ivory_wisteria', 'iron_ivy'], 'cedar_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archWidth = clamp(options.archWidth, 1.8, 2.6, 2.2);
    const archHeight = clamp(options.archHeight, 2.3, 3.1, 2.7);
    const hasHangingLanternAndPlanters = options.hasHangingLanternAndPlanters !== undefined ? Boolean(options.hasHangingLanternAndPlanters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archWidth, archHeight, hasHangingLanternAndPlanters, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_rose: {
            wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E',
            foliage: '#469643', foliageDark: '#2E6F40', bloom: '#E85A78',
            metal: '#C89B48', grass: '#56A846', soil: '#5A3D28', glow: '#FF9E2C'
        },
        ivory_wisteria: {
            wood: '#EDE4D3', woodDark: '#C8BA9F', stone: '#8B929C',
            foliage: '#4D9E52', foliageDark: '#337544', bloom: '#9C7CE8',
            metal: '#B8C4D0', grass: '#5EB24D', soil: '#5E422C', glow: '#FFD06B'
        },
        iron_ivy: {
            wood: '#444D58', woodDark: '#2F3640', stone: '#68707A',
            foliage: '#388547', foliageDark: '#235932', bloom: '#F2B84B',
            metal: '#D4A24C', grass: '#4A943E', soil: '#4E3624', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = archWidth * S;
    const totalH = archHeight * S;
    const archRise = Math.min(spanW * 0.44, totalH * 0.36);
    const L = strictLayout({
        S,
        spanW,
        halfSpan: spanW * 0.5,
        totalH,
        archRise,
        archD: 0.86 * S,
        halfD: 0.43 * S,
        plinthH: 0.24 * S,
        plinthW: (hasHangingLanternAndPlanters ? 0.96 : 0.62) * S,
        plinthD: 1.24 * S,
        walkH: 0.09 * S,
        walkD: 1.38 * S,
        postW: 0.14 * S,
        springY: totalH - archRise,
        rArchRib: 0.068 * S,
        rVine: 0.032 * S,
        rLantern: 0.14 * S,
        hasPlanters: hasHangingLanternAndPlanters ? 1 : 0
    });

    const isIronFrame = colorway === 'iron_ivy';
    const matWood = makeMat('mat_arch_wood', isIronFrame ? 'metal_hardware' : 'wood_natural', {
        color: pal.wood,
        roughness: isIronFrame ? 0.34 : 0.72,
        metalness: isIronFrame ? 0.52 : 0.03,
        hdrMetalness: isIronFrame ? 0.84 : 0.04,
        microKind: isIronFrame ? 'metal' : 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_arch_wood_trim', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGrass = makeMat('mat_arch_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.86, metalness: 0.02
    });
    const matSoil = makeMat('mat_arch_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01
    });
    const matFoliage = makeMat('mat_arch_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matFoliageDark = makeMat('mat_arch_foliage_dark', 'secondary_trim', {
        color: pal.foliageDark, roughness: 0.68, metalness: 0.02
    });
    const matBloom = makeMat('mat_arch_bloom', 'cloth_accent', {
        color: pal.bloom, roughness: 0.44, metalness: 0.04
    });
    const matMetal = makeMat('mat_arch_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGlow = makeMat('mat_arch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_rose;
        const g = rHex(applied.accentColor, p.glow);
        const iron = applied.colorway === 'iron_ivy';
        if (matByName.mat_arch_wood) {
            matByName.mat_arch_wood.color.set(p.wood);
            setBasePbr(matByName.mat_arch_wood, { roughness: iron ? 0.34 : 0.72, metalness: iron ? 0.52 : 0.03, hdrMetalness: iron ? 0.84 : 0.04 });
        }
        if (matByName.mat_arch_wood_trim) matByName.mat_arch_wood_trim.color.set(p.woodDark);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_foliage) matByName.mat_arch_foliage.color.set(p.foliage);
        if (matByName.mat_arch_foliage_dark) matByName.mat_arch_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_arch_bloom) matByName.mat_arch_bloom.color.set(p.bloom);
        if (matByName.mat_arch_metal) matByName.mat_arch_metal.color.set(p.metal);
        if (matByName.mat_arch_lantern_glow) {
            matByName.mat_arch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_arch_lantern_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Base: Walkway + Stepping Stones + Twin Pedestal Plinths
    const walkW = L.spanW + L.plinthW * 0.5;
    const walkway = markNamedPart(makeMesh('garden_walkway_base', makeRoundedBox(walkW, L.walkH, L.walkD, 0.04 * S, 2, 2.4), matGrass));
    walkway.position.set(0, L.walkH * 0.5, 0);
    animGroup.add(walkway);

    const stepStoneGeo = makeRoundedBox(0.68 * S, 0.06 * S, 0.34 * S, 0.025 * S, 2, 2.5);
    for (const [si, sz, sx] of [[1, -0.40 * S, -0.05 * S], [2, 0.0, 0.06 * S], [3, 0.40 * S, -0.03 * S]]) {
        const st = makeMesh(`walkway_step_stone_${si}`, stepStoneGeo, matStone);
        st.position.set(sx, L.walkH + 0.015 * S, sz);
        st.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const plinthOffsetX = L.halfSpan + (L.hasPlanters ? 0.14 * S : 0.0);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.05 * S, 2, 2.4, 0.92));
    const plinthCapGeo = makeRoundedBox(L.plinthW * 0.94, 0.05 * S, L.plinthD * 0.94, 0.02 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pl = markNamedPart(makeMesh(`arch_plinth_${tag}`, plinthGeo, matStone));
        pl.position.set(sgn * plinthOffsetX, L.plinthH * 0.5, 0);
        const cap = makeMesh(`arch_plinth_cap_${tag}`, plinthCapGeo, matStone);
        cap.position.set(sgn * plinthOffsetX, L.plinthH + 0.015 * S, 0);
        animGroup.add(pl, cap);
    }
    plinthGeo.dispose();
    plinthCapGeo.dispose();

    // 2. Twin Trellis Columns, Collars, Hardware Brackets & Side Lattice
    const postBaseY = L.plinthH + 0.01 * S;
    const postH = L.springY - postBaseY + 0.04 * S;
    const postZ = L.halfD - L.postW * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.024 * S, 2, 2.5));
    const collarGeo = makeRoundedBox(L.postW + 0.05 * S, 0.08 * S, L.postW + 0.05 * S, 0.02 * S, 2, 2.5);
    const bracketGeo = makeRoundedBox(L.postW + 0.07 * S, 0.07 * S, L.postW + 0.07 * S, 0.015 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx < 0 ? 'l' : 'r';
        const px = sx * L.halfSpan;
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(`arch_post_${sideTag}_${fbTag}`, postGeo, matWood));
            post.position.set(px, postBaseY + postH * 0.5, sz * postZ);
            const botCol = makeMesh(`post_collar_bot_${sideTag}_${fbTag}`, collarGeo, matWoodDark);
            botCol.position.set(px, postBaseY + 0.05 * S, sz * postZ);
            const topCol = makeMesh(`post_collar_top_${sideTag}_${fbTag}`, collarGeo, matWoodDark);
            topCol.position.set(px, L.springY - 0.05 * S, sz * postZ);
            const brk = makeMesh(`post_bracket_${sideTag}_${fbTag}`, bracketGeo, matMetal);
            brk.position.set(px, L.springY - 0.14 * S, sz * postZ);
            animGroup.add(post, botCol, topCol, brk);
        }

        const railCount = 4;
        const railSpanD = L.archD - L.postW * 0.7;
        const railGeo = makeRoundedBox(0.055 * S, 0.065 * S, railSpanD, 0.014 * S, 1, 2.5);
        for (let r = 0; r < railCount; r++) {
            const ry = postBaseY + 0.24 * S + (r / (railCount - 1)) * (postH - 0.46 * S);
            const rail = makeMesh(`trellis_rail_${sideTag}_${r + 1}`, railGeo, matWoodDark);
            rail.position.set(px, ry, 0);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const slatH = postH - 0.42 * S;
        const slatGeo = makeRoundedBox(0.036 * S, slatH, 0.044 * S, 0.008 * S, 1, 2.5);
        for (const [si, szOff] of [[1, -0.17 * S], [2, 0.0], [3, 0.17 * S]]) {
            const slat = makeMesh(`trellis_slat_${sideTag}_${si}`, slatGeo, matWood);
            slat.position.set(px + sx * 0.032 * S, postBaseY + 0.21 * S + slatH * 0.5, szOff);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }
    postGeo.dispose();
    collarGeo.dispose();
    bracketGeo.dispose();

    // 3. Sweeping Curved Arch Ribs, Overhead Pergola Purlins & Keystone Crest
    const archSamples = 18;
    const archPtsF = [];
    const archPtsB = [];
    for (let i = 0; i <= archSamples; i++) {
        const t = i / archSamples;
        const ang = Math.PI * (1 - t);
        const ax = Math.cos(ang) * L.halfSpan;
        const ay = L.springY - 0.03 * S + Math.sin(ang) * (L.archRise + 0.03 * S);
        archPtsF.push([ax, ay, postZ]);
        archPtsB.push([ax, ay, -postZ]);
    }
    const ribF = markNamedPart(makeMesh('arch_rib_front', makeTaperedTube(archPtsF, L.rArchRib, 24, 10, { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1], capEnds: true }), matWood));
    const ribB = markNamedPart(makeMesh('arch_rib_back', makeTaperedTube(archPtsB, L.rArchRib, 24, 10, { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1], capEnds: true }), matWood));
    animGroup.add(ribF, ribB);

    const purlinCount = 7;
    const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, L.archD + 0.34 * S, 0.022 * S, 2, 2.5));
    for (let p = 0; p < purlinCount; p++) {
        const u = (p + 0.5) / purlinCount;
        const ang = Math.PI * (0.14 + u * 0.72);
        const px = Math.cos(ang) * (L.halfSpan + 0.02 * S);
        const py = L.springY + Math.sin(ang) * (L.archRise + 0.06 * S);
        const purlin = makeMesh(`arch_purlin_${p + 1}`, purlinGeo, matWoodDark);
        purlin.position.set(px, py, 0);
        purlin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(purlin);
    }
    purlinGeo.dispose();

    const ksW = 0.26 * S;
    const ksH = 0.30 * S;
    const ksPts = [
        [-ksW * 0.38, -ksH * 0.45],
        [ksW * 0.38, -ksH * 0.45],
        [ksW * 0.54, ksH * 0.25],
        [0, ksH * 0.55],
        [-ksW * 0.54, ksH * 0.25]
    ];
    const ksGeo = makeBeveledExtrude(ksPts, 0.09 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const keystoneF = markNamedPart(makeMesh('arch_keystone_front', ksGeo, matWoodDark));
    keystoneF.position.set(0, L.totalH + 0.03 * S, postZ + 0.045 * S);
    const keystoneB = makeMesh('arch_keystone_back', ksGeo, matWoodDark);
    keystoneB.position.set(0, L.totalH + 0.03 * S, -postZ - 0.045 * S);
    animGroup.add(keystoneF, keystoneB);
    ksGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_arch_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.woodDark, primaryColor: '#F3D27A', accentColor: pal.bloom });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('arch_keystone_emblem', keystoneF, emblemMat, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Climbing Vines, Asymmetric Cloud-Puff Foliage & Blossoms (Front, Back & Top-Down Polish)
    const vinePtsL = [];
    for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        if (t <= 0.62) {
            const u = t / 0.62;
            const vy = postBaseY + 0.12 * S + u * (L.springY - postBaseY);
            const twist = u * Math.PI * 2.2;
            vinePtsL.push([-L.halfSpan + Math.cos(twist) * 0.13 * S, vy, postZ * 0.65 + Math.sin(twist) * 0.18 * S]);
        } else {
            const u = (t - 0.62) / 0.38;
            const ang = Math.PI * (1 - u * 0.56);
            vinePtsL.push([Math.cos(ang) * (L.halfSpan + 0.05 * S), L.springY + Math.sin(ang) * (L.archRise + 0.07 * S), postZ * (0.65 - u * 0.95)]);
        }
    }
    const vineL = markNamedPart(makeMesh('climbing_vine_l', makeTaperedTube(vinePtsL, [L.rVine * 1.2, L.rVine, L.rVine * 0.65], 24, 7, { capEnds: true }), matFoliageDark));
    animGroup.add(vineL);

    const vinePtsR = [];
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const vy = postBaseY + 0.15 * S + u * (L.springY - postBaseY + L.archRise * 0.36);
        const twist = u * Math.PI * 1.6 + 0.8;
        const archPush = Math.max(0, u - 0.72) * 0.65 * S;
        vinePtsR.push([L.halfSpan - archPush + Math.cos(twist) * 0.12 * S, vy, -postZ * 0.55 + Math.sin(twist) * 0.22 * S]);
    }
    const vineR = markNamedPart(makeMesh('climbing_vine_r', makeTaperedTube(vinePtsR, [L.rVine * 1.1, L.rVine * 0.85, L.rVine * 0.55], 18, 7, { capEnds: true }), matFoliageDark));
    animGroup.add(vineR);

    const foliageSpecs = [
        [-L.halfSpan - 0.04 * S, postBaseY + 0.72 * S, postZ * 0.55, 0.24 * S, 1.15, 0.95, 1.25, 0],
        [-L.halfSpan + 0.05 * S, postBaseY + 1.32 * S, -postZ * 0.35, 0.26 * S, 1.1, 1.0, 1.2, 1],
        [-L.halfSpan + 0.06 * S, L.springY + 0.06 * S, postZ * 0.48, 0.29 * S, 1.25, 0.92, 1.15, 0],
        [-L.halfSpan * 0.64, L.springY + L.archRise * 0.76, postZ * 0.28, 0.30 * S, 1.3, 0.85, 1.2, 0],
        [-L.halfSpan * 0.22, L.totalH + 0.08 * S, -postZ * 0.22, 0.32 * S, 1.35, 0.82, 1.25, 1],
        [L.halfSpan * 0.32, L.springY + L.archRise * 0.92, postZ * 0.35, 0.25 * S, 1.25, 0.85, 1.15, 0],
        [L.halfSpan - 0.04 * S, L.springY + 0.04 * S, -postZ * 0.45, 0.27 * S, 1.18, 0.95, 1.2, 1],
        [L.halfSpan + 0.03 * S, postBaseY + 0.95 * S, -postZ * 0.52, 0.22 * S, 1.1, 0.95, 1.15, 0]
    ];
    for (let fi = 0; fi < foliageSpecs.length; fi++) {
        const [fx, fy, fz, fr, sx, sy, sz, dark] = foliageSpecs[fi];
        const geo = makeSmoothBlob(fr, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.3, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + fi * 17 });
        const puff = makeMesh(`vine_foliage_${fi + 1}`, geo, dark ? matFoliageDark : matFoliage);
        puff.position.set(fx, fy, fz);
        puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(puff);
    }

    const bloomGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.1, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15, seed: 42 });
    const bloomCoords = [
        [-L.halfSpan - 0.12 * S, postBaseY + 0.82 * S, postZ * 0.82],
        [-L.halfSpan + 0.12 * S, postBaseY + 1.44 * S, -postZ * 0.62],
        [-L.halfSpan + 0.04 * S, L.springY + 0.20 * S, postZ * 0.76],
        [-L.halfSpan * 0.66, L.springY + L.archRise * 0.88, postZ * 0.56],
        [-L.halfSpan * 0.28, L.totalH + 0.24 * S, 0.08 * S],
        [-L.halfSpan * 0.12, L.totalH + 0.22 * S, -postZ * 0.46],
        [L.halfSpan * 0.34, L.springY + L.archRise * 1.02, postZ * 0.58],
        [L.halfSpan - 0.06 * S, L.springY + 0.18 * S, -postZ * 0.74],
        [L.halfSpan + 0.10 * S, postBaseY + 1.05 * S, -postZ * 0.72]
    ];
    for (let bi = 0; bi < bloomCoords.length; bi++) {
        const [bx, by, bz] = bloomCoords[bi];
        const fl = makeMesh(`arch_bloom_${bi + 1}`, bloomGeo, matBloom);
        fl.position.set(bx, by, bz);
        fl.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI * 2, (rand() - 0.5) * 0.4);
        animGroup.add(fl);
    }
    bloomGeo.dispose();

    // 5. Structure Toggle: Hanging Brass Lantern + Twin Flared Side Planters + Asymmetric Birdhouse
    if (hasHangingLanternAndPlanters) {
        const lanternTopY = L.totalH - 0.06 * S;
        const lanternCenterY = lanternTopY - 0.38 * S;
        makeStrutBetween('lantern_chain_rod', [0, lanternTopY + 0.08 * S, 0], [0, lanternCenterY + 0.16 * S, 0], 0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

        const capPts = [
            [0, 0.16 * S], [0.045 * S, 0.15 * S], [0.065 * S, 0.11 * S],
            [0.145 * S, 0.04 * S], [0.16 * S, 0.0], [0, 0.0]
        ];
        const lanCap = markNamedPart(makeMesh('garden_lantern_cap', makeLatheProfile(capPts, 8), matMetal));
        lanCap.position.set(0, lanternCenterY + 0.08 * S, 0);
        animGroup.add(lanCap);

        const basePts = [
            [0, -0.09 * S], [0.04 * S, -0.06 * S], [0.13 * S, 0.0],
            [0.145 * S, 0.03 * S], [0, 0.03 * S]
        ];
        const lanBase = makeMesh('garden_lantern_base', makeLatheProfile(basePts, 8), matMetal);
        lanBase.position.set(0, lanternCenterY - 0.12 * S, 0);
        animGroup.add(lanBase);

        const lanGlowGeo = makeLatheProfile([
            [0, -0.10 * S], [0.095 * S, -0.095 * S], [0.112 * S, 0.0], [0.095 * S, 0.095 * S], [0, 0.10 * S]
        ], 8);
        const lanGlow = markNamedPart(makeMesh('garden_lantern_core', lanGlowGeo, matGlow, false));
        lanGlow.position.set(0, lanternCenterY - 0.01 * S, 0);
        animGroup.add(lanGlow);

        for (let k = 0; k < 4; k++) {
            const ang = (k + 0.5) * Math.PI * 0.5;
            const rx = Math.cos(ang) * 0.125 * S;
            const rz = Math.sin(ang) * 0.125 * S;
            makeStrutBetween(`lantern_rib_${k + 1}`, [rx, lanternCenterY - 0.10 * S, rz], [rx, lanternCenterY + 0.09 * S, rz], 0.011 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        }

        // Side planter boxes seated strictly inside the plinth outer footprint
        const pBoxW = 0.42 * S;
        const pBoxH = 0.36 * S;
        const pBoxD = 0.72 * S;
        const planterGeo = makeRecessedPanel(pBoxW, pBoxH, pBoxD, 0.05 * S, 0.09 * S, 0.018 * S, { upAxis: '+y' });
        const soilGeo = makeRoundedBox(pBoxW - 0.11 * S, 0.05 * S, pBoxD - 0.11 * S, 0.012 * S, 1, 2.5);
        const shrubGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.45, seed: 77 });
        const planterBloomGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.8, scaleZ: 1.1, seed: 88 });

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * (plinthOffsetX + L.plinthW * 0.5 - pBoxW * 0.5 - 0.04 * S);
            const py = L.plinthH + 0.03 * S + pBoxH * 0.5;
            const pBox = markNamedPart(makeMesh(`garden_planter_${tag}`, planterGeo, matWoodDark));
            pBox.position.set(px, py, 0);
            const soil = makeMesh(`planter_soil_${tag}`, soilGeo, matSoil);
            soil.position.set(px, py + pBoxH * 0.5 - 0.065 * S, 0);
            const shrub = makeMesh(`planter_shrub_${tag}`, shrubGeo, matFoliage);
            shrub.position.set(px, py + pBoxH * 0.5 + 0.07 * S, 0);
            animGroup.add(pBox, soil, shrub);

            for (const [fbi, fz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
                const pb = makeMesh(`planter_bloom_${tag}_${fbi}`, planterBloomGeo, matBloom);
                pb.position.set(px + sgn * 0.04 * S, py + pBoxH * 0.5 + 0.18 * S, fz);
                animGroup.add(pb);
            }
        }
        planterGeo.dispose();
        soilGeo.dispose();
        shrubGeo.dispose();
        planterBloomGeo.dispose();

        // Hero Asymmetric Accent: Miniature Birdhouse mounted on right outer post (+X)
        const bhX = L.halfSpan + L.postW * 0.5 + 0.14 * S;
        const bhY = postBaseY + postH * 0.66;
        const bhZ = postZ;
        makeStrutBetween('birdhouse_bracket', [L.halfSpan, bhY - 0.11 * S, bhZ], [bhX, bhY - 0.11 * S, bhZ], 0.026 * S, matMetal, { parent: animGroup, embed: 0.03 * S });
        const bhBody = markNamedPart(makeMesh('garden_birdhouse_body', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.025 * S, 2, 2.5, 0.94), matWood));
        bhBody.position.set(bhX, bhY, bhZ);
        const bhRoof = makeMesh('garden_birdhouse_roof', makeFlaredRoof(0.32 * S, 0.14 * S, 0.32 * S, 0.032 * S, 0.015 * S, { ridgeAxis: 'x' }), matWoodDark);
        bhRoof.position.set(bhX, bhY + 0.11 * S, bhZ);
        const bhHole = makeMesh('garden_birdhouse_hole', makeRoundedBox(0.068 * S, 0.068 * S, 0.04 * S, 0.028 * S, 1, 2.5), matSoil);
        bhHole.position.set(bhX, bhY + 0.02 * S, bhZ + 0.105 * S);
        makeStrutBetween('birdhouse_perch', [bhX, bhY - 0.05 * S, bhZ + 0.09 * S], [bhX, bhY - 0.05 * S, bhZ + 0.18 * S], 0.012 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(bhBody, bhRoof, bhHole);
    }

    // 6. Standard Sockets & Walkable 3-Part Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.walkH, L.walkD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.totalH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('lantern_hook', animGroup, [0, L.totalH - 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const pillarColW = L.plinthW;
    const pillarColH = L.springY;
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup,
        center: [-plinthOffsetX, pillarColH * 0.5, 0],
        halfExtents: [pillarColW * 0.5, pillarColH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup,
        center: [plinthOffsetX, pillarColH * 0.5, 0],
        halfExtents: [pillarColW * 0.5, pillarColH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_crown', type: 'box', parentNode: animGroup,
        center: [0, L.springY + L.archRise * 0.55, 0],
        halfExtents: [L.halfSpan + 0.16 * S, L.archRise * 0.55, (L.archD + 0.34 * S) * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}