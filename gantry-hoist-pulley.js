// Asset: gantry_hoist_pulley | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Articulated trolley slide, X-axis grooved winch drum, Z-axis reduction spur gear, and X-axis lower pulley sheave with forged J-hook.

export const meta = {
    id: 'gantry_hoist_pulley',
    name: 'Gantry Hoist Pulley',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hoist_lift', 'pipe_ports'],
    sceneTags: ['gantry', 'hoist', 'pulley', 'crane', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'foundry_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantrySpan: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.7, step: 0.1 },
        cableDrop: { type: 'number', group: 'proportion', default: 0.95, min: 0.55, max: 1.35, step: 0.1 },
        hasServiceLadder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Hoist',
            values: { colorway: 'hazard_yellow', accentColor: '', gantrySpan: 2.2, cableDrop: 0.95, hasServiceLadder: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bay Hoist',
            values: { colorway: 'factory_steel', accentColor: '', gantrySpan: 1.8, cableDrop: 0.65, hasServiceLadder: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Span Foundry Gantry',
            values: { colorway: 'foundry_teal', accentColor: '', gantrySpan: 2.6, cableDrop: 1.25, hasServiceLadder: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Hoist',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', gantrySpan: 2.3, cableDrop: 1.05, hasServiceLadder: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame Steel Gantry',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', gantrySpan: 2.4, cableDrop: 0.75, hasServiceLadder: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['overhead_bridge_crane', 'hydraulic_press_unit', 'industrial_conveyor_roller', 'factory_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'foundry_teal'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantrySpan = clamp(options.gantrySpan, 1.8, 2.7, 2.2);
    const cableDrop = clamp(options.cableDrop, 0.55, 1.35, 0.95);
    const hasServiceLadder = options.hasServiceLadder !== undefined ? Boolean(options.hasServiceLadder) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gantrySpan, cableDrop, hasServiceLadder, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { frame: '#E0A426', housing: '#3A414A', gear: '#D4A24C', drum: '#B8C4D0', base: '#4E5560', glow: '#FF9E2C' },
        factory_steel: { frame: '#5D6B7A', housing: '#343A42', gear: '#C8D2DC', drum: '#A8B5C2', base: '#464C54', glow: '#FF3B6B' },
        foundry_teal: { frame: '#2E6F68', housing: '#323B42', gear: '#D9A74A', drum: '#C2CDD6', base: '#474E56', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        span: gantrySpan * S,
        halfSpan: gantrySpan * 0.5 * S,
        legSpreadZ: 1.04 * S,
        halfSpreadZ: 0.52 * S,
        plinthW: 0.34 * S,
        plinthH: 0.14 * S,
        plinthD: 1.28 * S,
        beamY: 2.24 * S,
        beamH: 0.24 * S,
        beamFlangeW: 0.22 * S,
        beamWebT: 0.065 * S,
        trolleyY: 2.10 * S,
        trolleyRange: Math.max(0.28 * S, (gantrySpan * 0.5 - 0.54) * S),
        drumLocalY: -0.18 * S,
        rDrum: 0.135 * S,
        rGear: 0.145 * S,
        rSheave: 0.115 * S,
        rRoller: 0.052 * S,
        rCable: 0.014 * S,
        rLeg: 0.052 * S,
        dropDist: cableDrop * S,
        sheaveLocalY: (-0.18 - cableDrop) * S,
        hasServiceLadder
    });

    const matFrame = makeMat('mat_hoist_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_hoist_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matGear = makeMat('mat_hoist_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matDrum = makeMat('mat_hoist_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matHook = makeMat('mat_hoist_steel', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBase = makeMat('mat_hoist_base', 'stone_mineral', {
        color: pal.base, roughness: 0.84, metalness: 0.06
    });
    const matRubber = makeMat('mat_hoist_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_hoist_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hoist_frame) matByName.mat_hoist_frame.color.set(p.frame);
        if (matByName.mat_hoist_housing) matByName.mat_hoist_housing.color.set(p.housing);
        if (matByName.mat_hoist_gear) matByName.mat_hoist_gear.color.set(p.gear);
        if (matByName.mat_hoist_drum) matByName.mat_hoist_drum.color.set(p.drum);
        if (matByName.mat_hoist_base) matByName.mat_hoist_base.color.set(p.base);
        if (matByName.mat_hoist_beacon) {
            matByName.mat_hoist_beacon.color.set(g);
            setDayEmissive(matByName.mat_hoist_beacon, g, 0.30);
            setNightEmissive(matByName.mat_hoist_beacon, g, 1.55);
        }
    });

    // 1. Grounded Plinths & A-Frame Gantry Uprights
    const frameGroup = makeGroup('gantry_frame_group');
    animGroup.add(frameGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, 2.5));
    const padGeo = makeRoundedBox(L.plinthW + 0.04 * S, 0.032 * S, L.plinthD + 0.04 * S, 0.01 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.044 * S, 0.03 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.32 * S, 0.022 * S, 2, 2.5));

    const leftBaseParts = [];
    const rightBaseParts = [];

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xPos = sx * L.halfSpan;

        const rubberPad = makeMesh(`gantry_rubber_pad_${tag}`, padGeo, matRubber);
        rubberPad.position.set(xPos, 0.016 * S, 0);
        frameGroup.add(rubberPad);

        const plinth = markNamedPart(makeMesh(`gantry_base_plinth_${tag}`, plinthGeo, matBase));
        plinth.position.set(xPos, 0.028 * S + L.plinthH * 0.5, 0);
        frameGroup.add(plinth);
        (sx > 0 ? leftBaseParts : rightBaseParts).push(rubberPad, plinth);

        for (const bz of [-0.48 * S, 0.48 * S]) {
            for (const bx of [-0.11 * S, 0.11 * S]) {
                const bolt = makeMesh(`gantry_anchor_bolt_${tag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHook);
                bolt.position.set(xPos + bx, 0.028 * S + L.plinthH + 0.012 * S, bz);
                frameGroup.add(bolt);
            }
        }

        const saddle = markNamedPart(makeMesh(`gantry_top_saddle_${tag}`, saddleGeo, matHousing));
        saddle.position.set(xPos, L.beamY - 0.14 * S, 0);
        frameGroup.add(saddle);

        const legTopY = L.beamY - 0.16 * S;
        const legBotY = 0.028 * S + L.plinthH - 0.02 * S;
        makeStrutBetween(`gantry_leg_${tag}_f`, [xPos, legBotY, L.halfSpreadZ], [xPos, legTopY, 0.08 * S], [L.rLeg * 1.15, L.rLeg * 0.95], matFrame, { embed: 0.03 * S, radialSeg: 8, parent: frameGroup });
        makeStrutBetween(`gantry_leg_${tag}_b`, [xPos, legBotY, -L.halfSpreadZ], [xPos, legTopY, -0.08 * S], [L.rLeg * 1.15, L.rLeg * 0.95], matFrame, { embed: 0.03 * S, radialSeg: 8, parent: frameGroup });

        // Horizontal A-frame cross ties
        makeStrutBetween(`gantry_cross_low_${tag}`, [xPos, 0.72 * S, -0.39 * S], [xPos, 0.72 * S, 0.39 * S], 0.034 * S, matHousing, { embed: 0.03 * S, radialSeg: 8, parent: frameGroup });
        makeStrutBetween(`gantry_cross_mid_${tag}`, [xPos, 1.44 * S, -0.24 * S], [xPos, 1.44 * S, 0.24 * S], 0.030 * S, matHousing, { embed: 0.03 * S, radialSeg: 8, parent: frameGroup });

        // Diagonal knee brace into overhead girder
        makeStrutBetween(`gantry_knee_brace_${tag}`, [xPos, L.beamY - 0.56 * S, 0], [xPos - sx * 0.38 * S, L.beamY - 0.10 * S, 0], 0.032 * S, matHousing, { embed: 0.035 * S, radialSeg: 8, parent: frameGroup });
    }
    plinthGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();
    saddleGeo.dispose();

    // 2. Overhead I-Beam Bridge Girder & End Bumpers
    const beamTotalW = L.span + 0.44 * S;
    const beamWeb = markNamedPart(makeMesh('gantry_ibeam_web', bakeConvexEdgeHighlight(makeRoundedBox(beamTotalW, L.beamH - 0.04 * S, L.beamWebT, 0.012 * S, 1, 2.6)), matFrame));
    beamWeb.position.set(0, L.beamY, 0);
    frameGroup.add(beamWeb);

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamTotalW + 0.02 * S, 0.046 * S, L.beamFlangeW, 0.012 * S, 2, 2.5));
    const topFlange = makeMesh('gantry_ibeam_flange_top', flangeGeo, matFrame);
    topFlange.position.set(0, L.beamY + L.beamH * 0.5 - 0.015 * S, 0);
    const botFlange = makeMesh('gantry_ibeam_flange_bot', flangeGeo, matHousing);
    botFlange.position.set(0, L.beamY - L.beamH * 0.5 + 0.015 * S, 0);
    frameGroup.add(topFlange, botFlange);
    flangeGeo.dispose();

    // End stops & rubber trolley bumpers
    const endCapGeo = makeRoundedBox(0.045 * S, L.beamH + 0.02 * S, L.beamFlangeW + 0.02 * S, 0.012 * S, 1, 2.5);
    const bumperGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.15 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cap = makeMesh(`gantry_beam_endcap_${tag}`, endCapGeo, matHousing);
        cap.position.set(sx * (beamTotalW * 0.5 + 0.012 * S), L.beamY, 0);
        const bumper = makeMesh(`gantry_trolley_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(sx * (L.halfSpan - 0.14 * S), L.beamY - 0.05 * S, 0);
        frameGroup.add(cap, bumper);
    }
    endCapGeo.dispose();
    bumperGeo.dispose();

    // Hazard capacity stencil decal on front & rear of I-beam web
    const matBeamStencil = makeCanvasDecal('mat_hoist_beam_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B422';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - h + 22, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.24, h * 0.12, w * 0.52, h * 0.76);
        ctx2d.strokeStyle = '#E6B422';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.24, h * 0.12, w * 0.52, h * 0.76);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SWL 5.0T', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('gantry_beam_stencil_f', beamWeb, matBeamStencil, [0.76 * S, 0.145 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: frameGroup });
    mountSurfaceDecal('gantry_beam_stencil_b', beamWeb, matBeamStencil, [0.76 * S, 0.145 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: frameGroup });

    // 3. Asymmetric Hero Accents: Right-Side Control Cabinet, Pressure Gauge, Conduit & Pipe Ports
    const cabX = -L.halfSpan - 0.16 * S;
    const cabY = 1.12 * S;
    const cabRecess = markNamedPart(makeMesh('gantry_control_cabinet', makeRecessedPanel(0.32 * S, 0.46 * S, 0.24 * S, 0.032 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' }), matHousing));
    cabRecess.position.set(cabX, cabY, 0.04 * S);
    frameGroup.add(cabRecess);

    // Mount bracket tying cabinet solidly into right A-frame
    makeStrutBetween('gantry_cabinet_mount_top', [cabX + 0.12 * S, cabY + 0.14 * S, 0], [-L.halfSpan, cabY + 0.14 * S, 0.26 * S], 0.024 * S, matHousing, { embed: 0.03 * S, radialSeg: 8, parent: frameGroup });
    makeStrutBetween('gantry_cabinet_mount_bot', [cabX + 0.12 * S, cabY - 0.14 * S, 0], [-L.halfSpan, cabY - 0.14 * S, -0.26 * S], 0.024 * S, matHousing, { embed: 0.03 * S, radialSeg: 8, parent: frameGroup });

    // Circular tension/load gauge dial on cabinet front (+Z)
    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0, 0.03 * S]], lodSeg(16, 12));
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('gantry_load_gauge_body', gaugeCapGeo, matHousing);
    gaugeBody.position.set(cabX, cabY + 0.07 * S, 0.145 * S);
    frameGroup.add(gaugeBody);
    gaugeCapGeo.dispose();

    const matGauge = makeCanvasDecal('mat_hoist_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.78, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E0483E';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LOAD', w * 0.5, h * 0.76, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('gantry_load_gauge_face', gaugeBody, matGauge, [0.165 * S, 0.165 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: frameGroup });

    const gaugeRimGeo = new THREE.TorusGeometry(0.092 * S, 0.012 * S, 8, lodSeg(18, 12));
    const gaugeRim = makeMesh('gantry_load_gauge_rim', gaugeRimGeo, matGear);
    gaugeRim.position.set(cabX, cabY + 0.07 * S, 0.175 * S);
    frameGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    // Emergency stop & status lamp on cabinet lower front
    const eStopBtn = makeMesh('gantry_estop_button', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.028 * S], [0.032 * S, 0.032 * S], [0.032 * S, 0.048 * S], [0, 0.048 * S]], 10), matBeacon, false);
    eStopBtn.rotation.x = Math.PI * 0.5;
    eStopBtn.position.set(cabX - 0.06 * S, cabY - 0.10 * S, 0.132 * S);
    const toggleKnob = makeMesh('gantry_power_switch', makeRoundedBox(0.05 * S, 0.07 * S, 0.04 * S, 0.008 * S, 1, 2.5), matHook);
    toggleKnob.position.set(cabX + 0.06 * S, cabY - 0.10 * S, 0.145 * S);
    frameGroup.add(eStopBtn, toggleKnob);

    // Armored hydraulic/power conduit running from cabinet to base manifold with flanged ports
    const conduitGeo = makeTaperedTube([
        [cabX, cabY - 0.22 * S, 0.02 * S],
        [cabX, 0.56 * S, 0.02 * S],
        [-L.halfSpan - 0.08 * S, 0.34 * S, 0.02 * S],
        [-L.halfSpan, 0.22 * S, 0.02 * S]
    ], 0.028 * S, 12, 8);
    frameGroup.add(makeMesh('gantry_power_conduit', conduitGeo, matHousing));
    conduitGeo.dispose();

    // Standard Flanged Pipe Ports (port_a on -X manifold, port_b on +X base manifold)
    const flangePortGeo = makeLatheProfile([[0.055 * S, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0.13 * S], [0.055 * S, 0.13 * S]], lodSeg(14, 10));
    const portA = makeMesh('gantry_pipe_port_a', flangePortGeo, matHousing);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-L.halfSpan - L.plinthW * 0.45, 0.10 * S, 0);
    const portB = makeMesh('gantry_pipe_port_b', flangePortGeo, matHousing);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.halfSpan + L.plinthW * 0.45, 0.10 * S, 0);
    frameGroup.add(portA, portB);
    flangePortGeo.dispose();

    // Left-Top Asymmetric Warning Beacon
    const beaconX = L.halfSpan + 0.04 * S;
    const beaconY = L.beamY + L.beamH * 0.5;
    const beaconBase = makeMesh('gantry_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.058 * S, 0.065 * S], [0, 0.065 * S]], 12), matHousing);
    beaconBase.position.set(beaconX, beaconY, 0);
    const beaconDome = markNamedPart(makeMesh('gantry_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(beaconX, beaconY + 0.095 * S, 0);
    const beaconGuard = makeMesh('gantry_beacon_guard', new THREE.TorusGeometry(0.072 * S, 0.01 * S, 6, 14), matHook);
    beaconGuard.rotation.x = Math.PI * 0.5;
    beaconGuard.position.set(beaconX, beaconY + 0.095 * S, 0);
    frameGroup.add(beaconBase, beaconDome, beaconGuard);

    // 4. Optional Structure Knob: Left-Side Industrial Service Ladder & Top Rail
    if (L.hasServiceLadder) {
        const ladX = L.halfSpan + 0.19 * S;
        const ladTopY = L.beamY + 0.06 * S;
        const ladBotY = 0.06 * S;
        for (const sz of [-0.15 * S, 0.15 * S]) {
            makeStrutBetween(`gantry_ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladX, ladBotY, sz], [ladX, ladTopY, sz], 0.018 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: frameGroup });
        }
        const rungCount = 7;
        for (let r = 0; r < rungCount; r++) {
            const ry = 0.24 * S + r * ((ladTopY - 0.36 * S) / (rungCount - 1));
            makeStrutBetween(`gantry_ladder_rung_${r + 1}`, [ladX, ry, -0.15 * S], [ladX, ry, 0.15 * S], 0.013 * S, matHook, { embed: 0.015 * S, radialSeg: 6, parent: frameGroup });
        }
        // Standoff brackets attaching ladder to left A-frame
        makeStrutBetween('gantry_ladder_tie_low', [L.halfSpan, 0.72 * S, 0.15 * S], [ladX, 0.72 * S, 0.15 * S], 0.018 * S, matHousing, { embed: 0.025 * S, radialSeg: 6, parent: frameGroup });
        makeStrutBetween('gantry_ladder_tie_low_b', [L.halfSpan, 0.72 * S, -0.15 * S], [ladX, 0.72 * S, -0.15 * S], 0.018 * S, matHousing, { embed: 0.025 * S, radialSeg: 6, parent: frameGroup });
        makeStrutBetween('gantry_ladder_tie_top', [L.halfSpan, L.beamY - 0.14 * S, 0.15 * S], [ladX, L.beamY - 0.14 * S, 0.15 * S], 0.018 * S, matHousing, { embed: 0.025 * S, radialSeg: 6, parent: frameGroup });
        makeStrutBetween('gantry_ladder_tie_top_b', [L.halfSpan, L.beamY - 0.14 * S, -0.15 * S], [ladX, L.beamY - 0.14 * S, -0.15 * S], 0.018 * S, matHousing, { embed: 0.025 * S, radialSeg: 6, parent: frameGroup });
    }

    // 5. Rolling Hoist Trolley Assembly (Prismatic Slide Along X)
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.trolleyY, 0], {
        role: 'trolley_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-L.trolleyRange, L.trolleyRange] }
    }));

    // Trolley side cheek plates straddling the I-beam lower flange
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.044 * S, 0.014 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cheek = makeMesh(`hoist_trolley_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matHousing);
        cheek.position.set(0, -0.02 * S, sz * (L.beamFlangeW * 0.5 + 0.045 * S));
        trolleyPivot.add(cheek);
    }
    cheekGeo.dispose();

    // 4 Flanged Trolley Rollers riding on the bottom flange of the overhead I-beam
    const rollerGeo = makeLatheProfile([[0, -0.026 * S], [L.rRoller * 1.18, -0.026 * S], [L.rRoller * 1.18, -0.014 * S], [L.rRoller, -0.014 * S], [L.rRoller, 0.026 * S], [0, 0.026 * S]], lodSeg(14, 10));
    rollerGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-0.18 * S, 0.18 * S]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`hoist_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matHook);
            roller.position.set(sx, 0.08 * S, sz * (L.beamFlangeW * 0.36));
            trolleyPivot.add(roller);
        }
        makeStrutBetween(`hoist_roller_axle_${sx > 0 ? 'l' : 'r'}`, [sx, 0.08 * S, -(L.beamFlangeW * 0.5 + 0.06 * S)], [sx, 0.08 * S, L.beamFlangeW * 0.5 + 0.06 * S], 0.018 * S, matHook, { embed: 0.01 * S, radialSeg: 8, parent: trolleyPivot });
    }
    rollerGeo.dispose();

    // Winch Gearbox & Electric Drive Motor on -X side of trolley
    const gearbox = markNamedPart(makeMesh('hoist_gearbox_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.30 * S, 0.022 * S, 2, 2.5)), matFrame));
    gearbox.position.set(-0.26 * S, L.drumLocalY, 0);
    trolleyPivot.add(gearbox);

    const motorGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.118 * S, 0.025 * S], [0.118 * S, 0.24 * S], [0.092 * S, 0.28 * S], [0, 0.28 * S]
    ], lodSeg(16, 12));
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('hoist_drive_motor', motorGeo, matHousing));
    motorMesh.position.set(-0.34 * S, L.drumLocalY, 0);
    trolleyPivot.add(motorMesh);
    motorGeo.dispose();

    // Motor cooling fins & rear junction box
    const motorFinGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.25 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`hoist_motor_fin_${f + 1}`, motorFinGeo, matHousing);
        fin.position.set(-0.46 * S, L.drumLocalY - 0.06 * S + f * 0.04 * S, 0);
        trolleyPivot.add(fin);
    }
    motorFinGeo.dispose();

    const motorCap = makeMesh('hoist_drum_end_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.26 * S, 0.28 * S, 0.018 * S, 2, 2.5)), matFrame);
    motorCap.position.set(0.24 * S, L.drumLocalY, 0);
    trolleyPivot.add(motorCap);

    // Bridge struts connecting trolley cheeks down to winch gearbox & end plate
    makeStrutBetween('hoist_cradle_l_f', [0.22 * S, -0.02 * S, 0.14 * S], [0.22 * S, L.drumLocalY, 0.10 * S], 0.024 * S, matHousing, { embed: 0.025 * S, radialSeg: 8, parent: trolleyPivot });
    makeStrutBetween('hoist_cradle_l_b', [0.22 * S, -0.02 * S, -0.14 * S], [0.22 * S, L.drumLocalY, -0.10 * S], 0.024 * S, matHousing, { embed: 0.025 * S, radialSeg: 8, parent: trolleyPivot });
    makeStrutBetween('hoist_cradle_r_f', [-0.22 * S, -0.02 * S, 0.14 * S], [-0.22 * S, L.drumLocalY, 0.10 * S], 0.024 * S, matHousing, { embed: 0.025 * S, radialSeg: 8, parent: trolleyPivot });
    makeStrutBetween('hoist_cradle_r_b', [-0.22 * S, -0.02 * S, -0.14 * S], [-0.22 * S, L.drumLocalY, -0.10 * S], 0.024 * S, matHousing, { embed: 0.025 * S, radialSeg: 8, parent: trolleyPivot });

    // 6. Continuous Rotary Pivot A: Grooved Winch Drum (`rotor_pivot`, X-axis, radial_x AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', trolleyPivot, [0, L.drumLocalY, 0], {
        role: 'hoist_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumPts = [[0, -0.20 * S], [L.rDrum * 1.18, -0.20 * S], [L.rDrum * 1.18, -0.17 * S]];
    for (let g = 0; g < 6; g++) {
        const yA = -0.16 * S + g * 0.054 * S;
        drumPts.push([L.rDrum * 0.92, yA], [L.rDrum, yA + 0.018 * S], [L.rDrum, yA + 0.036 * S]);
    }
    drumPts.push([L.rDrum * 1.18, 0.17 * S], [L.rDrum * 1.18, 0.20 * S], [0, 0.20 * S]);
    const drumGeo = makeLatheProfile(drumPts, lodSeg(20, 14));
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('hoist_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    // 7. Continuous Rotary Pivot B: Exposed Reduction Spur Gear (`gear_pivot`, Z-axis, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', trolleyPivot, [-0.26 * S, L.drumLocalY, 0.195 * S], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.052 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('hoist_reduction_gear', spurGeo, matGear)));
    spurGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.052 * S, -0.045 * S], [0.052 * S, 0.045 * S], [0, 0.045 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('hoist_gear_hub', gearHubGeo, matHousing));
    gearHubGeo.dispose();

    // 8. Twin Steel Hoist Cables & Lower Pulley Hook Block
    makeStrutBetween('hoist_cable_front', [0, L.drumLocalY, L.rDrum * 0.84], [0, L.sheaveLocalY, L.rSheave * 0.86], L.rCable, matHook, { embed: 0.03 * S, radialSeg: 8, parent: trolleyPivot });
    makeStrutBetween('hoist_cable_rear', [0, L.drumLocalY, -L.rDrum * 0.84], [0, L.sheaveLocalY, -L.rSheave * 0.86], L.rCable, matHook, { embed: 0.03 * S, radialSeg: 8, parent: trolleyPivot });

    const hookBlockGroup = makeGroup('hoist_hook_block_group');
    hookBlockGroup.position.set(0, L.sheaveLocalY, 0);
    trolleyPivot.add(hookBlockGroup);

    // Continuous Rotary Pivot C: Lower Pulley Sheave (`ring_inner_pivot`, X-axis, radial_x AO)
    const sheavePivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', hookBlockGroup, [0, 0, 0], {
        role: 'pulley_sheave',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rSheave * 1.12, -0.042 * S],
        [L.rSheave * 1.12, -0.022 * S],
        [L.rSheave * 0.84, 0],
        [L.rSheave * 1.12, 0.022 * S],
        [L.rSheave * 1.12, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(20, 14));
    sheaveGeo.rotateZ(Math.PI * 0.5);
    sheavePivot.add(markNamedPart(makeMesh('hoist_pulley_sheave', sheaveGeo, matDrum)));
    sheaveGeo.dispose();

    // Sculpted Pulley Block Cheek Plates flanking the sheave on ±X
    const blockCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.30 * S, 0.28 * S, 0.024 * S, 2, 2.45));
    const cheekL = markNamedPart(makeMesh('hoist_block_cheek_l', blockCheekGeo, matFrame));
    cheekL.position.set(0.068 * S, -0.02 * S, 0);
    const cheekR = makeMesh('hoist_block_cheek_r', blockCheekGeo, matFrame);
    cheekR.position.set(-0.068 * S, -0.02 * S, 0);
    hookBlockGroup.add(cheekL, cheekR);
    blockCheekGeo.dispose();

    // Hazard badge decal on outer +X and -X pulley block cheeks
    const matBlockDecal = makeCanvasDecal('mat_hoist_block_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B422';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('5T', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 256, height: 256 });
    mountSurfaceDecal('hoist_block_badge_l', cheekL, matBlockDecal, [0.16 * S, 0.16 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: hookBlockGroup });
    mountSurfaceDecal('hoist_block_badge_r', cheekR, matBlockDecal, [0.16 * S, 0.16 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: hookBlockGroup });

    // Sheave axle pin & bottom crosshead trunnion block
    makeStrutBetween('hoist_sheave_axle', [-0.096 * S, 0, 0], [0.096 * S, 0, 0], 0.026 * S, matHook, { embed: 0.006 * S, radialSeg: 10, parent: hookBlockGroup });
    const crosshead = makeMesh('hoist_hook_crosshead', makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.016 * S, 2, 2.5), matHousing);
    crosshead.position.set(0, -0.15 * S, 0);
    hookBlockGroup.add(crosshead);

    // Forged Swivel Collar & Heavy Crane J-Hook
    const swivelGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, -0.055 * S], [0.026 * S, -0.075 * S], [0, -0.075 * S]], 12);
    const swivel = makeMesh('hoist_hook_swivel', swivelGeo, matHook);
    swivel.position.set(0, -0.17 * S, 0);
    hookBlockGroup.add(swivel);
    swivelGeo.dispose();

    const hookGeo = makeTaperedTube([
        [0, -0.23 * S, 0],
        [0, -0.28 * S, -0.02 * S],
        [0, -0.35 * S, -0.075 * S],
        [0, -0.415 * S, -0.01 * S],
        [0, -0.405 * S, 0.075 * S],
        [0, -0.335 * S, 0.098 * S],
        [0, -0.285 * S, 0.068 * S]
    ], [0.025 * S, 0.028 * S, 0.034 * S, 0.038 * S, 0.030 * S, 0.020 * S, 0.012 * S], 18, 10);
    hookBlockGroup.add(markNamedPart(makeMesh('hoist_forged_hook', hookGeo, matHook)));
    hookGeo.dispose();

    // Spring-loaded safety latch across hook throat
    makeStrutBetween('hoist_hook_latch', [0, -0.26 * S, 0.008 * S], [0, -0.305 * S, 0.074 * S], 0.008 * S, matGear, { embed: 0.008 * S, radialSeg: 6, parent: hookBlockGroup });

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.halfSpan - L.plinthW * 0.45 - 0.13 * S, 0.10 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfSpan + L.plinthW * 0.45 + 0.13 * S, 0.10 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', hookBlockGroup, [0, -0.36 * S, 0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(leftBaseParts, { name: 'col_gantry_base_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rightBaseParts, { name: 'col_gantry_base_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([beamWeb, topFlange, botFlange], { name: 'col_gantry_beam', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearbox, motorMesh, motorCap], { name: 'col_hoist_trolley', type: 'box', parentNode: trolleyPivot, layer: 'mechanism' });
    addAutoCollider(hookBlockGroup, { name: 'col_hook_block', type: 'box', parentNode: hookBlockGroup, layer: 'mechanism' });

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