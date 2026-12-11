// Asset: modular_ruin_pillar_broken | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m-locked broken fluted ruin pillar bay with seamless parapet stubs, fracture crown, optional toppled drum & vine overgrowth.

export const meta = {
    id: 'modular_ruin_pillar_broken',
    name: 'Modular Ruin Pillar Broken',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'cover_pillar', 'tiling_wall'],
    sceneTags: ['dungeon', 'ruin', 'pillar', 'broken', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'crypt_basalt', 'desert_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.7, step: 0.2 },
        hasToppledDrum: { type: 'boolean', group: 'structure', default: true },
        hasOvergrowth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Broken Pillar',
            values: { colorway: 'mossy_limestone', accentColor: '', pillarHeight: 2.1, hasToppledDrum: true, hasOvergrowth: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Basalt Stub',
            values: { colorway: 'crypt_basalt', accentColor: '', pillarHeight: 1.5, hasToppledDrum: false, hasOvergrowth: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Ruin',
            values: { colorway: 'desert_sandstone', accentColor: '', pillarHeight: 2.7, hasToppledDrum: true, hasOvergrowth: false, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Crypt Night',
            values: { colorway: 'crypt_basalt', accentColor: '#00E5FF', pillarHeight: 2.3, hasToppledDrum: true, hasOvergrowth: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Sanctuary',
            values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', pillarHeight: 1.9, hasToppledDrum: false, hasOvergrowth: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_ruin_arch_wall', 'modular_ruin_floor_cracked', 'dungeon_brazier_pedestal', 'ancient_rune_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'crypt_basalt', 'desert_sandstone'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 1.5, 2.7, 2.1);
    const hasToppledDrum = options.hasToppledDrum !== undefined ? Boolean(options.hasToppledDrum) : true;
    const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasToppledDrum, hasOvergrowth, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_limestone: { stone: '#868D84', trim: '#636B63', fracture: '#A2A89E', moss: '#4C7C46', vine: '#385C34', iron: '#3A414A', brass: '#C49A4B', glow: '#3FB950' },
        crypt_basalt: { stone: '#5F6875', trim: '#434A56', fracture: '#7C8594', moss: '#3B634E', vine: '#2D4A3B', iron: '#2F353E', brass: '#B68D45', glow: '#00E5FF' },
        desert_sandstone: { stone: '#C6AA7E', trim: '#9B7F58', fracture: '#DEC7A0', moss: '#687C44', vine: '#4E5E32', iron: '#3E3A36', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        bayW: 2.0,
        plinthH: 0.16,
        plinthD: 0.78,
        styloW: 1.06,
        styloH: 0.18,
        styloD: 0.88,
        stubW: 0.48,
        stubH: 0.44,
        stubD: 0.36,
        pillarH: pillarHeight,
        rShaft: 0.25,
        rBase: 0.34,
        baseH: 0.24,
        rDrum: 0.21,
        drumLen: 0.56,
        rPin: 0.028,
        aoTopY: pillarHeight + 0.36
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.aoTopY], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.aoTopY], weathering: roleProfile.weatheringPreset
    });
    const matFracture = makeMat('mat_ruin_fracture', 'stone_mineral', {
        color: pal.fracture, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.aoTopY]
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ruin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_ruin_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ruin_glyph_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#383E46';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.5);
        ctx.lineTo(w * 0.34, h * 0.26);
        ctx.lineTo(w * 0.50, h * 0.5);
        ctx.lineTo(w * 0.66, h * 0.26);
        ctx.lineTo(w * 0.86, h * 0.5);
        ctx.moveTo(w * 0.34, h * 0.74);
        ctx.lineTo(w * 0.50, h * 0.5);
        ctx.lineTo(w * 0.66, h * 0.74);
        ctx.stroke();
        ctx.fillStyle = '#E8DFCA';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 512, height: 192, roughness: 0.78, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_fracture) matByName.mat_ruin_fracture.color.set(p.fracture);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_brass) matByName.mat_ruin_brass.color.set(p.brass);
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.28);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.55);
        }
        if (matByName.mat_ruin_glyph_decal) {
            setDayEmissive(matByName.mat_ruin_glyph_decal, g, 0.08);
            setNightEmissive(matByName.mat_ruin_glyph_decal, g, 0.65);
        }
    });

    // 1. Modular 2.000m Foundation Plinth & Flush Mating Parapet Stubs
    const plinthBase = markNamedPart(makeMesh(
        'plinth_base',
        makeRoundedBox(L.bayW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const styloY = L.plinthH;
    const stylobate = markNamedPart(makeMesh(
        'stylobate_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.styloW, L.styloH, L.styloD, 0.016, 2, 2.5)),
        matStone
    ));
    stylobate.position.set(0, styloY + L.styloH * 0.5 - 0.012, 0);
    animGroup.add(stylobate);

    const styloCap = makeMesh(
        'stylobate_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.styloW - 0.10, 0.055, L.styloD - 0.10, 0.012, 1, 2.5)),
        matTrim
    );
    styloCap.position.set(0, styloY + L.styloH + 0.012, 0);
    animGroup.add(styloCap);

    // Front & back recessed frieze panels on stylobate + front glyph decal
    const recessGeo = makeRecessedPanel(0.68, 0.12, 0.04, 0.022, 0.024, 0.006, { face: '+z' });
    const recessF = markNamedPart(makeMesh('plinth_recess_f', recessGeo, matTrim));
    recessF.position.set(0, styloY + L.styloH * 0.5 - 0.012, L.styloD * 0.5 + 0.004);
    animGroup.add(recessF);

    const recessB = makeMesh('plinth_recess_b', recessGeo, matTrim);
    recessB.position.set(0, styloY + L.styloH * 0.5 - 0.012, -(L.styloD * 0.5 + 0.004));
    recessB.rotation.y = Math.PI;
    animGroup.add(recessB);
    recessGeo.dispose();

    mountSurfaceDecal('plinth_glyph_decal', recessF, matRuneDecal, [0.58, 0.10], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.020, parent: animGroup
    });

    // Left & right 2m-flush ruined parapet stubs (x = ±1.000m flat; cap moldings inset <= 0.994m)
    const stubGeo = makeRoundedBox(L.stubW, L.stubH, L.stubD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const stubCapW = L.stubW - 0.012;
    const stubCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(stubCapW, 0.068, L.stubD + 0.04, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stubHMod = sgn > 0 ? L.stubH : L.stubH - 0.08;
        const stub = markNamedPart(makeMesh(`parapet_stub_${tag}`, stubGeo, matStone));
        stub.scale.set(1, stubHMod / L.stubH, 1);
        stub.position.set(sgn * (L.bayW * 0.5 - L.stubW * 0.5), L.plinthH + stubHMod * 0.5 - 0.012, -0.10);
        animGroup.add(stub);

        const cap = makeMesh(`parapet_cap_${tag}`, stubCapGeo, matTrim);
        cap.position.set(sgn * (L.bayW * 0.5 - 0.006 - stubCapW * 0.5), L.plinthH + stubHMod + 0.016, -0.10);
        animGroup.add(cap);
    }
    stubGeo.dispose();
    stubCapGeo.dispose();

    // 2. Hero Broken Fluted Column (Attic Base + Shaft + 8 Flutes + Iron Reinforcement Collar)
    const colBaseY = styloY + L.styloH + 0.025;
    const baseProfile = [
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.055],
        [L.rBase * 0.94, 0.095],
        [L.rBase * 0.82, 0.135],
        [L.rBase * 0.88, 0.175],
        [L.rShaft * 1.08, 0.215],
        [L.rShaft * 1.02, L.baseH],
        [0, L.baseH]
    ];
    const baseGeo = makeLatheProfile(baseProfile, 16, null, 28);
    const colBase = markNamedPart(makeMesh('pillar_base_molding', baseGeo, matTrim));
    colBase.position.set(0, colBaseY, 0);
    animGroup.add(colBase);
    baseGeo.dispose();

    const shaftStartY = colBaseY + L.baseH - 0.02;
    const shaftLen = Math.max(0.58, L.pillarH - shaftStartY - 0.22);
    const shaftProfile = [
        [0, 0],
        [L.rShaft * 0.98, 0],
        [L.rShaft * 0.96, shaftLen * 0.35],
        [L.rShaft * 0.92, shaftLen * 0.72],
        [L.rShaft * 0.87, shaftLen],
        [0, shaftLen]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, 16, null, 35);
    const colShaft = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
    colShaft.position.set(0, shaftStartY, 0);
    animGroup.add(colShaft);
    shaftGeo.dispose();

    // 8 Carved vertical flute ribs around the shaft (varying top heights for organic ruin break!)
    const fluteCount = 8;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const slopeFactor = Math.cos(ang - 0.55);
        const fLen = shaftLen * (0.86 + 0.14 * slopeFactor);
        const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, fLen, 0.052, 0.012, 1, 2.4));
        const flute = makeMesh(`pillar_flute_${i + 1}`, fluteGeo, matStone);
        const rOrb = L.rShaft * 0.90;
        flute.position.set(Math.sin(ang) * rOrb, shaftStartY + fLen * 0.5, Math.cos(ang) * rOrb);
        flute.rotation.y = ang;
        animGroup.add(flute);
        fluteGeo.dispose();
    }

    // Iron reinforcement band + 6 chunky 1.5x vinyl rivets + brass center clasp
    const bandY = shaftStartY + shaftLen * 0.38;
    const bandProfile = [
        [0, -0.042],
        [L.rShaft * 1.01, -0.042],
        [L.rShaft * 1.04, -0.032],
        [L.rShaft * 1.04, 0.032],
        [L.rShaft * 1.01, 0.042],
        [0, 0.042]
    ];
    const bandGeo = makeLatheProfile(bandProfile, 16, null, 25);
    const ironBand = markNamedPart(makeMesh('pillar_iron_band', bandGeo, matIron));
    ironBand.position.set(0, bandY, 0);
    animGroup.add(ironBand);
    bandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.022, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const rivet = makeMesh(`pillar_band_rivet_${i + 1}`, rivetGeo, i % 3 === 0 ? matBrass : matIron);
        rivet.position.set(Math.sin(ang) * (L.rShaft * 1.045), bandY, Math.cos(ang) * (L.rShaft * 1.045));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 3. Fractured Diagonal Crown (6 Faceted Chiseled Shards + Exposed Masonry Iron Dowel Pin)
    const breakBaseY = shaftStartY + shaftLen - 0.06;
    const shardSpecs = [
        { x: -0.08, z: -0.06, w: 0.22, h: 0.30, d: 0.22, rx: 0.14, rz: 0.18 },
        { x: 0.07, z: -0.08, w: 0.20, h: 0.24, d: 0.18, rx: -0.10, rz: -0.16 },
        { x: -0.09, z: 0.07, w: 0.18, h: 0.22, d: 0.19, rx: -0.16, rz: 0.12 },
        { x: 0.09, z: 0.06, w: 0.16, h: 0.14, d: 0.16, rx: 0.12, rz: -0.22 },
        { x: -0.01, z: -0.02, w: 0.21, h: 0.27, d: 0.20, rx: 0.08, rz: 0.06 },
        { x: 0.02, z: 0.09, w: 0.14, h: 0.13, d: 0.14, rx: -0.18, rz: -0.08 }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const s = shardSpecs[i];
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeRoundedBox(s.w, s.h, s.d, 0.022, { segments: 1, smoothness: 2.2, taper: 0.62 })
        ));
        const shard = makeMesh(`pillar_fracture_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matFracture : matStone);
        shard.position.set(s.x, breakBaseY + s.h * 0.36, s.z);
        shard.rotation.set(s.rx + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.35, s.rz + (rand() - 0.5) * 0.06);
        animGroup.add(shard);
        shardGeo.dispose();
    }

    // Exposed ancient masonry iron dowel pin protruding from the fracture core
    const pinGeo = new THREE.CylinderGeometry(L.rPin * 0.85, L.rPin, 0.24, 8);
    const dowelPin = markNamedPart(makeMesh('pillar_dowel_pin', pinGeo, matIron));
    dowelPin.position.set(0.03, breakBaseY + 0.16, 0.02);
    dowelPin.rotation.set(0.18, 0, -0.22);
    animGroup.add(dowelPin);
    pinGeo.dispose();

    // 4. Localized Arcane Ruin Sconce Crystal (Front-Left Parapet Corner, <= 10% Emissive)
    const sconceX = -0.74;
    const sconceY = L.plinthH + L.stubH + 0.04;
    const sconceZ = -0.10;
    const sconceHolder = markNamedPart(makeMesh(
        'rune_sconce_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.09, 0.14, 0.014, 1, 2.5)),
        matBrass
    ));
    sconceHolder.position.set(sconceX, sconceY + 0.03, sconceZ);
    animGroup.add(sconceHolder);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.065, 0)));
    const runeCrystal = markNamedPart(makeMesh('rune_sconce_crystal', crystalGeo, matGlow, false));
    runeCrystal.scale.set(0.85, 1.45, 0.85);
    runeCrystal.position.set(sconceX, sconceY + 0.135, sconceZ);
    animGroup.add(runeCrystal);
    crystalGeo.dispose();

    // 5. Rubble Scatter Chunks (Front, Sides & Back for 360° Polish, Clamped Inside |x| <= 0.95m)
    const rubbleSpecs = [
        { x: -0.62, y: L.plinthH + 0.05, z: 0.22, s: [0.18, 0.11, 0.15] },
        { x: -0.44, y: L.plinthH + 0.04, z: 0.30, s: [0.12, 0.09, 0.11] },
        { x: 0.38, y: L.plinthH + 0.04, z: -0.28, s: [0.16, 0.10, 0.14] },
        { x: -0.52, y: L.plinthH + 0.05, z: -0.26, s: [0.19, 0.12, 0.16] },
        { x: 0.68, y: L.plinthH + 0.04, z: -0.24, s: [0.14, 0.09, 0.13] }
    ];
    for (let i = 0; i < rubbleSpecs.length; i++) {
        const rb = rubbleSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeSmoothBlob(0.5, { wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.6, scaleX: rb.s[0], scaleY: rb.s[1], scaleZ: rb.s[2], seed: 101 + i * 17 })
        ));
        const rMesh = makeMesh(`rubble_chunk_${i + 1}`, rGeo, i % 2 === 0 ? matFracture : matTrim);
        rMesh.position.set(rb.x, rb.y, rb.z);
        rMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    // 6. Optional Structure Knob A: Toppled Fluted Column Drum (Strictly inside |x| <= 0.96m)
    if (hasToppledDrum) {
        const drumGroup = K.makeGroup('toppled_drum_group');
        drumGroup.position.set(0.56, L.plinthH + L.rDrum * 0.78, 0.16);
        drumGroup.rotation.set(0.08, -0.42, Math.PI * 0.5 - 0.06);

        const drumProf = [
            [0, -L.drumLen * 0.5],
            [L.rDrum * 0.94, -L.drumLen * 0.5],
            [L.rDrum, -L.drumLen * 0.42],
            [L.rDrum, L.drumLen * 0.42],
            [L.rDrum * 0.92, L.drumLen * 0.5],
            [0, L.drumLen * 0.5]
        ];
        const drumGeo = makeLatheProfile(drumProf, 14, null, 30);
        const drumMesh = markNamedPart(makeMesh('toppled_pillar_drum', drumGeo, matStone));
        drumGroup.add(drumMesh);
        drumGeo.dispose();

        const drumBandGeo = makeLatheProfile([
            [0, -0.032], [L.rDrum * 1.03, -0.032], [L.rDrum * 1.04, 0.032], [0, 0.032]
        ], 14, null, 25);
        const drumBand = makeMesh('toppled_drum_band', drumBandGeo, matIron);
        drumBand.position.set(0, 0.06, 0);
        drumGroup.add(drumBand);
        drumBandGeo.dispose();

        const drumChipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18, 0.12, 0.16, 0.018, 1, 2.2)));
        const drumChip = makeMesh('toppled_drum_fracture', drumChipGeo, matFracture);
        drumChip.position.set(0.03, L.drumLen * 0.48, -0.02);
        drumChip.rotation.set(0.2, 0.4, -0.15);
        drumGroup.add(drumChip);
        drumChipGeo.dispose();

        animGroup.add(drumGroup);

        addCollider({
            name: 'col_toppled_drum', type: 'box', parentNode: animGroup,
            center: [0.56, L.plinthH + L.rDrum * 0.85, 0.16],
            halfExtents: [0.32, L.rDrum, 0.26], rot: [0, -0.42, 0], layer: 'architecture'
        });
    }

    // 7. Optional Structure Knob B: Climbing Ruin Vines & Moss Overgrowth
    if (hasOvergrowth) {
        const vinePts = [
            [-0.42, L.plinthH + 0.04, -0.18],
            [-0.28, colBaseY + 0.12, -0.16],
            [-0.24, shaftStartY + shaftLen * 0.25, 0.06],
            [-0.14, shaftStartY + shaftLen * 0.56, 0.22],
            [0.08, shaftStartY + shaftLen * 0.82, 0.18],
            [0.02, breakBaseY + 0.12, 0.05]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.032, 0.028, 0.024, 0.020, 0.016, 0.010], 18, 7, { profile: 'round' });
        const vineMesh = markNamedPart(makeMesh('ruin_climbing_vine', vineGeo, matVine));
        animGroup.add(vineMesh);
        vineGeo.dispose();

        const mossSpecs = [
            { x: -0.24, y: colBaseY + 0.18, z: -0.14, s: [0.18, 0.11, 0.16] },
            { x: -0.18, y: shaftStartY + shaftLen * 0.48, z: 0.18, s: [0.15, 0.12, 0.14] },
            { x: 0.04, y: breakBaseY + 0.14, z: 0.06, s: [0.19, 0.10, 0.17] },
            { x: -0.58, y: L.plinthH + L.stubH + 0.04, z: -0.12, s: [0.20, 0.09, 0.15] }
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const m = mossSpecs[i];
            const mGeo = makeSmoothBlob(0.5, { wSeg: 7, hSeg: 6, amp: 0.18, freq: 3.0, scaleX: m.s[0], scaleY: m.s[1], scaleZ: m.s[2], seed: 307 + i * 29 });
            const mMesh = makeMesh(`ruin_moss_patch_${i + 1}`, mGeo, matMoss);
            mMesh.position.set(m.x, m.y, m.z);
            animGroup.add(mMesh);
            mGeo.dispose();
        }

        const tuftL = makeGroundFoliageClump('ruin_grass_tuft_l', matMoss, { blades: 6, width: 0.045, height: 0.18, tiltDeg: 24 });
        tuftL.position.set(-0.46, L.plinthH - 0.01, 0.24);
        const tuftR = makeGroundFoliageClump('ruin_grass_tuft_r', matMoss, { blades: 5, width: 0.04, height: 0.15, tiltDeg: 28 });
        tuftR.position.set(0.42, L.plinthH - 0.01, -0.26);
        animGroup.add(tuftL, tuftR);
    }

    // 8. Standard 2m Modular Sockets & Analytical Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.pillarH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_plinth_base', type: 'box', parentNode: animGroup,
        center: [0, (L.plinthH + L.stubH) * 0.5, 0],
        halfExtents: [L.bayW * 0.5, (L.plinthH + L.stubH) * 0.5, L.styloD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_shaft', type: 'box', parentNode: animGroup,
        center: [0, colBaseY + (L.pillarH - colBaseY) * 0.5, 0],
        halfExtents: [L.rBase, (L.pillarH - colBaseY) * 0.5, L.rBase],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}