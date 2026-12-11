// Asset: gothic_iron_fence_spear | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular wrought-iron gothic spear fence with ashlar plinth, sculpted fleur-de-lis spearheads, and optional pier lanterns.
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m

export const meta = {
    id: 'gothic_iron_fence_spear',
    name: 'Gothic Iron Fence Spear',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['gothic', 'iron', 'fence', 'spear', 'boundary', 'victorian', 'graveyard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wrought_obsidian', options: ['wrought_obsidian', 'weathered_bronze', 'moonlit_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Spear Fence', values: { colorway: 'wrought_obsidian', accentColor: '', fenceHeight: 2.2, picketCount: 7, hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Low Bare Iron Rail', values: { colorway: 'wrought_obsidian', accentColor: '', fenceHeight: 1.8, picketCount: 5, hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Grand Gilded Estate', values: { colorway: 'weathered_bronze', accentColor: '#D4A24C', fenceHeight: 2.8, picketCount: 9, hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Crypt Lanterns', values: { colorway: 'moonlit_slate', accentColor: '#00E5FF', fenceHeight: 2.4, picketCount: 7, hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Spired Perimeter', values: { colorway: 'moonlit_slate', accentColor: '#FF9E2C', fenceHeight: 2.6, picketCount: 9, hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['gothic_iron_double_gate', 'gothic_iron_corner_pillar', 'victorian_stone_grave_crypt', 'wrought_iron_street_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wrought_obsidian', 'weathered_bronze', 'moonlit_slate'], 'wrought_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.8, 2.8, 2.2);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wrought_obsidian: { stone: '#68707C', stoneTrim: '#4C535F', iron: '#333942', steel: '#8B96A4', brass: '#D4A24C', glass: '#B8D8EA', glow: '#FF9E2C' },
        weathered_bronze: { stone: '#8B8174', stoneTrim: '#635B51', iron: '#3D352E', steel: '#A89678', brass: '#DFB356', glass: '#E8D5B5', glow: '#FFAE38' },
        moonlit_slate: { stone: '#586274', stoneTrim: '#3E4656', iron: '#2B323E', steel: '#9BA9BD', brass: '#C8A86B', glass: '#9AD4F5', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.wrought_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.38;
    const copingH = 0.08;
    const plinthTopY = plinthH + copingH;
    const pierW = 0.232;
    const pierX = 0.860;
    const innerSpanHalf = pierX - pierW * 0.5;
    const railTopY = fenceHeight - 0.44;
    const railMidY = railTopY - 0.26;
    const railBotY = plinthTopY + 0.14;
    const pierTopY = Math.min(fenceHeight - 0.36, railTopY + 0.14);

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        plinthH,
        copingH,
        plinthTopY,
        plinthD: 0.28,
        pierW,
        pierD: 0.30,
        pierX,
        pierCapW: 0.268,
        pierCapD: 0.336,
        pierTopY,
        innerSpanHalf,
        railW: innerSpanHalf * 2 + 0.044,
        railBotY,
        railMidY,
        railTopY,
        picketCount,
        picketW: 0.032,
        spearH: 0.27,
        rCollar: 0.028,
        rRivet: 0.011,
        lanternH: 0.34,
        rLanternBase: 0.072,
        rLanternRoof: 0.112
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.fenceH]
    });
    const matStoneTrim = makeMat('mat_fence_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.fenceH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_fence_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fence_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.strokeStyle = '#C8A252';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.12);
        ctx.lineTo(w * 0.88, h * 0.12);
        ctx.lineTo(w * 0.88, h * 0.62);
        ctx.quadraticCurveTo(w * 0.88, h * 0.86, w * 0.5, h * 0.92);
        ctx.quadraticCurveTo(w * 0.12, h * 0.86, w * 0.12, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.58, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.lineTo(w * 0.42, h * 0.44);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#E5C478';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MDCCCLXXX', w * 0.5, h * 0.78, w * 0.64);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.35, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wrought_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_trim) matByName.mat_fence_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.28);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // 1. Stone Plinth & Coping (exact 2.000m flat X mating faces)
    const plinthMesh = markNamedPart(makeMesh(
        'fence_stone_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const copingMesh = markNamedPart(makeMesh(
        'fence_plinth_coping',
        makeRoundedBox(L.wallW, L.copingH, L.plinthD + 0.044, 0.010, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] }),
        matStoneTrim
    ));
    copingMesh.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(copingMesh);

    mountSurfaceDecal('plinth_crest_decal', plinthMesh, matCrestDecal, [0.30, 0.24], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Deterministic ashlar stone relief blocks on both front and back faces
    const ashlarSpecs = [
        [-0.52, 0.21, 1], [0.48, 0.17, 1],
        [-0.44, 0.18, -1], [0.50, 0.23, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.022, 0.007, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn] = ashlarSpecs[i];
        const block = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matStoneTrim);
        block.position.set(ax, ay, zSgn * (L.plinthD * 0.5 + 0.004 + rand() * 0.004));
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 2. Twin Gothic Stone End Piers (strictly inset |x| <= 0.994m)
    const pierShaftH = L.pierTopY - L.plinthTopY - 0.08;
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH + 0.012, L.pierD, 0.012, 1, 2.5);
    const pierBaseGeo = makeRoundedBox(L.pierW + 0.026, 0.08, L.pierD + 0.024, 0.010, 1, 2.5);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, 0.086, L.pierCapD, 0.012, 1, 2.5));
    const pierPlaqueGeo = makeRoundedBox(L.pierW * 0.56, pierShaftH * 0.58, 0.018, 0.006, 1, 2.5);

    const obeliskGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.095, 0], [0.082, 0.035], [0.048, 0.17], [0.016, 0.24], [0, 0.255]
    ], 4)));
    const finialSpikeGeo = makeLatheProfile([
        [0, 0], [0.020, 0], [0.024, 0.024], [0.010, 0.075], [0.016, 0.092], [0, 0.16]
    ], 8);

    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [L.rLanternBase, 0], [L.rLanternBase * 0.78, 0.036], [0.044, 0.068], [0.068, 0.092], [0, 0.096]
    ], 8);
    const lanternGlassGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.074, 0.165], [0, 0.168]
    ], 4);
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rLanternRoof, 0], [0.082, 0.052], [0.032, 0.115], [0, 0.155]
    ], 4)));
    const lanternFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pBase = makeMesh(`pier_collar_${tag}`, pierBaseGeo, matStoneTrim);
        pBase.position.set(px, L.plinthTopY + 0.035, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, pierShaftGeo, matStone));
        pShaft.position.set(px, L.plinthTopY + pierShaftH * 0.5, 0);
        animGroup.add(pShaft);

        for (const fz of [-1, 1]) {
            const pPanel = makeMesh(`pier_panel_${tag}_${fz > 0 ? 'f' : 'b'}`, pierPlaqueGeo, matStoneTrim);
            pPanel.position.set(px, L.plinthTopY + pierShaftH * 0.52, fz * (L.pierD * 0.5 + 0.003));
            animGroup.add(pPanel);
        }

        const pCap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matStoneTrim));
        pCap.position.set(px, L.pierTopY - 0.04, 0);
        animGroup.add(pCap);

        if (hasLanternPost) {
            const lBaseY = L.pierTopY - 0.008;
            const lBase = markNamedPart(makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron));
            lBase.position.set(px, lBaseY, 0);
            animGroup.add(lBase);

            const lGlassY = lBaseY + 0.086;
            const lGlass = markNamedPart(makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false));
            lGlass.position.set(px, lGlassY, 0);
            lGlass.rotation.y = Math.PI * 0.25;
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternFlameGeo, matGlow, false));
            lCore.position.set(px, lGlassY + 0.082, 0);
            lCore.scale.set(0.85, 1.35, 0.85);
            animGroup.add(lCore);

            const lRoofY = lGlassY + 0.160;
            const lRoof = markNamedPart(makeMesh(`lantern_roof_${tag}`, lanternRoofGeo, matIron));
            lRoof.position.set(px, lRoofY, 0);
            lRoof.rotation.y = Math.PI * 0.25;
            animGroup.add(lRoof);

            const lSpike = makeMesh(`lantern_finial_${tag}`, finialSpikeGeo, matBrass);
            lSpike.position.set(px, lRoofY + 0.135, 0);
            animGroup.add(lSpike);

            for (let ci = 0; ci < 4; ci++) {
                const ang = (ci + 0.5) * Math.PI * 0.5;
                const pA = [px + Math.cos(ang) * 0.056, lGlassY - 0.005, Math.sin(ang) * 0.056];
                const pB = [px + Math.cos(ang) * 0.074, lRoofY + 0.010, Math.sin(ang) * 0.074];
                makeStrutBetween(`lantern_bar_${tag}_${ci + 1}`, pA, pB, 0.007, matIron, {
                    embed: 0.008, radialSeg: 6, parent: animGroup
                });
            }
        } else {
            const obelisk = markNamedPart(makeMesh(`pier_obelisk_${tag}`, obeliskGeo, matStoneTrim));
            obelisk.position.set(px, L.pierTopY - 0.006, 0);
            obelisk.rotation.y = Math.PI * 0.25;
            animGroup.add(obelisk);

            const spike = makeMesh(`pier_finial_spike_${tag}`, finialSpikeGeo, matIron);
            spike.position.set(px, L.pierTopY + 0.23, 0);
            animGroup.add(spike);
        }
    }
    pierShaftGeo.dispose();
    pierBaseGeo.dispose();
    pierCapGeo.dispose();
    pierPlaqueGeo.dispose();
    obeliskGeo.dispose();
    finialSpikeGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternRoofGeo.dispose();
    lanternFlameGeo.dispose();

    // 3. Horizontal Wrought-Iron Cross Rails
    const railDefs = [
        ['fence_rail_bot', L.railBotY, 0.050, 0.068],
        ['fence_rail_mid', L.railMidY, 0.044, 0.064],
        ['fence_rail_top', L.railTopY, 0.054, 0.072]
    ];
    for (const [rName, ry, rh, rd] of railDefs) {
        const rGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, rh, rd, 0.008, 1, 2.6));
        const rail = markNamedPart(makeMesh(rName, rGeo, matIron));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);
        rGeo.dispose();
    }

    // 4. Sculpted Gothic Spear Pickets (with subtle crown arch profile)
    const spearPts = [
        [0, L.spearH],
        [0.038, L.spearH * 0.56],
        [0.064, L.spearH * 0.34],
        [0.032, L.spearH * 0.40],
        [0.022, L.spearH * 0.16],
        [0.048, L.spearH * 0.09],
        [0.020, 0.0],
        [-0.020, 0.0],
        [-0.048, L.spearH * 0.09],
        [-0.022, L.spearH * 0.16],
        [-0.032, L.spearH * 0.40],
        [-0.064, L.spearH * 0.34],
        [-0.038, L.spearH * 0.56]
    ];
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.024, 0.005, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.004
    }));
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar * 1.15, 0.016], [L.rCollar * 0.78, 0.034], [L.rCollar * 1.05, 0.050], [0, 0.054]
    ], 8);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 4);

    const usableHalfSpan = L.innerSpanHalf - 0.12;
    const picketXs = [];
    for (let i = 0; i < L.picketCount; i++) {
        const u = L.picketCount > 1 ? (i / (L.picketCount - 1)) * 2 - 1 : 0;
        const px = u * usableHalfSpan;
        picketXs.push(px);

        const archLift = Math.cos(u * Math.PI * 0.5) * 0.12;
        const shaftTopY = L.fenceH - L.spearH - 0.04 + archLift;
        const shaftBotY = L.plinthTopY - 0.015;
        const shaftH = shaftTopY - shaftBotY;

        const shaftGeo = makeRoundedBox(L.picketW, shaftH, L.picketW, 0.005, 1, 2.4);
        const shaft = markNamedPart(makeMesh(`picket_shaft_${i + 1}`, shaftGeo, matIron));
        shaft.position.set(px, shaftBotY + shaftH * 0.5, 0);
        animGroup.add(shaft);
        shaftGeo.dispose();

        const collar = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(px, shaftTopY - 0.010, 0);
        animGroup.add(collar);

        const spear = markNamedPart(makeMesh(`picket_spear_${i + 1}`, spearGeo, matSteel));
        spear.position.set(px, shaftTopY + 0.036, 0);
        animGroup.add(spear);

        // Front and back brass rivets at top rail intersection
        for (const zSgn of [-1, 1]) {
            const riv = makeMesh(`picket_rivet_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
            riv.position.set(px, L.railTopY, zSgn * 0.038);
            animGroup.add(riv);
        }
    }
    spearGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();

    // 5. Gothic Frieze Rings & Lower Scrollwork Braces
    const rRing = Math.min(0.088, (L.railTopY - L.railMidY) * 0.36);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011, 7, 16);
    const friezeY = (L.railTopY + L.railMidY) * 0.5;
    for (let i = 0; i < picketXs.length - 1; i++) {
        const mx = (picketXs[i] + picketXs[i + 1]) * 0.5;
        const ring = makeMesh(`frieze_ring_${i + 1}`, ringGeo, matIron);
        ring.position.set(mx, friezeY, 0);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    // Paired gothic C-scroll brackets anchoring outer pickets to lower rail
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const scrollPts = [
            [sgn * (L.innerSpanHalf + 0.01), L.railBotY + 0.02, 0],
            [sgn * (L.innerSpanHalf - 0.10), L.railBotY + 0.08, 0],
            [sgn * (L.innerSpanHalf - 0.14), L.railBotY + 0.22, 0],
            [sgn * (L.innerSpanHalf - 0.04), L.railBotY + 0.32, 0],
            [sgn * (L.innerSpanHalf + 0.01), L.railBotY + 0.36, 0]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.012, 0.011, 0.010, 0.010, 0.012], 14, 7);
        const scroll = markNamedPart(makeMesh(`gothic_scroll_${tag}`, scrollGeo, matIron));
        animGroup.add(scroll);
        scrollGeo.dispose();
    }

    // Center Gothic Diamond Crest Medallion
    const crestPts = [[0, 0.14], [0.095, 0], [0, -0.14], [-0.095, 0]];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.046, 0.008, {
        axis: 'z', cornerRadius: 0.010, bevelSegments: 2
    }));
    const crest = markNamedPart(makeMesh('fence_center_crest', crestGeo, matIron));
    crest.position.set(0, (L.railBotY + L.railMidY) * 0.52, 0);
    animGroup.add(crest);
    crestGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042, 0)));
    const boss = makeMesh('fence_center_boss', bossGeo, matBrass);
    boss.position.set(0, (L.railBotY + L.railMidY) * 0.52, 0);
    boss.scale.set(1.0, 1.35, 0.72);
    animGroup.add(boss);
    bossGeo.dispose();

    // 6. Standard 2.0m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}