// Asset: modular_wooden_dock_plank | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Top-Center Deck

export const meta = {
    id: 'modular_wooden_dock_plank',
    name: 'Modular Wooden Dock Plank',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'dock_mooring'],
    sceneTags: ['dock', 'pier', 'wooden', 'plank', 'modular', 'waterfront', 'river'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_cedar', options: ['weathered_cedar', 'harbor_pine', 'barnacle_driftwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckDepth: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        pilingDepth: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.15, step: 0.15 },
        plankCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'rope_posts', options: ['none', 'rope_posts', 'lantern_post'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Rope Dock',
            values: { colorway: 'weathered_cedar', accentColor: '', deckDepth: 1.6, pilingDepth: 0.85, plankCount: 8, railingStyle: 'rope_posts', nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Jetty',
            values: { colorway: 'harbor_pine', accentColor: '', deckDepth: 1.2, pilingDepth: 0.55, plankCount: 6, railingStyle: 'none', nightMode: false }
        },
        grand_max: {
            label: 'Wide Harbor Pier',
            values: { colorway: 'weathered_cedar', accentColor: '', deckDepth: 2.0, pilingDepth: 1.15, plankCount: 10, railingStyle: 'lantern_post', nightMode: false }
        },
        night_or_state: {
            label: 'Lit Harbor Night',
            values: { colorway: 'harbor_pine', accentColor: '#FF9E2C', deckDepth: 1.6, pilingDepth: 0.85, plankCount: 8, railingStyle: 'lantern_post', nightMode: true }
        },
        alt_silhouette: {
            label: 'Driftwood Mooring',
            values: { colorway: 'barnacle_driftwood', accentColor: '#00E5FF', deckDepth: 1.8, pilingDepth: 1.0, plankCount: 9, railingStyle: 'rope_posts', nightMode: false }
        }
    },
    relatedAssets: [
        'modular_dock_corner_deck',
        'modular_dock_stairs_ramp',
        'wooden_mooring_bollard_post',
        'cozy_fishing_dock_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_cedar', 'harbor_pine', 'barnacle_driftwood'], 'weathered_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckDepth = clamp(options.deckDepth, 1.2, 2.0, 1.6);
    const pilingDepth = clamp(options.pilingDepth, 0.55, 1.15, 0.85);
    const plankCount = clampInt(options.plankCount, 6, 10, 8);
    const railingStyle = pick(options.railingStyle, ['none', 'rope_posts', 'lantern_post'], 'rope_posts');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckDepth, pilingDepth, plankCount, railingStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        weathered_cedar: {
            plank: '#9C6B3F',
            beam: '#6E4726',
            piling: '#5A3D28',
            iron: '#3A414A',
            brass: '#D4A24C',
            rope: '#C9B28B',
            moss: '#4D6B4A',
            flame: '#FF9E2C'
        },
        harbor_pine: {
            plank: '#B68552',
            beam: '#7D5432',
            piling: '#634730',
            iron: '#343B44',
            brass: '#DCAC56',
            rope: '#D6C098',
            moss: '#4A6E56',
            flame: '#FF9E2C'
        },
        barnacle_driftwood: {
            plank: '#8A847A',
            beam: '#5F5B54',
            piling: '#4B4A46',
            iron: '#313740',
            brass: '#B8965A',
            rope: '#BCAE94',
            moss: '#546E5A',
            flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const L = strictLayout({
        deckW: 2.0,
        deckD: deckDepth,
        plankThick: 0.062,
        plankGap: 0.016,
        stringerH: 0.115,
        stringerW: 0.095,
        bearerH: 0.11,
        bearerW: 0.115,
        curbH: 0.068,
        curbD: 0.088,
        curbTopY: 0.054,
        pilingX: 0.76,
        pilingZ: deckDepth * 0.5 - 0.145,
        pilingDepth,
        rPiling: 0.088,
        rPostTop: 0.078,
        postH: railingStyle === 'none' ? 0.075 : 0.72,
        lanternPostH: 1.62,
        plankCount
    });

    const matPlank = makeMat('mat_dock_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matBeam = makeMat('mat_dock_beam', 'wood_natural', {
        color: pal.beam, roughness: 0.78, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matPiling = makeMat('mat_dock_piling', 'wood_natural', {
        color: pal.piling, roughness: 0.72, metalness: 0.04,
        microKind: 'bark', aoYRange: [-L.pilingDepth, L.lanternPostH]
    });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matMoss = makeMat('mat_dock_moss', 'stone_mineral', {
        color: pal.moss, roughness: 0.90, metalness: 0.02
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_dock_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_dock_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(34, 28, 22, 0.88)';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5EAD6';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BERTH 04', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 64, roughness: 0.68, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_dock_plank) matByName.mat_dock_plank.color.set(p.plank);
        if (matByName.mat_dock_beam) matByName.mat_dock_beam.color.set(p.beam);
        if (matByName.mat_dock_piling) matByName.mat_dock_piling.color.set(p.piling);
        if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.iron);
        if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
        if (matByName.mat_dock_rope) matByName.mat_dock_rope.color.set(p.rope);
        if (matByName.mat_dock_moss) matByName.mat_dock_moss.color.set(p.moss);
        if (matByName.mat_dock_flame) {
            matByName.mat_dock_flame.color.set(f);
            setDayEmissive(matByName.mat_dock_flame, f, 0.28);
            setNightEmissive(matByName.mat_dock_flame, f, 1.55);
        }
    });

    const deckColliderNodes = [];
    const pilingColliderNodes = [];
    const railingColliderNodes = [];

    // 1. Primary Structural Stringers (Flush 2.000m X-mating faces)
    const stringerY = -L.plankThick - L.stringerH * 0.5 + 0.012;
    const stringerGeo = makeRoundedBox(L.deckW, L.stringerH, L.stringerW, 0.012, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x']
    });
    const stringerZs = [
        ['front', L.deckD * 0.34],
        ['mid', 0],
        ['rear', -L.deckD * 0.34]
    ];
    for (const [tag, zPos] of stringerZs) {
        const sMesh = markNamedPart(makeMesh(`dock_stringer_${tag}`, stringerGeo, matBeam));
        sMesh.position.set(0, stringerY, zPos);
        animGroup.add(sMesh);
        deckColliderNodes.push(sMesh);
    }
    stringerGeo.dispose();

    // 2. Front & Rear Edge Rub-Rails / Curbs (Flush 2.000m X-mating faces)
    const curbY = L.curbTopY - L.curbH * 0.5;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.curbH, L.curbD, 0.012, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x']
    }));
    const curbFront = markNamedPart(makeMesh('dock_curb_front', curbGeo, matBeam));
    curbFront.position.set(0, curbY, L.deckD * 0.5 - L.curbD * 0.5);
    animGroup.add(curbFront);
    deckColliderNodes.push(curbFront);

    const curbRear = markNamedPart(makeMesh('dock_curb_rear', curbGeo, matBeam));
    curbRear.position.set(0, curbY, -(L.deckD * 0.5 - L.curbD * 0.5));
    animGroup.add(curbRear);
    deckColliderNodes.push(curbRear);
    curbGeo.dispose();

    mountSurfaceDecal('dock_berth_decal', curbFront, matPlaque, [0.44, 0.050], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.30, 0]
    });

    // 3. Individual Handcrafted Deck Planks (Strict |x| <= 0.994m, y_top = 0.0m)
    const spanX = L.deckW - 0.016;
    const slotW = spanX / L.plankCount;
    const plankW = slotW - L.plankGap;
    const plankLen = L.deckD - 0.024;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankThick, plankLen, 0.010, 2, smoothVal));
    const boltGeo = new THREE.CylinderGeometry(0.012, 0.014, 0.018, 6);
    const boltZ = L.deckD * 0.34;

    for (let i = 0; i < L.plankCount; i++) {
        const px = -spanX * 0.5 + slotW * (i + 0.5);
        const yJit = (rand() - 0.5) * 0.004;
        const tiltZ = (rand() - 0.5) * 0.018;
        const tiltX = (rand() - 0.5) * 0.012;
        const plank = markNamedPart(makeMesh(`dock_plank_${i + 1}`, plankGeo, matPlank));
        plank.position.set(px, -L.plankThick * 0.5 + yJit, 0);
        plank.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(plank);
        deckColliderNodes.push(plank);

        for (const [bi, bz] of [[1, boltZ], [2, -boltZ]]) {
            const bolt = makeMesh(`dock_bolt_${i + 1}_${bi}`, boltGeo, matIron);
            bolt.position.set(px + (bi === 1 ? -0.02 : 0.02), -0.002 + yJit, bz);
            animGroup.add(bolt);
        }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    // 4. Transverse Cross-Bearers & Timber Pilings
    const bearerY = stringerY - L.stringerH * 0.5 - L.bearerH * 0.5 + 0.016;
    const bearerGeo = makeRoundedBox(L.bearerW, L.bearerH, L.deckD - 0.10, 0.012, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bearer = markNamedPart(makeMesh(`dock_bearer_${tag}`, bearerGeo, matBeam));
        bearer.position.set(sgn * L.pilingX, bearerY, 0);
        animGroup.add(bearer);
        pilingColliderNodes.push(bearer);
    }
    bearerGeo.dispose();

    const makePilingGeo = (topH) => makeLatheProfile([
        [0, -L.pilingDepth],
        [L.rPiling * 1.06, -L.pilingDepth],
        [L.rPiling * 1.02, -L.pilingDepth * 0.45],
        [L.rPiling, -0.04],
        [L.rPostTop, topH - 0.028],
        [L.rPostTop * 0.84, topH],
        [0, topH]
    ], 12);

    const bandGeo = new THREE.CylinderGeometry(L.rPiling + 0.008, L.rPiling + 0.008, 0.044, 12);
    const mossGeo = makeLatheProfile([
        [0, -0.055],
        [L.rPiling + 0.012, -0.055],
        [L.rPiling + 0.018, 0.0],
        [L.rPiling + 0.010, 0.055],
        [0, 0.055]
    ], 10);

    const pilingCoords = [
        { tag: 'fl', x: -L.pilingX, z: L.pilingZ, topH: 0.075 },
        { tag: 'fr', x: L.pilingX, z: L.pilingZ, topH: 0.075 },
        { tag: 'rl', x: -L.pilingX, z: -L.pilingZ, topH: railingStyle === 'lantern_post' ? L.lanternPostH : L.postH },
        { tag: 'rr', x: L.pilingX, z: -L.pilingZ, topH: L.postH }
    ];

    for (const p of pilingCoords) {
        const pGeo = makePilingGeo(p.topH);
        const piling = markNamedPart(makeMesh(`dock_piling_${p.tag}`, pGeo, matPiling));
        piling.position.set(p.x, 0, p.z);
        animGroup.add(piling);
        pilingColliderNodes.push(piling);
        if (p.topH > 0.2) railingColliderNodes.push(piling);
        pGeo.dispose();

        const band = makeMesh(`dock_piling_band_${p.tag}`, bandGeo, matIron);
        band.position.set(p.x, p.topH > 0.2 ? p.topH - 0.095 : bearerY, p.z);
        animGroup.add(band);

        const moss = makeMesh(`dock_piling_moss_${p.tag}`, mossGeo, matMoss);
        moss.position.set(p.x, -L.pilingDepth * 0.62, p.z);
        animGroup.add(moss);
    }
    bandGeo.dispose();
    mossGeo.dispose();

    // Diagonal Underwater Timber Cross-Braces
    const braceTopY = bearerY - 0.03;
    const braceBotY = -L.pilingDepth + 0.14;
    const braceFront = makeStrutBetween(
        'dock_brace_front',
        [-L.pilingX, braceTopY, L.pilingZ],
        [L.pilingX, braceBotY, L.pilingZ],
        0.036, matBeam, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    const braceRear = makeStrutBetween(
        'dock_brace_rear',
        [L.pilingX, braceTopY, -L.pilingZ],
        [-L.pilingX, braceBotY, -L.pilingZ],
        0.036, matBeam, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
    pilingColliderNodes.push(braceFront, braceRear);

    // 5. Mooring Cleat (Front-Right Curb) & Coiled Hemp Rope (Front-Left Deck)
    const cleatX = 0.40;
    const cleatZ = L.deckD * 0.5 - L.curbD * 0.5;
    const cleatBase = markNamedPart(makeMesh('dock_cleat_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.024, 0.064, 0.006, 1, 2.5)), matIron));
    cleatBase.position.set(cleatX, L.curbTopY + 0.004, cleatZ);
    animGroup.add(cleatBase);

    const cleatHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.12, 0.056], [0.12, 0.056], [0.095, 0.026], [0.045, 0.026],
        [0.036, 0.0], [-0.036, 0.0], [-0.045, 0.026], [-0.095, 0.026]
    ], 0.036, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
    const cleatHorn = markNamedPart(makeMesh('dock_cleat_horn', cleatHornGeo, matIron));
    cleatHorn.position.set(cleatX, L.curbTopY + 0.010, cleatZ);
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    const cleatBoltGeo = new THREE.CylinderGeometry(0.008, 0.009, 0.016, 6);
    for (const [ci, dx] of [[1, -0.062], [2, 0.062]]) {
        const cb = makeMesh(`dock_cleat_bolt_${ci}`, cleatBoltGeo, matBrass);
        cb.position.set(cleatX + dx, L.curbTopY + 0.016, cleatZ);
        animGroup.add(cb);
    }
    cleatBoltGeo.dispose();

    // Coiled Hemp Mooring Rope on Deck
    const coilPts = [];
    const coilTurns = 3.2;
    const coilSteps = 32;
    for (let s = 0; s <= coilSteps; s++) {
        const t = s / coilSteps;
        const ang = t * Math.PI * 2 * coilTurns;
        const rCoil = 0.075 + t * 0.095;
        const yCoil = 0.014 + Math.sin(t * Math.PI) * 0.012;
        coilPts.push([-0.42 + Math.cos(ang) * rCoil, yCoil, L.deckD * 0.22 + Math.sin(ang) * rCoil]);
    }
    const ropeCoilGeo = makeTaperedTube(coilPts, 0.017, 36, 7, { capEnds: true });
    const ropeCoil = markNamedPart(makeMesh('dock_rope_coil', ropeCoilGeo, matRope));
    animGroup.add(ropeCoil);
    ropeCoilGeo.dispose();

    const ropeTie = makeMesh('dock_rope_tie', makeRoundedBox(0.055, 0.042, 0.026, 0.008, 1, 2.4), matRope);
    ropeTie.position.set(-0.42, 0.018, L.deckD * 0.22 + 0.13);
    animGroup.add(ropeTie);

    // 6. Railing Structure: Rope Posts or Hero Harbor Lantern Post
    if (railingStyle !== 'none') {
        const eyeGeo = new THREE.TorusGeometry(0.028, 0.008, 6, 12);
        const ropeAttachY = L.postH - 0.12;
        for (const [tag, px] of [['l', -L.pilingX + L.rPostTop], ['r', L.pilingX - L.rPostTop]]) {
            const eye = makeMesh(`dock_rope_eye_${tag}`, eyeGeo, matIron);
            eye.position.set(px, ropeAttachY, -L.pilingZ);
            eye.rotation.y = Math.PI * 0.5;
            animGroup.add(eye);
        }
        eyeGeo.dispose();

        const ropePts = [];
        const spanStart = -L.pilingX + L.rPostTop;
        const spanEnd = L.pilingX - L.rPostTop;
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const rx = spanStart + (spanEnd - spanStart) * u;
            const sag = Math.sin(u * Math.PI) * 0.16;
            ropePts.push([rx, ropeAttachY - sag, -L.pilingZ]);
        }
        const railRopeGeo = makeTaperedTube(ropePts, 0.020, 20, 8, { capEnds: true });
        const railRope = markNamedPart(makeMesh('dock_railing_rope', railRopeGeo, matRope));
        animGroup.add(railRope);
        railingColliderNodes.push(railRope);
        railRopeGeo.dispose();
    }

    if (railingStyle === 'lantern_post') {
        const lpX = -L.pilingX;
        const lpZ = -L.pilingZ;
        const armY = L.lanternPostH - 0.12;
        const armLen = 0.34;
        const lanternX = lpX + armLen;

        const armBeam = markNamedPart(makeMesh('dock_lantern_arm', bakeConvexEdgeHighlight(makeRoundedBox(armLen + 0.12, 0.042, 0.042, 0.008, 1, 2.5)), matIron));
        armBeam.position.set(lpX + armLen * 0.5, armY, lpZ);
        animGroup.add(armBeam);
        railingColliderNodes.push(armBeam);

        makeStrutBetween(
            'dock_lantern_brace',
            [lpX + 0.03, armY - 0.24, lpZ],
            [lpX + armLen * 0.68, armY - 0.01, lpZ],
            0.014, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const capFinialGeo = makeLatheProfile([
            [0, 0], [L.rPostTop * 1.12, 0], [L.rPostTop * 1.05, 0.04],
            [L.rPostTop * 0.45, 0.095], [0.024, 0.135], [0, 0.15]
        ], 10);
        const capFinial = makeMesh('dock_post_finial', capFinialGeo, matBrass);
        capFinial.position.set(lpX, L.lanternPostH - 0.01, lpZ);
        animGroup.add(capFinial);
        capFinialGeo.dispose();

        const hookRing = makeMesh('dock_lantern_hook', new THREE.TorusGeometry(0.024, 0.007, 6, 10), matBrass);
        hookRing.position.set(lanternX, armY - 0.034, lpZ);
        animGroup.add(hookRing);

        const lanternTopY = armY - 0.056;
        const lanternHoodGeo = makeLatheProfile([
            [0, 0], [0.032, 0.01], [0.098, -0.055], [0.115, -0.072], [0.088, -0.076], [0, -0.076]
        ], 10);
        const lanternHood = markNamedPart(makeMesh('dock_lantern_hood', lanternHoodGeo, matBrass));
        lanternHood.position.set(lanternX, lanternTopY, lpZ);
        animGroup.add(lanternHood);
        lanternHoodGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -0.18], [0.068, -0.18], [0.078, -0.09], [0.072, 0], [0, 0]
        ], 10);
        const lanternGlass = markNamedPart(makeMesh('dock_lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lanternX, lanternTopY - 0.068, lpZ);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.026, 0.016], [0.030, 0.044], [0.014, 0.082], [0, 0.105]
        ], 8);
        const lanternFlame = markNamedPart(makeMesh('dock_lantern_flame', flameGeo, matFlame, false));
        lanternFlame.position.set(lanternX, lanternTopY - 0.215, lpZ);
        animGroup.add(lanternFlame);
        flameGeo.dispose();

        const baseBowlGeo = makeLatheProfile([
            [0, -0.048], [0.045, -0.042], [0.088, 0], [0.084, 0.016], [0, 0.016]
        ], 10);
        const lanternBase = markNamedPart(makeMesh('dock_lantern_base', baseBowlGeo, matBrass));
        lanternBase.position.set(lanternX, lanternTopY - 0.246, lpZ);
        animGroup.add(lanternBase);
        baseBowlGeo.dispose();

        const barGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.19, 6);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
            const bar = makeMesh(`dock_lantern_bar_${b + 1}`, barGeo, matIron);
            bar.position.set(lanternX + Math.cos(ang) * 0.082, lanternTopY - 0.155, lpZ + Math.sin(ang) * 0.082);
            animGroup.add(bar);
        }
        barGeo.dispose();
    }

    // 7. Standard Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_dock', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_dock', 'modular_wall'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckColliderNodes, { name: 'col_dock_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pilingColliderNodes, { name: 'col_dock_pilings', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (railingColliderNodes.length > 0) {
        addAutoCollider(railingColliderNodes, { name: 'col_dock_railing', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}