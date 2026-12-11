// Asset: palisade_defensive_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m defensive timber palisade wall with earthwork stone footing, sharpened logs,
// angled cheval-de-frise stakes, optional rear fighting catwalk, heraldic shield, and iron brazier.

export const meta = {
    id: 'palisade_defensive_wall',
    name: 'Palisade Defensive Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'defensive_barrier', 'walkway_platform'],
    sceneTags: ['palisade', 'wall', 'fortification', 'medieval', 'defense', 'timber', 'modular', 'fence'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_oak', options: ['frontier_oak', 'nordic_pine', 'charred_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'sharpened_spikes', options: ['sharpened_spikes', 'iron_banded', 'crenellated_cut'] },
        hasRearWalkway: { type: 'boolean', group: 'structure', default: true },
        hasTorchBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Frontier Palisade',
            values: { colorway: 'frontier_oak', accentColor: '', wallHeight: 2.8, topTrimStyle: 'sharpened_spikes', hasRearWalkway: true, hasTorchBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stockade',
            values: { colorway: 'frontier_oak', accentColor: '', wallHeight: 2.4, topTrimStyle: 'crenellated_cut', hasRearWalkway: false, hasTorchBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Iron-Banded Rampart',
            values: { colorway: 'charred_fortress', accentColor: '', wallHeight: 3.4, topTrimStyle: 'iron_banded', hasRearWalkway: true, hasTorchBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Brazier',
            values: { colorway: 'nordic_pine', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'sharpened_spikes', hasRearWalkway: true, hasTorchBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Crenellated Wall',
            values: { colorway: 'nordic_pine', accentColor: '#3B8C5A', wallHeight: 3.2, topTrimStyle: 'crenellated_cut', hasRearWalkway: true, hasTorchBrazier: false, nightMode: false }
        }
    },
    relatedAssets: ['palisade_gatehouse_arch', 'palisade_watchtower_corner', 'medieval_wooden_barricade', 'iron_wall_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_oak', 'nordic_pine', 'charred_fortress'], 'frontier_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.4, 2.8);
    const topTrimStyle = pick(options.topTrimStyle, ['sharpened_spikes', 'iron_banded', 'crenellated_cut'], 'sharpened_spikes');
    const hasRearWalkway = options.hasRearWalkway !== undefined ? Boolean(options.hasRearWalkway) : true;
    const hasTorchBrazier = options.hasTorchBrazier !== undefined ? Boolean(options.hasTorchBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasRearWalkway, hasTorchBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frontier_oak: {
            log: '#8C5E36', beam: '#6A4424', tip: '#B5885A', stone: '#737A84',
            iron: '#363C45', brass: '#CFA049', rope: '#B89A6B',
            shieldBg: '#A6343F', flame: '#FF9E2C'
        },
        nordic_pine: {
            log: '#7D6045', beam: '#543F2C', tip: '#A98E6F', stone: '#68737D',
            iron: '#313942', brass: '#C6A358', rope: '#A99270',
            shieldBg: '#2C5E8A', flame: '#FF9E2C'
        },
        charred_fortress: {
            log: '#4C3B31', beam: '#362A23', tip: '#2C2420', stone: '#585D66',
            iron: '#282D34', brass: '#B8893D', rope: '#7E6B56',
            shieldBg: '#7A2932', flame: '#FF6B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_oak;
    const flameHex = resolveHex(accentColor, pal.flame);
    const shieldAccentHex = resolveHex(accentColor, pal.brass);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        footingH: 0.32,
        footingD: 0.46,
        logCount: 8,
        rLog: 0.116,
        logSpanHalfX: 0.872,
        railH: 0.16,
        railD: 0.096,
        railZ: 0.132,
        lowRailY: 0.62,
        highRailY: Math.min(wallHeight - 0.72, 2.05),
        walkwayY: Math.max(1.18, wallHeight - 1.38),
        walkwayD: 0.68,
        walkwayThick: 0.085,
        rShield: 0.22,
        smooth: roleProfile.smoothness || 2.4
    });

    const matLog = makeMat('mat_palisade_log', 'wood_natural', {
        color: pal.log, roughness: 0.78, metalness: 0.02,
        microKind: 'bark', aoYRange: [0, L.wallH]
    });
    const matBeam = makeMat('mat_palisade_beam', 'wood_natural', {
        color: pal.beam, roughness: 0.72, metalness: 0.03,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matTip = makeMat('mat_palisade_tip', 'wood_natural', {
        color: pal.tip, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_palisade_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_palisade_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_palisade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_palisade_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matFlame = makeMat('mat_palisade_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_palisade_shield_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.shieldBg,
            primaryColor: pal.brass,
            accentColor: shieldAccentHex
        });
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, roughness: 0.52, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_palisade_log) matByName.mat_palisade_log.color.set(p.log);
        if (matByName.mat_palisade_beam) matByName.mat_palisade_beam.color.set(p.beam);
        if (matByName.mat_palisade_tip) matByName.mat_palisade_tip.color.set(p.tip);
        if (matByName.mat_palisade_stone) matByName.mat_palisade_stone.color.set(p.stone);
        if (matByName.mat_palisade_iron) matByName.mat_palisade_iron.color.set(p.iron);
        if (matByName.mat_palisade_brass) matByName.mat_palisade_brass.color.set(p.brass);
        if (matByName.mat_palisade_rope) matByName.mat_palisade_rope.color.set(p.rope);
        if (matByName.mat_palisade_flame) {
            matByName.mat_palisade_flame.color.set(f);
            setDayEmissive(matByName.mat_palisade_flame, f, 0.32);
            setNightEmissive(matByName.mat_palisade_flame, f, 1.65);
        }
    });

    // 1. Primary: Earthwork & Stone Footing Plinth (strict 2.000m flush mating on X)
    const footingMesh = markNamedPart(makeMesh(
        'wall_footing_base',
        makeRoundedBox(L.wallW, L.footingH, L.footingD, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    footingMesh.position.set(0, L.footingH * 0.5, 0);
    animGroup.add(footingMesh);

    const stoneSillMesh = makeMesh(
        'wall_footing_cap',
        makeRoundedBox(L.wallW, 0.065, L.footingD - 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBeam
    );
    stoneSillMesh.position.set(0, L.footingH + 0.025, 0);
    animGroup.add(stoneSillMesh);

    // 2. Primary: Row of 8 Sculpted Palisade Timber Logs (clamped strictly inside |x| <= 0.996m)
    const ironBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032], [L.rLog + 0.006, -0.032], [L.rLog + 0.009, 0], [L.rLog + 0.006, 0.032], [0, 0.032]
    ], 10));
    const spearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLog * 0.62, 0], [L.rLog * 0.52, 0.08], [L.rLog * 0.24, 0.22], [0, 0.34]
    ], 8));

    for (let i = 0; i < L.logCount; i++) {
        const u = i / (L.logCount - 1);
        const xPos = -L.logSpanHalfX + u * (L.logSpanHalfX * 2);
        const isEdgeLog = i === 0 || i === L.logCount - 1;
        const isEmbrasure = topTrimStyle === 'crenellated_cut' && (i === 3 || i === 4);

        const heightJitter = (rand() - 0.5) * 0.16;
        const logH = isEmbrasure
            ? Math.max(1.85, L.wallH - 0.54)
            : clamp(L.wallH + heightJitter, 2.25, L.wallH + 0.08, L.wallH);
        const tipLen = isEmbrasure ? 0.14 : (topTrimStyle === 'iron_banded' ? 0.32 : 0.42);
        const bodyTopY = logH - tipLen;
        const rBase = L.rLog * (0.98 + rand() * 0.03);
        const rMid = L.rLog * (0.94 + rand() * 0.03);
        const rShoulder = L.rLog * 0.90;

        const logGeo = makeLatheProfile([
            [0, 0.0],
            [rBase, 0.0],
            [rBase * 0.98, 0.38],
            [rMid, bodyTopY * 0.52],
            [rShoulder, bodyTopY],
            [rShoulder * 0.48, bodyTopY + tipLen * 0.55],
            [isEmbrasure ? rShoulder * 0.22 : 0.008, logH],
            [0, logH]
        ], 10);

        const logMesh = markNamedPart(makeMesh(`palisade_log_${i + 1}`, logGeo, matLog));
        logMesh.position.set(xPos, 0.04, (rand() - 0.5) * 0.014);
        logMesh.rotation.set(
            (rand() - 0.5) * 0.032,
            rand() * Math.PI * 2,
            isEdgeLog ? 0 : (rand() - 0.5) * 0.022
        );
        animGroup.add(logMesh);
        logGeo.dispose();

        if (!isEmbrasure) {
            const shavedGeo = makeLatheProfile([
                [0, bodyTopY - 0.01],
                [rShoulder * 1.01, bodyTopY - 0.01],
                [rShoulder * 0.50, bodyTopY + tipLen * 0.55],
                [0.01, logH + 0.004],
                [0, logH + 0.004]
            ], 8);
            const shavedMesh = makeMesh(`palisade_tip_${i + 1}`, shavedGeo, matTip);
            shavedMesh.position.copy(logMesh.position);
            shavedMesh.rotation.copy(logMesh.rotation);
            animGroup.add(shavedMesh);
            shavedGeo.dispose();
        }

        if (topTrimStyle === 'iron_banded' && !isEmbrasure) {
            const band = makeMesh(`log_iron_collar_${i + 1}`, ironBandGeo, matIron);
            band.position.set(xPos, bodyTopY - 0.04, logMesh.position.z);
            animGroup.add(band);

            if (i % 2 === 0 || i === L.logCount - 1) {
                const cap = makeMesh(`log_iron_spike_${i + 1}`, spearCapGeo, matIron);
                cap.position.set(xPos, bodyTopY + tipLen * 0.35, logMesh.position.z);
                animGroup.add(cap);
            }
        }
    }
    ironBandGeo.dispose();
    spearCapGeo.dispose();

    // 3. Primary: Seamless Full-Span Horizontal Ledger Rails (Front +Z & Rear -Z, 2.000m flush X)
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const railSpecs = [
        ['rail_front_low', L.lowRailY, L.railZ],
        ['rail_front_high', L.highRailY, L.railZ],
        ['rail_rear_low', L.lowRailY, -L.railZ],
        ['rail_rear_high', L.highRailY, -L.railZ]
    ];
    for (const [rName, rY, rZ] of railSpecs) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matBeam));
        rail.position.set(0, rY, rZ);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 4. Secondary: Chunky Forged Iron Binding Straps & Through-Bolts
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.railH + 0.028, L.railD + 0.022, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.028, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const strapXs = [-0.62, 0.62];
    let strapIdx = 0;
    for (const sx of strapXs) {
        for (const sy of [L.lowRailY, L.highRailY]) {
            for (const szSgn of [-1, 1]) {
                strapIdx += 1;
                const strap = makeMesh(`iron_rail_strap_${strapIdx}`, strapGeo, matIron);
                strap.position.set(sx, sy, szSgn * L.railZ);
                animGroup.add(strap);

                const bolt = makeMesh(`iron_rail_bolt_${strapIdx}`, boltGeo, matBrass);
                bolt.position.set(sx, sy, szSgn * (L.railZ + L.railD * 0.5 + 0.014));
                animGroup.add(bolt);
            }
        }
    }
    strapGeo.dispose();
    boltGeo.dispose();

    // 5. Secondary: Angled Front Defensive Stakes (Cheval-de-Frise) & Rope Lashings
    const stakeGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.048, 0.58], [0.024, 0.78], [0, 0.92]
    ], 8);
    const lashGeo = new THREE.TorusGeometry(0.062, 0.018, 6, 10);
    const stakeXs = [-0.72, -0.24, 0.24, 0.72];
    for (let i = 0; i < stakeXs.length; i++) {
        const stake = markNamedPart(makeMesh(`front_defense_stake_${i + 1}`, stakeGeo, matTip));
        stake.position.set(stakeXs[i], L.footingH * 0.55, L.footingD * 0.34);
        stake.rotation.set(0.72 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, 0);
        animGroup.add(stake);

        const lash = makeMesh(`stake_rope_lash_${i + 1}`, lashGeo, matRope);
        lash.position.set(stakeXs[i], L.footingH * 0.55 + 0.16, L.footingD * 0.34 + 0.14);
        lash.rotation.set(0.72, 0, 0);
        animGroup.add(lash);
    }
    stakeGeo.dispose();
    lashGeo.dispose();

    // 6. Secondary: Optional Rear Fighting Platform / Timber Catwalk (back_34 & top_down richness)
    if (hasRearWalkway) {
        const deckCenterZ = -(L.railZ + L.railD * 0.5 + L.walkwayD * 0.5 - 0.03);
        const deckPlankCount = 3;
        const plankD = (L.walkwayD - 0.04) / deckPlankCount;
        const plankGeo = makeRoundedBox(L.wallW, L.walkwayThick, plankD - 0.012, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        for (let p = 0; p < deckPlankCount; p++) {
            const pz = deckCenterZ - L.walkwayD * 0.5 + plankD * (p + 0.5) + 0.02;
            const plank = markNamedPart(makeMesh(`walkway_plank_${p + 1}`, plankGeo, matBeam));
            plank.position.set(0, L.walkwayY, pz);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const rimBeam = markNamedPart(makeMesh(
            'walkway_rear_curb',
            makeRoundedBox(L.wallW, 0.095, 0.075, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matLog
        ));
        rimBeam.position.set(0, L.walkwayY + L.walkwayThick * 0.5 + 0.035, deckCenterZ - L.walkwayD * 0.5 + 0.045);
        animGroup.add(rimBeam);

        const bearerGeo = makeRoundedBox(0.11, 0.12, L.walkwayD + 0.04, 0.012, 1, L.smooth);
        for (const [bi, bx] of [[-0.68], [0.68]].map((v, idx) => [idx + 1, v[0]])) {
            const bearer = makeMesh(`walkway_bearer_${bi}`, bearerGeo, matBeam);
            bearer.position.set(bx, L.walkwayY - L.walkwayThick * 0.5 - 0.05, deckCenterZ + 0.04);
            animGroup.add(bearer);

            makeStrutBetween(
                `walkway_knee_brace_${bi}`,
                [bx, L.footingH * 0.72, -L.railZ - 0.02],
                [bx, L.walkwayY - 0.08, deckCenterZ - L.walkwayD * 0.34],
                [0.052, 0.048], matLog, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );

            makeStrutBetween(
                `walkway_rear_post_${bi}`,
                [bx, 0.0, deckCenterZ - L.walkwayD * 0.36],
                [bx, L.walkwayY - 0.05, deckCenterZ - L.walkwayD * 0.36],
                [0.058, 0.054], matLog, { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }
        bearerGeo.dispose();
    }

    // 7. Tertiary: Asymmetric Front Heraldic Round Shield + Circular Decal
    const shieldX = -0.36;
    const shieldY = L.highRailY;
    const shieldZ = L.railZ + L.railD * 0.5 + 0.028;
    const shieldDiskGeo = makeLatheProfile([
        [0, -0.022], [L.rShield, -0.018], [L.rShield, 0.016], [L.rShield * 0.88, 0.024], [0, 0.024]
    ], 16);
    shieldDiskGeo.rotateX(Math.PI * 0.5);
    const shieldMesh = markNamedPart(makeMesh('wall_heraldic_shield', shieldDiskGeo, matBeam));
    shieldMesh.position.set(shieldX, shieldY, shieldZ);
    animGroup.add(shieldMesh);
    shieldDiskGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield, 0.016, 8, 18);
    const shieldRim = makeMesh('shield_iron_rim', shieldRimGeo, matIron);
    shieldRim.position.set(shieldX, shieldY, shieldZ + 0.004);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const bossGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.044, 0.028], [0, 0.044]], 12);
    bossGeo.rotateX(Math.PI * 0.5);
    const shieldBoss = makeMesh('shield_brass_boss', bossGeo, matBrass);
    shieldBoss.position.set(shieldX, shieldY, shieldZ + 0.024);
    animGroup.add(shieldBoss);
    bossGeo.dispose();

    mountSurfaceDecal('shield_crest_decal', shieldMesh, matShieldDecal, [0.34, 0.34], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Tertiary: Optional Wrought-Iron Wall Brazier & Stylized Flame (off-center right)
    if (hasTorchBrazier) {
        const brazierX = 0.52;
        const brazierY = L.highRailY + 0.06;
        const brazierZ = L.railZ + L.railD * 0.5 + 0.16;

        const wallPlate = markNamedPart(makeMesh(
            'brazier_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.008, 1, 2.6)),
            matIron
        ));
        wallPlate.position.set(brazierX, brazierY - 0.06, L.railZ + L.railD * 0.5 + 0.012);
        animGroup.add(wallPlate);

        makeStrutBetween(
            'brazier_support_arm',
            [brazierX, brazierY - 0.12, L.railZ + L.railD * 0.5 + 0.01],
            [brazierX, brazierY, brazierZ],
            [0.018, 0.016], matIron, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );

        const bowlGeo = makeLatheProfile([
            [0, -0.02], [0.055, -0.01], [0.105, 0.07], [0.115, 0.13], [0.095, 0.13], [0.085, 0.06], [0, 0.04]
        ], 10);
        const bowlMesh = markNamedPart(makeMesh('brazier_iron_basket', bowlGeo, matIron));
        bowlMesh.position.set(brazierX, brazierY, brazierZ);
        animGroup.add(bowlMesh);
        bowlGeo.dispose();

        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.068, 0));
        emberGeo.scale(1.1, 0.55, 1.1);
        const emberMesh = makeMesh('brazier_ember_core', emberGeo, matFlame, false);
        emberMesh.position.set(brazierX, brazierY + 0.095, brazierZ);
        animGroup.add(emberMesh);
        emberGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));
        flameGeo.scale(0.82, 1.48, 0.82);
        const flameMesh = markNamedPart(makeMesh('brazier_flame_tip', flameGeo, matFlame, false));
        flameMesh.position.set(brazierX, brazierY + 0.185, brazierZ);
        animGroup.add(flameMesh);
        flameGeo.dispose();
    }

    // 9. Tertiary: Grounded Footing Stones along Base Plinth
    const rockGeo = makeFaceted(new THREE.DodecahedronGeometry(0.09, 0));
    const rockSpecs = [
        [-0.82, 0.065, L.footingD * 0.5 + 0.02, 1.25, 0.72, 0.95],
        [0.06, 0.06, L.footingD * 0.5 + 0.03, 1.4, 0.65, 0.85],
        [0.80, 0.07, L.footingD * 0.5 + 0.015, 1.15, 0.78, 0.92],
        [-0.44, 0.065, -L.footingD * 0.5 - 0.02, 1.3, 0.68, 0.88]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [rx, ry, rz, sx, sy, sz] = rockSpecs[i];
        const rock = makeMesh(`footing_stone_${i + 1}`, rockGeo, matStone);
        rock.position.set(rx, ry, rz);
        rock.scale.set(sx, sy, sz);
        rock.rotation.set(0.2 * i, 0.9 * i, 0.15 * i);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.highRailY, L.railZ + L.railD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_palisade_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [1.0, L.wallH * 0.5, L.footingD * 0.5],
        layer: 'architecture'
    });
    if (hasRearWalkway) {
        addCollider({
            name: 'col_rear_walkway',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.walkwayY, -(L.railZ + L.railD * 0.5 + L.walkwayD * 0.5 - 0.03)],
            halfExtents: [1.0, L.walkwayThick * 0.5, L.walkwayD * 0.5],
            layer: 'architecture'
        });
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