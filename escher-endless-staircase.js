// Asset: escher_endless_staircase | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural Penrose endless staircase diorama with 4 ascending courtyard flights, inverted Relativity soffit steps,
// Escher paradox archway, museum spec plaque, and orbiting atrium brass gimbal core.

export const meta = {
    id: 'escher_endless_staircase',
    name: 'Escher Endless Staircase',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'impossible_architecture'],
    sceneTags: ['escher', 'penrose', 'staircase', 'impossible', 'paradox', 'abstract', 'sculpture', 'architecture', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_brass', options: ['ivory_brass', 'obsidian_cyan', 'terracotta_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepRise: { type: 'number', group: 'proportion', default: 0.056, min: 0.044, max: 0.072, step: 0.004 },
        orbitCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory & Brass Paradox', values: { colorway: 'ivory_brass', accentColor: '', stepRise: 0.056, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Terracotta Loop', values: { colorway: 'terracotta_gold', accentColor: '', stepRise: 0.044, orbitCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Spire Staircase', values: { colorway: 'ivory_brass', accentColor: '', stepRise: 0.072, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Paradox', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', stepRise: 0.060, orbitCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Ring Monolith', values: { colorway: 'obsidian_cyan', accentColor: '#FF9E2C', stepRise: 0.064, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['penrose_impossible_triangle', 'mobius_brass_sculpture', 'escher_relativity_archway', 'kinetic_gyroscope_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_brass', 'obsidian_cyan', 'terracotta_gold'], 'ivory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepRise = clamp(options.stepRise, 0.044, 0.072, 0.056);
    const orbitCount = clampInt(options.orbitCount, 0, 2, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stepRise, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        ivory_brass: { stone: '#EAE3D5', trim: '#525964', plinth: '#282C34', metal: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C' },
        obsidian_cyan: { stone: '#3A414E', trim: '#232832', plinth: '#1A1E26', metal: '#B8C4D0', glass: '#76D7EA', glow: '#00E5FF' },
        terracotta_gold: { stone: '#C9835B', trim: '#5E4234', plinth: '#2B221D', metal: '#D8A852', glass: '#A7D8DE', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseFootH = hasPedestal ? 0.022 * S : 0.0;
    const plinthH = hasPedestal ? 0.145 * S : 0.072 * S;
    const collarH = hasPedestal ? 0.026 * S : 0.0;
    const baseTopY = baseFootH + plinthH + (hasPedestal ? collarH - 0.008 * S : -0.004 * S);
    const rise = stepRise * S;
    const y0 = baseTopY + 0.13 * S;
    const y4 = y0 + 16 * rise;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness,
        plinthW: (hasPedestal ? 1.04 : 0.96) * S,
        plinthH,
        baseFootH,
        collarH,
        baseTopY,
        ringR: 0.32 * S,
        pierW: 0.24 * S,
        stairW: 0.20 * S,
        wallW: 0.16 * S,
        stepD: 0.136 * S,
        rise,
        y0,
        y4,
        atriumW: 0.40 * S,
        railH: 0.125 * S,
        rRail: 0.011 * S,
        rCore: 0.095 * S,
        rRing1: 0.155 * S,
        rRing2: 0.195 * S,
        rBulb: 0.022 * S,
        topY: y4 + 0.19 * S
    });

    const matStone = makeMat('mat_escher_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matTrim = makeMat('mat_escher_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'stone'
    });
    const matPlinth = makeMat('mat_escher_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_escher_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_escher_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_escher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_escher_stone) matByName.mat_escher_stone.color.set(p.stone);
        if (matByName.mat_escher_trim) matByName.mat_escher_trim.color.set(p.trim);
        if (matByName.mat_escher_plinth) matByName.mat_escher_plinth.color.set(p.plinth);
        if (matByName.mat_escher_metal) matByName.mat_escher_metal.color.set(p.metal);
        if (matByName.mat_escher_glass) matByName.mat_escher_glass.color.set(p.glass);
        if (matByName.mat_escher_glow) {
            matByName.mat_escher_glow.color.set(g);
            setDayEmissive(matByName.mat_escher_glow, g, 0.34);
            setNightEmissive(matByName.mat_escher_glow, g, 1.55);
        }
    });

    // 1. Gallery Pedestal / Architectural Foundation
    const plinth = markNamedPart(makeMesh(
        'escher_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.026 * S, 3, L.smooth),
        hasPedestal ? matPlinth : matTrim
    ));
    plinth.position.set(0, L.baseFootH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    if (hasPedestal) {
        const footGeo = makeRoundedBox(0.12 * S, L.baseFootH + 0.008 * S, 0.12 * S, 0.010 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`escher_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.41), (L.baseFootH + 0.008 * S) * 0.5, sz * (L.plinthW * 0.41));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collar = markNamedPart(makeMesh(
            'escher_plinth_collar',
            makeRoundedBox(L.plinthW - 0.06 * S, L.collarH, L.plinthW - 0.06 * S, 0.010 * S, 2, L.smooth),
            matMetal
        ));
        collar.position.set(0, L.baseFootH + L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
        animGroup.add(collar);

        const plaqueHousing = markNamedPart(makeMesh(
            'escher_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, L.smooth),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_escher_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#F2EFE9';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PENROSE STAIRS', w * 0.5, h * 0.40, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('ENDLESS LOOP // 4x4', w * 0.5, h * 0.72, w - 72);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('escher_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const shoeGeo = makeRoundedBox(0.11 * S, 0.044 * S, 0.11 * S, 0.010 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const shoe = makeMesh(`escher_corner_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matMetal);
                shoe.position.set(sx * (L.plinthW * 0.45), 0.024 * S, sz * (L.plinthW * 0.45));
                animGroup.add(shoe);
            }
        }
        shoeGeo.dispose();
    }

    // 2. Central Atrium Basin & Translucent Mirror Floor
    const atriumPad = makeMesh(
        'escher_atrium_basin',
        makeRecessedPanel(L.atriumW + 0.04 * S, 0.044 * S, L.atriumW + 0.04 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    );
    atriumPad.position.set(0, L.baseTopY + 0.018 * S, 0);
    animGroup.add(atriumPad);

    const atriumGlass = makeMesh(
        'escher_atrium_mirror',
        makeRoundedBox(L.atriumW - 0.05 * S, 0.014 * S, L.atriumW - 0.05 * S, 0.004 * S, 1, 2.4),
        matGlass,
        false
    );
    atriumGlass.position.set(0, L.baseTopY + 0.024 * S, 0);
    animGroup.add(atriumGlass);

    // 3. Four Corner Monumental Piers (C0..C3) + Paradox Portal Upper Deck (C4 above C0)
    const corners = [
        { tag: 'c0', x: L.ringR, z: L.ringR, topY: L.y0 },
        { tag: 'c1', x: -L.ringR, z: L.ringR, topY: L.y0 + 4 * L.rise },
        { tag: 'c2', x: -L.ringR, z: -L.ringR, topY: L.y0 + 8 * L.rise },
        { tag: 'c3', x: L.ringR, z: -L.ringR, topY: L.y0 + 12 * L.rise }
    ];

    for (const c of corners) {
        const pierH = c.topY - L.baseTopY + 0.012 * S;
        const bodyH = Math.max(0.05 * S, pierH - 0.024 * S);
        const pier = markNamedPart(makeMesh(
            `escher_pier_${c.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.016 * S, bodyH, L.pierW - 0.016 * S, 0.014 * S, 2, L.smooth)),
            matTrim
        ));
        pier.position.set(c.x, L.baseTopY - 0.012 * S + bodyH * 0.5, c.z);
        animGroup.add(pier);

        const capSlab = makeMesh(
            `escher_landing_${c.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, 0.026 * S, L.pierW, 0.008 * S, 2, L.smooth)),
            matStone
        );
        capSlab.position.set(c.x, c.topY - 0.013 * S, c.z);
        animGroup.add(capSlab);
    }

    // Paradox Portal Tower at C0 (+X, +Z): twin slender outer columns carrying Upper Landing C4 over Lower Landing C0
    const portalSpanH = L.y4 - L.y0 - 0.028 * S;
    const colGeo = makeRoundedBox(0.048 * S, portalSpanH + 0.020 * S, 0.048 * S, 0.009 * S, 2, L.smooth);
    const colOffsets = [
        ['outer', L.ringR + 0.088 * S, L.ringR + 0.088 * S],
        ['inner', L.ringR - 0.088 * S, L.ringR + 0.088 * S],
        ['side', L.ringR + 0.088 * S, L.ringR - 0.088 * S]
    ];
    for (const [ctag, cx, cz] of colOffsets) {
        const col = makeMesh(`escher_portal_col_${ctag}`, colGeo, matStone);
        col.position.set(cx, L.y0 + portalSpanH * 0.5 - 0.004 * S, cz);
        animGroup.add(col);
    }
    colGeo.dispose();

    const c4Deck = markNamedPart(makeMesh(
        'escher_landing_c4_paradox',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.012 * S, 0.036 * S, L.pierW + 0.012 * S, 0.009 * S, 2, L.smooth)),
        matStone
    ));
    c4Deck.position.set(L.ringR, L.y4 - 0.018 * S, L.ringR);
    animGroup.add(c4Deck);

    const c4Soffit = makeMesh(
        'escher_c4_soffit_trim',
        makeRoundedBox(L.pierW - 0.028 * S, 0.030 * S, L.pierW - 0.028 * S, 0.007 * S, 2, L.smooth),
        matMetal
    );
    c4Soffit.position.set(L.ringR, L.y4 - 0.044 * S, L.ringR);
    animGroup.add(c4Soffit);

    // Glowing Dimensional Seam connecting C4 down to C0 inside the Paradox Portal
    const riftStrip = makeMesh(
        'escher_paradox_rift',
        makeRoundedBox(0.022 * S, portalSpanH - 0.03 * S, 0.022 * S, 0.006 * S, 1, 2.4),
        matGlow,
        false
    );
    riftStrip.position.set(L.ringR + 0.088 * S, L.y0 + portalSpanH * 0.5, L.ringR + 0.088 * S);
    animGroup.add(riftStrip);

    // 4. Four Ascending Flights (12 Intermediate Steps + Stepped Arcade Spandrel Walls)
    const flights = [
        { tag: 'f1', axis: 'x', dir: -1, fixedCoord: L.ringR, startStep: 1, archFace: '-z' },
        { tag: 'f2', axis: 'z', dir: -1, fixedCoord: -L.ringR, startStep: 5, archFace: '+x' },
        { tag: 'f3', axis: 'x', dir: 1, fixedCoord: -L.ringR, startStep: 9, archFace: '+z' },
        { tag: 'f4', axis: 'z', dir: 1, fixedCoord: L.ringR, startStep: 13, archFace: '-x' }
    ];
    const stepOffsets = [-0.138 * S, 0.0, 0.138 * S];

    for (const fl of flights) {
        const midTopY = L.y0 + (fl.startStep + 1) * L.rise;
        const wallH = Math.max(0.08 * S, midTopY - L.baseTopY - 0.020 * S);
        const wallLen = 0.42 * S;
        const isX = fl.axis === 'x';

        // Supporting stepped spandrel wall beneath the flight (inset 20mm from step faces -> zero Z-fighting)
        const wallGeo = makeRoundedBox(
            isX ? wallLen : L.wallW,
            wallH,
            isX ? L.wallW : wallLen,
            0.012 * S, 2, L.smooth
        );
        const wall = markNamedPart(makeMesh(`escher_spandrel_${fl.tag}`, wallGeo, matTrim));
        wall.position.set(
            isX ? 0 : fl.fixedCoord,
            L.baseTopY - 0.010 * S + wallH * 0.5,
            isX ? fl.fixedCoord : 0
        );
        animGroup.add(wall);
        wallGeo.dispose();

        // Recessed Escher Arch Relief on inner & outer courtyard spandrel faces when tall enough
        if (wallH >= 0.18 * S) {
            const archH = Math.min(wallH * 0.68, 0.34 * S);
            const archW = 0.24 * S;
            const archPanel = makeMesh(
                `escher_arcade_recess_${fl.tag}`,
                makeRecessedPanel(
                    isX ? archW : 0.036 * S,
                    archH,
                    isX ? 0.036 * S : archW,
                    0.034 * S, 0.022 * S, 0.006 * S,
                    { upAxis: fl.archFace }
                ),
                matStone
            );
            const faceSign = fl.archFace[0] === '+' ? 1 : -1;
            archPanel.position.set(
                isX ? 0 : fl.fixedCoord + faceSign * (L.wallW * 0.5 + 0.004 * S),
                L.baseTopY + archH * 0.5 + 0.03 * S,
                isX ? fl.fixedCoord + faceSign * (L.wallW * 0.5 + 0.004 * S) : 0
            );
            animGroup.add(archPanel);
        }

        // Three sculpted treads + risers per flight
        for (let si = 0; si < 3; si++) {
            const stepIdx = fl.startStep + si;
            const along = fl.dir * stepOffsets[si];
            const stepTopY = L.y0 + stepIdx * L.rise;
            const riserH = L.rise + 0.032 * S;
            const sx = isX ? along : fl.fixedCoord;
            const sz = isX ? fl.fixedCoord : along;

            const riserGeo = makeRoundedBox(
                isX ? L.stepD - 0.010 * S : L.stairW - 0.014 * S,
                riserH,
                isX ? L.stairW - 0.014 * S : L.stepD - 0.010 * S,
                0.007 * S, 1, 2.4
            );
            const riser = makeMesh(`escher_riser_${stepIdx}`, riserGeo, matTrim);
            riser.position.set(sx, stepTopY - riserH * 0.5 - 0.010 * S, sz);
            animGroup.add(riser);
            riserGeo.dispose();

            const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                isX ? L.stepD + 0.006 * S : L.stairW,
                0.022 * S,
                isX ? L.stairW : L.stepD + 0.006 * S,
                0.006 * S, 2, L.smooth
            ));
            const tread = makeMesh(`escher_tread_${stepIdx}`, treadGeo, matStone);
            tread.position.set(sx, stepTopY - 0.011 * S, sz);
            animGroup.add(tread);
            treadGeo.dispose();
        }
    }

    // 5. Escher "Relativity" Inverted Underside Relief Steps on Outer Back/Side Spandrels (Hero Asymmetry & Back 3/4 Polish)
    const invStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.034 * S, 0.056 * S, 0.006 * S, 2, L.smooth));
    for (let ii = 0; ii < 3; ii++) {
        const invBack = makeMesh(`escher_inverted_step_b_${ii + 1}`, invStepGeo, matStone);
        invBack.position.set(
            (-0.11 + ii * 0.11) * S,
            L.baseTopY + (0.14 + ii * 0.065) * S,
            -L.ringR - L.wallW * 0.5 - 0.018 * S
        );
        animGroup.add(invBack);
    }
    invStepGeo.dispose();

    // 6. Brass Balustrade Handrails, Corner Newel Posts & Warm Lantern Finials
    const railCorners = [
        { tag: 'n0', x: L.ringR + 0.082 * S, y: L.y0, z: L.ringR + 0.082 * S, hasLantern: false },
        { tag: 'n1', x: -L.ringR - 0.082 * S, y: L.y0 + 4 * L.rise, z: L.ringR + 0.082 * S, hasLantern: true },
        { tag: 'n2', x: -L.ringR - 0.082 * S, y: L.y0 + 8 * L.rise, z: -L.ringR - 0.082 * S, hasLantern: true },
        { tag: 'n3', x: L.ringR + 0.082 * S, y: L.y0 + 12 * L.rise, z: -L.ringR - 0.082 * S, hasLantern: true },
        { tag: 'n4', x: L.ringR + 0.082 * S, y: L.y4, z: L.ringR + 0.082 * S, hasLantern: true }
    ];

    const newelGeo = makeRoundedBox(0.036 * S, L.railH + 0.022 * S, 0.036 * S, 0.008 * S, 2, L.smooth);
    const bulbGeo = new THREE.OctahedronGeometry(L.rBulb, 0);
    const capGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.4);

    for (const nc of railCorners) {
        const post = makeMesh(`escher_newel_${nc.tag}`, newelGeo, matMetal);
        post.position.set(nc.x, nc.y + L.railH * 0.5 - 0.004 * S, nc.z);
        animGroup.add(post);

        if (nc.hasLantern) {
            const cap = makeMesh(`escher_newel_cap_${nc.tag}`, capGeo, matTrim);
            cap.position.set(nc.x, nc.y + L.railH + 0.012 * S, nc.z);
            animGroup.add(cap);

            const bulb = makeMesh(`escher_lantern_${nc.tag}`, bakeConvexEdgeHighlight(makeFaceted(bulbGeo)), matGlow, false);
            bulb.position.set(nc.x, nc.y + L.railH + 0.036 * S, nc.z);
            animGroup.add(bulb);
        }
    }
    newelGeo.dispose();
    bulbGeo.dispose();
    capGeo.dispose();

    // Sloping Brass Handrails + Mid Balusters along all 4 ascending flights
    for (let fi = 0; fi < 4; fi++) {
        const pA = railCorners[fi];
        const pB = railCorners[fi + 1];
        const railTopA = [pA.x, pA.y + L.railH - 0.008 * S, pA.z];
        const railTopB = [pB.x, pB.y + L.railH - 0.008 * S, pB.z];
        makeStrutBetween(`escher_handrail_${fi + 1}`, railTopA, railTopB, L.rRail, matMetal, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });

        const midBalX = (pA.x + pB.x) * 0.5;
        const midBalZ = (pA.z + pB.z) * 0.5;
        const midBaseY = (pA.y + pB.y) * 0.5;
        makeStrutBetween(
            `escher_mid_baluster_${fi + 1}`,
            [midBalX, midBaseY - 0.012 * S, midBalZ],
            [midBalX, midBaseY + L.railH - 0.008 * S, midBalZ],
            L.rRail * 0.82,
            matMetal,
            { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 7. Floating Central Atrium Paradox Core & Orbiting Brass Gimbal Rings
    const coreY = L.y0 + 7.5 * L.rise;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.75 }
    }));

    const coreGem = makeMesh(
        'escher_paradox_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const coreFrameGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.011 * S, 8, 4);
    const coreFrame = makeMesh('escher_core_brass_cage', coreFrameGeo, matMetal);
    coreFrame.rotation.set(Math.PI * 0.25, Math.PI * 0.25, 0);
    coreFrame.userData.allowFloat = true;
    corePivot.add(coreFrame);
    coreFrameGeo.dispose();

    if (orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.013 * S, 8, 28);
        const ring1Mesh = makeMesh('escher_gimbal_ring_1', ring1Geo, matMetal);
        ring1Mesh.rotation.set(0.62, 0, 0.34);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`escher_ring1_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            orb.position.set(sgn * L.rRing1 * 0.94, sgn * 0.052 * S, 0);
            orb.userData.allowFloat = true;
            ring1Pivot.add(orb);
        }
        nodeGeo.dispose();
    }

    if (orbitCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.010 * S, 8, 32);
        const ring2Mesh = makeMesh('escher_gimbal_ring_2', ring2Geo, matMetal);
        ring2Mesh.rotation.set(-0.55, 0.42, -0.48);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();
    }

    // 8. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_escher_staircase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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