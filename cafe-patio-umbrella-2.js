// Asset: cafe_patio_umbrella | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cafe_patio_umbrella',
    name: 'Cafe Patio Umbrella',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shade_canopy', 'tiltable_canopy', 'crank_mechanism', 'outdoor_cafe_furniture'],
    sceneTags: ['cafe', 'patio', 'umbrella', 'bistro', 'retail', 'outdoor', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bistro_terracotta', options: ['bistro_terracotta', 'parisian_sage', 'riviera_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyRadius: { type: 'number', group: 'proportion', default: 1.25, min: 1.05, max: 1.45, step: 0.05 },
        hasValance: { type: 'boolean', group: 'structure', default: true },
        hasFairyLights: { type: 'boolean', group: 'structure', default: true },
        tiltAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Bistro Terracotta Hero', values: { colorway: 'bistro_terracotta', accentColor: '', canopyRadius: 1.25, hasValance: true, hasFairyLights: true, tiltAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Modern Shade', values: { colorway: 'parisian_sage', accentColor: '', canopyRadius: 1.05, hasValance: false, hasFairyLights: false, tiltAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Tilted Terrace', values: { colorway: 'riviera_navy', accentColor: '', canopyRadius: 1.45, hasValance: true, hasFairyLights: true, tiltAmount: 0.5, nightMode: false } },
        night_or_state: { label: 'Evening Bistro Glow', values: { colorway: 'bistro_terracotta', accentColor: '#FFAE42', canopyRadius: 1.30, hasValance: true, hasFairyLights: true, tiltAmount: 0.25, nightMode: true } },
        alt_silhouette: { label: 'Sleek Tilted Riviera', values: { colorway: 'riviera_navy', accentColor: '#FFF0A8', canopyRadius: 1.35, hasValance: false, hasFairyLights: true, tiltAmount: -0.5, nightMode: false } }
    },
    relatedAssets: ['bistro_wrought_iron_table', 'cafe_wicker_chair', 'sidewalk_chalkboard_menu', 'patio_string_light_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bistro_terracotta', 'parisian_sage', 'riviera_navy'], 'bistro_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyRadius = clamp(options.canopyRadius, 1.05, 1.45, 1.25);
    const hasValance = options.hasValance !== undefined ? Boolean(options.hasValance) : true;
    const hasFairyLights = options.hasFairyLights !== undefined ? Boolean(options.hasFairyLights) : true;
    const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyRadius, hasValance, hasFairyLights, tiltAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bistro_terracotta: { canopyA: '#C6523B', canopyB: '#F6EEDB', wood: '#8B5A32', iron: '#353B43', brass: '#D4A24C', glow: '#FFAE42', plaqueBg: '#2C313A' },
        parisian_sage: { canopyA: '#4E7D63', canopyB: '#F5EFE0', wood: '#9A6B40', iron: '#3B4249', brass: '#CFA052', glow: '#FFE08A', plaqueBg: '#2D3A34' },
        riviera_navy: { canopyA: '#2D4E78', canopyB: '#F4F2EC', wood: '#7D512D', iron: '#2F3640', brass: '#D8AB54', glow: '#FFD478', plaqueBg: '#243245' }
    };
    const pal = PALETTES[colorway] || PALETTES.bistro_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sides = 8;
    const halfSector = Math.PI / sides;
    const apothem = canopyRadius * Math.cos(halfSector);
    const edgeW = 2 * apothem * Math.tan(halfSector);
    const tiltMaxRad = 28 * Math.PI / 180;
    const tiltRad = tiltAmount * tiltMaxRad;

    const L = strictLayout({
        sides,
        rCanopy: canopyRadius,
        apothem,
        edgeW,
        rBase: 0.30,
        baseFootH: 0.016,
        baseBodyH: 0.095,
        collarH: 0.14,
        rPole: 0.032,
        crankY: 1.08,
        tiltY: 1.84,
        runnerLocalY: 0.08,
        eaveLocalY: 0.16,
        crownLocalY: 0.56,
        ventRaiseY: 0.075,
        rVent: canopyRadius * 0.31,
        valanceDrop: 0.145,
        tiltRad,
        tiltMaxRad,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matCanopyA = makeMat('mat_umbrella_canopy_a', 'primary_surface', {
        color: pal.canopyA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCanopyB = makeMat('mat_umbrella_canopy_b', 'cloth_accent', {
        color: pal.canopyB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_umbrella_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matIron = makeMat('mat_umbrella_iron', 'stone_mineral', {
        color: pal.iron, roughness: 0.76, metalness: 0.14
    });
    const matRubber = makeMat('mat_umbrella_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_umbrella_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_umbrella_bulb_glass', 'glass_clear', {
        color: '#FFF8E8', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_umbrella_bulb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cafe_base_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.plaqueBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `700 ${Math.round(w * 0.20)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAFE', cx, cy - h * 0.09, w * 0.68);
        ctx.font = `600 ${Math.round(w * 0.12)}px sans-serif`;
        ctx.fillStyle = '#F6EEDB';
        ctx.fillText('TERRACE', cx, cy + h * 0.14, w * 0.66);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bistro_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_umbrella_canopy_a) matByName.mat_umbrella_canopy_a.color.set(p.canopyA);
        if (matByName.mat_umbrella_canopy_b) matByName.mat_umbrella_canopy_b.color.set(p.canopyB);
        if (matByName.mat_umbrella_wood) matByName.mat_umbrella_wood.color.set(p.wood);
        if (matByName.mat_umbrella_iron) matByName.mat_umbrella_iron.color.set(p.iron);
        if (matByName.mat_umbrella_brass) matByName.mat_umbrella_brass.color.set(p.brass);
        if (matByName.mat_umbrella_bulb_glow) {
            matByName.mat_umbrella_bulb_glow.color.set(g);
            setDayEmissive(matByName.mat_umbrella_bulb_glow, g, 0.18);
            setNightEmissive(matByName.mat_umbrella_bulb_glow, g, 1.65);
        }
    });

    // 1. Weighted Cast-Iron Bistro Base & Leveling Feet
    const baseFootY = L.baseFootH;
    const baseProfileGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase, 0.018],
        [L.rBase * 0.94, 0.048],
        [L.rBase * 0.72, 0.068],
        [L.rBase * 0.56, L.baseBodyH],
        [0, L.baseBodyH]
    ], 24);
    const baseMesh = markNamedPart(makeMesh('umbrella_weighted_base', bakeConvexEdgeHighlight(baseProfileGeo), matIron));
    baseMesh.position.set(0, baseFootY - 0.004, 0);
    animGroup.add(baseMesh);
    baseProfileGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.038, 0.014], [0.030, 0.026], [0, 0.026]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const foot = makeMesh(`base_leveling_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.sin(ang) * L.rBase * 0.76, 0, Math.cos(ang) * L.rBase * 0.76);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const ribBaseGeo = makeRoundedBox(0.036, 0.034, L.rBase * 0.84, 0.010, 2, L.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rib = makeMesh(`base_scroll_rib_${i + 1}`, ribBaseGeo, matIron);
        rib.position.set(Math.sin(ang) * L.rBase * 0.44, baseFootY + 0.056, Math.cos(ang) * L.rBase * 0.44);
        rib.rotation.y = ang;
        rib.rotation.x = 0.16;
        animGroup.add(rib);
    }
    ribBaseGeo.dispose();

    const collarBaseY = baseFootY + L.baseBodyH - 0.012;
    const collarGeo = makeLatheProfile([
        [0, 0], [0.072, 0], [0.064, 0.028], [0.050, 0.055],
        [0.048, L.collarH], [0.054, L.collarH + 0.014], [0, L.collarH + 0.014]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('base_pole_collar', collarGeo, matIron));
    collarMesh.position.set(0, collarBaseY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const knobBolt = makeMesh('collar_tighten_bolt', makeRoundedBox(0.052, 0.022, 0.022, 0.008, 1, 2.5), matBrass);
    knobBolt.position.set(0.056, collarBaseY + L.collarH * 0.65, 0);
    animGroup.add(knobBolt);

    const plaqueBezel = makeMesh('base_plaque_bezel', makeRoundedBox(0.088, 0.088, 0.018, 0.016, 2, 2.5), matBrass);
    plaqueBezel.position.set(0, collarBaseY + 0.058, 0.052);
    animGroup.add(plaqueBezel);
    mountSurfaceDecal('cafe_emblem_decal', plaqueBezel, matPlaqueDecal, [0.074, 0.074], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Lower Center Pole, Coupling Ring & Crank Mechanism
    const lowerPoleBotY = collarBaseY + L.collarH - 0.02;
    const lowerPoleH = L.tiltY - lowerPoleBotY;
    const lowerPoleGeo = makeLatheProfile([
        [0, 0], [L.rPole, 0], [L.rPole, lowerPoleH], [0, lowerPoleH]
    ], 16);
    const lowerPole = markNamedPart(makeMesh('umbrella_lower_pole', lowerPoleGeo, matWood));
    lowerPole.position.set(0, lowerPoleBotY, 0);
    animGroup.add(lowerPole);
    lowerPoleGeo.dispose();

    const brassBandGeo = makeLatheProfile([
        [0, 0], [L.rPole + 0.008, 0], [L.rPole + 0.010, 0.036], [L.rPole + 0.008, 0.072], [0, 0.072]
    ], 16);
    const couplerBand = makeMesh('pole_brass_coupler', brassBandGeo, matBrass);
    couplerBand.position.set(0, 0.72, 0);
    animGroup.add(couplerBand);
    brassBandGeo.dispose();

    const crankHousing = markNamedPart(makeMesh('crank_gearbox_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.135, 0.088, 0.022, 2, L.smoothness)), matIron));
    crankHousing.position.set(0.012, L.crankY, 0);
    animGroup.add(crankHousing);

    const crankBoss = makeMesh('crank_brass_boss', makeRoundedBox(0.022, 0.044, 0.044, 0.010, 1, 2.5), matBrass);
    crankBoss.position.set(0.058, L.crankY, 0);
    animGroup.add(crankBoss);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.068, L.crankY, 0], {
        role: 'crank_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_crank_offset', { rot: [tiltAmount * 1.4, 0, 0] });
    const crankArm = makeMesh('crank_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.115, 0.024, 0.006, 2, 2.5)), matBrass);
    crankArm.position.set(0.012, -0.048, 0);
    const crankGrip = makeMesh('crank_lever_handle', makeRoundedBox(0.068, 0.024, 0.024, 0.010, 2, 2.4), matRubber);
    crankGrip.position.set(0.044, -0.095, 0);
    leverOffset.add(crankArm, crankGrip);

    // 3. Push-Button Tilt Knuckle & Canopy Tilt Pivot
    const tiltLowerGeo = makeLatheProfile([
        [0, -0.04], [L.rPole + 0.012, -0.04], [L.rPole + 0.015, 0.012], [0, 0.012]
    ], 16);
    const tiltLower = makeMesh('tilt_knuckle_lower', tiltLowerGeo, matBrass);
    tiltLower.position.set(0, L.tiltY, 0);
    const tiltBtn = makeMesh('tilt_release_button', makeRoundedBox(0.024, 0.024, 0.024, 0.008, 1, 2.4), matRubber);
    tiltBtn.position.set(0, L.tiltY - 0.012, L.rPole + 0.016);
    animGroup.add(tiltLower, tiltBtn);
    tiltLowerGeo.dispose();

    const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltY, 0], {
        role: 'canopy_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-28, 28] }, defaultOpenRatio: (tiltAmount + 1) * 0.5
    }));
    const canopyOff = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const upperPoleH = L.crownLocalY + (hasValance ? L.ventRaiseY + 0.05 : 0.02);
    const upperPoleGeo = makeLatheProfile([
        [0, -0.015], [L.rPole + 0.014, -0.015], [L.rPole + 0.014, 0.022],
        [L.rPole * 0.96, 0.036], [L.rPole * 0.92, upperPoleH], [0, upperPoleH]
    ], 16);
    const upperPole = markNamedPart(makeMesh('umbrella_upper_pole', upperPoleGeo, matWood));
    canopyOff.add(upperPole);
    upperPoleGeo.dispose();

    const runnerGeo = makeLatheProfile([
        [0, -0.045], [0.052, -0.045], [0.058, -0.020], [0.058, 0.020], [0.048, 0.045], [0, 0.045]
    ], 16);
    const runnerHub = markNamedPart(makeMesh('canopy_runner_hub', runnerGeo, matBrass));
    runnerHub.position.set(0, L.runnerLocalY, 0);
    const crownHub = markNamedPart(makeMesh('canopy_crown_hub', runnerGeo, matBrass));
    crownHub.position.set(0, L.crownLocalY - 0.018, 0);
    canopyOff.add(runnerHub, crownHub);
    runnerGeo.dispose();

    // 4. Sculpted 8-Gore Alternating Striped Octagonal Canopy & Wooden Ribs
    const gorePts = [
        [0, L.crownLocalY, 0.042],
        [0, L.crownLocalY - 0.105, L.apothem * 0.36],
        [0, L.crownLocalY - 0.255, L.apothem * 0.70],
        [0, L.eaveLocalY, L.apothem]
    ];
    const goreW0 = 2 * 0.042 * Math.tan(halfSector) * 0.98;
    const goreW1 = 2 * (L.apothem * 0.36) * Math.tan(halfSector) * 0.985;
    const goreW2 = 2 * (L.apothem * 0.70) * Math.tan(halfSector) * 0.985;
    const goreW3 = L.edgeW * 0.988;

    const goreGeo = makeLoftSurface(gorePts, [
        { t: 0.0, profile: 'rect', scaleX: goreW0, scaleY: 0.018 },
        { t: 0.35, profile: 'rect', scaleX: goreW1, scaleY: 0.020 },
        { t: 0.70, profile: 'rect', scaleX: goreW2, scaleY: 0.020 },
        { t: 1.0, profile: 'rect', scaleX: goreW3, scaleY: 0.018 }
    ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });

    const seamCurvePts = [
        [0, L.crownLocalY + 0.008, 0.045],
        [0, L.crownLocalY - 0.097, L.rCanopy * 0.36],
        [0, L.crownLocalY - 0.247, L.rCanopy * 0.70],
        [0, L.eaveLocalY + 0.006, L.rCanopy]
    ];
    const seamGeo = makeTaperedTube(seamCurvePts, [0.012, 0.014, 0.014, 0.012], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });

    for (let i = 0; i < L.sides; i++) {
        const faceAng = i * (Math.PI * 2 / L.sides);
        const goreMat = (i % 2 === 0) ? matCanopyA : matCanopyB;
        const goreMesh = markNamedPart(makeMesh(`canopy_gore_${i + 1}`, goreGeo, goreMat));
        goreMesh.rotation.y = faceAng;
        canopyOff.add(goreMesh);

        const ribAng = faceAng + halfSector;
        const seamMesh = makeMesh(`canopy_seam_piping_${i + 1}`, seamGeo, matCanopyB);
        seamMesh.rotation.y = ribAng;
        canopyOff.add(seamMesh);

        const sinR = Math.sin(ribAng), cosR = Math.cos(ribAng);
        const ribStart = [sinR * 0.045, L.crownLocalY - 0.022, cosR * 0.045];
        const ribEnd = [sinR * (L.rCanopy - 0.018), L.eaveLocalY - 0.018, cosR * (L.rCanopy - 0.018)];
        makeStrutBetween(`canopy_rib_${i + 1}`, ribStart, ribEnd, [0.013, 0.010], matWood, { parent: canopyOff, embed: 0.014 });

        const ribMid = [
            sinR * (L.rCanopy * 0.48),
            L.crownLocalY - 0.022 + (L.eaveLocalY - L.crownLocalY) * 0.48,
            cosR * (L.rCanopy * 0.48)
        ];
        const strutStart = [sinR * 0.048, L.runnerLocalY, cosR * 0.048];
        makeStrutBetween(`canopy_stretcher_${i + 1}`, strutStart, ribMid, 0.009, matWood, { parent: canopyOff, embed: 0.012 });
    }
    goreGeo.dispose();
    seamGeo.dispose();

    // 5. Optional Scalloped Bistro Valance & Vented Double-Tier Wind Cap
    if (hasValance) {
        const hw = L.edgeW * 0.496;
        const vh = L.valanceDrop;
        const valPts = [[-hw, 0.012], [hw, 0.012]];
        const scallopSteps = 18;
        for (let s = 0; s <= scallopSteps; s++) {
            const u = s / scallopSteps;
            const x = hw - u * (2 * hw);
            const lobe = Math.abs(Math.sin(u * Math.PI * 3));
            const y = -vh * (0.62 + 0.38 * lobe);
            valPts.push([x, y]);
        }
        const valanceGeo = makeBeveledExtrude(valPts, 0.014, 0.004, { cornerRadius: 0.006, bevelSegments: 2 });
        const tipGeo = makeLatheProfile([[0, -0.020], [0.015, -0.014], [0.018, 0], [0.012, 0.018], [0, 0.022]], 10);

        const ventPts = [
            [0, L.crownLocalY + L.ventRaiseY + 0.095, 0.036],
            [0, L.crownLocalY + L.ventRaiseY + 0.052, L.rVent * 0.52],
            [0, L.crownLocalY + L.ventRaiseY, L.rVent]
        ];
        const vW0 = 2 * 0.036 * Math.tan(halfSector) * 0.98;
        const vW1 = 2 * (L.rVent * 0.52) * Math.tan(halfSector) * 0.985;
        const vW2 = 2 * L.rVent * Math.tan(halfSector) * 0.99;
        const ventGoreGeo = makeLoftSurface(ventPts, [
            { t: 0.0, profile: 'rect', scaleX: vW0, scaleY: 0.015 },
            { t: 0.5, profile: 'rect', scaleX: vW1, scaleY: 0.016 },
            { t: 1.0, profile: 'rect', scaleX: vW2, scaleY: 0.015 }
        ], { tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });

        for (let i = 0; i < L.sides; i++) {
            const faceAng = i * (Math.PI * 2 / L.sides);
            const valMat = (i % 2 === 0) ? matCanopyA : matCanopyB;
            const valMesh = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, valMat);
            valMesh.position.set(Math.sin(faceAng) * (L.apothem - 0.006), L.eaveLocalY, Math.cos(faceAng) * (L.apothem - 0.006));
            valMesh.rotation.y = faceAng;
            canopyOff.add(valMesh);

            const ribAng = faceAng + halfSector;
            const tipMesh = makeMesh(`rib_brass_tip_${i + 1}`, tipGeo, matBrass);
            tipMesh.position.set(Math.sin(ribAng) * (L.rCanopy + 0.004), L.eaveLocalY - 0.014, Math.cos(ribAng) * (L.rCanopy + 0.004));
            canopyOff.add(tipMesh);

            const vGore = makeMesh(`wind_vent_gore_${i + 1}`, ventGoreGeo, valMat);
            vGore.rotation.y = faceAng;
            canopyOff.add(vGore);

            const postR = L.rVent * 0.78;
            makeStrutBetween(
                `wind_vent_post_${i + 1}`,
                [Math.sin(ribAng) * postR, L.crownLocalY - 0.065, Math.cos(ribAng) * postR],
                [Math.sin(ribAng) * postR, L.crownLocalY + L.ventRaiseY + 0.022, Math.cos(ribAng) * postR],
                0.008, matBrass, { parent: canopyOff, embed: 0.012 }
            );
        }
        valanceGeo.dispose();
        tipGeo.dispose();
        ventGoreGeo.dispose();
    }

    // 6. Turned Brass Acorn Finial
    const finialBaseY = L.crownLocalY + (hasValance ? L.ventRaiseY + 0.095 : 0.006);
    const finialGeo = makeLatheProfile([
        [0, -0.012], [0.044, -0.012], [0.048, 0.012], [0.022, 0.032],
        [0.034, 0.064], [0.026, 0.096], [0.008, 0.118], [0, 0.125]
    ], 14);
    const finialMesh = markNamedPart(makeMesh('umbrella_brass_finial', finialGeo, matBrass));
    finialMesh.position.set(0, finialBaseY, 0);
    canopyOff.add(finialMesh);
    finialGeo.dispose();

    // 7. Optional Under-Canopy Warm Bistro String Lights
    if (hasFairyLights) {
        const rLight = L.rCanopy * 0.68;
        const yAttach = L.crownLocalY - 0.022 + (L.eaveLocalY - L.crownLocalY) * 0.68 - 0.010;
        const socketGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.014, 0.020], [0.009, 0.028], [0, 0.028]], 8);
        const bulbGlassGeo = new THREE.SphereGeometry(0.024, 10, 8);
        const filamentGeo = new THREE.SphereGeometry(0.012, 8, 6);

        for (let i = 0; i < L.sides; i++) {
            const angA = (i + 0.5) * (Math.PI * 2 / L.sides);
            const angB = (i + 1.5) * (Math.PI * 2 / L.sides);
            const angMid = (i + 1.0) * (Math.PI * 2 / L.sides);
            const cordPts = [
                [Math.sin(angA) * rLight, yAttach, Math.cos(angA) * rLight],
                [Math.sin(angA * 0.7 + angB * 0.3) * rLight * 0.96, yAttach - 0.045, Math.cos(angA * 0.7 + angB * 0.3) * rLight * 0.96],
                [Math.sin(angMid) * rLight * 0.94, yAttach - 0.068, Math.cos(angMid) * rLight * 0.94],
                [Math.sin(angA * 0.3 + angB * 0.7) * rLight * 0.96, yAttach - 0.045, Math.cos(angA * 0.3 + angB * 0.7) * rLight * 0.96],
                [Math.sin(angB) * rLight, yAttach, Math.cos(angB) * rLight]
            ];
            const cordGeo = makeTaperedTube(cordPts, 0.005, 8, 6);
            const cordMesh = makeMesh(`string_light_cord_${i + 1}`, cordGeo, matRubber, false);
            canopyOff.add(cordMesh);
            cordGeo.dispose();

            const bx = Math.sin(angMid) * rLight * 0.94;
            const bz = Math.cos(angMid) * rLight * 0.94;
            const by = yAttach - 0.068;

            const sock = makeMesh(`string_bulb_socket_${i + 1}`, socketGeo, matBrass, false);
            sock.position.set(bx, by - 0.024, bz);
            const fil = makeMesh(`string_bulb_filament_${i + 1}`, filamentGeo, matGlow, false);
            fil.position.set(bx, by - 0.044, bz);
            const globe = makeMesh(`string_bulb_glass_${i + 1}`, bulbGlassGeo, matGlass, false);
            globe.position.set(bx, by - 0.046, bz);
            canopyOff.add(sock, fil, globe);
        }
        socketGeo.dispose();
        bulbGlassGeo.dispose();
        filamentGeo.dispose();
    }

    // 8. Standard Sockets & Colliders
    addSocket('top_stack', canopyOff, [0, finialBaseY + 0.125, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', canopyOff, [0, L.runnerLocalY - 0.05, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addAutoCollider([baseMesh, collarMesh, lowerPole], { name: 'col_umbrella_base_pole', type: 'cylinder' === 'box' ? 'box' : 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyOff, { name: 'col_umbrella_canopy', type: 'box', parentNode: canopyOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}