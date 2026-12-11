// Asset: cafe_patio_umbrella | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Role: Bistro outdoor patio parasol with articulated brass crank, tilt knuckle, alternating gore canopy & cafe string lights
// Rig: hinge_mechanism (canopy_tilt_pivot + crank_pivot), zeroed rest pose, bottom-only alignment

export const meta = {
    id: 'cafe_patio_umbrella',
    name: 'Cafe Patio Umbrella',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shade_canopy', 'tilt_umbrella', 'cafe_patio', 'ambient_lighting'],
    sceneTags: ['umbrella', 'cafe', 'patio', 'bistro', 'parasol', 'outdoor', 'furniture', 'retail_shop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bistro_crimson', options: ['bistro_crimson', 'riviera_navy', 'sage_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyRadius: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        canopyStyle: { type: 'select', group: 'structure', default: 'bistro_valance', options: ['bistro_valance', 'tiered_vented', 'modern_clean'] },
        tiltAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bistro Crimson Valance', values: { colorway: 'bistro_crimson', accentColor: '', canopyRadius: 1.20, canopyStyle: 'bistro_valance', tiltAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Modern Parasol', values: { colorway: 'sage_linen', accentColor: '', canopyRadius: 0.95, canopyStyle: 'modern_clean', tiltAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Riviera Pagoda', values: { colorway: 'riviera_navy', accentColor: '', canopyRadius: 1.45, canopyStyle: 'tiered_vented', tiltAmount: 0.5, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Evening Cafe Glow', values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', canopyRadius: 1.25, canopyStyle: 'bistro_valance', tiltAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tilted Vented Shade', values: { colorway: 'riviera_navy', accentColor: '#FFF2A6', canopyRadius: 1.15, canopyStyle: 'tiered_vented', tiltAmount: 0.75, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['bistro_cafe_table', 'wicker_patio_chair', 'cafe_menu_chalkboard', 'patio_string_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bistro_crimson', 'riviera_navy', 'sage_linen'], 'bistro_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyRadius = clamp(options.canopyRadius, 0.95, 1.45, 1.20);
    const canopyStyle = pick(options.canopyStyle, ['bistro_valance', 'tiered_vented', 'modern_clean'], 'bistro_valance');
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyRadius, canopyStyle, tiltAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bistro_crimson: { fabricA: '#B8333E', fabricB: '#FFF5E4', wood: '#8C5B32', stone: '#686E78', iron: '#353B44', brass: '#D4A24C', glow: '#FFAE42' },
        riviera_navy: { fabricA: '#264E86', fabricB: '#F7F3EA', wood: '#9C6B3F', stone: '#7C828C', iron: '#2F3640', brass: '#D9AE5B', glow: '#FFE28A' },
        sage_linen: { fabricA: '#4E7D63', fabricB: '#F6EFE2', wood: '#A47548', stone: '#868A84', iron: '#3C423E', brass: '#CFA052', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cosEighth = Math.cos(Math.PI / 8);
    const tanEighth = Math.tan(Math.PI / 8);
    const rCanopyVal = canopyRadius * S;
    const rCornerVal = rCanopyVal / cosEighth;
    const rTierVal = rCanopyVal * 0.42;
    const rTierCornerVal = rTierVal / cosEighth;

    const L = strictLayout({
        S,
        rBase: 0.34 * S,
        baseH: 0.11 * S,
        collarTopY: 0.36 * S,
        rPole: 0.032 * S,
        crankY: 1.24 * S,
        placardY: 0.96 * S,
        tiltY: 1.86 * S,
        runnerLocalY: 0.15 * S,
        eaveLocalY: 0.24 * S,
        midLocalY: 0.46 * S,
        crownLocalY: 0.62 * S,
        rCanopy: rCanopyVal,
        rCorner: rCornerVal,
        rTier: rTierVal,
        rTierCorner: rTierCornerVal,
        tierEaveLocalY: 0.60 * S,
        tierMidLocalY: 0.70 * S,
        tierCrownLocalY: 0.77 * S,
        valanceH: 0.16 * S,
        finialBaseY: canopyStyle === 'tiered_vented' ? 0.77 * S : 0.62 * S,
        finialH: 0.11 * S,
        tiltRad: -tiltAmount * (28 * Math.PI / 180)
    });

    const matStone = makeMat('mat_umbrella_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_umbrella_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_umbrella_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matBrass = makeMat('mat_umbrella_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCanopyA = makeMat('mat_canopy_primary', 'cloth_accent', {
        color: pal.fabricA, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCanopyB = makeMat('mat_canopy_cream', 'primary_surface', {
        color: pal.fabricB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_cafe_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCafeSign = makeCanvasDecal('mat_cafe_placard', (ctx, w, h) => {
        ctx.fillStyle = '#2B2420';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF5E4';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAFÉ', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.22, h * 0.56, w * 0.56, 4);
        ctx.fillStyle = '#E8D6BC';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('TERRACE', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 160, roughness: 0.65, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canopy_primary) matByName.mat_canopy_primary.color.set(p.fabricA);
        if (matByName.mat_canopy_cream) matByName.mat_canopy_cream.color.set(p.fabricB);
        if (matByName.mat_umbrella_wood) matByName.mat_umbrella_wood.color.set(p.wood);
        if (matByName.mat_umbrella_stone) matByName.mat_umbrella_stone.color.set(p.stone);
        if (matByName.mat_umbrella_iron) matByName.mat_umbrella_iron.color.set(p.iron);
        if (matByName.mat_umbrella_brass) matByName.mat_umbrella_brass.color.set(p.brass);
        if (matByName.mat_cafe_bulb) {
            matByName.mat_cafe_bulb.color.set(g);
            setDayEmissive(matByName.mat_cafe_bulb, g, 0.20);
            setNightEmissive(matByName.mat_cafe_bulb, g, 1.65);
        }
    });

    // 1. Weighted Cast-Iron & Granite Cafe Base
    const plinthGeo = makeLatheProfile([
        [0, 0.015 * S], [L.rBase * 0.96, 0.015 * S], [L.rBase, 0.032 * S],
        [L.rBase * 0.97, L.baseH * 0.78], [L.rBase * 0.86, L.baseH], [0, L.baseH]
    ], 12);
    const plinthMesh = markNamedPart(makeMesh('base_granite_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.032 * S, 0.095 * S, 0.008 * S, 2, 2.4));
    const ribBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, L.rBase * 0.72, 0.006 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`base_iron_foot_${i}`, footGeo, matIron);
        foot.position.set(Math.sin(ang) * (L.rBase * 0.84), 0.016 * S, Math.cos(ang) * (L.rBase * 0.84));
        foot.rotation.y = ang;
        animGroup.add(foot);

        const ribAng = i * Math.PI * 0.5;
        const baseRib = makeMesh(`base_iron_rib_${i}`, ribBaseGeo, matIron);
        baseRib.position.set(Math.sin(ribAng) * (L.rBase * 0.44), L.baseH + 0.008 * S, Math.cos(ribAng) * (L.rBase * 0.44));
        baseRib.rotation.y = ribAng;
        animGroup.add(baseRib);
    }
    footGeo.dispose();
    ribBaseGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.baseH - 0.01 * S], [0.115 * S, L.baseH - 0.01 * S], [0.105 * S, L.baseH + 0.03 * S],
        [0.062 * S, L.baseH + 0.07 * S], [0.052 * S, L.collarTopY - 0.025 * S],
        [0.058 * S, L.collarTopY - 0.012 * S], [0.048 * S, L.collarTopY], [0, L.collarTopY]
    ], 12);
    const collarMesh = markNamedPart(makeMesh('base_pole_collar', collarGeo, matIron));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.032 * S], [0.022 * S, 0.038 * S],
        [0.022 * S, 0.054 * S], [0, 0.058 * S]
    ], 10);
    const knobFront = makeMesh('collar_thumbscrew_a', knobGeo, matBrass);
    knobFront.position.set(0.042 * S, L.collarTopY - 0.055 * S, 0);
    knobFront.rotation.z = -Math.PI * 0.5;
    const knobBack = makeMesh('collar_thumbscrew_b', knobGeo, matBrass);
    knobBack.position.set(0, L.collarTopY - 0.11 * S, -0.042 * S);
    knobBack.rotation.x = -Math.PI * 0.5;
    animGroup.add(knobFront, knobBack);
    knobGeo.dispose();

    // 2. Lower Turned Teak Pole, Bistro Placard & Crank Housing
    const lowPoleGeo = makeLatheProfile([
        [0, L.collarTopY - 0.04 * S], [L.rPole, L.collarTopY - 0.04 * S],
        [L.rPole * 1.15, L.collarTopY + 0.02 * S], [L.rPole, L.collarTopY + 0.05 * S],
        [L.rPole, L.tiltY - 0.05 * S], [L.rPole * 1.14, L.tiltY - 0.03 * S],
        [L.rPole, L.tiltY], [0, L.tiltY]
    ], 12);
    const lowPoleMesh = markNamedPart(makeMesh('pole_lower_teak', lowPoleGeo, matWood));
    animGroup.add(lowPoleMesh);
    lowPoleGeo.dispose();

    const placardClamp = makeMesh('placard_brass_clamp', makeRoundedBox(0.095 * S, 0.042 * S, 0.088 * S, 0.008 * S, 1, 2.5), matBrass);
    placardClamp.position.set(0, L.placardY, 0.012 * S);
    const placardFrame = markNamedPart(makeMesh('cafe_placard_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.020 * S, 0.006 * S, 2, 2.4)), matBrass));
    placardFrame.position.set(0, L.placardY, L.rPole + 0.026 * S);
    animGroup.add(placardClamp, placardFrame);
    mountSurfaceDecal('cafe_placard_decal', placardFrame, matCafeSign, [0.195 * S, 0.118 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const crankBox = markNamedPart(makeMesh('crank_housing_body', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.135 * S, 0.098 * S, 0.014 * S, 2, 2.4)), matBrass));
    crankBox.position.set(0.010 * S, L.crankY, 0);
    const crankRecess = makeMesh('crank_housing_plate_r', makeRecessedPanel(0.018 * S, 0.096 * S, 0.070 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' }), matIron);
    crankRecess.position.set(-0.040 * S, L.crankY, 0);
    animGroup.add(crankBox, crankRecess);

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0.056 * S, L.crankY, 0], {
        role: 'crank_handle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, defaultOpenRatio: tiltAmount
    }));
    const crankOff = makeOffsetGroup(crankPivot, 'crank_spin_offset', { rot: [tiltAmount * Math.PI * 1.5, 0, 0] });
    const crankHub = makeMesh('crank_boss', makeRoundedBox(0.032 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.5), matIron);
    crankHub.position.set(0.008 * S, 0, 0);
    crankOff.add(crankHub);
    makeStrutBetween('crank_arm_bar', [0.018 * S, 0, 0], [0.032 * S, -0.105 * S, 0.035 * S], [0.009 * S, 0.008 * S], matBrass, { parent: crankOff, embed: 0.010 * S });
    const handleGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.015 * S, 0.035 * S], [0.012 * S, 0.078 * S], [0, 0.082 * S]], 10);
    const crankGrip = markNamedPart(makeMesh('crank_wood_grip', handleGeo, matWood));
    crankGrip.position.set(0.026 * S, -0.105 * S, 0.035 * S);
    crankGrip.rotation.z = -Math.PI * 0.5;
    crankOff.add(crankGrip);
    handleGeo.dispose();

    // Brass Tilt Knuckle & Release Button
    const knuckleYoke = markNamedPart(makeMesh('tilt_knuckle_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.084 * S, 0.016 * S, 2, 2.3)), matBrass));
    knuckleYoke.position.set(0, L.tiltY, 0);
    const tiltBtn = makeMesh('tilt_release_button', makeRoundedBox(0.032 * S, 0.036 * S, 0.026 * S, 0.008 * S, 1, 2.5), matIron);
    tiltBtn.position.set(0, L.tiltY - 0.008 * S, 0.044 * S);
    animGroup.add(knuckleYoke, tiltBtn);

    // 3. Articulated Upper Canopy Assembly (Zeroed Rest Pose Pivot + Offset Sink)
    const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltY, 0], {
        role: 'canopy_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: tiltAmount
    }));
    const canopyOff = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const upPoleGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rPole * 0.96, -0.02 * S], [L.rPole * 0.96, L.finialBaseY + 0.02 * S], [0, L.finialBaseY + 0.02 * S]
    ], 10);
    const upPoleMesh = markNamedPart(makeMesh('pole_upper_teak', upPoleGeo, matWood));
    canopyOff.add(upPoleMesh);
    upPoleGeo.dispose();

    const runnerGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.064 * S, 0.025 * S], [0.056 * S, 0.065 * S], [0.044 * S, 0.082 * S], [0, 0.082 * S]
    ], 10);
    const runnerMesh = markNamedPart(makeMesh('canopy_runner_hub', runnerGeo, matBrass));
    runnerMesh.position.set(0, L.runnerLocalY, 0);
    const crownHubMesh = markNamedPart(makeMesh('canopy_crown_hub', runnerGeo, matBrass));
    crownHubMesh.position.set(0, L.crownLocalY - 0.065 * S, 0);
    canopyOff.add(runnerMesh, crownHubMesh);
    runnerGeo.dispose();

    // 8-Gore Alternating Striped Octagonal Canopy
    const goreProfile = [
        [-0.78, -1.0], [0.55, -0.96], [1.0, -0.45], [1.0, 0.45],
        [0.55, 0.96], [-0.78, 1.0], [-1.0, 0.5], [-1.0, -0.5]
    ];
    const mainGoreGeo = makeLoftSurface(
        [[0, L.crownLocalY, 0.036 * S], [0, L.midLocalY, L.rCanopy * 0.52], [0, L.eaveLocalY, L.rCanopy]],
        [
            { t: 0.0, profile: goreProfile, scaleX: 0.012 * S, scaleY: 0.036 * S * tanEighth * 0.96 },
            { t: 0.52, profile: goreProfile, scaleX: 0.013 * S, scaleY: L.rCanopy * 0.52 * tanEighth * 0.985 },
            { t: 1.0, profile: goreProfile, scaleX: 0.011 * S, scaleY: L.rCanopy * tanEighth * 0.985 }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );

    const bulbGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    const socketGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.022 * S], [0, 0.024 * S]], 8);
    const tipCapGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.4);

    // Optional Valance Geometry (bistro_valance)
    let valanceGeo = null;
    let tasselGeo = null;
    if (canopyStyle === 'bistro_valance') {
        const halfEdge = L.rCanopy * tanEighth * 0.97;
        const vh = L.valanceH;
        const pts = [[-halfEdge, vh * 0.5], [halfEdge, vh * 0.5], [halfEdge, -vh * 0.18]];
        const lobes = 3;
        for (let k = lobes - 1; k >= 0; k--) {
            const x1 = -halfEdge + ((k + 1) / lobes) * (2 * halfEdge);
            const x0 = -halfEdge + (k / lobes) * (2 * halfEdge);
            const xm = (x0 + x1) * 0.5;
            pts.push([x1 - (x1 - x0) * 0.15, -vh * 0.42]);
            pts.push([xm, -vh * 0.52]);
            pts.push([x0 + (x1 - x0) * 0.15, -vh * 0.42]);
            pts.push([x0, -vh * 0.18]);
        }
        valanceGeo = makeBeveledExtrude(pts, 0.014 * S, 0.003 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 });
        tasselGeo = makeLatheProfile([
            [0, -0.095 * S], [0.018 * S, -0.092 * S], [0.012 * S, -0.038 * S],
            [0.016 * S, -0.022 * S], [0.008 * S, 0], [0, 0.004 * S]
        ], 8);
    }

    // Optional Upper Vented Tier Geometry (tiered_vented)
    let tierGoreGeo = null;
    if (canopyStyle === 'tiered_vented') {
        tierGoreGeo = makeLoftSurface(
            [[0, L.tierCrownLocalY, 0.032 * S], [0, L.tierMidLocalY, L.rTier * 0.52], [0, L.tierEaveLocalY, L.rTier]],
            [
                { t: 0.0, profile: goreProfile, scaleX: 0.010 * S, scaleY: 0.032 * S * tanEighth * 0.96 },
                { t: 0.52, profile: goreProfile, scaleX: 0.011 * S, scaleY: L.rTier * 0.52 * tanEighth * 0.985 },
                { t: 1.0, profile: goreProfile, scaleX: 0.010 * S, scaleY: L.rTier * tanEighth * 0.985 }
            ],
            { tubularSeg: 5, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
        );
    }

    const seamCurveGeo = makeTaperedTube(
        [[0, L.crownLocalY + 0.008 * S, 0.035 * S], [0, L.midLocalY + 0.010 * S, L.rCorner * 0.52], [0, L.eaveLocalY + 0.006 * S, L.rCorner]],
        [0.010 * S, 0.011 * S, 0.010 * S], 8, 6, { capEnds: true }
    );

    const bulbPoints = [];
    for (let i = 0; i < 8; i++) {
        const goreAng = i * Math.PI * 0.25;
        const seamAng = (i + 0.5) * Math.PI * 0.25;
        const goreMat = (i % 2 === 0) ? matCanopyA : matCanopyB;

        const goreMesh = makeMesh(`canopy_gore_${i}`, mainGoreGeo, goreMat);
        goreMesh.rotation.y = goreAng;
        canopyOff.add(goreMesh);

        if (valanceGeo) {
            const valMesh = makeMesh(`canopy_valance_${i}`, valanceGeo, goreMat);
            valMesh.position.set(Math.sin(goreAng) * (L.rCanopy + 0.004 * S), L.eaveLocalY - L.valanceH * 0.44, Math.cos(goreAng) * (L.rCanopy + 0.004 * S));
            valMesh.rotation.y = goreAng;
            valMesh.rotation.x = -0.05;
            canopyOff.add(valMesh);
        }

        if (tierGoreGeo) {
            const tierMesh = makeMesh(`canopy_tier_gore_${i}`, tierGoreGeo, (i % 2 === 0) ? matCanopyB : matCanopyA);
            tierMesh.rotation.y = goreAng;
            canopyOff.add(tierMesh);
        }

        // Exterior Canvas Piping Seam
        const seamMesh = makeMesh(`canopy_seam_${i}`, seamCurveGeo, matCanopyB);
        seamMesh.rotation.y = seamAng;
        canopyOff.add(seamMesh);

        // Interior Hardwood Main Rib & Diagonal Stretcher
        const sX = Math.sin(seamAng);
        const cZ = Math.cos(seamAng);
        const ribStart = [sX * 0.045 * S, L.crownLocalY - 0.032 * S, cZ * 0.045 * S];
        const ribMid = [sX * (L.rCorner * 0.48), L.midLocalY - 0.035 * S, cZ * (L.rCorner * 0.48)];
        const ribEnd = [sX * (L.rCorner * 0.99), L.eaveLocalY - 0.018 * S, cZ * (L.rCorner * 0.99)];
        makeStrutBetween(`canopy_rib_in_${i}`, ribStart, ribMid, 0.012 * S, matWood, { parent: canopyOff, embed: 0.012 * S });
        makeStrutBetween(`canopy_rib_out_${i}`, ribMid, ribEnd, [0.012 * S, 0.009 * S], matWood, { parent: canopyOff, embed: 0.012 * S });
        makeStrutBetween(`canopy_stretcher_${i}`, [sX * 0.048 * S, L.runnerLocalY + 0.035 * S, cZ * 0.048 * S], ribMid, 0.009 * S, matWood, { parent: canopyOff, embed: 0.012 * S });

        const tipCap = makeMesh(`canopy_tip_cap_${i}`, tipCapGeo, matBrass);
        tipCap.position.set(sX * L.rCorner, L.eaveLocalY - 0.008 * S, cZ * L.rCorner);
        tipCap.rotation.y = seamAng;
        canopyOff.add(tipCap);

        if (tasselGeo) {
            const tassel = makeMesh(`canopy_tassel_${i}`, tasselGeo, matBrass);
            tassel.position.set(sX * (L.rCorner + 0.004 * S), L.eaveLocalY - 0.016 * S, cZ * (L.rCorner + 0.004 * S));
            canopyOff.add(tassel);
        }

        if (canopyStyle === 'tiered_vented') {
            const ventR = L.rTierCorner * 0.82;
            makeStrutBetween(`canopy_vent_post_${i}`, [sX * ventR, L.midLocalY + 0.04 * S, cZ * ventR], [sX * ventR, L.tierEaveLocalY + 0.01 * S, cZ * ventR], 0.007 * S, matBrass, { parent: canopyOff, embed: 0.010 * S });
        }

        // Under-Canopy Cafe Bistro String Light Bulb
        const bR = L.rCorner * 0.64;
        const bY = L.midLocalY - 0.088 * S;
        const bPos = [sX * bR, bY, cZ * bR];
        bulbPoints.push(bPos);
        const sock = makeMesh(`cafe_bulb_socket_${i}`, socketGeo, matBrass);
        sock.position.set(bPos[0], bPos[1] + 0.018 * S, bPos[2]);
        const bulb = makeMesh(`cafe_bulb_glow_${i}`, bulbGeo, matGlow, false);
        bulb.position.set(bPos[0], bPos[1] - 0.004 * S, bPos[2]);
        canopyOff.add(sock, bulb);
    }

    // Draped Cafe String-Light Wire Ring
    const wirePts = [];
    for (let i = 0; i < 8; i++) {
        const a = bulbPoints[i];
        const b = bulbPoints[(i + 1) % 8];
        wirePts.push(a);
        wirePts.push([(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5 - 0.025 * S, (a[2] + b[2]) * 0.5]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.004 * S, 24, 5, { closed: true });
    const wireMesh = makeMesh('cafe_string_wire', wireGeo, matIron, false);
    canopyOff.add(wireMesh);

    mainGoreGeo.dispose();
    seamCurveGeo.dispose();
    bulbGeo.dispose();
    socketGeo.dispose();
    tipCapGeo.dispose();
    wireGeo.dispose();
    if (valanceGeo) valanceGeo.dispose();
    if (tasselGeo) tasselGeo.dispose();
    if (tierGoreGeo) tierGoreGeo.dispose();

    // Turned Brass & Wood Apex Finial
    const finialGeo = makeLatheProfile([
        [0, -0.01 * S], [0.056 * S, -0.01 * S], [0.048 * S, 0.016 * S],
        [0.020 * S, 0.032 * S], [0.034 * S, 0.062 * S], [0.026 * S, 0.090 * S],
        [0.008 * S, L.finialH], [0, L.finialH]
    ], 12);
    const finialMesh = markNamedPart(makeMesh('canopy_apex_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.finialBaseY, 0);
    canopyOff.add(finialMesh);
    finialGeo.dispose();

    // 4. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, 0.75 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', canopyOff, [0, L.eaveLocalY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('top_stack', canopyOff, [0, L.finialBaseY + L.finialH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_umbrella_base', type: 'cylinder' === 'box' ? 'box' : 'capsule',
        parentNode: animGroup, center: [0, L.tiltY * 0.5, 0], radius: L.rBase * 0.85, height: L.tiltY, axis: 'y', layer: 'prop'
    });
    addCollider({
        name: 'col_umbrella_canopy', type: 'box',
        parentNode: canopyOff,
        center: [0, (L.eaveLocalY + L.finialBaseY) * 0.5, 0],
        halfExtents: [L.rCorner * 0.95, (L.finialBaseY - L.eaveLocalY) * 0.55 + 0.06 * S, L.rCorner * 0.95],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}