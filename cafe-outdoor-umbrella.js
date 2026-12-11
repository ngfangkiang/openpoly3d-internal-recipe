// Asset: cafe_outdoor_umbrella | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cafe_outdoor_umbrella',
    name: 'Cafe Outdoor Umbrella',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['outdoor_shade', 'tiltable_canopy', 'crank_mechanism', 'cafe_patio_lighting'],
    sceneTags: ['cafe', 'umbrella', 'parasol', 'patio', 'outdoor', 'furniture', 'retail', 'bistro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bistro_terracotta', options: ['bistro_terracotta', 'riviera_cobalt', 'garden_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpan: { type: 'number', group: 'proportion', default: 2.30, min: 1.90, max: 2.70, step: 0.10 },
        hasValance: { type: 'boolean', group: 'structure', default: true },
        tiltAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Bistro Parasol', values: { colorway: 'bistro_terracotta', accentColor: '', canopySpan: 2.30, hasValance: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garden Parasol', values: { colorway: 'garden_sage', accentColor: '', canopySpan: 1.90, hasValance: false, tiltAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Riviera Tilted', values: { colorway: 'riviera_cobalt', accentColor: '', canopySpan: 2.70, hasValance: true, tiltAmount: 0.6, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bistro Glow', values: { colorway: 'bistro_terracotta', accentColor: '#FF9E2C', canopySpan: 2.30, hasValance: true, tiltAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Modern Market Canopy', values: { colorway: 'riviera_cobalt', accentColor: '#FFF2A6', canopySpan: 2.40, hasValance: false, tiltAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_table', 'cafe_wicker_chair', 'cafe_chalkboard_menu', 'cafe_planter_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bistro_terracotta', 'riviera_cobalt', 'garden_sage'], 'bistro_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpan = clamp(options.canopySpan, 1.90, 2.70, 2.30);
    const hasValance = options.hasValance !== undefined ? Boolean(options.hasValance) : true;
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpan, hasValance, tiltAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bistro_terracotta: { canvasA: '#C84B39', canvasB: '#FFF4E2', wood: '#8D5A32', iron: '#323842', brass: '#D4A24C', stone: '#6E7581', glow: '#FF9E2C' },
        riviera_cobalt: { canvasA: '#2B5EA8', canvasB: '#F7F9FC', wood: '#9F6E42', iron: '#2B313B', brass: '#C4CED9', stone: '#7D8590', glow: '#FFE299' },
        garden_sage: { canvasA: '#4A7F59', canvasB: '#FAF3E3', wood: '#794D2B', iron: '#2F3633', brass: '#D4A24C', stone: '#737A74', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.bistro_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCanopyVal = canopySpan * 0.5 * S;
    const L = strictLayout({
        S,
        rBase: 0.29 * S,
        baseH: 0.095 * S,
        collarTopY: 0.38 * S,
        rMast: 0.028 * S,
        crankY: 1.08 * S,
        tiltY: 1.54 * S,
        upperMastH: 0.88 * S,
        runnerY: 0.36 * S,
        crownY: 0.80 * S,
        rCanopy: rCanopyVal,
        canopyDrop: 0.34 * S,
        rVent: rCanopyVal * 0.31,
        ventLift: 0.058 * S,
        ventDrop: 0.115 * S,
        valanceH: 0.155 * S,
        maxTiltRad: 0.46,
        hasValance
    });

    const matCanvasA = makeMat('mat_umbrella_canvas_a', 'primary_surface', {
        color: pal.canvasA, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold',
        weathering: roleProfile.weatheringPreset
    });
    const matCanvasB = makeMat('mat_umbrella_canvas_b', 'cloth_accent', {
        color: pal.canvasB, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold',
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_umbrella_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matStone = makeMat('mat_umbrella_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_umbrella_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_umbrella_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_umbrella_bulb_glass', 'glass_clear', {
        color: '#FFF9EC', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_umbrella_bulb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_umbrella_plaque_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF4E2';
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.15, cy - h * 0.16, w * 0.30, h * 0.20, w * 0.06);
        ctx.fill();
        ctx.strokeStyle = '#FFF4E2';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx + w * 0.16, cy - h * 0.06, w * 0.06, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BISTRO', cx, cy + h * 0.18, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bistro_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_umbrella_canvas_a) matByName.mat_umbrella_canvas_a.color.set(p.canvasA);
        if (matByName.mat_umbrella_canvas_b) matByName.mat_umbrella_canvas_b.color.set(p.canvasB);
        if (matByName.mat_umbrella_wood) matByName.mat_umbrella_wood.color.set(p.wood);
        if (matByName.mat_umbrella_stone) matByName.mat_umbrella_stone.color.set(p.stone);
        if (matByName.mat_umbrella_iron) matByName.mat_umbrella_iron.color.set(p.iron);
        if (matByName.mat_umbrella_brass) matByName.mat_umbrella_brass.color.set(p.brass);
        if (matByName.mat_umbrella_bulb_glow) {
            matByName.mat_umbrella_bulb_glow.color.set(g);
            setDayEmissive(matByName.mat_umbrella_bulb_glow, g, 0.20);
            setNightEmissive(matByName.mat_umbrella_bulb_glow, g, 1.55);
        }
    });

    // 1. Weighted Stone & Cast-Iron Base
    const baseStoneGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rBase * 0.94, 0.012 * S], [L.rBase, 0.026 * S],
        [L.rBase * 0.98, L.baseH * 0.68], [L.rBase * 0.84, L.baseH], [0, L.baseH]
    ], 16);
    const baseStone = markNamedPart(makeMesh('umbrella_base_stone', baseStoneGeo, matStone));
    animGroup.add(baseStone);
    baseStoneGeo.dispose();

    const footGeo = makeRoundedBox(0.055 * S, 0.020 * S, 0.055 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`umbrella_base_foot_${i + 1}`, footGeo, matIron);
        foot.position.set(Math.cos(ang) * L.rBase * 0.78, 0.010 * S, Math.sin(ang) * L.rBase * 0.78);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const rosetteGeo = makeLatheProfile([
        [0, L.baseH - 0.004 * S], [L.rBase * 0.66, L.baseH - 0.004 * S],
        [L.rBase * 0.62, L.baseH + 0.022 * S], [L.rBase * 0.34, L.baseH + 0.036 * S],
        [0, L.baseH + 0.036 * S]
    ], 12);
    const baseRosette = markNamedPart(makeMesh('umbrella_base_rosette', rosetteGeo, matIron));
    animGroup.add(baseRosette);
    rosetteGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.baseH + 0.018 * S], [0.052 * S, L.baseH + 0.018 * S],
        [0.044 * S, L.collarTopY - 0.025 * S], [0.048 * S, L.collarTopY - 0.012 * S],
        [0.040 * S, L.collarTopY], [0, L.collarTopY]
    ], 14);
    const baseCollar = markNamedPart(makeMesh('umbrella_base_collar', collarGeo, matIron));
    animGroup.add(baseCollar);
    collarGeo.dispose();

    const thumbGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.028 * S],
        [0.020 * S, 0.034 * S], [0.020 * S, 0.046 * S], [0, 0.048 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`umbrella_base_thumbscrew_${sgn > 0 ? 'l' : 'r'}`, thumbGeo, matBrass);
        knob.position.set(sgn * 0.036 * S, L.collarTopY - 0.065 * S, 0);
        knob.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(knob);
    }
    thumbGeo.dispose();

    const plaqueBezelGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.014 * S], [0.040 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const plaqueBezel = markNamedPart(makeMesh('umbrella_base_plaque', plaqueBezelGeo, matBrass));
    plaqueBezel.position.set(0, L.baseH + 0.058 * S, L.rBase * 0.56);
    plaqueBezel.rotation.x = Math.PI * 0.36;
    animGroup.add(plaqueBezel);
    plaqueBezelGeo.dispose();
    mountSurfaceDecal('umbrella_bistro_badge', plaqueBezel, matPlaqueDecal, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // 2. Lower Teak Mast, Crank Housing & Asymmetric Cafe Hook
    const lowerMastGeo = makeLatheProfile([
        [0, L.collarTopY - 0.06 * S], [L.rMast, L.collarTopY - 0.06 * S],
        [L.rMast, L.tiltY - 0.02 * S], [0, L.tiltY - 0.02 * S]
    ], 14);
    const lowerMast = markNamedPart(makeMesh('umbrella_mast_lower', lowerMastGeo, matWood));
    animGroup.add(lowerMast);
    lowerMastGeo.dispose();

    const midBandGeo = makeLatheProfile([
        [0, 0], [L.rMast + 0.008 * S, 0], [L.rMast + 0.010 * S, 0.032 * S],
        [L.rMast + 0.008 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const midBand = makeMesh('umbrella_mast_brass_band', midBandGeo, matBrass);
    midBand.position.set(0, 0.72 * S, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const crankBox = markNamedPart(makeMesh(
        'umbrella_crank_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.135 * S, 0.095 * S, 0.016 * S, 2, 2.4)),
        matIron
    ));
    crankBox.position.set(0, L.crankY, 0.018 * S);
    animGroup.add(crankBox);

    const rivetGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.007 * S], [0, 0.008 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`crank_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * 0.028 * S, L.crankY + sy * 0.045 * S, 0.064 * S);
            rv.rotation.x = Math.PI * 0.5;
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_handle_pivot', animGroup, [0, L.crankY, 0.065 * S], {
        role: 'crank_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const crankOff = makeOffsetGroup(crankPivot, 'crank_handle_offset', { rot: [0, 0, tiltAmount * 1.4] });
    const crankShaftGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const crankShaft = makeMesh('crank_shaft', crankShaftGeo, matBrass);
    crankShaft.rotation.x = Math.PI * 0.5;
    crankShaft.position.set(0, 0, -0.008 * S);
    crankShaftGeo.dispose();
    const crankArm = makeMesh('crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.115 * S, 0.016 * S, 0.006 * S, 2, 2.5)), matBrass);
    crankArm.position.set(0, -0.044 * S, 0.030 * S);
    const crankKnobGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.015 * S, 0.026 * S], [0.013 * S, 0.062 * S], [0, 0.068 * S]
    ], 10);
    const crankKnob = makeMesh('crank_wood_knob', crankKnobGeo, matWood);
    crankKnob.rotation.x = Math.PI * 0.5;
    crankKnob.position.set(0, -0.088 * S, 0.034 * S);
    crankKnobGeo.dispose();
    crankOff.add(crankShaft, crankArm, crankKnob);

    const hookGeo = makeTaperedTube([
        [0, 0, 0], [-0.038 * S, -0.004 * S, 0], [-0.056 * S, -0.022 * S, 0],
        [-0.064 * S, -0.010 * S, 0], [-0.056 * S, 0.012 * S, 0]
    ], [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S, 0.009 * S], 12, 8);
    const bagHook = markNamedPart(makeMesh('umbrella_bag_hook', hookGeo, matBrass));
    bagHook.position.set(-L.rMast * 0.85, 1.26 * S, 0);
    animGroup.add(bagHook);
    hookGeo.dispose();

    const lowerKnuckle = makeMesh('tilt_knuckle_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.082 * S, 0.072 * S, 0.016 * S, 2, 2.4)), matIron);
    lowerKnuckle.position.set(0, L.tiltY - 0.026 * S, 0);
    animGroup.add(lowerKnuckle);

    // 3. Articulated Canopy Tilt Hinge (`canopy_tilt_pivot`)
    const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltY, 0], {
        role: 'canopy_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-35, 35] }, defaultOpenRatio: tiltAmount
    }));
    const canopyOff = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [0, 0, -tiltAmount * L.maxTiltRad] });

    const upperKnuckle = makeMesh('tilt_knuckle_upper', bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.075 * S, 0.066 * S, 0.015 * S, 2, 2.4)), matBrass);
    upperKnuckle.position.set(0, 0.024 * S, 0);
    const tiltBtnGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0, 0.020 * S]], 10);
    const tiltBtn = makeMesh('tilt_release_button', tiltBtnGeo, matIron);
    tiltBtn.rotation.x = Math.PI * 0.5;
    tiltBtn.position.set(0, 0, 0.032 * S);
    tiltBtnGeo.dispose();

    const upperMastGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rMast * 0.96, 0.02 * S], [L.rMast * 0.94, L.upperMastH], [0, L.upperMastH]
    ], 14);
    const upperMast = markNamedPart(makeMesh('umbrella_mast_upper', upperMastGeo, matWood));
    upperMastGeo.dispose();

    const runnerGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.022 * S], [0.048 * S, 0.072 * S],
        [0.054 * S, 0.088 * S], [0, 0.088 * S]
    ], 12);
    const runnerHub = markNamedPart(makeMesh('umbrella_runner_hub', runnerGeo, matBrass));
    runnerHub.position.set(0, L.runnerY - 0.044 * S, 0);
    runnerGeo.dispose();

    const crownGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.074 * S, 0.032 * S], [0.062 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const crownHub = markNamedPart(makeMesh('umbrella_crown_hub', crownGeo, matWood));
    crownHub.position.set(0, L.crownY - 0.028 * S, 0);
    crownGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.042 * S, 0.024 * S], [0.024 * S, 0.042 * S],
        [0.040 * S, 0.072 * S], [0.036 * S, 0.104 * S], [0.016 * S, 0.128 * S], [0, 0.142 * S]
    ], 14);
    const topFinial = markNamedPart(makeMesh('umbrella_top_finial', finialGeo, matBrass));
    topFinial.position.set(0, L.crownY + L.ventLift + 0.042 * S, 0);
    finialGeo.dispose();
    canopyOff.add(upperKnuckle, tiltBtn, upperMast, runnerHub, crownHub, topFinial);

    // 4. 8-Gore Striped Canopy, Wind Vent Tier, Ribs, Struts, Valances & Bistro Lights
    const goreCount = 8;
    const stepAng = (Math.PI * 2) / goreCount;
    const tanHalf = Math.tan(stepAng * 0.5);
    const yPeak = L.crownY + 0.036 * S;
    const yEdge = yPeak - L.canopyDrop;
    const rMainStart = 0.048 * S;
    const rMainMid = L.rCanopy * 0.52;
    const yMainMid = yPeak - L.canopyDrop * 0.36;

    const mainGoreGeo = makeLoftSurface(
        [[0, yPeak, rMainStart], [0, yMainMid, rMainMid], [0, yEdge, L.rCanopy]],
        [
            { t: 0, profile: 'rect', scaleX: 0.016 * S, scaleY: 2 * rMainStart * tanHalf * 0.99 },
            { t: 0.5, profile: 'rect', scaleX: 0.016 * S, scaleY: 2 * rMainMid * tanHalf * 0.99 },
            { t: 1.0, profile: 'rect', scaleX: 0.016 * S, scaleY: 2 * L.rCanopy * tanHalf * 0.99 }
        ],
        { tubularSeg: 8, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );

    const yVentPeak = yPeak + L.ventLift + 0.012 * S;
    const yVentEdge = yVentPeak - L.ventDrop;
    const ventGoreGeo = makeLoftSurface(
        [[0, yVentPeak, 0.032 * S], [0, yVentPeak - L.ventDrop * 0.42, L.rVent * 0.55], [0, yVentEdge, L.rVent]],
        [
            { t: 0, profile: 'rect', scaleX: 0.014 * S, scaleY: 2 * 0.032 * S * tanHalf * 0.99 },
            { t: 0.5, profile: 'rect', scaleX: 0.014 * S, scaleY: 2 * (L.rVent * 0.55) * tanHalf * 0.99 },
            { t: 1.0, profile: 'rect', scaleX: 0.014 * S, scaleY: 2 * L.rVent * tanHalf * 0.99 }
        ],
        { tubularSeg: 6, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );

    const ridgeGeo = makeTaperedTube([
        [0, yPeak + 0.008 * S, rMainStart],
        [0, yMainMid + 0.008 * S, rMainMid],
        [0, yEdge + 0.008 * S, L.rCanopy * 1.005]
    ], [0.008 * S, 0.007 * S, 0.006 * S], 10, 6);

    const tipCapGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.014 * S, 0.022 * S], [0.009 * S, 0.036 * S], [0, 0.040 * S]
    ], 8);

    const bulbGlobeGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0.002 * S], [0.019 * S, 0.016 * S],
        [0.018 * S, 0.032 * S], [0.009 * S, 0.044 * S], [0, 0.046 * S]
    ], 10);
    const bulbCoreGeo = makeLatheProfile([
        [0, 0.010 * S], [0.009 * S, 0.018 * S], [0.009 * S, 0.028 * S], [0, 0.034 * S]
    ], 8);

    let valanceGeo = null;
    let tasselGeo = null;
    if (L.hasValance) {
        const vw = 2 * L.rCanopy * tanHalf * 0.96;
        const hw = vw * 0.5;
        const vh = L.valanceH;
        valanceGeo = makeBeveledExtrude([
            [-hw, 0], [hw, 0], [hw, -vh * 0.72],
            [hw * 0.68, -vh], [hw * 0.34, -vh * 0.74],
            [0, -vh], [-hw * 0.34, -vh * 0.74],
            [-hw * 0.68, -vh], [-hw, -vh * 0.72]
        ], 0.012 * S, 0.004 * S, { cornerRadius: 0.008 * S, cornerSegments: 2 });
        tasselGeo = makeLatheProfile([
            [0, -0.055 * S], [0.012 * S, -0.048 * S], [0.008 * S, -0.018 * S],
            [0.011 * S, -0.006 * S], [0, 0]
        ], 8);
    }

    const rRibCorner = L.rCanopy / Math.cos(stepAng * 0.5);
    const rVentCorner = L.rVent / Math.cos(stepAng * 0.5);

    for (let i = 0; i < goreCount; i++) {
        const goreAng = i * stepAng;
        const seamAng = goreAng + stepAng * 0.5;
        const goreMat = i % 2 === 0 ? matCanvasA : matCanvasB;

        const gore = makeMesh(`canopy_gore_${i + 1}`, mainGoreGeo, goreMat);
        gore.rotation.y = goreAng;
        canopyOff.add(gore);

        const ventGore = makeMesh(`canopy_vent_gore_${i + 1}`, ventGoreGeo, goreMat);
        ventGore.rotation.y = goreAng;
        canopyOff.add(ventGore);

        if (L.hasValance && valanceGeo && tasselGeo) {
            const val = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, goreMat);
            const rEdgePos = L.rCanopy - 0.006 * S;
            val.position.set(Math.sin(goreAng) * rEdgePos, yEdge + 0.006 * S, Math.cos(goreAng) * rEdgePos);
            val.rotation.y = goreAng;
            canopyOff.add(val);

            const tas = makeMesh(`canopy_tassel_${i + 1}`, tasselGeo, matBrass);
            tas.position.set(Math.sin(seamAng) * (rRibCorner - 0.012 * S), yEdge - L.valanceH * 0.68, Math.cos(seamAng) * (rRibCorner - 0.012 * S));
            canopyOff.add(tas);
        }

        const ridge = makeMesh(`canopy_ridge_seam_${i + 1}`, ridgeGeo, matBrass);
        ridge.rotation.y = seamAng;
        canopyOff.add(ridge);

        const sinS = Math.sin(seamAng), cosS = Math.cos(seamAng);
        const pCrown = [sinS * 0.045 * S, L.crownY, cosS * 0.045 * S];
        const pTip = [sinS * rRibCorner, yEdge - 0.012 * S, cosS * rRibCorner];
        const pMidRib = [sinS * rRibCorner * 0.48, yMainMid - 0.016 * S, cosS * rRibCorner * 0.48];
        const pRunner = [sinS * 0.042 * S, L.runnerY, cosS * 0.042 * S];

        makeStrutBetween(`umbrella_rib_${i + 1}`, pCrown, pTip, [0.011 * S, 0.009 * S], matWood, { parent: canopyOff, embed: 0.014 * S });
        makeStrutBetween(`umbrella_strut_${i + 1}`, pRunner, pMidRib, 0.009 * S, matWood, { parent: canopyOff, embed: 0.012 * S });
        makeStrutBetween(
            `umbrella_vent_post_${i + 1}`,
            [sinS * rVentCorner * 0.72, yPeak - L.canopyDrop * 0.14, cosS * rVentCorner * 0.72],
            [sinS * rVentCorner * 0.72, yVentEdge + 0.018 * S, cosS * rVentCorner * 0.72],
            0.007 * S, matWood, { parent: canopyOff, embed: 0.010 * S }
        );

        const tipCap = makeMesh(`umbrella_rib_tip_${i + 1}`, tipCapGeo, matBrass);
        tipCap.position.set(pTip[0], pTip[1], pTip[2]);
        tipCap.rotation.set(Math.PI * 0.58, seamAng, 0);
        canopyOff.add(tipCap);

        const rBulb = rRibCorner * 0.64;
        const yBulb = yPeak - L.canopyDrop * 0.54 - 0.068 * S;
        const bx = sinS * rBulb, bz = cosS * rBulb;
        makeStrutBetween(`bistro_bulb_stem_${i + 1}`, [bx, yBulb + 0.062 * S, bz], [bx, yBulb + 0.040 * S, bz], 0.005 * S, matBrass, { parent: canopyOff, embed: 0.006 * S });
        const globe = makeMesh(`bistro_bulb_globe_${i + 1}`, bulbGlobeGeo, matGlass, false);
        globe.position.set(bx, yBulb, bz);
        const core = makeMesh(`bistro_bulb_core_${i + 1}`, bulbCoreGeo, matGlow, false);
        core.position.set(bx, yBulb, bz);
        canopyOff.add(globe, core);
    }

    mainGoreGeo.dispose();
    ventGoreGeo.dispose();
    ridgeGeo.dispose();
    tipCapGeo.dispose();
    bulbGlobeGeo.dispose();
    bulbCoreGeo.dispose();
    if (valanceGeo) valanceGeo.dispose();
    if (tasselGeo) tasselGeo.dispose();

    // 5. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, 0.75 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [0.68 * S, 0.45 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-0.68 * S, 0.45 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', canopyOff, [0, L.runnerY - 0.06 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_umbrella_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.55, 0], halfExtents: [L.rBase, L.baseH * 0.65, L.rBase], layer: 'prop'
    });
    addCollider({
        name: 'col_umbrella_mast', type: 'capsule', parentNode: animGroup,
        center: [0, L.tiltY * 0.5 + 0.1 * S, 0], radius: 0.055 * S, height: L.tiltY, axis: 'y', layer: 'prop'
    });
    addCollider({
        name: 'col_umbrella_canopy', type: 'box', parentNode: canopyOff,
        center: [0, yPeak - L.canopyDrop * 0.48, 0],
        halfExtents: [L.rCanopy * 0.96, L.canopyDrop * 0.65 + (L.hasValance ? L.valanceH * 0.5 : 0), L.rCanopy * 0.96],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}