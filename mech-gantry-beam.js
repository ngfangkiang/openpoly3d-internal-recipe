// Asset: mech_gantry_beam | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (prismatic trolley + rotary winch & spur gear)
// Blueprint: Grounded twin-stanchion mech hangar portal gantry beam with recessed web bays, catwalk, and grapple yoke.

export const meta = {
    id: 'mech_gantry_beam',
    name: 'Mech Gantry Beam',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'overhead_hoist', 'pipe_ports'],
    sceneTags: ['mech', 'gantry', 'beam', 'crane', 'hangar', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'mecha_titanium', 'hangar_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.2 },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        hasGrappleClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Bay Gantry', values: { colorway: 'hazard_amber', accentColor: '', spanWidth: 3.4, hasCatwalk: true, hasGrappleClaws: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Service Beam', values: { colorway: 'mecha_titanium', accentColor: '', spanWidth: 2.8, hasCatwalk: false, hasGrappleClaws: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Titan Span Gantry', values: { colorway: 'hangar_olive', accentColor: '', spanWidth: 4.0, hasCatwalk: true, hasGrappleClaws: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Active Bay', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', spanWidth: 3.4, hasCatwalk: true, hasGrappleClaws: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Titanium Grapple Rig', values: { colorway: 'mecha_titanium', accentColor: '#FF9E2C', spanWidth: 3.6, hasCatwalk: false, hasGrappleClaws: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_maintenance_bay_platform', 'hydraulic_armor_hoist_crane', 'hangar_power_umbilical_tower', 'heavy_mech_diagnostic_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'mecha_titanium', 'hangar_olive'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 2.8, 4.0, 3.4);
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const hasGrappleClaws = options.hasGrappleClaws !== undefined ? Boolean(options.hasGrappleClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasCatwalk, hasGrappleClaws, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_amber: { primary: '#D98A2B', frame: '#363D47', steel: '#B8C4D0', gear: '#D4A24C', base: '#252932', hazard: '#E8B838', glow: '#FF9E2C' },
        mecha_titanium: { primary: '#9AA8B8', frame: '#2E3540', steel: '#D2DCE6', gear: '#C8A054', base: '#20242C', hazard: '#E06C28', glow: '#00E5FF' },
        hangar_olive: { primary: '#4E634C', frame: '#323834', steel: '#B4BFC8', gear: '#C99B48', base: '#232824', hazard: '#D8A232', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanM = spanWidth * S;
    const halfSpan = spanM * 0.5;
    const L = strictLayout({
        S,
        spanW: spanM,
        halfSpan,
        legX: halfSpan - 0.24 * S,
        baseH: 0.14 * S,
        baseW: 0.62 * S,
        baseD: 1.18 * S,
        legH: 2.08 * S,
        legW: 0.30 * S,
        legD: 0.44 * S,
        beamY: 2.34 * S,
        beamH: 0.44 * S,
        beamD: 0.52 * S,
        flangeH: 0.075 * S,
        flangeD: 0.62 * S,
        trolleyY: 2.04 * S,
        trolleyTravel: Math.max(0.45 * S, halfSpan - 0.92 * S),
        rDrum: 0.115 * S,
        rGear: 0.135 * S,
        rBogie: 0.058 * S,
        rCable: 0.016 * S,
        rBeacon: 0.052 * S,
        hookDropY: 0.66 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBeam = makeMat('mat_gantry_beam', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gantry_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_gantry_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matDrum = makeMat('mat_gantry_drum', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matBase = makeMat('mat_gantry_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHazard = makeMat('mat_gantry_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.08
    });
    const matGlow = makeMat('mat_gantry_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gantry_beam) matByName.mat_gantry_beam.color.set(p.primary);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.frame);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_gantry_gear) matByName.mat_gantry_gear.color.set(p.gear);
        if (matByName.mat_gantry_drum) matByName.mat_gantry_drum.color.set(p.steel);
        if (matByName.mat_gantry_base) matByName.mat_gantry_base.color.set(p.base);
        if (matByName.mat_gantry_hazard) matByName.mat_gantry_hazard.color.set(p.hazard);
        if (matByName.mat_gantry_beacon) {
            matByName.mat_gantry_beacon.color.set(g);
            setDayEmissive(matByName.mat_gantry_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gantry_beacon, g, 1.50);
        }
    });

    const bridgeGroup = makeGroup('gantry_bridge_assembly');
    const leftLegGroup = makeGroup('gantry_stanchion_l');
    const rightLegGroup = makeGroup('gantry_stanchion_r');
    animGroup.add(bridgeGroup, leftLegGroup, rightLegGroup);

    // 1. Grounded Stanchion Legs & Baseplates (Left +X, Right -X)
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    const flangePortGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S], [0.095 * S, 0.036 * S],
        [0.095 * S, 0.16 * S], [0.115 * S, 0.16 * S], [0.115 * S, 0.19 * S], [0, 0.19 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? leftLegGroup : rightLegGroup;
        const xPos = sgn * L.legX;

        const basePad = markNamedPart(makeMesh(`gantry_base_pad_${tag}`, makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.025 * S, 2, L.smooth), matBase));
        basePad.position.set(xPos, L.baseH * 0.5, 0);
        host.add(basePad);

        const steelPlinth = makeMesh(`gantry_base_plinth_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.08 * S, L.baseD - 0.12 * S, 0.018 * S, 2, 2.5)), matFrame);
        steelPlinth.position.set(xPos, L.baseH + 0.035 * S, 0);
        host.add(steelPlinth);

        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`gantry_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.baseW - 0.14 * S, 0.09 * S, 0.08 * S, 0.016 * S, 1, 2.5), matHazard);
            bumper.position.set(xPos, L.baseH * 0.55, sz * (L.baseD * 0.5 + 0.025 * S));
            host.add(bumper);

            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`gantry_anchor_bolt_${tag}_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
                bolt.position.set(xPos + sx * (L.baseW * 0.34), L.baseH + 0.082 * S, sz * (L.baseD * 0.38));
                host.add(bolt);
            }
        }

        const column = markNamedPart(makeMesh(`gantry_column_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, L.legD, 0.03 * S, 2, L.smooth)), matFrame));
        column.position.set(xPos, L.baseH + L.legH * 0.5 + 0.02 * S, 0);
        host.add(column);

        const colJacket = makeMesh(`gantry_column_jacket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.05 * S, L.legH * 0.42, L.legD + 0.04 * S, 0.024 * S, 2, 2.5)), matBeam);
        colJacket.position.set(xPos, L.baseH + L.legH * 0.52, 0);
        host.add(colJacket);

        for (const sz of [-1, 1]) {
            makeStrutBetween(`gantry_foot_brace_${tag}_${sz > 0 ? 'f' : 'b'}`, [xPos, L.baseH + 0.06 * S, sz * (L.baseD * 0.40)], [xPos, L.baseH + 0.72 * S, sz * (L.legD * 0.36)], 0.048 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: host });
        }

        const kneeGusset = makeMesh(`gantry_knee_gusset_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, L.legD + 0.08 * S, 0.024 * S, 2, 2.5)), matFrame);
        kneeGusset.position.set(xPos - sgn * 0.08 * S, L.beamY - L.beamH * 0.5 - 0.14 * S, 0);
        host.add(kneeGusset);

        makeStrutBetween(`gantry_knee_strut_${tag}`, [xPos - sgn * 0.08 * S, L.beamY - 0.78 * S, 0], [xPos - sgn * 0.64 * S, L.beamY - L.beamH * 0.38, 0], 0.052 * S, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: host });

        const pipePort = makeMesh(`gantry_pipe_port_${tag}`, flangePortGeo, matSteel);
        pipePort.rotation.z = -sgn * Math.PI * 0.5;
        pipePort.position.set(xPos + sgn * (L.legW * 0.5 - 0.01 * S), L.baseH + 0.62 * S, 0);
        host.add(pipePort);
    }
    boltGeo.dispose();
    flangePortGeo.dispose();

    // 2. Hero Asymmetry: Control Cabinet (-X Right) & Access Ladder + Hydraulic Accumulator (+X Left)
    const cabX = -L.legX - L.legW * 0.5 - 0.11 * S;
    const ctrlBox = markNamedPart(makeMesh('gantry_control_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.56 * S, 0.38 * S, 0.024 * S, 2, 2.5)), matFrame));
    ctrlBox.position.set(cabX, L.baseH + 1.18 * S, 0.06 * S);
    rightLegGroup.add(ctrlBox);

    const ctrlRecess = makeMesh('gantry_control_screen_bezel', makeRecessedPanel(0.18 * S, 0.22 * S, 0.04 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matSteel);
    ctrlRecess.position.set(cabX, L.baseH + 1.28 * S, 0.255 * S);
    rightLegGroup.add(ctrlRecess);

    const matScreen = makeCanvasDecal('mat_gantry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('BAY-04', 22, 62, w - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LOAD 85T', 22, 118, w - 44);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(22, 150, 148, 22);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
    }, { width: 256, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('gantry_control_display', ctrlBox, matScreen, [0.16 * S, 0.16 * S], { face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.012 * S, parent: rightLegGroup });

    makeStrutBetween('gantry_power_conduit', [cabX, L.baseH + 1.44 * S, -0.04 * S], [-L.legX, L.beamY - 0.12 * S, -0.18 * S], 0.028 * S, matHazard, { embed: 0.02 * S, radialSeg: 8, parent: rightLegGroup });

    const accumX = L.legX + L.legW * 0.5 + 0.12 * S;
    const accumGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.05 * S], [0.105 * S, 0.46 * S],
        [0.082 * S, 0.52 * S], [0.045 * S, 0.56 * S], [0, 0.56 * S]
    ], 14);
    const accumTank = markNamedPart(makeMesh('gantry_hydraulic_accumulator', accumGeo, matBeam));
    accumTank.position.set(accumX, L.baseH + 0.88 * S, 0.04 * S);
    leftLegGroup.add(accumTank);
    accumGeo.dispose();

    const gaugeDialGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]], 14);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('gantry_pressure_gauge_body', gaugeDialGeo, matFrame);
    gaugeBody.position.set(accumX, L.baseH + 1.24 * S, 0.135 * S);
    leftLegGroup.add(gaugeBody);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_gantry_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('gantry_pressure_gauge_face', gaugeBody, matGauge, [0.13 * S, 0.13 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: leftLegGroup });

    // 3. Overhead Twin-Flange Box/I-Beam Bridge
    const beamCore = markNamedPart(makeMesh('gantry_main_beam_web', bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.beamH, L.beamD, 0.026 * S, 2, L.smooth)), matBeam));
    beamCore.position.set(0, L.beamY, 0);
    bridgeGroup.add(beamCore);

    const topFlange = markNamedPart(makeMesh('gantry_top_flange', bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.16 * S, L.flangeH, L.flangeD, 0.02 * S, 2, 2.5)), matFrame));
    topFlange.position.set(0, L.beamY + L.beamH * 0.5 + L.flangeH * 0.38, 0);
    bridgeGroup.add(topFlange);

    const botFlange = markNamedPart(makeMesh('gantry_bottom_rail_flange', bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.08 * S, L.flangeH, L.flangeD, 0.018 * S, 2, 2.5)), matSteel));
    botFlange.position.set(0, L.beamY - L.beamH * 0.5 - L.flangeH * 0.35, 0);
    bridgeGroup.add(botFlange);

    const bayCount = 3;
    const baySpanW = (L.spanW - 0.84 * S) / bayCount;
    const bayW = baySpanW - 0.10 * S;
    const bayH = L.beamH - 0.12 * S;
    const bayPanelF = makeRecessedPanel(bayW, bayH, 0.045 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const bayPanelB = makeRecessedPanel(bayW, bayH, 0.045 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });

    for (let i = 0; i < bayCount; i++) {
        const bx = (i - (bayCount - 1) * 0.5) * baySpanW;
        const pF = makeMesh(`gantry_web_bay_f_${i + 1}`, bayPanelF, matFrame);
        pF.position.set(bx, L.beamY, L.beamD * 0.5 + 0.014 * S);
        const pB = makeMesh(`gantry_web_bay_b_${i + 1}`, bayPanelB, matFrame);
        pB.position.set(bx, L.beamY, -(L.beamD * 0.5 + 0.014 * S));
        bridgeGroup.add(pF, pB);

        const dir = i % 2 === 0 ? 1 : -1;
        makeStrutBetween(`gantry_truss_f_${i + 1}`, [bx - bayW * 0.38, L.beamY - dir * bayH * 0.34, L.beamD * 0.5 + 0.022 * S], [bx + bayW * 0.38, L.beamY + dir * bayH * 0.34, L.beamD * 0.5 + 0.022 * S], 0.022 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: bridgeGroup });
        makeStrutBetween(`gantry_truss_b_${i + 1}`, [bx - bayW * 0.38, L.beamY + dir * bayH * 0.34, -(L.beamD * 0.5 + 0.022 * S)], [bx + bayW * 0.38, L.beamY - dir * bayH * 0.34, -(L.beamD * 0.5 + 0.022 * S)], 0.022 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: bridgeGroup });
    }
    bayPanelF.dispose();
    bayPanelB.dispose();

    const matStencil = makeCanvasDecal('mat_gantry_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h); ctx2d.lineTo(sx + 28, h);
            ctx2d.lineTo(sx + 28 + h * 0.45, 0); ctx2d.lineTo(sx + h * 0.45, 0);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MECH BAY 04 · 85T', w * 0.5, h * 0.64, w * 0.68);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('gantry_front_stencil', topFlange, matStencil, [0.92 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: bridgeGroup });

    // Rear Festoon Power Cable Rail (Back-3/4 Polish)
    const festoonBar = makeMesh('gantry_festoon_rail', makeRoundedBox(L.spanW - 0.48 * S, 0.045 * S, 0.055 * S, 0.01 * S, 1, 2.5), matSteel);
    festoonBar.position.set(0, L.beamY - L.beamH * 0.34, -(L.beamD * 0.5 + 0.095 * S));
    bridgeGroup.add(festoonBar);
    const carrierGeo = makeRoundedBox(0.06 * S, 0.10 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const cx = -L.halfSpan + 0.62 * S + c * 0.36 * S;
        const carrier = makeMesh(`gantry_festoon_carrier_${c + 1}`, carrierGeo, matHazard);
        carrier.position.set(cx, L.beamY - L.beamH * 0.34, -(L.beamD * 0.5 + 0.095 * S));
        bridgeGroup.add(carrier);
    }
    carrierGeo.dispose();

    // Twin Warning Beacons on Top Flange
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.halfSpan - 0.16 * S);
        const by = L.beamY + L.beamH * 0.5 + L.flangeH * 0.82;
        const bBase = makeMesh(`gantry_beacon_base_${tag}`, beaconBaseGeo, matFrame);
        bBase.position.set(bx, by, 0.18 * S);
        const bDome = makeMesh(`gantry_status_beacon_${tag}`, beaconDomeGeo, matGlow, false);
        bDome.position.set(bx, by + 0.058 * S, 0.18 * S);
        bridgeGroup.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // 4. Optional Overhead Service Catwalk & Access Ladder (Structure Knob: hasCatwalk)
    if (hasCatwalk) {
        const deckY = L.beamY + L.beamH * 0.5 + L.flangeH + 0.04 * S;
        const deckW = L.spanW - 0.44 * S;
        const deckD = 0.42 * S;
        const catDeck = markNamedPart(makeMesh('gantry_catwalk_deck', makeRoundedBox(deckW, 0.045 * S, deckD, 0.01 * S, 1, 2.5), matFrame));
        catDeck.position.set(0, deckY, -0.04 * S);
        bridgeGroup.add(catDeck);

        const postGeo = makeRoundedBox(0.034 * S, 0.46 * S, 0.034 * S, 0.008 * S, 1, 2.5);
        const postCount = 5;
        for (let p = 0; p < postCount; p++) {
            const px = (p / (postCount - 1) - 0.5) * (deckW - 0.10 * S);
            const postB = makeMesh(`gantry_rail_post_b_${p + 1}`, postGeo, matHazard);
            postB.position.set(px, deckY + 0.23 * S, -0.04 * S - deckD * 0.46);
            bridgeGroup.add(postB);
            if (p === 0 || p === postCount - 1) {
                const postF = makeMesh(`gantry_rail_post_f_${p === 0 ? 'r' : 'l'}`, postGeo, matHazard);
                postF.position.set(px, deckY + 0.23 * S, -0.04 * S + deckD * 0.46);
                bridgeGroup.add(postF);
            }
        }
        postGeo.dispose();

        const topRailB = makeMesh('gantry_handrail_top_b', makeRoundedBox(deckW - 0.04 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5), matHazard);
        topRailB.position.set(0, deckY + 0.45 * S, -0.04 * S - deckD * 0.46);
        const midRailB = makeMesh('gantry_handrail_mid_b', makeRoundedBox(deckW - 0.04 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
        midRailB.position.set(0, deckY + 0.24 * S, -0.04 * S - deckD * 0.46);
        bridgeGroup.add(topRailB, midRailB);

        const ladX = L.legX + L.legW * 0.5 + 0.06 * S;
        const ladRailGeo = makeRoundedBox(0.028 * S, L.legH + 0.30 * S, 0.028 * S, 0.006 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const lRail = makeMesh(`gantry_ladder_rail_${sz > 0 ? 'f' : 'b'}`, ladRailGeo, matSteel);
            lRail.position.set(ladX, L.baseH + (L.legH + 0.30 * S) * 0.5, -0.18 * S + sz * 0.13 * S);
            leftLegGroup.add(lRail);
        }
        ladRailGeo.dispose();

        const rungGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.26 * S, 0.005 * S, 1, 2.5);
        for (let r = 0; r < 7; r++) {
            const rung = makeMesh(`gantry_ladder_rung_${r + 1}`, rungGeo, matHazard);
            rung.position.set(ladX, L.baseH + 0.32 * S + r * 0.30 * S, -0.18 * S);
            leftLegGroup.add(rung);
        }
        rungGeo.dispose();
    }

    // 5. Prismatic Hoist Trolley + Concentric Winch Drum (rotor_pivot) + Drive Gear (gear_pivot)
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.trolleyY, 0], {
        role: 'hoist_trolley_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-L.trolleyTravel, L.trolleyTravel] },
        defaultOpenRatio: 0
    }));
    const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const carriageBody = markNamedPart(makeMesh('gantry_trolley_carriage', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.44 * S, 0.028 * S, 2, L.smooth)), matFrame));
    carriageBody.position.set(0, -0.06 * S, 0);
    trolleyOffset.add(carriageBody);

    const bogieGeo = makeLatheProfile([[0, -0.032 * S], [L.rBogie, -0.032 * S], [L.rBogie, 0.032 * S], [0, 0.032 * S]], 12);
    bogieGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bogie = makeMesh(`gantry_bogie_wheel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bogieGeo, matSteel);
            bogie.position.set(sx * 0.24 * S, 0.08 * S, sz * (L.flangeD * 0.42));
            trolleyOffset.add(bogie);
            makeStrutBetween(`gantry_bogie_yoke_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * 0.24 * S, -0.04 * S, sz * 0.18 * S], [sx * 0.24 * S, 0.08 * S, sz * (L.flangeD * 0.40)], 0.026 * S, matFrame, { embed: 0.015 * S, radialSeg: 6, parent: trolleyOffset });
        }
    }
    bogieGeo.dispose();

    const motorHousing = makeMesh('gantry_hoist_motor', makeRoundedBox(0.22 * S, 0.20 * S, 0.24 * S, 0.024 * S, 2, 2.5), matBeam);
    motorHousing.position.set(-0.40 * S, -0.06 * S, 0);
    trolleyOffset.add(motorHousing);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', trolleyOffset, [0, -0.14 * S, 0], {
        role: 'winch_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rDrum * 1.18, -0.22 * S], [L.rDrum * 1.18, -0.18 * S],
        [L.rDrum, -0.18 * S], [L.rDrum * 0.94, -0.09 * S], [L.rDrum, 0],
        [L.rDrum * 0.94, 0.09 * S], [L.rDrum, 0.18 * S],
        [L.rDrum * 1.18, 0.18 * S], [L.rDrum * 1.18, 0.22 * S], [0, 0.22 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gantry_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', trolleyOffset, [0.22 * S, -0.06 * S, 0.25 * S], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.055 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gantry_drive_spur_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearCapGeo = makeLatheProfile([[0, -0.04 * S], [0.052 * S, -0.04 * S], [0.052 * S, 0.045 * S], [0, 0.045 * S]], 10);
    gearCapGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gantry_drive_gear_hub', gearCapGeo, matFrame));
    gearCapGeo.dispose();

    // 6. Hoist Cables, Swivel Lift Yoke (hook_pivot) & Optional Mech Grapple Claws
    const cableTopY = -0.16 * S;
    const yokeY = -L.hookDropY;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`gantry_hoist_cable_${sx > 0 ? 'l' : 'r'}`, [sx * 0.12 * S, cableTopY, 0], [sx * 0.14 * S, yokeY + 0.06 * S, 0], L.rCable, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: trolleyOffset });
    }

    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', trolleyOffset, [0, yokeY, 0], {
        role: 'swivel_lift_yoke',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const spreader = markNamedPart(makeMesh('gantry_lift_spreader', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matHazard));
    spreader.position.set(0, 0, 0);
    hookPivot.add(spreader);

    const clevisBlock = makeMesh('gantry_clevis_collar', makeRoundedBox(0.24 * S, 0.10 * S, 0.26 * S, 0.018 * S, 2, 2.5), matFrame);
    clevisBlock.position.set(0, -0.08 * S, 0);
    hookPivot.add(clevisBlock);

    if (hasGrappleClaws) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`gantry_claw_upper_${tag}`, [sx * 0.20 * S, -0.04 * S, 0], [sx * 0.34 * S, -0.24 * S, 0], 0.036 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: hookPivot });
            makeStrutBetween(`gantry_claw_lower_${tag}`, [sx * 0.34 * S, -0.24 * S, 0], [sx * 0.22 * S, -0.44 * S, 0], 0.032 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: hookPivot });
            const jawPad = makeMesh(`gantry_claw_pad_${tag}`, makeRoundedBox(0.08 * S, 0.12 * S, 0.14 * S, 0.014 * S, 1, 2.5), matBeam);
            jawPad.position.set(sx * 0.20 * S, -0.44 * S, 0);
            hookPivot.add(jawPad);
        }
    } else {
        const hookShank = makeMesh('gantry_hook_shank', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, -0.14 * S], [0, -0.14 * S]], 10), matSteel);
        hookShank.position.set(0, -0.10 * S, 0);
        const hookRingGeo = new THREE.TorusGeometry(0.11 * S, 0.028 * S, 8, 16, Math.PI * 1.45);
        const hookRing = makeMesh('gantry_crane_hook', hookRingGeo, matSteel);
        hookRing.position.set(0, -0.32 * S, 0);
        hookRing.rotation.z = -Math.PI * 0.65;
        hookPivot.add(hookShank, hookRing);
        hookRingGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders (Archway Kept Passable)
    addSocket('port_a', animGroup, [-(L.legX + L.legW * 0.5 + 0.19 * S), L.baseH + 0.62 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.legX + L.legW * 0.5 + 0.19 * S, L.baseH + 0.62 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', hookPivot, [0, hasGrappleClaws ? -0.44 * S : -0.40 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(bridgeGroup, { name: 'col_gantry_beam', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(leftLegGroup, { name: 'col_stanchion_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rightLegGroup, { name: 'col_stanchion_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(trolleyOffset, { name: 'col_hoist_trolley', type: 'box', parentNode: trolleyOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}