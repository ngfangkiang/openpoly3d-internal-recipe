// Asset: arcane_mage_tower | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'arcane_mage_tower',
    name: 'Arcane Mage Tower',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'arcane_beacon', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'mage', 'arcane', 'fantasy', 'elven', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_sapphire', options: ['astral_sapphire', 'amethyst_coven', 'emerald_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerFloors: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        spireStyle: { type: 'select', group: 'structure', default: 'wizard_cone', options: ['wizard_cone', 'celestial_orrery'] },
        hasSideObservatory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Sapphire Spire',
            values: { colorway: 'astral_sapphire', accentColor: '', towerFloors: 3, spireStyle: 'wizard_cone', hasSideObservatory: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Watchtower',
            values: { colorway: 'emerald_sanctum', accentColor: '', towerFloors: 2, spireStyle: 'wizard_cone', hasSideObservatory: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Archmage Grand Orrery',
            values: { colorway: 'amethyst_coven', accentColor: '', towerFloors: 4, spireStyle: 'celestial_orrery', hasSideObservatory: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Vigil',
            values: { colorway: 'astral_sapphire', accentColor: '#00E5FF', towerFloors: 3, spireStyle: 'celestial_orrery', hasSideObservatory: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solitary Emerald Spire',
            values: { colorway: 'emerald_sanctum', accentColor: '#FF3B6B', towerFloors: 3, spireStyle: 'wizard_cone', hasSideObservatory: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_spellbook_pedestal', 'elven_mana_crystal_cluster', 'fantasy_alchemist_stall', 'stylized_mage_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        inferWorldTerrainRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_sapphire', 'amethyst_coven', 'emerald_sanctum'], 'astral_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerFloors = clampInt(options.towerFloors, 2, 4, 3);
    const spireStyle = pick(options.spireStyle, ['wizard_cone', 'celestial_orrery'], 'wizard_cone');
    const hasSideObservatory = options.hasSideObservatory !== undefined ? Boolean(options.hasSideObservatory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerFloors, spireStyle, hasSideObservatory, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        astral_sapphire: { stone: '#DFD8CE', stoneDark: '#5A6475', roof: '#2B4E8C', cloth: '#C93B4B', glow: '#00E5FF', glass: '#8FD3F4' },
        amethyst_coven: { stone: '#DDD5E0', stoneDark: '#5A506B', roof: '#653A8A', cloth: '#D4A24C', glow: '#FF3B6B', glass: '#D8A6F5' },
        emerald_sanctum: { stone: '#D8DFD4', stoneDark: '#52665E', roof: '#2A6E56', cloth: '#D4A24C', glow: '#48FFB8', glass: '#8FE8D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_sapphire;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 1.32 * S;
    const shaftH = towerFloors * floorH;
    const plinthH = 0.28 * S;
    const plinthStepH = 0.22 * S;
    const shaftBaseY = plinthH + plinthStepH - 0.02 * S;
    const shaftTopY = shaftBaseY + shaftH;

    const L = strictLayout({
        S,
        towerFloors,
        plinthH,
        plinthStepH,
        rPlinthOuter: 2.65 * S,
        rPlinthInner: 2.18 * S,
        shaftBaseY,
        shaftTopY,
        floorH,
        shaftH,
        rBase: 1.56 * S,
        rWaist: 1.28 * S,
        rNeck: 1.34 * S,
        rGallery: 1.66 * S,
        galleryH: 0.34 * S,
        parapetH: 0.44 * S,
        spireH: 2.75 * S,
        rSpireBase: 1.88 * S,
        orreryH: 2.35 * S,
        rOrrery: 1.24 * S
    });

    const evalShaftR = (yWorld) => {
        const u = Math.max(0, Math.min(1, (yWorld - L.shaftBaseY) / L.shaftH));
        if (u < 0.55) {
            const t = u / 0.55;
            const s = t * t * (3 - 2 * t);
            return L.rBase + (L.rWaist - L.rBase) * s;
        }
        if (u < 0.86) {
            const t = (u - 0.55) / 0.31;
            const s = t * t * (3 - 2 * t);
            return L.rWaist + (L.rNeck - L.rWaist) * s;
        }
        const t = (u - 0.86) / 0.14;
        const s = t * t * (3 - 2 * t);
        return L.rNeck + (L.rGallery - L.rNeck) * s;
    };

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.44, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: '#6B4527', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_tower_foliage', 'primary_surface', {
        color: '#4F9E4A', roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_sapphire;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_glass) matByName.mat_tower_glass.color.set(p.glass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.32);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth & Entry Steps
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinthOuter, 0], [L.rPlinthOuter, L.plinthH * 0.78],
        [L.rPlinthOuter - 0.08 * S, L.plinthH], [0, L.plinthH]
    ], 12);
    const plinthBase = markNamedPart(makeMesh('tower_plinth_base', plinthBaseGeo, matStoneDark));
    animGroup.add(plinthBase);

    const plinthUpperGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S], [L.rPlinthInner, L.plinthH - 0.015 * S],
        [L.rPlinthInner, L.plinthH + L.plinthStepH * 0.80],
        [L.rPlinthInner - 0.07 * S, L.plinthH + L.plinthStepH], [0, L.plinthH + L.plinthStepH]
    ], 12);
    const plinthUpper = markNamedPart(makeMesh('tower_plinth_upper', plinthUpperGeo, matStoneDark));
    animGroup.add(plinthUpper);

    const step1 = makeMesh('entry_step_lower', makeRoundedBox(1.48 * S, L.plinthH * 0.72, 0.54 * S, 0.03 * S, 2, 2.4), matStone);
    step1.position.set(0, L.plinthH * 0.36, L.rPlinthOuter - 0.32 * S);
    const step2 = makeMesh('entry_step_upper', makeRoundedBox(1.30 * S, L.plinthStepH * 0.86, 0.48 * S, 0.03 * S, 2, 2.4), matStone);
    step2.position.set(0, L.plinthH + L.plinthStepH * 0.43, L.rPlinthInner - 0.16 * S);
    animGroup.add(step1, step2);

    // 2. Primary Tower Shaft, Dado, Buttresses & Belt Courses
    const shaftPts = [[0, 0]];
    const shaftSegs = 16;
    for (let i = 0; i <= shaftSegs; i++) {
        const yOff = (i / shaftSegs) * L.shaftH;
        shaftPts.push([evalShaftR(L.shaftBaseY + yOff), yOff]);
    }
    shaftPts.push([0, L.shaftH]);
    const shaftMesh = markNamedPart(makeMesh('tower_main_shaft', makeLatheProfile(shaftPts, 16), matStone));
    shaftMesh.position.set(0, L.shaftBaseY, 0);
    animGroup.add(shaftMesh);

    const dadoH = 0.68 * S;
    const dadoGeo = makeLatheProfile([
        [0, 0], [L.rBase + 0.08 * S, 0], [L.rBase + 0.07 * S, dadoH * 0.84],
        [evalShaftR(L.shaftBaseY + dadoH) + 0.02 * S, dadoH], [0, dadoH]
    ], 16);
    const dadoMesh = makeMesh('tower_base_dado', dadoGeo, matStoneDark);
    dadoMesh.position.set(0, L.shaftBaseY, 0);
    animGroup.add(dadoMesh);

    const buttressH = Math.min(L.shaftH * 0.56, 2.15 * S);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, buttressH, 0.48 * S, 0.04 * S, 2, 2.45, 0.68));
    for (let b = 0; b < 4; b++) {
        const ang = Math.PI * 0.25 + b * Math.PI * 0.5;
        const rB = L.rBase - 0.04 * S;
        const bm = makeMesh(`tower_buttress_${b + 1}`, buttressGeo, matStoneDark);
        bm.position.set(Math.sin(ang) * rB, L.shaftBaseY + buttressH * 0.5 - 0.02 * S, Math.cos(ang) * rB);
        bm.rotation.y = ang;
        animGroup.add(bm);
    }
    buttressGeo.dispose();

    for (let fl = 1; fl < L.towerFloors; fl++) {
        const yBelt = L.shaftBaseY + fl * L.floorH;
        const rBelt = evalShaftR(yBelt);
        const beltGeo = makeLatheProfile([
            [0, -0.09 * S], [rBelt + 0.07 * S, -0.09 * S],
            [rBelt + 0.11 * S, 0], [rBelt + 0.07 * S, 0.09 * S], [0, 0.09 * S]
        ], 16);
        const belt = makeMesh(`tower_belt_course_${fl}`, beltGeo, matStoneDark);
        belt.position.set(0, yBelt, 0);
        animGroup.add(belt);
    }

    // 3. Recessed Front Portal, Arch Door, Porch Canopy, Arcane Crest & Braziers (+Z)
    const portalW = 1.18 * S;
    const portalH = 1.72 * S;
    const portalD = 0.34 * S;
    const portalZ = L.rBase + 0.06 * S;
    const portalFrame = markNamedPart(makeMesh(
        'tower_portal_frame',
        makeRecessedPanel(portalW, portalH, portalD, 0.14 * S, 0.20 * S, 0.024 * S),
        matStoneDark
    ));
    portalFrame.position.set(0, L.shaftBaseY + portalH * 0.5, portalZ);
    animGroup.add(portalFrame);

    const doorLeaf = markNamedPart(makeMesh('tower_portal_door', makeRoundedBox(0.86 * S, 1.44 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimber));
    doorLeaf.position.set(0, L.shaftBaseY + 0.76 * S, portalZ + 0.03 * S);
    animGroup.add(doorLeaf);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.5));
    for (const [si, sy] of [[1, 0.42 * S], [2, 1.12 * S]]) {
        const strap = makeMesh(`portal_door_strap_${si}`, strapGeo, matBrass);
        strap.position.set(0, L.shaftBaseY + sy, portalZ + 0.075 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const knockerRing = makeMesh('portal_knocker_ring', makeTaperedTube([
        [-0.07 * S, 0.05 * S, 0], [0, -0.08 * S, 0], [0.07 * S, 0.05 * S, 0], [0, 0.09 * S, 0]
    ], 0.018 * S, 12, 8, { closed: true }), matBrass);
    knockerRing.position.set(0.18 * S, L.shaftBaseY + 0.78 * S, portalZ + 0.095 * S);
    animGroup.add(knockerRing);

    const porchHood = makeMesh('portal_porch_hood', makeRoundedBox(1.54 * S, 0.14 * S, 0.68 * S, 0.035 * S, 2, 2.4), matRoof);
    porchHood.position.set(0, L.shaftBaseY + portalH + 0.06 * S, portalZ + 0.24 * S);
    porchHood.rotation.x = 0.26;
    animGroup.add(porchHood);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `portal_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.58 * S, L.shaftBaseY + portalH - 0.36 * S, L.rBase - 0.04 * S],
            [sgn * 0.58 * S, L.shaftBaseY + portalH - 0.02 * S, portalZ + 0.48 * S],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const crestBoss = makeMesh('portal_crest_boss', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.07 * S], [0.24 * S, 0.09 * S], [0, 0.09 * S]
    ], 16), matStoneDark);
    crestBoss.rotation.x = Math.PI * 0.5;
    crestBoss.position.set(0, L.shaftBaseY + portalH + 0.36 * S, evalShaftR(L.shaftBaseY + portalH + 0.36 * S) + 0.02 * S);
    animGroup.add(crestBoss);

    const filigreeMat = makeCanvasDecal('mat_tower_filigree', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.roof, primaryColor: '#E6B84C', accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('portal_arcane_crest', crestBoss, filigreeMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const brazierPedGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.14 * S, 0.46 * S],
        [0.24 * S, 0.56 * S], [0.20 * S, 0.62 * S], [0, 0.60 * S]
    ], 10);
    const brazierFlameGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.12 * S, 0.12 * S], [0.06 * S, 0.30 * S], [0, 0.40 * S]
    ], 6)));
    for (const sgn of [-1, 1]) {
        const bx = sgn * 0.94 * S;
        const bz = L.rPlinthInner - 0.18 * S;
        const ped = makeMesh(`entry_brazier_${sgn > 0 ? 'l' : 'r'}`, brazierPedGeo, matStoneDark);
        ped.position.set(bx, L.plinthH + L.plinthStepH - 0.02 * S, bz);
        const flame = makeMesh(`entry_brazier_flame_${sgn > 0 ? 'l' : 'r'}`, brazierFlameGeo, matGlow, false);
        flame.position.set(bx, L.plinthH + L.plinthStepH + 0.56 * S, bz);
        animGroup.add(ped, flame);
    }
    brazierPedGeo.dispose();
    brazierFlameGeo.dispose();

    // 4. Multi-Floor Recessed Lancet Windows & Back-3/4 Guild Banner
    const winFrameGeo = makeRecessedPanel(0.56 * S, 0.86 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S);
    const winGlowGeo = makeRoundedBox(0.36 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.68 * S, 0.09 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const winBarGeo = makeRoundedBox(0.04 * S, 0.64 * S, 0.05 * S, 0.008 * S, 1, 2.5);

    for (let fl = 0; fl < L.towerFloors; fl++) {
        const yWin = L.shaftBaseY + fl * L.floorH + L.floorH * 0.54;
        const rWin = evalShaftR(yWin);
        const angles = fl === 0 ? [Math.PI * 0.5, Math.PI, -Math.PI * 0.5] : [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
        for (const [ai, ang] of angles.entries()) {
            if (hasSideObservatory && fl === L.towerFloors - 1 && Math.abs(ang - Math.PI * 0.5) < 0.05) continue;
            const wx = Math.sin(ang) * (rWin + 0.04 * S);
            const wz = Math.cos(ang) * (rWin + 0.04 * S);
            const wf = makeMesh(`tower_win_f${fl + 1}_${ai + 1}`, winFrameGeo, matStoneDark);
            wf.position.set(wx, yWin, wz);
            wf.rotation.y = ang;
            const wg = makeMesh(`tower_win_glow_f${fl + 1}_${ai + 1}`, winGlowGeo, matGlow, false);
            wg.position.set(Math.sin(ang) * (rWin + 0.05 * S), yWin, Math.cos(ang) * (rWin + 0.05 * S));
            wg.rotation.y = ang;
            const wb = makeMesh(`tower_win_mullion_f${fl + 1}_${ai + 1}`, winBarGeo, matBrass);
            wb.position.set(Math.sin(ang) * (rWin + 0.09 * S), yWin, Math.cos(ang) * (rWin + 0.09 * S));
            wb.rotation.y = ang;
            const ws = makeMesh(`tower_win_sill_f${fl + 1}_${ai + 1}`, winSillGeo, matStoneDark);
            ws.position.set(Math.sin(ang) * (rWin + 0.07 * S), yWin - 0.44 * S, Math.cos(ang) * (rWin + 0.07 * S));
            ws.rotation.y = ang;
            animGroup.add(wf, wg, wb, ws);
        }
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winSillGeo.dispose();
    winBarGeo.dispose();

    // Back (-Z) Guild Banner for strong Back-3/4 silhouette
    const bannerTopY = L.shaftBaseY + Math.min(L.shaftH - 0.45 * S, 2.35 * S);
    const rBanner = evalShaftR(bannerTopY) + 0.16 * S;
    const bannerRod = makeMesh('back_banner_rod', makeRoundedBox(0.84 * S, 0.06 * S, 0.06 * S, 0.02 * S, 1, 2.5), matBrass);
    bannerRod.position.set(0, bannerTopY, -rBanner);
    animGroup.add(bannerRod);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `back_banner_mount_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, bannerTopY, -evalShaftR(bannerTopY) + 0.05 * S],
            [sgn * 0.34 * S, bannerTopY, -rBanner],
            0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
    }
    const bannerGeo = makeSubdividedSheet(0.68 * S, 1.24 * S, 0.03 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
    });
    const backBanner = markNamedPart(makeMesh('back_guild_banner', bannerGeo, matCloth));
    backBanner.position.set(0, bannerTopY - 0.02 * S, -rBanner - 0.01 * S);
    backBanner.rotation.y = Math.PI;
    animGroup.add(backBanner);

    // 5. Helical Brass Rune Conduit hugging the curved tower shaft
    const helixGeo = wrapRibbonOnSurface(
        (y) => evalShaftR(y),
        L.shaftBaseY + dadoH + 0.12 * S,
        L.shaftTopY - 0.42 * S,
        { turns: 1.15, samples: 44, thickness: 0.045 * S, width: 0.10 * S, embed: 0.012 * S, startDeg: 35, profile: 'strap' }
    );
    const helixMesh = markNamedPart(makeMesh('tower_arcane_conduit', helixGeo, matBrass));
    animGroup.add(helixMesh);

    // 6. Upper Corbelled Gallery Deck, Corbels & Parapet Merlons
    const galleryDeckGeo = makeLatheProfile([
        [0, 0], [L.rGallery + 0.16 * S, 0], [L.rGallery + 0.22 * S, L.galleryH * 0.65],
        [L.rGallery + 0.18 * S, L.galleryH], [0, L.galleryH]
    ], 16);
    const galleryDeck = markNamedPart(makeMesh('tower_gallery_deck', galleryDeckGeo, matStoneDark));
    galleryDeck.position.set(0, L.shaftTopY - 0.04 * S, 0);
    animGroup.add(galleryDeck);

    const deckTopY = L.shaftTopY - 0.04 * S + L.galleryH;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.parapetH, 0.24 * S, 0.035 * S, 2, 2.45));
    const capGeo = makeRoundedBox(0.52 * S, 0.08 * S, 0.30 * S, 0.02 * S, 1, 2.5);
    const rParapet = L.rGallery + 0.04 * S;
    for (let m = 0; m < 8; m++) {
        const ang = (m / 8) * Math.PI * 2;
        const mx = Math.sin(ang) * rParapet;
        const mz = Math.cos(ang) * rParapet;
        const merlon = makeMesh(`gallery_merlon_${m + 1}`, merlonGeo, matStone);
        merlon.position.set(mx, deckTopY + L.parapetH * 0.5 - 0.02 * S, mz);
        merlon.rotation.y = ang;
        const cap = makeMesh(`gallery_merlon_cap_${m + 1}`, capGeo, matStoneDark);
        cap.position.set(mx, deckTopY + L.parapetH + 0.01 * S, mz);
        cap.rotation.y = ang;
        animGroup.add(merlon, cap);

        const rUnder = evalShaftR(L.shaftTopY - 0.46 * S);
        makeStrutBetween(
            `gallery_corbel_${m + 1}`,
            [Math.sin(ang) * (rUnder - 0.06 * S), L.shaftTopY - 0.46 * S, Math.cos(ang) * (rUnder - 0.06 * S)],
            [Math.sin(ang) * (L.rGallery + 0.10 * S), L.shaftTopY + 0.04 * S, Math.cos(ang) * (L.rGallery + 0.10 * S)],
            [0.065 * S, 0.055 * S], matTimber, { parent: animGroup, embed: 0.04 * S }
        );
    }
    merlonGeo.dispose();
    capGeo.dispose();

    // 7. Hero Crown: Wizard Cone Spire OR Celestial Orrery + Levitating Energy Core
    let roofMountY = deckTopY + L.spireH + 0.36 * S;
    let coreWorldY = deckTopY + L.spireH + 0.38 * S;
    let coreWorldX = 0;
    let coreWorldZ = 0;

    if (spireStyle === 'wizard_cone') {
        const spirePath = [
            [0, 0, 0],
            [0.04 * S, L.spireH * 0.34, -0.02 * S],
            [0.14 * S, L.spireH * 0.68, -0.08 * S],
            [0.30 * S, L.spireH, -0.16 * S]
        ];
        const spireStations = [
            { t: 0.0, profile: 'circle', scale: L.rSpireBase },
            { t: 0.16, profile: 'circle', scale: L.rSpireBase * 0.78 },
            { t: 0.52, profile: 'circle', scale: L.rSpireBase * 0.44 },
            { t: 0.84, profile: 'circle', scale: L.rSpireBase * 0.16 },
            { t: 1.0, profile: 'circle', scale: 0.055 * S }
        ];
        const spireGeo = makeLoftSurface(spirePath, spireStations, {
            tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
        });
        const spireMesh = markNamedPart(makeMesh('tower_wizard_spire', spireGeo, matRoof));
        spireMesh.position.set(0, deckTopY + 0.14 * S, 0);
        animGroup.add(spireMesh);

        const spireCollarGeo = makeLatheProfile([
            [0, 0], [L.rSpireBase * 0.84, 0], [L.rSpireBase * 0.86, 0.14 * S], [L.rSpireBase * 0.80, 0.18 * S], [0, 0.18 * S]
        ], 16);
        const spireCollar = makeMesh('spire_brass_collar', spireCollarGeo, matBrass);
        spireCollar.position.set(0, deckTopY + 0.44 * S, 0);
        animGroup.add(spireCollar);

        const dormerBodyGeo = makeRoundedBox(0.56 * S, 0.62 * S, 0.62 * S, 0.03 * S, 2, 2.4);
        const dormerRoofGeo = makeLatheProfile([[0, 0], [0.42 * S, 0], [0.22 * S, 0.24 * S], [0, 0.44 * S]], 6);
        const dormerGlassGeo = makeRoundedBox(0.32 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const [di, dz, ry] of [[1, 1.02 * S, 0], [2, -1.02 * S, Math.PI]]) {
            const db = makeMesh(`spire_dormer_${di}`, dormerBodyGeo, matStone);
            db.position.set(0, deckTopY + 0.84 * S, dz);
            const dr = makeMesh(`spire_dormer_roof_${di}`, dormerRoofGeo, matRoof);
            dr.position.set(0, deckTopY + 1.12 * S, dz);
            const dg = makeMesh(`spire_dormer_glass_${di}`, dormerGlassGeo, matGlow, false);
            dg.position.set(0, deckTopY + 0.84 * S, dz + (dz > 0 ? 0.30 * S : -0.30 * S));
            dg.rotation.y = ry;
            animGroup.add(db, dr, dg);
        }
        dormerBodyGeo.dispose();
        dormerRoofGeo.dispose();
        dormerGlassGeo.dispose();

        const finialCradle = makeMesh('spire_finial_cradle', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.09 * S, 0.16 * S], [0.18 * S, 0.30 * S], [0.14 * S, 0.34 * S], [0, 0.22 * S]
        ], 10), matBrass);
        finialCradle.position.set(0.30 * S, deckTopY + 0.14 * S + L.spireH - 0.06 * S, -0.16 * S);
        animGroup.add(finialCradle);

        coreWorldX = 0.30 * S;
        coreWorldY = deckTopY + 0.14 * S + L.spireH + 0.42 * S;
        coreWorldZ = -0.16 * S;
        roofMountY = coreWorldY + 0.42 * S;
    } else {
        const orreryBase = makeMesh('orrery_pedestal', makeLatheProfile([
            [0, 0], [L.rOrrery * 0.72, 0], [L.rOrrery * 0.56, 0.24 * S],
            [L.rOrrery * 0.46, 0.44 * S], [0, 0.44 * S]
        ], 12), matStoneDark);
        orreryBase.position.set(0, deckTopY - 0.02 * S, 0);
        animGroup.add(orreryBase);

        for (let r = 0; r < 4; r++) {
            const ang = Math.PI * 0.25 + r * Math.PI * 0.5;
            const cA = Math.sin(ang);
            const sA = Math.cos(ang);
            const ribPts = [
                [cA * (L.rGallery - 0.12 * S), deckTopY - 0.04 * S, sA * (L.rGallery - 0.12 * S)],
                [cA * (L.rGallery * 0.96), deckTopY + L.orreryH * 0.44, sA * (L.rGallery * 0.96)],
                [cA * (L.rGallery * 0.56), deckTopY + L.orreryH * 0.86, sA * (L.rGallery * 0.56)],
                [cA * (0.24 * S), deckTopY + L.orreryH, sA * (0.24 * S)]
            ];
            const ribMesh = makeMesh(`orrery_dome_rib_${r + 1}`, makeTaperedTube(ribPts, [0.09 * S, 0.075 * S, 0.06 * S, 0.05 * S], 14, 8), matBrass);
            animGroup.add(ribMesh);
        }

        const apexRingPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            apexRingPts.push([Math.cos(a) * 0.28 * S, deckTopY + L.orreryH, Math.sin(a) * 0.28 * S]);
        }
        const apexRing = makeMesh('orrery_apex_ring', makeTaperedTube(apexRingPts, 0.048 * S, 16, 8, { closed: true }), matBrass);
        animGroup.add(apexRing);

        coreWorldX = 0;
        coreWorldY = deckTopY + L.orreryH * 0.54;
        coreWorldZ = 0;
        roofMountY = deckTopY + L.orreryH + 0.12 * S;
    }

    // Floating Arcane Energy Core Pivot (Registered Standard core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreWorldX, coreWorldY, coreWorldZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: spireStyle === 'celestial_orrery' ? 18 : 14, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.65 }
    }));

    const crystalH = spireStyle === 'celestial_orrery' ? 0.54 * S : 0.38 * S;
    const crystalR = spireStyle === 'celestial_orrery' ? 0.24 * S : 0.17 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -crystalH], [crystalR, -crystalH * 0.12], [crystalR * 0.92, crystalH * 0.16], [0, crystalH]
    ], 6)));
    const crystalCore = markNamedPart(makeMesh('arcane_crystal_core', crystalGeo, matGlow, false));
    crystalCore.userData.allowFloat = true;
    corePivot.add(crystalCore);

    if (spireStyle === 'celestial_orrery') {
        const ringOuterPts = [];
        const ringInnerPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            ringOuterPts.push([Math.cos(a) * 0.86 * S, Math.sin(a) * 0.28 * S, Math.sin(a) * 0.82 * S]);
            ringInnerPts.push([Math.cos(a) * 0.58 * S, -Math.sin(a) * 0.34 * S, Math.sin(a) * 0.48 * S]);
        }
        const orreryOuter = markNamedPart(makeMesh('orrery_outer_ring', makeTaperedTube(ringOuterPts, 0.036 * S, 20, 8, { closed: true }), matBrass));
        const orreryInner = makeMesh('orrery_inner_ring', makeTaperedTube(ringInnerPts, 0.028 * S, 20, 8, { closed: true }), matBrass);
        orreryOuter.userData.allowFloat = true;
        orreryInner.userData.allowFloat = true;
        corePivot.add(orreryOuter, orreryInner);
    }

    // 8. Hero Asymmetric Side Observatory (+X) & Hanging Arcane Lantern (-X)
    if (hasSideObservatory) {
        const obsY = L.shaftBaseY + (L.towerFloors - 1) * L.floorH + 0.12 * S;
        const obsR = 0.64 * S;
        const obsX = evalShaftR(obsY) + obsR * 0.68;
        const obsDrumH = 1.08 * S;

        const obsCorbel = makeMesh('side_observatory_corbel', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [obsR * 0.72, 0.42 * S], [obsR + 0.06 * S, 0.62 * S], [0, 0.62 * S]
        ], 12), matStoneDark);
        obsCorbel.position.set(obsX, obsY - 0.60 * S, 0);
        animGroup.add(obsCorbel);

        for (const dz of [-0.28 * S, 0.28 * S]) {
            makeStrutBetween(
                `side_obs_brace_${dz > 0 ? 'f' : 'b'}`,
                [evalShaftR(obsY - 0.72 * S) - 0.08 * S, obsY - 0.72 * S, dz],
                [obsX + 0.14 * S, obsY - 0.08 * S, dz * 0.85],
                0.055 * S, matTimber, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const obsDrum = markNamedPart(makeMesh('side_observatory_drum', makeLatheProfile([
            [0, 0], [obsR, 0], [obsR * 0.96, obsDrumH], [obsR + 0.08 * S, obsDrumH + 0.08 * S], [0, obsDrumH + 0.08 * S]
        ], 12), matStone));
        obsDrum.position.set(obsX, obsY, 0);
        animGroup.add(obsDrum);

        const obsRoof = markNamedPart(makeMesh('side_observatory_roof', makeLatheProfile([
            [0, 0], [obsR + 0.22 * S, 0], [obsR * 0.54, 0.62 * S], [0.06 * S, 1.18 * S], [0, 1.24 * S]
        ], 12), matRoof));
        obsRoof.position.set(obsX, obsY + obsDrumH + 0.04 * S, 0);
        animGroup.add(obsRoof);

        const obsFinial = makeMesh('side_observatory_finial', makeLatheProfile([
            [0, 0], [0.07 * S, 0.08 * S], [0.03 * S, 0.28 * S], [0, 0.36 * S]
        ], 8), matBrass);
        obsFinial.position.set(obsX, obsY + obsDrumH + 1.22 * S, 0);
        animGroup.add(obsFinial);

        const scopeTube = markNamedPart(makeMesh('observatory_telescope', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.34 * S], [0.15 * S, 0.36 * S],
            [0.15 * S, 0.72 * S], [0.17 * S, 0.76 * S], [0, 0.76 * S]
        ], 10), matBrass));
        scopeTube.position.set(obsX + obsR * 0.42, obsY + obsDrumH * 0.58, 0.16 * S);
        scopeTube.rotation.set(0, -0.35, -Math.PI * 0.38);
        animGroup.add(scopeTube);

        // Opposite side (-X) hanging arcane lantern with twin iron chains
        const lanY = L.shaftBaseY + 1.72 * S;
        const rLanWall = evalShaftR(lanY);
        const lanX = -(rLanWall + 0.46 * S);
        makeStrutBetween(
            'lantern_wall_bracket',
            [-rLanWall + 0.06 * S, lanY + 0.32 * S, 0.18 * S],
            [lanX - 0.14 * S, lanY + 0.32 * S, 0.18 * S],
            0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'lantern_wall_gusset',
            [-rLanWall + 0.06 * S, lanY + 0.04 * S, 0.18 * S],
            [lanX + 0.08 * S, lanY + 0.32 * S, 0.18 * S],
            0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'lantern_hang_chain',
            [lanX, lanY + 0.32 * S, 0.18 * S],
            [lanX, lanY + 0.06 * S, 0.18 * S],
            0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
        const lanCap = makeMesh('hanging_lantern_cap', makeLatheProfile([
            [0, 0], [0.17 * S, 0], [0.06 * S, 0.12 * S], [0, 0.16 * S]
        ], 6), matIron);
        lanCap.position.set(lanX, lanY - 0.06 * S, 0.18 * S);
        const lanCore = markNamedPart(makeMesh('hanging_lantern_core', makeFaceted(makeLatheProfile([
            [0, 0], [0.11 * S, 0.02 * S], [0.13 * S, 0.24 * S], [0, 0.26 * S]
        ], 6)), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.30 * S, 0.18 * S);
        const lanBot = makeMesh('hanging_lantern_base', makeLatheProfile([
            [0, 0], [0.07 * S, 0.05 * S], [0.14 * S, 0.10 * S], [0, 0.10 * S]
        ], 6), matIron);
        lanBot.position.set(lanX, lanY - 0.38 * S, 0.18 * S);
        animGroup.add(lanCap, lanCore, lanBot);
    }

    // 9. Plinth-Clamped Vinyl Cloud Shrubs & Arcane Mana Crystal Cluster
    const shrubGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.24, scaleY: 0.84, scaleZ: 1.12 });
    const shrubSpots = [
        [1.56 * S, 1.02 * S, 1.0],
        [-1.62 * S, 0.88 * S, 0.92],
        [-1.22 * S, -1.46 * S, 1.08]
    ];
    for (const [si, sx, sz, sc] of shrubSpots.map((v, idx) => [idx + 1, v[0], v[1], v[2]])) {
        const bush = makeMesh(`plinth_shrub_${si}`, shrubGeo, matFoliage);
        bush.position.set(sx, L.plinthH + L.plinthStepH * 0.72, sz);
        bush.scale.setScalar(sc);
        bush.rotation.y = rand() * Math.PI * 2;
        animGroup.add(bush);
    }
    shrubGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.14 * S, 0.04 * S], [0.12 * S, 0.44 * S], [0, 0.64 * S]
    ], 6)));
    for (const [ci, cx, cz, sc, rx, rz] of [
        [1, 1.48 * S, -1.12 * S, 1.0, 0.14, -0.18],
        [2, 1.66 * S, -0.94 * S, 0.68, -0.22, -0.28],
        [3, 1.32 * S, -1.26 * S, 0.56, 0.24, 0.16]
    ]) {
        const shard = makeMesh(`plinth_mana_shard_${ci}`, shardGeo, matGlass);
        shard.position.set(cx, L.plinthH + L.plinthStepH - 0.04 * S, cz);
        shard.scale.setScalar(sc);
        shard.rotation.set(rx, ci * 1.1, rz);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.plinthStepH, L.rBase + 0.58 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [coreWorldX, roofMountY, coreWorldZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider([plinthBase, plinthUpper], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, galleryDeck], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_tower_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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