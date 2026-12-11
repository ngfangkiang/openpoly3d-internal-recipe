// Asset: teleport_shrine | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal rune dais, twin tapered elven monolith pillars, sweeping arch + keystone crest,
// and a 3-axis rotary arcane astrolabe + levitating crystal core with flanking braziers and asymmetric waystone.

export const meta = {
    id: 'teleport_shrine',
    name: 'Arcane Teleport Shrine',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['teleport_anchor', 'rotary_mechanism', 'night_glow', 'equippable_sockets'],
    sceneTags: ['shrine', 'teleport', 'portal', 'waystone', 'elven', 'fantasy', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_cyan', options: ['moonstone_cyan', 'sunstone_amber', 'amethyst_dusk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shrineHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        hasSideBrazierAndRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonstone Waystone', values: { colorway: 'moonstone_cyan', accentColor: '', shrineHeight: 4.4, hasSideBrazierAndRunes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Shrine', values: { colorway: 'moonstone_cyan', accentColor: '', shrineHeight: 3.8, hasSideBrazierAndRunes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunstone Gate', values: { colorway: 'sunstone_amber', accentColor: '', shrineHeight: 5.2, hasSideBrazierAndRunes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Portal Lit', values: { colorway: 'amethyst_dusk', accentColor: '#00E5FF', shrineHeight: 4.6, hasSideBrazierAndRunes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Archway', values: { colorway: 'sunstone_amber', accentColor: '#FF9E2C', shrineHeight: 4.8, hasSideBrazierAndRunes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_mana_obelisk', 'arcane_rune_lantern', 'ancient_waystone_arch', 'glowing_crystal_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_cyan', 'sunstone_amber', 'amethyst_dusk'], 'moonstone_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shrineHeight = clamp(options.shrineHeight, 3.8, 5.2, 4.4);
    const hasSideBrazierAndRunes = options.hasSideBrazierAndRunes !== undefined ? Boolean(options.hasSideBrazierAndRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shrineHeight, hasSideBrazierAndRunes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_cyan: { stone: '#DCE3EC', trim: '#8A98AC', brass: '#D4A24C', iron: '#3E4856', moss: '#4C9A5E', wood: '#7A5434', glow: '#00E5FF', runeBg: '#273549' },
        sunstone_amber: { stone: '#E6D6BC', trim: '#B0926A', brass: '#DFAA46', iron: '#4A4038', moss: '#689C44', wood: '#6E4726', glow: '#FF9E2C', runeBg: '#463322' },
        amethyst_dusk: { stone: '#C5C0D4', trim: '#787192', brass: '#CFA25A', iron: '#353246', moss: '#3E846C', wood: '#5A3E46', glow: '#C85CFF', runeBg: '#2D2442' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pillarH = (shrineHeight - 1.55) * S;
    const plinthH = 0.28 * S;
    const daisH = 0.24 * S;
    const padH = 0.11 * S;
    const daisTopY = plinthH + daisH - 0.02 * S;
    const pillarBaseY = daisTopY - 0.02 * S;
    const archSpringY = pillarBaseY + pillarH;
    const archRise = 1.02 * S;
    const archApexY = archSpringY + archRise;

    const L = strictLayout({
        S,
        rPlinth: 2.30 * S,
        plinthH,
        rDais: 1.72 * S,
        daisH,
        rPad: 1.12 * S,
        padH,
        daisTopY,
        pillarX: 1.24 * S,
        pillarZ: -0.18 * S,
        pillarW: 0.52 * S,
        pillarD: 0.56 * S,
        pillarH,
        pillarBaseY,
        archSpringY,
        archRise,
        archApexY,
        coreCenterY: daisTopY + 0.12 * S + Math.max(1.22 * S, pillarH * 0.56),
        rOuterRing: 0.74 * S,
        rInnerRing: 0.54 * S,
        rCrystal: 0.23 * S,
        crystalH: 0.72 * S,
        finialTopY: archApexY + 0.62 * S,
        hasSideBrazierAndRunes
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_shrine_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'stone'
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matWood = makeMat('mat_shrine_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matCrystal = makeMat('mat_shrine_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRuneGlow = makeMat('mat_shrine_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.32 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.32, nightUseAccent: true
    });

    registerMaterialEffect(matCrystal, { pulseHz: 0.75, pulseAmpRange: [0.84, 1.18] });

    const padSigilMat = makeCanvasDecal('mat_shrine_pad_sigil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.runeBg, primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.21, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.92, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.runeBg, primaryColor: '#F3D078', accentColor: glowHex });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_trim) matByName.mat_shrine_trim.color.set(p.trim);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_wood) matByName.mat_shrine_wood.color.set(p.wood);
        if (matByName.mat_shrine_crystal) {
            matByName.mat_shrine_crystal.color.set(g);
            setDayEmissive(matByName.mat_shrine_crystal, g, 0.36);
            setNightEmissive(matByName.mat_shrine_crystal, g, 1.55);
        }
        if (matByName.mat_shrine_rune_glow) {
            matByName.mat_shrine_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_shrine_rune_glow, g, 0.22);
            setNightEmissive(matByName.mat_shrine_rune_glow, g, 1.32);
        }
        if (matByName.mat_shrine_pad_sigil) {
            setDayEmissive(matByName.mat_shrine_pad_sigil, g, 0.16);
            setNightEmissive(matByName.mat_shrine_pad_sigil, g, 0.92);
        }
        if (matByName.mat_shrine_crest_decal) {
            setDayEmissive(matByName.mat_shrine_crest_decal, g, 0.14);
            setNightEmissive(matByName.mat_shrine_crest_decal, g, 0.85);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const basePlinth = markNamedPart(makeMesh(
        'shrine_base_plinth',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.12 * S, bevelSegments: 2 })),
        matTrim
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDais = markNamedPart(makeMesh(
        'shrine_upper_dais',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDais), L.daisH, 0.035 * S, { axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2 })),
        matStone
    ));
    upperDais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.02 * S, 0);
    animGroup.add(upperDais);

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad + 0.08 * S, 0],
        [L.rPad + 0.06 * S, L.padH * 0.55],
        [L.rPad, L.padH],
        [0, L.padH]
    ], 28);
    const portalPad = markNamedPart(makeMesh('shrine_portal_pad', padGeo, matTrim));
    portalPad.position.set(0, L.daisTopY - 0.015 * S, 0);
    animGroup.add(portalPad);

    const padRingPts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        padRingPts.push([Math.cos(a) * (L.rPad + 0.02 * S), 0, Math.sin(a) * (L.rPad + 0.02 * S)]);
    }
    const padBrassRing = makeMesh('shrine_pad_brass_ring', makeTaperedTube(padRingPts, 0.042 * S, 28, 10, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass);
    padBrassRing.position.set(0, L.daisTopY + L.padH - 0.02 * S, 0);
    animGroup.add(padBrassRing);

    mountSurfaceDecal('shrine_pad_sigil_decal', portalPad, padSigilMat, [L.rPad * 1.72, L.rPad * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const stepLow = markNamedPart(makeMesh('shrine_front_step_low', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.18 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matStone));
    stepLow.position.set(0, 0.09 * S, L.rPlinth - 0.02 * S);
    const stepMid = makeMesh('shrine_front_step_mid', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.22 * S, 0.40 * S, 0.03 * S, 2, 2.4)), matStone);
    stepMid.position.set(0, L.plinthH + 0.07 * S, L.rDais - 0.02 * S);
    animGroup.add(stepLow, stepMid);

    const rearAltar = markNamedPart(makeMesh('shrine_rear_buttress_bench', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.4, 0.92)), matTrim));
    rearAltar.position.set(0, L.daisTopY + 0.20 * S, -(L.rDais - 0.34 * S));
    const rearCap = makeMesh('shrine_rear_bench_cap', makeRoundedBox(1.66 * S, 0.09 * S, 0.54 * S, 0.025 * S, 2, 2.5), matStone);
    rearCap.position.set(0, L.daisTopY + 0.43 * S, -(L.rDais - 0.34 * S));
    animGroup.add(rearAltar, rearCap);

    const pillarMeshes = { l: [], r: [] };
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarX;
        const pz = L.pillarZ;

        const pBase = makeMesh(`shrine_pillar_base_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.22 * S, 0.36 * S, L.pillarD + 0.22 * S, 0.045 * S, 2, 2.4, 0.92)), matTrim);
        pBase.position.set(px, L.pillarBaseY + 0.18 * S, pz);

        const pShaft = markNamedPart(makeMesh(`shrine_pillar_shaft_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.055 * S, 2, 2.45, 0.86)), matStone));
        pShaft.position.set(px, L.pillarBaseY + L.pillarH * 0.5, pz);

        const collarY = L.pillarBaseY + L.pillarH * 0.72;
        const taperAtCollar = 1 - 0.14 * 0.72;
        const pCollar = makeMesh(`shrine_pillar_collar_${tag}`, makeRoundedBox(L.pillarW * taperAtCollar + 0.09 * S, 0.14 * S, L.pillarD * taperAtCollar + 0.09 * S, 0.03 * S, 2, 2.5), matBrass);
        pCollar.position.set(px, collarY, pz);

        const pCap = makeMesh(`shrine_pillar_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.16 * S, 0.26 * S, L.pillarD + 0.18 * S, 0.04 * S, 2, 2.4, 1.12)), matTrim);
        pCap.position.set(px, L.archSpringY - 0.04 * S, pz);

        const runeH = L.pillarH * 0.44;
        const runeY = L.pillarBaseY + L.pillarH * 0.42;
        const taperAtRuneBot = 1 - 0.14 * ((runeY - runeH * 0.5 - L.pillarBaseY) / L.pillarH);
        const wallFrontZ = pz + L.pillarD * 0.5 * taperAtRuneBot;
        const wallBackZ = pz - L.pillarD * 0.5 * taperAtRuneBot;
        const slopeTilt = Math.atan2(L.pillarD * 0.5 * 0.14, L.pillarH);

        const runeFrameF = makeMesh(`shrine_pillar_rune_frame_${tag}`, makeRecessedPanel(0.20 * S, runeH, 0.10 * S, 0.035 * S, 0.05 * S, 0.012 * S), matTrim);
        runeFrameF.position.set(px, runeY, wallFrontZ + 0.03 * S);
        runeFrameF.rotation.x = -slopeTilt;

        const runeStripF = makeMesh(`shrine_pillar_rune_glow_${tag}`, makeRoundedBox(0.08 * S, runeH - 0.10 * S, 0.035 * S, 0.01 * S, 1, 2.5), matRuneGlow, false);
        runeStripF.position.set(px, runeY, wallFrontZ + 0.042 * S);
        runeStripF.rotation.x = -slopeTilt;

        const backRib = makeMesh(`shrine_pillar_back_rib_${tag}`, makeRoundedBox(0.18 * S, L.pillarH * 0.62, 0.14 * S, 0.025 * S, 2, 2.5, 0.85), matTrim);
        backRib.position.set(px, L.pillarBaseY + L.pillarH * 0.35, wallBackZ - 0.04 * S);

        const capFinialGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.12 * S, 0.06 * S], [0.07 * S, 0.18 * S], [0.09 * S, 0.24 * S], [0.02 * S, 0.38 * S], [0, 0.40 * S]
        ], 12);
        const capFinial = makeMesh(`shrine_pillar_finial_${tag}`, capFinialGeo, matBrass);
        capFinial.position.set(px + sgn * 0.20 * S, L.archSpringY + 0.07 * S, pz);

        animGroup.add(pBase, pShaft, pCollar, pCap, runeFrameF, runeStripF, backRib, capFinial);
        pillarMeshes[tag].push(pBase, pShaft, pCap);
    }

    const archPts = [];
    const archRadii = [];
    const archSamples = 18;
    for (let i = 0; i <= archSamples; i++) {
        const t = i / archSamples;
        const u = t * 2 - 1;
        const ax = u * (L.pillarX + 0.04 * S);
        const ay = L.archSpringY - 0.04 * S + Math.pow(Math.max(0, 1 - u * u), 0.72) * L.archRise;
        archPts.push([ax, ay, L.pillarZ]);
        archRadii.push((0.20 + 0.05 * (1 - Math.abs(u))) * S);
    }
    const archSpan = markNamedPart(makeMesh(
        'shrine_arch_span',
        bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 28, 12, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1] })),
        matStone
    ));
    animGroup.add(archSpan);

    const innerRimPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const u = t * 2 - 1;
        const ax = u * (L.pillarX - 0.16 * S);
        const ay = L.archSpringY - 0.08 * S + Math.pow(Math.max(0, 1 - u * u), 0.72) * (L.archRise - 0.16 * S);
        innerRimPts.push([ax, ay, L.pillarZ]);
    }
    const archBrassTrim = makeMesh('shrine_arch_brass_trim', makeTaperedTube(innerRimPts, 0.048 * S, 22, 10, { profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass);
    animGroup.add(archBrassTrim);

    const keystone = markNamedPart(makeMesh('shrine_keystone_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 0.56 * S, 0.06 * S, 2, 2.4, 1.18)), matTrim));
    keystone.position.set(0, L.archApexY + 0.04 * S, L.pillarZ);
    animGroup.add(keystone);

    const apexSpireGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.08 * S], [0.12 * S, 0.24 * S], [0.15 * S, 0.30 * S], [0.03 * S, 0.54 * S], [0, 0.58 * S]
    ], 14);
    const apexSpire = markNamedPart(makeMesh('shrine_apex_spire', apexSpireGeo, matBrass));
    apexSpire.position.set(0, L.archApexY + 0.30 * S, L.pillarZ);
    animGroup.add(apexSpire);

    mountSurfaceDecal('shrine_keystone_crest_front', keystone, crestDecalMat, [0.36 * S, 0.36 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });
    mountSurfaceDecal('shrine_keystone_crest_back', keystone, crestDecalMat, [0.36 * S, 0.36 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, L.pillarZ], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));

    const makeRingPts = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
        }
        return pts;
    };

    const outerRingMesh = makeMesh('astrolabe_outer_ring', makeTaperedTube(makeRingPts(L.rOuterRing, 28), 0.044 * S, 32, 10, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] }), matBrass);
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.10 * S, 0.02 * S, 1, 2.5));
    const gemGeo = makeFaceted(makeLatheProfile([[0, -0.055 * S], [0.042 * S, 0], [0, 0.055 * S]], 6));
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const nx = Math.cos(a) * L.rOuterRing;
        const ny = Math.sin(a) * L.rOuterRing;
        const clampNode = makeMesh(`outer_ring_node_${k + 1}`, nodeGeo, matIron);
        clampNode.position.set(nx, ny, 0);
        clampNode.rotation.z = a + Math.PI * 0.5;
        clampNode.userData.allowFloat = true;
        const gem = makeMesh(`outer_ring_gem_${k + 1}`, gemGeo, matRuneGlow, false);
        gem.position.set(Math.cos(a) * (L.rOuterRing + 0.06 * S), Math.sin(a) * (L.rOuterRing + 0.06 * S), 0);
        gem.rotation.z = a - Math.PI * 0.5;
        gem.userData.allowFloat = true;
        ringOuterPivot.add(clampNode, gem);
    }
    nodeGeo.dispose();
    gemGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'x' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0, 0, 0.42] });
    const innerRingMesh = makeMesh('astrolabe_inner_ring', makeTaperedTube(makeRingPts(L.rInnerRing, 24), 0.032 * S, 28, 8, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] }), matBrass);
    innerRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(innerRingMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, L.pillarZ], {
        role: 'energy_core',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.7 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crystalH * 0.5],
        [L.rCrystal * 0.65, -L.crystalH * 0.16],
        [L.rCrystal, 0.04 * S],
        [L.rCrystal * 0.62, L.crystalH * 0.24],
        [0, L.crystalH * 0.5]
    ], 6)));
    const heroCrystal = markNamedPart(makeMesh('teleport_hero_crystal', crystalGeo, matCrystal));
    heroCrystal.userData.allowFloat = true;
    corePivot.add(heroCrystal);

    const cradleRing = makeMesh('crystal_equator_cradle', makeTaperedTube(makeRingPts(L.rCrystal + 0.045 * S, 18), 0.022 * S, 20, 8, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] }), matBrass);
    cradleRing.rotation.x = Math.PI * 0.5;
    cradleRing.userData.allowFloat = true;
    corePivot.add(cradleRing);

    const shardGeo = makeFaceted(makeLatheProfile([[0, -0.14 * S], [0.055 * S, 0.02 * S], [0, 0.14 * S]], 5));
    for (const [idx, sx, sy, sz] of [[1, 0.34 * S, 0.16 * S, 0.10 * S], [2, -0.32 * S, -0.14 * S, -0.08 * S]]) {
        const shard = makeMesh(`teleport_orbit_shard_${idx}`, shardGeo, matCrystal, false);
        shard.position.set(sx, sy, sz);
        shard.rotation.z = idx === 1 ? -0.28 : 0.32;
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    const mossGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.15 });
    for (const [mi, mx, mz, ry] of [
        [1, -1.55 * S, 0.88 * S, 0.4],
        [2, 1.48 * S, -0.96 * S, -0.6],
        [3, -1.12 * S, -1.38 * S, 1.1]
    ]) {
        const bush = makeMesh(`shrine_moss_clump_${mi}`, mossGeo, matMoss);
        bush.position.set(mx, L.plinthH + 0.12 * S, mz);
        bush.rotation.y = ry;
        animGroup.add(bush);
    }
    mossGeo.dispose();

    const scrollPost = markNamedPart(makeMesh('shrine_offering_post', makeRoundedBox(0.14 * S, 1.18 * S, 0.14 * S, 0.03 * S, 2, 2.4, 0.90), matWood));
    scrollPost.position.set(1.52 * S, L.plinthH + 0.56 * S, 0.72 * S);
    scrollPost.rotation.z = -0.05;
    const scrollArm = makeStrutBetween('shrine_offering_arm', [1.50 * S, L.plinthH + 1.06 * S, 0.72 * S], [1.14 * S, L.plinthH + 1.04 * S, 0.72 * S], 0.03 * S, matWood, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('shrine_post_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.06 * S, 0.10 * S], [0, 0.13 * S]], 8), matBrass);
    lanternCap.position.set(1.20 * S, L.plinthH + 0.86 * S, 0.72 * S);
    const lanternCore = makeMesh('shrine_post_lantern_core', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.03 * S, 1, 2.5), matRuneGlow, false);
    lanternCore.position.set(1.20 * S, L.plinthH + 0.77 * S, 0.72 * S);
    makeStrutBetween('shrine_post_lantern_chain', [1.20 * S, L.plinthH + 1.04 * S, 0.72 * S], [1.20 * S, L.plinthH + 0.96 * S, 0.72 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    animGroup.add(scrollPost, lanternCap, lanternCore);

    if (hasSideBrazierAndRunes) {
        const brazierBaseGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.08 * S], [0.14 * S, 0.18 * S],
            [0.12 * S, 0.52 * S], [0.22 * S, 0.64 * S], [0.26 * S, 0.72 * S], [0, 0.72 * S]
        ], 14);
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.28 * S, 0.12 * S], [0.25 * S, 0.18 * S], [0, 0.14 * S]
        ], 14);
        const emberGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleY: 1.25 }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 1.18 * S;
            const bz = 1.38 * S;
            const bPed = markNamedPart(makeMesh(`shrine_brazier_pedestal_${tag}`, brazierBaseGeo, matTrim));
            bPed.position.set(bx, L.plinthH - 0.02 * S, bz);
            const bBowl = makeMesh(`shrine_brazier_bowl_${tag}`, brazierBowlGeo, matBrass);
            bBowl.position.set(bx, L.plinthH + 0.68 * S, bz);
            const bEmber = makeMesh(`shrine_brazier_ember_${tag}`, emberGeo, matCrystal, false);
            bEmber.position.set(bx, L.plinthH + 0.86 * S, bz);
            animGroup.add(bPed, bBowl, bEmber);

            const pendX = sgn * (L.pillarX - 0.34 * S);
            const pendTopY = L.archSpringY + 0.42 * S;
            const pendY = pendTopY - 0.36 * S;
            makeStrutBetween(`arch_censer_chain_${tag}`, [pendX, pendTopY, L.pillarZ], [pendX, pendY + 0.10 * S, L.pillarZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
            const censer = makeMesh(`arch_censer_body_${tag}`, makeLatheProfile([[0, -0.10 * S], [0.08 * S, 0], [0.06 * S, 0.10 * S], [0, 0.13 * S]], 10), matBrass);
            censer.position.set(pendX, pendY, L.pillarZ);
            animGroup.add(censer);
        }
        brazierBaseGeo.dispose();
        brazierBowlGeo.dispose();
        emberGeo.dispose();

        const stele = markNamedPart(makeMesh('shrine_rune_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 1.32 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.78)), matStone));
        stele.position.set(-1.38 * S, L.plinthH + 0.64 * S, -0.92 * S);
        stele.rotation.y = 0.48;
        stele.rotation.z = (rand() - 0.5) * 0.06;
        const steleGem = makeMesh('shrine_rune_stele_gem', makeRoundedBox(0.10 * S, 0.48 * S, 0.05 * S, 0.015 * S, 1, 2.5), matRuneGlow, false);
        steleGem.position.set(0, 0.08 * S, 0.115 * S);
        stele.add(steleGem);
        animGroup.add(stele);
    }

    addSocket('front_entry', animGroup, [0, L.daisTopY, L.rDais + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, L.pillarZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([basePlinth, upperDais, portalPad], { name: 'col_shrine_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarMeshes.l, { name: 'col_shrine_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarMeshes.r, { name: 'col_shrine_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archSpan, keystone, apexSpire], { name: 'col_shrine_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}