// Asset: space_gantry_crane | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_gantry_crane',
    name: 'Space Gantry Crane',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'cargo_hoist', 'pipe_ports'],
    sceneTags: ['space', 'gantry', 'crane', 'orbital', 'hangar', 'machinery', 'cargo', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_amber', 'lunar_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.2 },
        hasOperatorPod: { type: 'boolean', group: 'structure', default: true },
        hasFloodlightArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Hangar Gantry', values: { colorway: 'orbital_white', accentColor: '', spanWidth: 3.4, hasOperatorPod: true, hasFloodlightArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bay Hoist', values: { colorway: 'lunar_slate', accentColor: '', spanWidth: 2.6, hasOperatorPod: false, hasFloodlightArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Orbital Span', values: { colorway: 'hazard_amber', accentColor: '', spanWidth: 4.4, hasOperatorPod: true, hasFloodlightArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Docking Ops', values: { colorway: 'orbital_white', accentColor: '#00E5FF', spanWidth: 3.6, hasOperatorPod: true, hasFloodlightArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autonomous Hazard Rig', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', spanWidth: 3.2, hasOperatorPod: false, hasFloodlightArray: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_cargo_container', 'lunar_rover_loader', 'hangar_airlock_door', 'space_fuel_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'lunar_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 2.6, 4.4, 3.4);
    const hasOperatorPod = options.hasOperatorPod !== undefined ? Boolean(options.hasOperatorPod) : true;
    const hasFloodlightArray = options.hasFloodlightArray !== undefined ? Boolean(options.hasFloodlightArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasOperatorPod, hasFloodlightArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', accentTrim: '#2F6FD6', gear: '#D4A24C', rubber: '#22262E', glow: '#00E5FF', stencilBg: '#252B36', stencilFg: '#FF9E2C' },
        hazard_amber: { hull: '#E09B2D', frame: '#323842', accentTrim: '#22262E', gear: '#B8C4D0', rubber: '#1F232A', glow: '#FF9E2C', stencilBg: '#1E222A', stencilFg: '#F4D03F' },
        lunar_slate: { hull: '#647080', frame: '#2E343E', accentTrim: '#C93B4B', gear: '#C8A45D', rubber: '#1E2128', glow: '#FF3B6B', stencilBg: '#222832', stencilFg: '#DCE4EC' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        halfSpan: spanWidth * 0.5 * S,
        bridgeW: (spanWidth + 0.68) * S,
        bogieW: 0.44 * S,
        bogieH: 0.30 * S,
        bogieD: 1.88 * S,
        rWheel: 0.14 * S,
        legSpreadZ: 0.66 * S,
        beamY: 3.10 * S,
        girderH: 0.38 * S,
        girderD: 0.24 * S,
        girderHalfZ: 0.34 * S,
        trolleyW: 0.88 * S,
        trolleyH: 0.36 * S,
        trolleyD: 0.92 * S,
        trolleyY: 3.44 * S,
        trolleyTravel: Math.max(0.45 * S, (spanWidth * 0.5 - 0.72) * S),
        rGear: 0.22 * S,
        rDrum: 0.15 * S,
        rGauge: 0.105 * S,
        hoistRestY: -0.78 * S,
        hoistDropMax: 1.35 * S,
        hasOperatorPod,
        hasFloodlightArray,
        smooth: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_gantry_hull', 'primary_surface', { color: pal.hull, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.46, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_gantry_frame', 'secondary_trim', { color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines' });
    const matAccent = makeMat('mat_gantry_trim', 'secondary_trim', { color: pal.accentTrim, roughness: 0.38, metalness: 0.28, hdrMetalness: 0.52 });
    const matGear = makeMat('mat_gantry_gear', 'metal_hardware', { color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matDrum = makeMat('mat_gantry_drum', 'metal_hardware', { color: '#B8C4D0', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matGrapple = makeMat('mat_gantry_grapple', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y' });
    const matRubber = makeMat('mat_gantry_rubber', 'stone_mineral', { color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_gantry_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_gantry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFloodLens = makeMat('mat_gantry_flood', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gantry_hull) matByName.mat_gantry_hull.color.set(p.hull);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.frame);
        if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.accentTrim);
        if (matByName.mat_gantry_gear) matByName.mat_gantry_gear.color.set(p.gear);
        if (matByName.mat_gantry_grapple) matByName.mat_gantry_grapple.color.set(p.frame);
        if (matByName.mat_gantry_glow) {
            matByName.mat_gantry_glow.color.set(g);
            setDayEmissive(matByName.mat_gantry_glow, g, 0.35);
            setNightEmissive(matByName.mat_gantry_glow, g, 1.65);
        }
    });

    const matGirderDecal = makeCanvasDecal('mat_gantry_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stencilBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stencilFg;
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 20, h);
            ctx2d.lineTo(i * 44 + 44, h * 0.72);
            ctx2d.lineTo(i * 44 + 24, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL GANTRY // BAY-04', w * 0.5, h * 0.38, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_gantry_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LOAD kN', w * 0.5, h * 0.78, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });

    const leftLegGroup = makeGroup('gantry_leg_group_l');
    const rightLegGroup = makeGroup('gantry_leg_group_r');
    const bridgeGroup = makeGroup('gantry_bridge_group');
    animGroup.add(leftLegGroup, rightLegGroup, bridgeGroup);

    const bogieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bogieW, L.bogieH, L.bogieD, 0.04 * S, 2, L.smooth));
    const bumperGeo = makeRoundedBox(L.bogieW * 0.90, L.bogieH * 0.56, 0.12 * S, 0.025 * S, 2, 2.5);
    const wheelRimGeo = makeLatheProfile([[0, -0.07 * S], [L.rWheel, -0.07 * S], [L.rWheel, 0.07 * S], [0, 0.07 * S]], 14);
    wheelRimGeo.rotateZ(Math.PI * 0.5);
    const wheelHubGeo = makeLatheProfile([[0, -0.085 * S], [L.rWheel * 0.52, -0.085 * S], [L.rWheel * 0.52, 0.085 * S], [0, 0.085 * S]], 10);
    wheelHubGeo.rotateZ(Math.PI * 0.5);
    const flangeGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.11 * S, 0.04 * S], [0.11 * S, 0.16 * S], [0, 0.16 * S]], 14);
    const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.98 * S, 0.045 * S, 2, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? leftLegGroup : rightLegGroup;
        const bx = sgn * L.halfSpan;

        const bogie = markNamedPart(makeMesh(`gantry_bogie_${tag}`, bogieGeo, matFrame));
        bogie.position.set(bx, L.rWheel + L.bogieH * 0.48, 0);
        host.add(bogie);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const bumper = makeMesh(`gantry_bumper_${tag}_${zTag}`, bumperGeo, matRubber);
            bumper.position.set(bx, L.rWheel + L.bogieH * 0.36, sz * (L.bogieD * 0.5 + 0.04 * S));
            host.add(bumper);

            const wheel = makeMesh(`gantry_wheel_${tag}_${zTag}`, wheelRimGeo, matRubber);
            wheel.position.set(bx, L.rWheel, sz * (L.bogieD * 0.34));
            const hub = makeMesh(`gantry_wheel_hub_${tag}_${zTag}`, wheelHubGeo, matDrum);
            hub.position.set(bx, L.rWheel, sz * (L.bogieD * 0.34));
            host.add(wheel, hub);

            makeStrutBetween(
                `gantry_aframe_leg_${tag}_${zTag}`,
                [bx, L.rWheel + L.bogieH * 0.78, sz * L.legSpreadZ],
                [bx, L.beamY - 0.10 * S, sz * (L.girderHalfZ * 0.95)],
                [0.11 * S, 0.095 * S],
                matHull,
                { embed: 0.04 * S, radialSeg: 10, parent: host }
            );
        }

        makeStrutBetween(
            `gantry_leg_tie_low_${tag}`,
            [bx, L.beamY * 0.40, -L.legSpreadZ * 0.74],
            [bx, L.beamY * 0.40, L.legSpreadZ * 0.74],
            0.055 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: host }
        );
        makeStrutBetween(
            `gantry_leg_tie_mid_${tag}`,
            [bx, L.beamY * 0.70, -L.legSpreadZ * 0.52],
            [bx, L.beamY * 0.70, L.legSpreadZ * 0.52],
            0.05 * S, matAccent, { embed: 0.03 * S, radialSeg: 8, parent: host }
        );

        const shoulder = markNamedPart(makeMesh(`gantry_shoulder_${tag}`, shoulderGeo, matHull));
        shoulder.position.set(bx, L.beamY, 0);
        host.add(shoulder);

        const port = makeMesh(`gantry_pipe_port_${tag}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(bx + sgn * (L.bogieW * 0.48), L.rWheel + L.bogieH * 0.52, -0.18 * S);
        host.add(port);
    }
    bogieGeo.dispose(); bumperGeo.dispose(); wheelRimGeo.dispose(); wheelHubGeo.dispose(); flangeGeo.dispose(); shoulderGeo.dispose();

    const powerBox = makeMesh('gantry_rear_power_box', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.62 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matFrame);
    powerBox.position.set(-L.halfSpan, L.rWheel + L.bogieH + 0.34 * S, -L.legSpreadZ * 0.52);
    rightLegGroup.add(powerBox);
    makeStrutBetween('gantry_power_conduit', [-L.halfSpan, L.rWheel + L.bogieH + 0.60 * S, -L.legSpreadZ * 0.52], [-L.halfSpan, L.beamY - 0.14 * S, -L.girderHalfZ], 0.036 * S, matRubber, { embed: 0.03 * S, radialSeg: 8, parent: rightLegGroup });

    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.girderH, L.girderD, 0.035 * S, 2, L.smooth));
    const recessGeoF = makeRecessedPanel(L.bridgeW * 0.52, L.girderH * 0.62, 0.05 * S, 0.035 * S, 0.025 * S, 0.01 * S, { face: '+z' });
    const recessGeoB = makeRecessedPanel(L.bridgeW * 0.52, L.girderH * 0.62, 0.05 * S, 0.035 * S, 0.025 * S, 0.01 * S, { face: '-z' });

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const girder = markNamedPart(makeMesh(`gantry_bridge_girder_${zTag}`, girderGeo, matHull));
        girder.position.set(0, L.beamY, sz * L.girderHalfZ);
        bridgeGroup.add(girder);

        const recessPanel = makeMesh(`gantry_girder_recess_${zTag}`, sz > 0 ? recessGeoF : recessGeoB, matAccent);
        recessPanel.position.set(0, L.beamY, sz * (L.girderHalfZ + L.girderD * 0.5 + 0.015 * S));
        bridgeGroup.add(recessPanel);

        mountSurfaceDecal(`gantry_girder_decal_${zTag}`, girder, matGirderDecal, [1.18 * S, 0.24 * S], {
            face: sz > 0 ? '+z' : '-z', offsetUV: [0, 0], surfaceOffset: 0.048 * S, parent: bridgeGroup
        });
    }
    girderGeo.dispose(); recessGeoF.dispose(); recessGeoB.dispose();

    const slatGeo = makeRoundedBox(L.bridgeW * 0.88, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const slat = makeMesh(`gantry_catwalk_slat_${sz > 0 ? 'f' : 'b'}`, slatGeo, matFrame);
        slat.position.set(0, L.beamY + L.girderH * 0.5 + 0.014 * S, sz * (L.girderHalfZ + L.girderD * 0.5 + 0.08 * S));
        bridgeGroup.add(slat);
    }
    slatGeo.dispose();

    const railY = L.beamY + L.girderH * 0.5 + 0.30 * S;
    const railZ = -(L.girderHalfZ + L.girderD * 0.5 + 0.12 * S);
    makeStrutBetween('gantry_top_handrail_bar', [-L.halfSpan * 0.92, railY, railZ], [L.halfSpan * 0.92, railY, railZ], 0.018 * S, matAccent, { embed: 0.02 * S, radialSeg: 8, parent: bridgeGroup });
    for (let i = -2; i <= 2; i++) {
        const px = i * (L.halfSpan * 0.44);
        makeStrutBetween(`gantry_rail_post_${i + 3}`, [px, L.beamY + L.girderH * 0.5, railZ], [px, railY, railZ], 0.016 * S, matFrame, { embed: 0.02 * S, radialSeg: 6, parent: bridgeGroup });
    }

    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.trolleyY, 0], {
        role: 'gantry_trolley', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [-L.trolleyTravel, L.trolleyTravel] }, defaultOpenRatio: 0.5
    }));
    const trolleyBody = markNamedPart(makeMesh('gantry_trolley_body', bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW, L.trolleyH, L.trolleyD, 0.04 * S, 2, L.smooth)), matFrame));
    trolleyPivot.add(trolleyBody);

    const motorCowling = makeMesh('gantry_trolley_motor', bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW * 0.62, 0.24 * S, 0.42 * S, 0.035 * S, 2, L.smooth)), matHull);
    motorCowling.position.set(0, L.trolleyH * 0.5 + 0.10 * S, -0.10 * S);
    trolleyPivot.add(motorCowling);

    const rollerGeo = makeLatheProfile([[0, -0.05 * S], [0.08 * S, -0.05 * S], [0.08 * S, 0.05 * S], [0, 0.05 * S]], 10);
    rollerGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`gantry_trolley_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matDrum);
            roller.position.set(sx * (L.trolleyW * 0.38), -L.trolleyH * 0.44, sz * L.girderHalfZ);
            trolleyPivot.add(roller);
        }
    }
    rollerGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.05 * S], [0, 0.05 * S]], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('gantry_load_gauge_housing', gaugeHousingGeo, matGear);
    gaugeHousing.position.set(-0.26 * S, 0.04 * S, L.trolleyD * 0.5 - 0.01 * S);
    trolleyPivot.add(gaugeHousing);
    gaugeHousingGeo.dispose();
    mountSurfaceDecal('gantry_load_gauge_face', gaugeHousing, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: trolleyPivot
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', trolleyPivot, [0.18 * S, 0.06 * S, L.trolleyD * 0.5 + 0.05 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gantry_winch_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.06 * S], [0.08 * S, -0.06 * S], [0.08 * S, 0.06 * S], [0, 0.06 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gantry_winch_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', trolleyPivot, [0, -0.04 * S, 0], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.28 * S], [L.rDrum * 1.25, -0.28 * S], [L.rDrum * 1.25, -0.23 * S], [L.rDrum, -0.23 * S],
        [L.rDrum, 0.23 * S], [L.rDrum * 1.25, 0.23 * S], [L.rDrum * 1.25, 0.28 * S], [0, 0.28 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gantry_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const hoistPivot = markNamedPart(mountPivotAtLocal('hoist_pivot', trolleyPivot, [0, L.hoistRestY, 0], {
        role: 'hoist_carriage', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-L.hoistDropMax, 0] }, defaultOpenRatio: 0
    }));
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gantry_hoist_cable_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.16 * S, 0.06 * S, 0],
            [sx * 0.16 * S, -L.hoistRestY - 0.02 * S, 0],
            0.018 * S, matDrum, { embed: 0.03 * S, radialSeg: 8, parent: hoistPivot }
        );
    }
    const spreaderBlock = markNamedPart(makeMesh('gantry_hoist_block', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.20 * S, 0.32 * S, 0.03 * S, 2, 2.5)), matHull));
    hoistPivot.add(spreaderBlock);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', hoistPivot, [0, -0.18 * S, 0], {
        role: 'grapple_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const grappleHubGeo = makeLatheProfile([[0, -0.12 * S], [0.22 * S, -0.12 * S], [0.26 * S, -0.02 * S], [0.20 * S, 0.10 * S], [0, 0.10 * S]], 14);
    turretYawPivot.add(markNamedPart(makeMesh('gantry_grapple_hub', grappleHubGeo, matGrapple)));
    grappleHubGeo.dispose();

    const magRingGeo = new THREE.TorusGeometry(0.16 * S, 0.022 * S, 8, 18);
    magRingGeo.rotateX(Math.PI * 0.5);
    const magRing = makeMesh('gantry_mag_lock_ring', magRingGeo, matGlow, false);
    magRing.position.set(0, -0.125 * S, 0);
    turretYawPivot.add(magRing);
    magRingGeo.dispose();

    const clawUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.09 * S, 0.018 * S, 1, 2.5));
    const clawTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.18 * S, 0.08 * S, 0.015 * S, 1, 2.5));
    for (let c = 0; c < 3; c++) {
        const ang = (c * Math.PI * 2) / 3;
        const armGrp = makeGroup(`gantry_claw_arm_${c + 1}`);
        armGrp.rotation.y = ang;
        const upper = makeMesh(`gantry_claw_upper_${c + 1}`, clawUpperGeo, matHull);
        upper.position.set(0, -0.12 * S, 0.25 * S);
        upper.rotation.x = -0.35;
        const tip = makeMesh(`gantry_claw_tip_${c + 1}`, clawTipGeo, matAccent);
        tip.position.set(0, -0.31 * S, 0.26 * S);
        tip.rotation.x = 0.42;
        armGrp.add(upper, tip);
        turretYawPivot.add(armGrp);
    }
    clawUpperGeo.dispose(); clawTipGeo.dispose();

    if (L.hasOperatorPod) {
        const podX = L.halfSpan + 0.56 * S;
        const podY = L.beamY - 0.52 * S;
        const podZ = 0.34 * S;
        const podGroup = makeGroup('gantry_operator_pod_group');
        leftLegGroup.add(podGroup);

        const podHull = markNamedPart(makeMesh('gantry_operator_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.88 * S, 0.82 * S, 0.06 * S, 2, L.smooth)), matHull));
        podHull.position.set(podX, podY, podZ);
        podGroup.add(podHull);

        const podGlass = makeMesh('gantry_pod_canopy', makeRoundedBox(0.64 * S, 0.44 * S, 0.18 * S, 0.04 * S, 2, 2.4), matGlass, false);
        podGlass.position.set(podX, podY + 0.10 * S, podZ + 0.38 * S);
        podGroup.add(podGlass);

        const consoleDesk = makeMesh('gantry_pod_console', makeRoundedBox(0.52 * S, 0.20 * S, 0.22 * S, 0.02 * S, 1, 2.4), matFrame);
        consoleDesk.position.set(podX, podY - 0.14 * S, podZ + 0.22 * S);
        podGroup.add(consoleDesk);

        const matHud = makeCanvasDecal('mat_gantry_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B131E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('GANTRY TELEMETRY', 24, 54, w - 48);
            ctx2d.fillRect(24, 78, w * 0.62, 16);
            ctx2d.fillRect(24, 108, w * 0.44, 16);
        }, { width: 256, height: 144, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.45 });
        mountSurfaceDecal('gantry_pod_hud_screen', consoleDesk, matHud, [0.42 * S, 0.15 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: podGroup });

        makeStrutBetween('gantry_pod_brace_top', [L.halfSpan, L.beamY - 0.16 * S, podZ * 0.65], [podX - 0.22 * S, podY + 0.24 * S, podZ], 0.048 * S, matFrame, { embed: 0.04 * S, radialSeg: 8, parent: podGroup });
        makeStrutBetween('gantry_pod_brace_bot', [L.halfSpan, podY - 0.48 * S, podZ * 0.72], [podX - 0.18 * S, podY - 0.34 * S, podZ], 0.052 * S, matFrame, { embed: 0.04 * S, radialSeg: 8, parent: podGroup });

        makeStrutBetween('gantry_pod_antenna', [podX + 0.20 * S, podY + 0.42 * S, podZ - 0.18 * S], [podX + 0.20 * S, podY + 1.02 * S, podZ - 0.18 * S], [0.022 * S, 0.012 * S], matDrum, { embed: 0.03 * S, radialSeg: 8, parent: podGroup });
        const dishGeo = makeLatheProfile([[0, 0], [0.14 * S, 0.06 * S], [0.14 * S, 0.08 * S], [0, 0.03 * S]], 14);
        const dish = makeMesh('gantry_comms_dish', dishGeo, matAccent);
        dish.position.set(podX - 0.14 * S, podY + 0.50 * S, podZ - 0.16 * S);
        dish.rotation.x = 0.52;
        podGroup.add(dish);
        dishGeo.dispose();

        const ladX = L.halfSpan + 0.25 * S;
        const ladZ = 0.42 * S;
        for (const dz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`gantry_ladder_rail_${dz > 0 ? 'f' : 'b'}`, [ladX, L.rWheel + L.bogieH, ladZ + dz], [ladX, podY - 0.24 * S, ladZ + dz], 0.016 * S, matFrame, { embed: 0.02 * S, radialSeg: 6, parent: podGroup });
        }
        for (let r = 0; r < 5; r++) {
            const ry = L.rWheel + L.bogieH + 0.28 * S + r * 0.34 * S;
            makeStrutBetween(`gantry_ladder_rung_${r + 1}`, [ladX, ry, ladZ - 0.14 * S], [ladX, ry, ladZ + 0.14 * S], 0.012 * S, matDrum, { embed: 0.015 * S, radialSeg: 6, parent: podGroup });
        }
    }

    if (L.hasFloodlightArray) {
        const lightBodyGeo = makeRoundedBox(0.24 * S, 0.13 * S, 0.14 * S, 0.022 * S, 1, 2.5);
        const lightLensGeo = makeRoundedBox(0.18 * S, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lx = sx * (L.halfSpan * 0.56);
                const ly = L.beamY + L.girderH * 0.5 + 0.09 * S;
                const lz = sz * (L.girderHalfZ + 0.06 * S);
                const housing = makeMesh(`gantry_flood_housing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lightBodyGeo, matFrame);
                housing.position.set(lx, ly, lz);
                housing.rotation.x = sz * 0.26;
                const lens = makeMesh(`gantry_flood_lens_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lightLensGeo, matFloodLens, false);
                lens.position.set(lx, ly - 0.015 * S, lz + sz * 0.068 * S);
                lens.rotation.x = sz * 0.26;
                bridgeGroup.add(housing, lens);
            }
        }
        lightBodyGeo.dispose(); lightLensGeo.dispose();

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.045 * S], [0.055 * S, 0.065 * S], [0, 0.065 * S]], 10);
        const beaconDomeGeo = new THREE.SphereGeometry(0.062 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const bBase = makeMesh(`gantry_beacon_base_${sx > 0 ? 'l' : 'r'}`, beaconBaseGeo, matFrame);
            bBase.position.set(sx * L.halfSpan, L.beamY + 0.22 * S, 0.28 * S);
            const bDome = makeMesh(`gantry_beacon_dome_${sx > 0 ? 'l' : 'r'}`, beaconDomeGeo, matGlow, false);
            bDome.position.set(sx * L.halfSpan, L.beamY + 0.30 * S, 0.28 * S);
            bridgeGroup.add(bBase, bDome);
        }
        beaconBaseGeo.dispose(); beaconDomeGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.halfSpan - L.bogieW * 0.48 - 0.16 * S, L.rWheel + L.bogieH * 0.52, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfSpan + L.bogieW * 0.48 + 0.16 * S, L.rWheel + L.bogieH * 0.52, -0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', turretYawPivot, [0, -0.38 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(leftLegGroup, { name: 'col_gantry_leg_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rightLegGroup, { name: 'col_gantry_leg_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bridgeGroup, trolleyPivot], { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_gantry_grapple', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}