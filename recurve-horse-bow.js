// Asset: recurve_horse_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Asiatic composite recurve horse bow with deflex-reflex limbs, forward-swept siyahs, string bridges, talisman core, skinned tassel, and optional nocked broadhead arrow.

export const meta = {
    id: 'recurve_horse_bow',
    name: 'Recurve Horse Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_ranged', 'energy_core', 'prismatic_draw'],
    sceneTags: ['weapon', 'bow', 'recurve', 'horse_bow', 'archery', 'ranger', 'steppe', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.24, min: 1.04, max: 1.44, step: 0.08 },
        recurveDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasNockedArrow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Steppe Khan Recurve', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.24, recurveDepth: 0.24, hasNockedArrow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { rarity: 'rare', accentColor: '', bowHeight: 1.04, recurveDepth: 0.18, hasNockedArrow: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Warbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.44, recurveDepth: 0.30, hasNockedArrow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Nomad Bow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.28, recurveDepth: 0.26, hasNockedArrow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Recurve Hunter', values: { rarity: 'epic', accentColor: '#FF9E2C', bowHeight: 1.16, recurveDepth: 0.32, hasNockedArrow: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['steppe_horse_archer', 'leather_arrow_quiver', 'broadhead_war_arrow', 'nomad_war_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, makeSkinnedTube,
        makeFeatherGeo, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.04, 1.44, 1.24);
    const recurveDepth = clamp(options.recurveDepth, 0.18, 0.32, 0.24);
    const hasNockedArrow = options.hasNockedArrow !== undefined ? Boolean(options.hasNockedArrow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveDepth, hasNockedArrow, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#9C6B3F', horn: '#363230', brass: '#B69A68', steel: '#B8C4D0', grip: '#4E3320', string: '#DFD6C3', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { wood: '#7D3B32', horn: '#28252E', brass: '#C99752', steel: '#C2CDD8', grip: '#3C272B', string: '#E2D8C8', tassel: '#8B3A62', glow: '#00E5FF' },
        legendary: { wood: '#A45C32', horn: '#2B2624', brass: '#D4A24C', steel: '#D6E0EA', grip: '#5A3A22', string: '#EAE0CC', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const recD = recurveDepth * S;
    const L = strictLayout({
        S,
        halfH,
        recD,
        gripHalfH: 0.088 * S,
        rGrip: 0.024 * S,
        fadeY: 0.155 * S,
        fadeZ: 0.032 * S,
        kneeY: halfH * 0.74,
        kneeZ: -recD * 0.78,
        bridgeY: halfH * 0.76,
        bridgeZ: -recD * 0.88,
        nockY: halfH * 0.95,
        nockZ: -recD * 0.68,
        tipY: halfH * 1.02,
        tipZ: -recD * 0.59,
        stringZ: -recD * 0.90,
        rString: 0.0042 * S,
        arrowRestY: 0.072 * S,
        arrowOffsetX: 0.024 * S,
        rShaft: 0.0072 * S,
        muzzleZ: hasNockedArrow ? 0.34 * S : 0.09 * S,
        drawStroke: 0.28 * S
    });

    const matWood = makeMat('mat_bow_wood', 'wood_natural', { color: pal.wood, roughness: 0.66, metalness: 0.04, microKind: 'wood' });
    const matHorn = makeMat('mat_bow_horn', 'secondary_trim', { color: pal.horn, roughness: 0.40, metalness: 0.06, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_bow_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matString = makeMat('mat_bow_string', 'cloth_accent', { color: pal.string, roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_horn) matByName.mat_bow_horn.color.set(p.horn);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_steel) matByName.mat_bow_steel.color.set(p.steel);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.32);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Riser Core & Spiral Leather Grip (Grip Center strictly at [0, 0, 0])
    const riserGeo = makeLatheProfile([
        [0, -L.gripHalfH - 0.036 * S],
        [L.rGrip * 1.18, -L.gripHalfH - 0.028 * S],
        [L.rGrip * 1.02, -L.gripHalfH],
        [L.rGrip * 0.94, -L.gripHalfH * 0.45],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.94, L.gripHalfH * 0.45],
        [L.rGrip * 1.02, L.gripHalfH],
        [L.rGrip * 1.18, L.gripHalfH + 0.028 * S],
        [0, L.gripHalfH + 0.036 * S]
    ], 16, [0.92, 1.0, 1.18]);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matWood));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.03 - 0.06 * Math.abs(y / L.gripHalfH)) * 1.10,
        -L.gripHalfH * 0.88,
        L.gripHalfH * 0.88,
        { turns: 6.5, samples: 48, thickness: 0.0055 * S, width: 0.019 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('bow_grip_wrap', gripWrapGeo, matGrip));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const collarProfile = [
        [0, -0.015 * S], [L.rGrip * 1.18, -0.014 * S], [L.rGrip * 1.38, -0.006 * S],
        [L.rGrip * 1.42, 0], [L.rGrip * 1.36, 0.008 * S], [L.rGrip * 1.16, 0.014 * S], [0, 0.015 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 16, [0.96, 1.0, 1.18]);
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'u' : 'l';
        const collar = markNamedPart(makeMesh(`bow_grip_collar_${tag}`, collarGeo, matBrass));
        collar.position.set(0, sgn * (L.gripHalfH + 0.006 * S), 0.002 * S);
        animGroup.add(collar);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * L.rGrip * 1.32, sgn * (L.gripHalfH + 0.006 * S), 0.006 * S);
            animGroup.add(riv);
        }
    }
    collarGeo.dispose();

    // Asymmetric Arrow Pass Plate & Shelf on +X side above grip
    const passGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    const passPlate = markNamedPart(makeMesh('bow_arrow_pass_plate', passGeo, matHorn));
    passPlate.position.set(L.rGrip * 0.84, L.arrowRestY + 0.012 * S, 0.004 * S);
    animGroup.add(passPlate);
    passGeo.dispose();

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.038 * S, 0.004 * S, 2, 2.4));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matBrass));
    arrowShelf.position.set(L.rGrip * 1.05, L.arrowRestY - 0.012 * S, 0.005 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    // Front Riser Medallion + Steppe Crest Decal + Core Pivot Talisman Gem
    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.082 * S, 0.020 * S, 0.006 * S, 2, 2.4));
    const medMesh = markNamedPart(makeMesh('bow_riser_medallion', medGeo, matBrass));
    medMesh.position.set(0, 0.004 * S, L.rGrip * 1.15);
    animGroup.add(medMesh);
    medGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.horn;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.34 });
    mountSurfaceDecal('bow_riser_emblem_decal', medMesh, crestMat, [0.032 * S, 0.058 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.004 * S, L.rGrip * 1.15 + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    gemGeo.scale(0.85, 1.25, 0.65);
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 2. Composite Reflex Working Limbs (Wood Backing + Horn Belly + Bindings) & Forward-Swept Siyahs
    const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'u' : 'l';
        const limbPts = [
            [0, sgn * (L.gripHalfH + 0.004 * S), 0.004 * S],
            [0, sgn * L.fadeY, L.fadeZ],
            [0, sgn * L.halfH * 0.36, 0.002 * S],
            [0, sgn * L.halfH * 0.56, -L.recD * 0.38],
            [0, sgn * L.kneeY, L.kneeZ]
        ];
        const limbRadii = [0.025 * S, 0.031 * S, 0.029 * S, 0.024 * S, 0.019 * S];

        const woodLimbGeo = makeTaperedTube(limbPts, limbRadii, 20, 10, {
            profile: 'd_trim', aspect: 0.52, normalHint: [0, 0, 1]
        });
        const woodLimb = markNamedPart(makeMesh(`bow_limb_wood_${tag}`, woodLimbGeo, matWood));
        animGroup.add(woodLimb);
        woodLimbGeo.dispose();

        const hornPts = limbPts.map(([x, y, z], idx) => [x, y, z - (idx === 0 ? 0.003 : 0.0075) * S]);
        const hornRadii = limbRadii.map((r) => r * 0.78);
        const hornLimbGeo = makeTaperedTube(hornPts, hornRadii, 18, 8, {
            profile: 'rect', aspect: 0.36, normalHint: [0, 0, 1]
        });
        const hornLimb = markNamedPart(makeMesh(`bow_limb_horn_${tag}`, hornLimbGeo, matHorn));
        animGroup.add(hornLimb);
        hornLimbGeo.dispose();

        // Fade binding wrap & Knee brass reinforcement collar
        const fadeWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.4));
        const fadeWrap = markNamedPart(makeMesh(`bow_fade_wrap_${tag}`, fadeWrapGeo, matGrip));
        fadeWrap.position.set(0, sgn * (L.fadeY + 0.012 * S), L.fadeZ - 0.004 * S);
        fadeWrap.rotation.x = sgn * -0.18;
        animGroup.add(fadeWrap);
        fadeWrapGeo.dispose();

        const kneeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.038 * S, 0.008 * S, 2, 2.4));
        const kneeCollar = markNamedPart(makeMesh(`bow_knee_collar_${tag}`, kneeCollarGeo, matBrass));
        kneeCollar.position.set(0, sgn * L.kneeY, L.kneeZ);
        kneeCollar.rotation.x = sgn * 0.42;
        animGroup.add(kneeCollar);
        kneeCollarGeo.dispose();

        const kneeInlay = makeMesh(`bow_knee_inlay_${tag}`, inlayGeo, matGem, false);
        kneeInlay.position.set(0, sgn * L.kneeY, L.kneeZ + 0.020 * S);
        animGroup.add(kneeInlay);

        // Rigid Forward-Swept Siyah (2D [u=Z, v=Y] extruded along X)
        const siyahPts2D = sgn > 0 ? [
            [L.kneeZ - 0.016 * S, L.kneeY - 0.018 * S],
            [L.kneeZ + 0.020 * S, L.kneeY - 0.010 * S],
            [L.nockZ + 0.026 * S, L.nockY - 0.025 * S],
            [L.tipZ + 0.014 * S, L.tipY],
            [L.tipZ - 0.016 * S, L.tipY - 0.008 * S],
            [L.nockZ - 0.012 * S, L.nockY],
            [L.nockZ - 0.004 * S, L.nockY - 0.022 * S],
            [L.bridgeZ + 0.008 * S, L.bridgeY + 0.010 * S]
        ] : [
            [L.kneeZ - 0.016 * S, -(L.kneeY - 0.018 * S)],
            [L.bridgeZ + 0.008 * S, -(L.bridgeY + 0.010 * S)],
            [L.nockZ - 0.004 * S, -(L.nockY - 0.022 * S)],
            [L.nockZ - 0.012 * S, -L.nockY],
            [L.tipZ - 0.016 * S, -(L.tipY - 0.008 * S)],
            [L.tipZ + 0.014 * S, -L.tipY],
            [L.nockZ + 0.026 * S, -(L.nockY - 0.025 * S)],
            [L.kneeZ + 0.020 * S, -(L.kneeY - 0.010 * S)]
        ];
        const siyahGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(siyahPts2D, 0.028 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const siyahMesh = markNamedPart(makeMesh(`bow_siyah_${tag}`, siyahGeo, matWood));
        animGroup.add(siyahMesh);
        siyahGeo.dispose();

        // Horn String Bridge (Tepelik) & Nock Tip Cap
        const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4));
        const bridgeMesh = markNamedPart(makeMesh(`bow_string_bridge_${tag}`, bridgeGeo, matHorn));
        bridgeMesh.position.set(0, sgn * L.bridgeY, L.bridgeZ + 0.012 * S);
        animGroup.add(bridgeMesh);
        bridgeGeo.dispose();

        const nockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.032 * S, 0.008 * S, 2, 2.5));
        const nockCap = markNamedPart(makeMesh(`bow_nock_cap_${tag}`, nockCapGeo, matBrass));
        nockCap.position.set(0, sgn * (L.tipY - 0.012 * S), L.tipZ - 0.002 * S);
        animGroup.add(nockCap);
        nockCapGeo.dispose();

        const tipRivet = makeMesh(`bow_siyah_rivet_${tag}`, rivetGeo, matSteel);
        tipRivet.position.set(0.016 * S, sgn * (L.nockY - 0.015 * S), L.nockZ + 0.006 * S);
        animGroup.add(tipRivet);
    }
    inlayGeo.dispose();
    rivetGeo.dispose();

    // 3. Braced Bowstring, Center Serving & Prismatic Draw Pivot
    const stringPts = [
        [0, L.nockY, L.nockZ - 0.006 * S],
        [0, L.bridgeY, L.stringZ],
        [0, L.arrowRestY, L.stringZ],
        [0, -L.bridgeY, L.stringZ],
        [0, -L.nockY, L.nockZ - 0.006 * S]
    ];
    const stringGeo = makeTaperedTube(stringPts, L.rString, 24, 6, { profile: 'round' });
    const stringMesh = markNamedPart(makeMesh('bow_string_main', stringGeo, matString));
    animGroup.add(stringMesh);
    stringGeo.dispose();

    const nockPivot = markNamedPart(mountPivotAtLocal('bowstring_nock_pivot', animGroup, [0, L.arrowRestY, L.stringZ], {
        role: 'string_draw', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }
    }));

    const servingGeo = makeLatheProfile([
        [0, -0.058 * S], [L.rString * 1.85, -0.054 * S], [L.rString * 1.95, 0],
        [L.rString * 1.85, 0.054 * S], [0, 0.058 * S]
    ], 10);
    const servingMesh = markNamedPart(makeMesh('bow_string_serving', servingGeo, matGrip));
    nockPivot.add(servingMesh);
    servingGeo.dispose();

    const nockBeadGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
    const nockBead = makeMesh('bow_nock_bead', nockBeadGeo, matBrass);
    nockBead.position.set(0, -0.014 * S, 0);
    nockPivot.add(nockBead);
    nockBeadGeo.dispose();

    // 4. Optional Nocked Steppe Broadhead Arrow (Structure Knob)
    if (hasNockedArrow) {
        const arrowLen = (0.31 * S) - L.stringZ;
        const shaftGeo = makeLatheProfile([
            [0, 0], [L.rShaft * 0.92, 0.015 * S], [L.rShaft, arrowLen * 0.5],
            [L.rShaft * 0.95, arrowLen], [0, arrowLen + 0.008 * S]
        ], 10);
        shaftGeo.rotateX(Math.PI * 0.5);
        const arrowShaft = markNamedPart(makeMesh('arrow_shaft', shaftGeo, matWood));
        arrowShaft.position.set(L.arrowOffsetX, 0, 0);
        nockPivot.add(arrowShaft);
        shaftGeo.dispose();

        const nockClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.4));
        const arrowNock = makeMesh('arrow_nock', nockClipGeo, matHorn);
        arrowNock.position.set(L.arrowOffsetX * 0.5, 0, 0.006 * S);
        nockPivot.add(arrowNock);
        nockClipGeo.dispose();

        const ferruleGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rShaft * 1.45, -0.010 * S], [L.rShaft * 1.55, 0.012 * S], [0, 0.014 * S]
        ], 10);
        ferruleGeo.rotateX(Math.PI * 0.5);
        const ferrule = makeMesh('arrow_ferrule', ferruleGeo, matBrass);
        ferrule.position.set(L.arrowOffsetX, 0, arrowLen - 0.010 * S);
        nockPivot.add(ferrule);
        ferruleGeo.dispose();

        const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.010 * S, -0.009 * S], [0.018 * S, -0.024 * S], [0.072 * S, 0],
            [0.018 * S, 0.024 * S], [-0.010 * S, 0.009 * S]
        ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
        const broadhead = markNamedPart(makeMesh('arrow_broadhead', headGeo, matSteel));
        broadhead.position.set(L.arrowOffsetX, 0, arrowLen + 0.004 * S);
        nockPivot.add(broadhead);
        headGeo.dispose();

        const fletchGeo = makeFeatherGeo(0.088 * S, 0.024 * S, 0.0045 * S, { segL: 4, ringPts: 6, droop: 0.004 * S, style: 'avian_organic' });
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.16;
            const fletch = makeMesh(`arrow_fletch_${i}`, fletchGeo, matTassel);
            fletch.position.set(L.arrowOffsetX + Math.cos(ang) * L.rShaft * 0.85, Math.sin(ang) * L.rShaft * 0.85, 0.026 * S);
            fletch.rotation.z = ang;
            nockPivot.add(fletch);
        }
        fletchGeo.dispose();
    }

    // 5. Skinned Silk Steppe Tassel (Lower Grip Collar Ring, <= 0.15m)
    if (roleProfile.enableTasselOrPlume || rarity !== 'rare') {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, -L.gripHalfH - 0.018 * S, -L.rGrip * 1.12);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.gripHalfH - 0.024 * S, -L.rGrip * 1.15], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('bow_tassel_ribbon', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.014 * S], [0.010 * S, -0.132 * S, -0.022 * S]
        ], [0.012 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', nockPivot, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [hasNockedArrow ? L.arrowOffsetX : 0, L.arrowRestY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}