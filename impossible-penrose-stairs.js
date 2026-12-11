// Asset: impossible_penrose_stairs | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Real-3D forced-perspective Escher/Penrose continuous staircase loop (aligned to 45° az / 38° el)
// Four-view architectural monument with stepped stone piers, brass balustrades, atrium basin & orbiting core.

export const meta = {
    id: 'impossible_penrose_stairs',
    name: 'Impossible Penrose Stairs',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'optical_illusion'],
    sceneTags: ['abstract', 'penrose', 'escher', 'impossible', 'stairs', 'sculpture', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monument_ivory', options: ['monument_ivory', 'escher_slate', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairRise: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        hasBalustrade: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Monument Ivory Loop',
            values: { colorway: 'monument_ivory', accentColor: '', stairRise: 0.24, hasBalustrade: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Slate Study',
            values: { colorway: 'escher_slate', accentColor: '', stairRise: 0.18, hasBalustrade: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Pavilion',
            values: { colorway: 'obsidian_gold', accentColor: '', stairRise: 0.30, hasBalustrade: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Nocturne Paradox Beacon',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', stairRise: 0.27, hasBalustrade: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Classical Escher Court',
            values: { colorway: 'escher_slate', accentColor: '#FF9E2C', stairRise: 0.21, hasBalustrade: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['penrose_triangle_monolith', 'mobius_ribbon_sculpture', 'escher_waterfall_fountain', 'impossible_hypercube_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monument_ivory', 'escher_slate', 'obsidian_gold'], 'monument_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairRise = clamp(options.stairRise, 0.18, 0.30, 0.24);
    const hasBalustrade = options.hasBalustrade !== undefined ? Boolean(options.hasBalustrade) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stairRise, hasBalustrade, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        monument_ivory: { stone: '#EAE4D8', tread: '#C7BFA9', plinth: '#2A303B', brass: '#D4A24C', glass: '#7BD3EA', glow: '#FF9E2C' },
        escher_slate: { stone: '#7C8694', tread: '#B8C2CE', plinth: '#232830', brass: '#C4CCD6', glass: '#8FD3F4', glow: '#00E5FF' },
        obsidian_gold: { stone: '#363C47', tread: '#525B69', plinth: '#1B1F27', brass: '#E0AE52', glass: '#68B8E0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.monument_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    // Forced-perspective alignment for hero view (az = 45 deg, el = 38 deg)
    const elRad = (38 * Math.PI) / 180;
    const totalRise = stairRise * S;
    const perspDelta = totalRise * (1 / Math.tan(elRad)) * Math.SQRT1_2;

    const halfSpan = 0.43 * S;
    const stepW = 0.185 * S;
    const plinthH = 0.14 * S;
    const deckH = 0.045 * S;
    const baseStairY = plinthH + deckH + 0.16 * S;
    const treadH = 0.024 * S;
    const atriumCx = -perspDelta * 0.5;
    const atriumCz = -perspDelta * 0.5;
    const coreY = baseStairY + totalRise * 0.62 + 0.11 * S;

    const L = strictLayout({
        S,
        plinthW: 1.24 * S,
        plinthH,
        plinthD: 1.24 * S,
        deckW: 1.12 * S,
        deckH,
        deckD: 1.12 * S,
        halfSpan,
        stepW,
        treadH,
        totalRise,
        perspDelta,
        baseStairY,
        topY: baseStairY + totalRise,
        atriumCx,
        atriumCz,
        coreY,
        rCore: 0.088 * S,
        rRing: 0.56 * S,
        rBead: 0.024 * S,
        rFinial: 0.024 * S,
        railH: 0.088 * S
    });

    const matStone = makeMat('mat_penrose_stone', 'primary_surface', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matTread = makeMat('mat_penrose_tread', 'secondary_trim', {
        color: pal.tread, roughness: 0.58, metalness: 0.06
    });
    const matPlinth = makeMat('mat_penrose_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_penrose_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_penrose_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_penrose_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monument_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_penrose_stone) matByName.mat_penrose_stone.color.set(p.stone);
        if (matByName.mat_penrose_tread) matByName.mat_penrose_tread.color.set(p.tread);
        if (matByName.mat_penrose_plinth) matByName.mat_penrose_plinth.color.set(p.plinth);
        if (matByName.mat_penrose_brass) matByName.mat_penrose_brass.color.set(p.brass);
        if (matByName.mat_penrose_glass) matByName.mat_penrose_glass.color.set(p.glass);
        if (matByName.mat_penrose_glow) {
            matByName.mat_penrose_glow.color.set(g);
            setDayEmissive(matByName.mat_penrose_glow, g, 0.35);
            setNightEmissive(matByName.mat_penrose_glow, g, 1.55);
        }
    });

    // 1. Museum Plinth, Feet, Brass Trim & Front Spec Plaque
    const plinth = markNamedPart(makeMesh('penrose_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.14 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`penrose_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.41));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const deck = markNamedPart(makeMesh('penrose_plinth_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, roleProfile.smoothness), matTread));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
    animGroup.add(deck);

    const trimBand = makeMesh('penrose_plinth_trim', makeRoundedBox(L.plinthW + 0.014 * S, 0.018 * S, L.plinthD + 0.014 * S, 0.006 * S, 2, 2.5), matBrass);
    trimBand.position.set(0, L.plinthH * 0.78, 0);
    animGroup.add(trimBand);

    const plaqueHousing = markNamedPart(makeMesh('penrose_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.55), matBrass));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_penrose_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Geometric endless-loop glyph on left
        ctx2d.strokeStyle = '#E8DFCF';
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(32, 34, 68, 68);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(48, 50, 36, 36);
        ctx2d.fillStyle = '#F4EFE6';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PENROSE LOOP', 124, 66, w - 150);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('4-FLIGHT PARADOX // 45°', 124, 104, w - 150);
    }, {
        width: 512, height: 136,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('penrose_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Rear & side plinth architectural recessed relief panels for 4-view polish
    const rearPanel = makeMesh('penrose_plinth_rear_relief', makeRecessedPanel(0.48 * S, 0.072 * S, 0.026 * S, 0.018 * S, 0.014 * S, 0.004 * S), matStone);
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH * 0.45, -L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(rearPanel);

    for (const sx of [-1, 1]) {
        const sideRelief = makeMesh(`penrose_plinth_side_relief_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.026 * S, 0.072 * S, 0.44 * S, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matStone);
        sideRelief.position.set(sx * (L.plinthW * 0.5 + 0.002 * S), L.plinthH * 0.45, 0);
        animGroup.add(sideRelief);
    }

    // 2. Five Corner Landings + Four Ascending Stair Flights (14 steps + 5 landings = continuous loop)
    // Corner 0 (low start, tucked inward along hero ray) -> Corner 1 (-H, +H-d) -> Corner 2 (-H, -H) -> Corner 3 (+H, -H) -> Corner 4 (+H, +H, high end)
    const deckTopY = L.plinthH + L.deckH - 0.004 * S;
    const totalSteps = 18; // 5 landings + 13 intermediate steps -> 18 equal rise increments
    const stepDy = L.totalRise / totalSteps;

    const corners = [
        { id: 'c0_low', x: L.halfSpan - L.perspDelta, z: L.halfSpan - L.perspDelta, idx: 0 },
        { id: 'c1_fl', x: -L.halfSpan, z: L.halfSpan - L.perspDelta, idx: 4 },
        { id: 'c2_bl', x: -L.halfSpan, z: -L.halfSpan, idx: 8 },
        { id: 'c3_br', x: L.halfSpan, z: -L.halfSpan, idx: 13 },
        { id: 'c4_high', x: L.halfSpan, z: L.halfSpan, idx: 18 }
    ];

    const addMonolithStep = (name, cx, cz, topY, sizeX, sizeZ, isLanding) => {
        const pierTopY = topY - L.treadH;
        const pierBotY = deckTopY - 0.010 * S;
        const pierH = Math.max(0.04 * S, pierTopY - pierBotY);
        const pierW = Math.max(0.04 * S, sizeX - 0.012 * S);
        const pierD = Math.max(0.04 * S, sizeZ - 0.012 * S);

        const pier = makeMesh(`${name}_pier`, makeRoundedBox(pierW, pierH, pierD, 0.010 * S, 2, 2.45), matStone);
        pier.position.set(cx, pierBotY + pierH * 0.5, cz);
        animGroup.add(pier);

        const tread = makeMesh(`${name}_tread`, makeRoundedBox(sizeX, L.treadH, sizeZ, 0.006 * S, 2, 2.55), matTread);
        tread.position.set(cx, topY - L.treadH * 0.5, cz);
        animGroup.add(tread);

        if (isLanding) {
            markNamedPart(pier);
            const inlay = makeMesh(`${name}_inlay`, makeRoundedBox(sizeX * 0.54, 0.008 * S, sizeZ * 0.54, 0.003 * S, 2, 2.4), matBrass);
            inlay.position.set(cx, topY + 0.002 * S, cz);
            animGroup.add(inlay);
        }
        return pier;
    };

    const landingPiers = [];
    for (const c of corners) {
        const topY = L.baseStairY + c.idx * stepDy;
        const pier = addMonolithStep(`penrose_landing_${c.id}`, c.x, c.z, topY, L.stepW, L.stepW, true);
        landingPiers.push({ ...c, topY, pier });
    }

    // Build intermediate steps along each of the 4 flights
    const flights = [
        { name: 'flight1_front', a: corners[0], b: corners[1], axis: 'x', count: 3 },
        { name: 'flight2_left', a: corners[1], b: corners[2], axis: 'z', count: 3 },
        { name: 'flight3_back', a: corners[2], b: corners[3], axis: 'x', count: 4 },
        { name: 'flight4_right', a: corners[3], b: corners[4], axis: 'z', count: 4 }
    ];

    for (const fl of flights) {
        const spanLen = fl.axis === 'x' ? Math.abs(fl.b.x - fl.a.x) : Math.abs(fl.b.z - fl.a.z);
        const clearSpan = Math.max(0.10 * S, spanLen - L.stepW);
        const pitch = clearSpan / fl.count;
        const dir = fl.axis === 'x' ? Math.sign(fl.b.x - fl.a.x) : Math.sign(fl.b.z - fl.a.z);
        const startCoord = (fl.axis === 'x' ? fl.a.x : fl.a.z) + dir * (L.stepW * 0.5);

        for (let i = 0; i < fl.count; i++) {
            const coord = startCoord + dir * (pitch * (i + 0.5));
            const stepIdx = fl.a.idx + (i + 1) * ((fl.b.idx - fl.a.idx) / (fl.count + 1));
            const topY = L.baseStairY + stepIdx * stepDy;
            const cx = fl.axis === 'x' ? coord : fl.a.x;
            const cz = fl.axis === 'z' ? coord : fl.a.z;
            const sx = fl.axis === 'x' ? pitch + 0.003 * S : L.stepW;
            const sz = fl.axis === 'z' ? pitch + 0.003 * S : L.stepW;
            addMonolithStep(`penrose_${fl.name}_s${i + 1}`, cx, cz, topY, sx, sz, false);
        }
    }

    // Recessed Monument Valley architectural arches on outer faces of back/side landing piers
    const backArch = makeMesh('penrose_arch_back', makeRecessedPanel(0.11 * S, 0.22 * S, 0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S), matPlinth);
    backArch.rotation.y = Math.PI;
    backArch.position.set(corners[2].x, deckTopY + 0.14 * S, corners[2].z - L.stepW * 0.5 - 0.001 * S);
    const rightArch = makeMesh('penrose_arch_right', makeRecessedPanel(0.022 * S, 0.28 * S, 0.11 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' }), matPlinth);
    rightArch.position.set(corners[4].x + L.stepW * 0.5 + 0.001 * S, deckTopY + 0.17 * S, corners[4].z);
    const leftArch = makeMesh('penrose_arch_left', makeRecessedPanel(0.022 * S, 0.20 * S, 0.11 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' }), matPlinth);
    leftArch.position.set(corners[1].x - L.stepW * 0.5 - 0.001 * S, deckTopY + 0.13 * S, corners[1].z);
    animGroup.add(backArch, rightArch, leftArch);

    // 3. Central Courtyard Atrium Basin & Reflective Glass Pond
    const basinW = 0.34 * S;
    const basinFrame = markNamedPart(makeMesh('penrose_atrium_basin', makeRecessedPanel(basinW, 0.048 * S, basinW, 0.032 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }), matPlinth));
    basinFrame.position.set(L.atriumCx, deckTopY + 0.020 * S, L.atriumCz);
    const waterPane = makeMesh('penrose_atrium_glass', makeRoundedBox(basinW - 0.068 * S, 0.012 * S, basinW - 0.068 * S, 0.003 * S, 2, 2.4), matGlass, false);
    waterPane.position.set(L.atriumCx, deckTopY + 0.026 * S, L.atriumCz);
    const emitterPedestal = makeMesh('penrose_atrium_emitter', makeRoundedBox(0.11 * S, 0.042 * S, 0.11 * S, 0.012 * S, 2, 2.5), matBrass);
    emitterPedestal.position.set(L.atriumCx, deckTopY + 0.032 * S, L.atriumCz);
    const emitterLens = makeMesh('penrose_atrium_lens', makeRoundedBox(0.064 * S, 0.012 * S, 0.064 * S, 0.004 * S, 2, 2.4), matGlow, false);
    emitterLens.position.set(L.atriumCx, deckTopY + 0.056 * S, L.atriumCz);
    animGroup.add(basinFrame, waterPane, emitterPedestal, emitterLens);

    // 4. Optional Stepped Brass Balustrades & Corner Finials (Structure Knob 1)
    if (hasBalustrade) {
        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFinial, 0)));
        const postGeo = makeRoundedBox(0.022 * S, L.railH, 0.022 * S, 0.005 * S, 2, 2.4);
        const railOffsets = [
            [L.stepW * 0.36, L.stepW * 0.36],
            [-L.stepW * 0.36, L.stepW * 0.36],
            [-L.stepW * 0.36, -L.stepW * 0.36],
            [L.stepW * 0.36, -L.stepW * 0.36],
            [L.stepW * 0.36, L.stepW * 0.36]
        ];
        const postTops = [];
        for (let i = 0; i < landingPiers.length; i++) {
            const lp = landingPiers[i];
            const [ox, oz] = railOffsets[i];
            const px = lp.x + ox;
            const pz = lp.z + oz;
            const post = makeMesh(`penrose_baluster_post_${i + 1}`, postGeo, matBrass);
            post.position.set(px, lp.topY + L.railH * 0.5 - 0.008 * S, pz);
            const finial = makeMesh(`penrose_baluster_finial_${i + 1}`, finialGeo, matBrass);
            finial.position.set(px, lp.topY + L.railH + L.rFinial * 0.45, pz);
            animGroup.add(post, finial);
            postTops.push([px, lp.topY + L.railH - 0.014 * S, pz]);
        }
        postGeo.dispose();
        finialGeo.dispose();

        for (let i = 0; i < 4; i++) {
            makeStrutBetween(`penrose_handrail_${i + 1}`, postTops[i], postTops[i + 1], 0.010 * S, matBrass, {
                embed: 0.008 * S, radialSeg: 8, parent: animGroup
            });
        }
    }

    // 5. Levitating Central Paradox Core (`core_pivot`, energy_core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.atriumCx, L.coreY, L.atriumCz], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.75 }
    }));
    const coreGem = makeMesh('penrose_paradox_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.011 * S, 8, 20);
    const coreBand = makeMesh('penrose_core_gimbal', coreBandGeo, matBrass, false);
    coreBand.rotation.set(Math.PI * 0.35, 0, Math.PI * 0.20);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreGem, coreBand);
    coreBandGeo.dispose();

    // 6. Optional Orbiting Escher Horizon Ring (`ring_1_pivot`, Structure Knob 2)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.atriumCx, L.coreY, L.atriumCz], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 11, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.015 * S, 8, 32);
        const ringMesh = makeMesh('penrose_orbit_ring', ringGeo, matBrass, false);
        ringMesh.rotation.set(0.42, 0, -0.28);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)));
        for (const sgn of [-1, 1]) {
            const bead = makeMesh(`penrose_orbit_node_${sgn > 0 ? 'a' : 'b'}`, beadGeo, matGlow, false);
            bead.position.set(sgn * L.rRing * Math.cos(-0.28), sgn * L.rRing * Math.sin(-0.28), 0);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    // 7. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.topY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_penrose_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}