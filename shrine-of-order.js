// Asset: shrine_of_order | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered marble-and-brass Shrine of Order with twin obelisk arch, recessed rune altar, and 3-axis rotary astrolabe crystal core.
export const meta = {
    id: 'shrine_of_order',
    name: 'Shrine of Order',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_astrolabe', 'night_glow', 'equippable_sockets', 'ritual_altar'],
    sceneTags: ['shrine', 'order', 'altar', 'monument', 'fantasy', 'elven', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_marble', options: ['celestial_marble', 'obsidian_gold', 'verdant_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sanctumWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        ringTier: { type: 'select', group: 'structure', default: 'dual_astrolabe', options: ['single_halo', 'dual_astrolabe', 'grand_orrery'] },
        hasBrazierPillars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Order Shrine', values: { colorway: 'celestial_marble', accentColor: '', sanctumWidth: 3.2, ringTier: 'dual_astrolabe', hasBrazierPillars: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wayfarer Wayshrine', values: { colorway: 'celestial_marble', accentColor: '', sanctumWidth: 2.8, ringTier: 'single_halo', hasBrazierPillars: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Orrery Sanctum', values: { colorway: 'obsidian_gold', accentColor: '', sanctumWidth: 3.8, ringTier: 'grand_orrery', hasBrazierPillars: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Sanctum', values: { colorway: 'verdant_sanctum', accentColor: '#00E5FF', sanctumWidth: 3.4, ringTier: 'dual_astrolabe', hasBrazierPillars: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Crown Orrery', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', sanctumWidth: 3.6, ringTier: 'grand_orrery', hasBrazierPillars: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_mana_fountain', 'arcane_rune_obelisk', 'celestial_lantern_post', 'sacred_offering_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_marble', 'obsidian_gold', 'verdant_sanctum'], 'celestial_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sanctumWidth = clamp(options.sanctumWidth, 2.8, 3.8, 3.2);
    const ringTier = pick(options.ringTier, ['single_halo', 'dual_astrolabe', 'grand_orrery'], 'dual_astrolabe');
    const hasBrazierPillars = options.hasBrazierPillars !== undefined ? Boolean(options.hasBrazierPillars) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, sanctumWidth, ringTier, hasBrazierPillars, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        celestial_marble: { stone: '#E8E3D9', stoneDark: '#7C8594', brass: '#D4A24C', cloth: '#2F6FD6', moss: '#56A846', glow: '#00E5FF' },
        obsidian_gold: { stone: '#474D59', stoneDark: '#2E333B', brass: '#E2B354', cloth: '#C93B4B', moss: '#3B8C5A', glow: '#FF9E2C' },
        verdant_sanctum: { stone: '#D8DED4', stoneDark: '#616E66', brass: '#CFA052', cloth: '#2E6F40', moss: '#56A846', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: sanctumWidth * S,
        plinthH: 0.28 * S,
        plinthD: (sanctumWidth * 0.92) * S,
        daisW: (sanctumWidth - 0.56) * S,
        daisH: 0.18 * S,
        daisD: (sanctumWidth * 0.92 - 0.52) * S,
        altarW: 0.94 * S,
        altarH: 1.08 * S,
        altarD: 0.86 * S,
        pillarSpanX: (sanctumWidth * 0.34) * S,
        pillarW: 0.42 * S,
        pillarH: 2.35 * S,
        archRise: 1.18 * S,
        rOuterRing: 0.72 * S,
        rInnerRing: 0.50 * S,
        rCore: 0.24 * S,
        rBrazier: 0.24 * S
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_shrine_trim_stone', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_shrine_banner', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matCore = makeMat('mat_shrine_order_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_trim_stone) matByName.mat_shrine_trim_stone.color.set(p.stoneDark);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_banner) matByName.mat_shrine_banner.color.set(p.cloth);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_order_core) {
            matByName.mat_shrine_order_core.color.set(g);
            setDayEmissive(matByName.mat_shrine_order_core, g, 0.42);
            setNightEmissive(matByName.mat_shrine_order_core, g, 1.55);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'shrine_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45)),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const daisBaseY = L.plinthH - 0.02 * S;
    const plinthUpper = markNamedPart(makeMesh(
        'shrine_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, 2.45, 0.96)),
        matStone
    ));
    plinthUpper.position.set(0, daisBaseY + L.daisH * 0.5, 0);
    animGroup.add(plinthUpper);

    const floorY = daisBaseY + L.daisH;

    const step1 = makeMesh('shrine_step_1', makeRoundedBox(1.36 * S, 0.16 * S, 0.42 * S, 0.035 * S, 2, 2.5), matStone);
    step1.position.set(0, 0.08 * S, L.plinthD * 0.5 + 0.12 * S);
    const step2 = makeMesh('shrine_step_2', makeRoundedBox(1.16 * S, 0.28 * S, 0.30 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, 0.14 * S, L.daisD * 0.5 + 0.08 * S);
    animGroup.add(step1, step2);

    const curbGeo = makeRoundedBox(0.18 * S, 0.34 * S, 0.62 * S, 0.03 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`shrine_step_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matStoneDark);
        curb.position.set(sgn * 0.72 * S, 0.17 * S, L.daisD * 0.5 + 0.18 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const sealDecalMat = makeCanvasDecal('mat_shrine_floor_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.24 });
    const sealDia = Math.min(L.daisW, L.daisD) * 0.58;
    mountSurfaceDecal('shrine_floor_seal_decal', plinthUpper, sealDecalMat, [sealDia, sealDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const altarBase = makeMesh('shrine_altar_base', makeRoundedBox(L.altarW + 0.18 * S, 0.18 * S, L.altarD + 0.18 * S, 0.04 * S, 2, 2.45), matStoneDark);
    altarBase.position.set(0, floorY + 0.07 * S, 0);
    animGroup.add(altarBase);

    const altarPedestal = markNamedPart(makeMesh(
        'shrine_altar_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.altarW, L.altarH, L.altarD, 0.055 * S, 2, 2.45, 0.88)),
        matStone
    ));
    altarPedestal.position.set(0, floorY + 0.14 * S + L.altarH * 0.5, 0);
    animGroup.add(altarPedestal);

    const altarTopY = floorY + 0.14 * S + L.altarH;
    const altarCapital = markNamedPart(makeMesh(
        'shrine_altar_capital',
        bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.16 * S, 0.18 * S, L.altarD + 0.16 * S, 0.04 * S, 2, 2.45, 1.08)),
        matStoneDark
    ));
    altarCapital.position.set(0, altarTopY + 0.06 * S, 0);
    animGroup.add(altarCapital);

    const altarTrimRing = makeMesh('shrine_altar_brass_band', makeRoundedBox(L.altarW + 0.06 * S, 0.07 * S, L.altarD + 0.06 * S, 0.02 * S, 2, 2.5), matBrass);
    altarTrimRing.position.set(0, altarTopY - 0.05 * S, 0);
    animGroup.add(altarTrimRing);

    const runeNiche = markNamedPart(makeMesh(
        'shrine_altar_rune_niche',
        makeRecessedPanel(0.50 * S, 0.64 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.014 * S),
        matBrass
    ));
    mountOnBounds(runeNiche, altarPedestal, '+z', 0.02 * S, [0, 0.02 * S, 0], animGroup);

    const runeDecalMat = makeCanvasDecal('mat_shrine_order_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.03;
        ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.026;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 256, height: 320, transparent: false, roughness: 0.25, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });
    mountSurfaceDecal('shrine_pedestal_rune_decal', runeNiche, runeDecalMat, [0.34 * S, 0.48 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const backPlate = makeMesh('shrine_altar_back_plate', makeRecessedPanel(0.46 * S, 0.58 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.014 * S, { face: '-z' }), matStoneDark);
    mountOnBounds(backPlate, altarPedestal, '-z', 0.02 * S, [0, 0, 0], animGroup);

    const pillarBaseGeo = makeRoundedBox(L.pillarW + 0.14 * S, 0.24 * S, L.pillarW + 0.14 * S, 0.04 * S, 2, 2.45);
    const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarW, 0.05 * S, 2, 2.45, 0.86));
    const pillarCollarGeo = makeRoundedBox(L.pillarW + 0.08 * S, 0.12 * S, L.pillarW + 0.08 * S, 0.025 * S, 2, 2.5);
    const pillarCapGeo = makeRoundedBox(L.pillarW + 0.12 * S, 0.20 * S, L.pillarW + 0.12 * S, 0.035 * S, 2, 2.45, 1.12);
    const buttressGeo = makeRoundedBox(0.20 * S, 1.15 * S, 0.42 * S, 0.035 * S, 2, 2.45, 0.78);
    const pillarTopY = floorY + 0.18 * S + L.pillarH;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarSpanX;
        const pBase = makeMesh(`shrine_pillar_base_${tag}`, pillarBaseGeo, matStoneDark);
        pBase.position.set(px, floorY + 0.10 * S, 0);
        const pShaft = markNamedPart(makeMesh(`shrine_pillar_shaft_${tag}`, pillarShaftGeo, matStone));
        pShaft.position.set(px, floorY + 0.18 * S + L.pillarH * 0.5, 0);
        const pCollar = makeMesh(`shrine_pillar_collar_${tag}`, pillarCollarGeo, matBrass);
        pCollar.position.set(px, floorY + 0.18 * S + L.pillarH * 0.56, 0);
        const pCap = makeMesh(`shrine_pillar_cap_${tag}`, pillarCapGeo, matStoneDark);
        pCap.position.set(px, pillarTopY + 0.06 * S, 0);
        const buttress = makeMesh(`shrine_buttress_${tag}`, buttressGeo, matStoneDark);
        buttress.position.set(px, floorY + 0.54 * S, -L.pillarW * 0.52);
        animGroup.add(pBase, pShaft, pCollar, pCap, buttress);
        makeStrutBetween(`shrine_buttress_strut_${tag}`, [px, floorY + 1.02 * S, -L.pillarW * 0.52], [px, floorY + 1.62 * S, -L.pillarW * 0.16], 0.042 * S, matBrass, {
            parent: animGroup, embed: 0.03 * S
        });
    }
    pillarBaseGeo.dispose(); pillarShaftGeo.dispose(); pillarCollarGeo.dispose(); pillarCapGeo.dispose(); buttressGeo.dispose();

    const archPts = [];
    const archRadii = [];
    const archSegs = 14;
    for (let i = 0; i <= archSegs; i++) {
        const t = i / archSegs;
        const ang = Math.PI * (1 - t);
        const ax = Math.cos(ang) * L.pillarSpanX;
        const ay = pillarTopY + 0.02 * S + Math.sin(ang) * L.archRise;
        archPts.push([ax, ay, 0]);
        archRadii.push((0.155 - 0.025 * Math.sin(t * Math.PI)) * S);
    }
    const crownArch = markNamedPart(makeMesh(
        'shrine_crown_arch',
        bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, lodSeg(24, 16), 8, {
            profile: 'rect', aspect: 1.32, normalHint: [0, 0, 1], capEnds: true
        })),
        matStone
    ));
    animGroup.add(crownArch);

    const crownTopY = pillarTopY + 0.02 * S + L.archRise;
    const keystone = markNamedPart(makeMesh(
        'shrine_crown_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.42 * S, 0.04 * S, 2, 2.45, 0.85)),
        matBrass
    ));
    keystone.position.set(0, crownTopY + 0.06 * S, 0);
    animGroup.add(keystone);

    const finialGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.16 * S, 0.04 * S], [0.11 * S, 0.24 * S], [0.14 * S, 0.36 * S], [0, 0.68 * S]
    ], 6));
    bakeConvexEdgeHighlight(finialGeo, 0.14);
    const crownFinial = markNamedPart(makeMesh('shrine_crown_finial', finialGeo, matBrass));
    crownFinial.position.set(0, crownTopY + 0.24 * S, 0);
    animGroup.add(crownFinial);

    const coreCenterY = altarTopY + 0.24 * S + L.rOuterRing + 0.12 * S;
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'float_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    });

    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });

    const outerPts = [];
    const ringSteps = lodSeg(24, 16);
    for (let i = 0; i < ringSteps; i++) {
        const a = (i / ringSteps) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing, 0]);
    }
    const outerRingMesh = markNamedPart(makeMesh(
        'shrine_outer_ring',
        bakeConvexEdgeHighlight(makeTaperedTube(outerPts, 0.052 * S, ringSteps, 8, {
            profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1], closed: true
        })),
        matBrass
    ));
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const studGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`shrine_outer_stud_${i}`, studGeo, matCore, false);
        stud.position.set(Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing, 0);
        stud.rotation.z = Math.PI * 0.25;
        stud.userData.allowFloat = true;
        ringOuterPivot.add(stud);
    }
    studGeo.dispose();

    if (ringTier === 'dual_astrolabe' || ringTier === 'grand_orrery') {
        const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'x' }
        });
        const innerPts = [];
        for (let i = 0; i < ringSteps; i++) {
            const a = (i / ringSteps) * Math.PI * 2;
            innerPts.push([0, Math.sin(a) * L.rInnerRing, Math.cos(a) * L.rInnerRing]);
        }
        const innerRingMesh = markNamedPart(makeMesh(
            'shrine_inner_ring',
            bakeConvexEdgeHighlight(makeTaperedTube(innerPts, 0.038 * S, ringSteps, 8, {
                profile: 'rect', aspect: 1.45, normalHint: [1, 0, 0], closed: true
            })),
            matBrass
        ));
        innerRingMesh.userData.allowFloat = true;
        ringInnerPivot.add(innerRingMesh);

        const counterweightGeo = makeFaceted(makeLatheProfile([
            [0, -0.07 * S], [0.055 * S, 0], [0, 0.07 * S]
        ], 6));
        for (const sgn of [-1, 1]) {
            const cw = makeMesh(`shrine_inner_gem_${sgn > 0 ? 'f' : 'b'}`, counterweightGeo, matCore, false);
            cw.position.set(0, 0, sgn * L.rInnerRing);
            cw.userData.allowFloat = true;
            ringInnerPivot.add(cw);
        }
        counterweightGeo.dispose();
    }

    if (ringTier === 'grand_orrery') {
        const satGeo = makeFaceted(makeLatheProfile([
            [0, -0.14 * S], [0.068 * S, 0], [0, 0.14 * S]
        ], 6));
        bakeConvexEdgeHighlight(satGeo, 0.12);
        for (let i = 0; i < 4; i++) {
            const a = (i + 0.5) * Math.PI * 0.5;
            const sat = makeMesh(`shrine_orrery_shard_${i}`, satGeo, matCore, false);
            sat.position.set(Math.cos(a) * (L.rOuterRing + 0.22 * S), Math.sin(a) * (L.rOuterRing + 0.22 * S), 0);
            sat.rotation.z = a - Math.PI * 0.5;
            sat.userData.allowFloat = true;
            ringOuterPivot.add(sat);
        }
        satGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    });
    const coreGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.65],
        [L.rCore * 0.74, -L.rCore * 0.28],
        [L.rCore * 0.90, 0],
        [L.rCore * 0.74, L.rCore * 0.28],
        [0, L.rCore * 1.65]
    ], 6));
    bakeConvexEdgeHighlight(coreGeo, 0.14);
    const coreCrystal = markNamedPart(makeMesh('shrine_core_crystal', coreGeo, matCore, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreBandPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        coreBandPts.push([Math.cos(a) * (L.rCore * 0.94), 0, Math.sin(a) * (L.rCore * 0.94)]);
    }
    const coreBand = makeMesh('shrine_core_band', makeTaperedTube(coreBandPts, 0.026 * S, 16, 6, {
        profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0], closed: true
    }), matBrass);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreBand);

    const offerX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.pillarSpanX + 0.24 * S);
    const offerZ = -(L.plinthD * 0.5 - 0.36 * S);
    const scrollPed = markNamedPart(makeMesh('shrine_scroll_pedestal', makeRoundedBox(0.38 * S, 0.62 * S, 0.38 * S, 0.04 * S, 2, 2.45, 0.88), matStoneDark));
    scrollPed.position.set(-offerX, L.plinthH + 0.28 * S, offerZ);
    const offerOrb = makeMesh('shrine_offering_orb', makeFaceted(makeLatheProfile([
        [0, -0.11 * S], [0.11 * S, 0], [0, 0.11 * S]
    ], 8)), matBrass);
    offerOrb.position.set(-offerX, L.plinthH + 0.64 * S, offerZ);
    animGroup.add(scrollPed, offerOrb);

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [
        [1, L.plinthW * 0.5 - 0.36 * S, L.plinthD * 0.5 - 0.34 * S],
        [2, -(L.plinthW * 0.5 - 0.38 * S), -(L.plinthD * 0.5 - 0.34 * S)]
    ]) {
        const moss = makeMesh(`shrine_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.10 * S, mz);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    if (hasBrazierPillars) {
        const bx = Math.min(L.plinthW * 0.5 - (L.rBrazier + 0.14 * S), L.daisW * 0.5 + 0.04 * S);
        const bz = Math.min(L.plinthD * 0.5 - (L.rBrazier + 0.14 * S), L.daisD * 0.5 - 0.08 * S);
        const bStandGeo = makeRoundedBox(0.32 * S, 0.72 * S, 0.32 * S, 0.035 * S, 2, 2.45, 0.84);
        const bBowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.54, 0],
            [L.rBrazier * 0.62, 0.07 * S],
            [L.rBrazier * 1.02, 0.22 * S],
            [L.rBrazier * 0.94, 0.26 * S],
            [L.rBrazier * 0.72, 0.15 * S],
            [0, 0.13 * S]
        ], lodSeg(14, 10));
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.52, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stand = markNamedPart(makeMesh(`shrine_brazier_stand_${tag}`, bStandGeo, matStone));
            stand.position.set(sgn * bx, L.plinthH + 0.34 * S, bz);
            const bowl = makeMesh(`shrine_brazier_bowl_${tag}`, bBowlGeo, matBrass);
            bowl.position.set(sgn * bx, L.plinthH + 0.68 * S, bz);
            const ember = makeMesh(`shrine_brazier_ember_${tag}`, emberGeo, matCore, false);
            ember.position.set(sgn * bx, L.plinthH + 0.86 * S, bz);
            animGroup.add(stand, bowl, ember);
        }
        bStandGeo.dispose(); bBowlGeo.dispose(); emberGeo.dispose();

        const banX = Math.min(L.plinthW * 0.5 - 0.32 * S, L.pillarSpanX + 0.32 * S);
        const banZ = -(L.plinthD * 0.5 - 0.36 * S);
        const banBase = makeMesh('shrine_banner_base', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.03 * S, 2, 2.45), matStoneDark);
        banBase.position.set(banX, L.plinthH + 0.09 * S, banZ);
        animGroup.add(banBase);
        makeStrutBetween('shrine_banner_pole', [banX, L.plinthH + 0.14 * S, banZ], [banX, L.plinthH + 2.15 * S, banZ], 0.036 * S, matBrass, {
            parent: animGroup, embed: 0.03 * S
        });
        makeStrutBetween('shrine_banner_arm', [banX - 0.26 * S, L.plinthH + 2.02 * S, banZ], [banX + 0.26 * S, L.plinthH + 2.02 * S, banZ], 0.026 * S, matBrass, {
            parent: animGroup, embed: 0.02 * S
        });
        const bannerCloth = markNamedPart(makeMesh(
            'shrine_order_banner',
            makeSubdividedSheet(0.42 * S, 0.94 * S, 0.028 * S, {
                segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.68, curveZ: 0.07 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
            }),
            matCloth
        ));
        bannerCloth.position.set(banX, L.plinthH + 2.00 * S, banZ + 0.02 * S);
        animGroup.add(bannerCloth);
    }

    addSocket('front_entry', animGroup, [0, floorY, L.plinthD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.92 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthBase, plinthUpper, altarPedestal], { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownArch, keystone, crownFinial], { name: 'col_shrine_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([coreCrystal], { name: 'col_shrine_core', type: 'sphere', parentNode: corePivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}