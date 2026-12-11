// Asset: factory_silo | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
export const meta = {
    id: 'factory_silo',
    name: 'Industrial Factory Silo',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_storage', 'night_beacon'],
    sceneTags: ['silo', 'factory', 'industrial', 'machinery', 'storage', 'tank', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'factory_brass', 'cobalt_refinery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.4 },
        hasSidePipeAndLadder: { type: 'boolean', group: 'structure', default: true },
        hasRoofTurbine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Steel Silo', values: { colorway: 'hazard_steel', accentColor: '', siloHeight: 4.8, hasSidePipeAndLadder: true, hasRoofTurbine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Brass Hopper', values: { colorway: 'factory_brass', accentColor: '', siloHeight: 3.8, hasSidePipeAndLadder: false, hasRoofTurbine: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Refinery Tower', values: { colorway: 'cobalt_refinery', accentColor: '', siloHeight: 6.0, hasSidePipeAndLadder: true, hasRoofTurbine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Silo', values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', siloHeight: 5.2, hasSidePipeAndLadder: true, hasRoofTurbine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sealed Pressure Silo', values: { colorway: 'factory_brass', accentColor: '#00E5FF', siloHeight: 4.4, hasSidePipeAndLadder: true, hasRoofTurbine: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_steam_turbine_gear', 'industrial_conveyor_belt', 'factory_smokestack_boiler', 'warehouse_cargo_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCogPoints, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'factory_brass', 'cobalt_refinery'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloHeight = clamp(options.siloHeight, 3.8, 6.0, 4.8);
    const hasSidePipeAndLadder = options.hasSidePipeAndLadder !== undefined ? Boolean(options.hasSidePipeAndLadder) : true;
    const hasRoofTurbine = options.hasRoofTurbine !== undefined ? Boolean(options.hasRoofTurbine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, siloHeight, hasSidePipeAndLadder, hasRoofTurbine, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_steel: { tank: '#B8C4D0', frame: '#3A414A', hazard: '#E09A2B', hardware: '#D4A24C', concrete: '#5A616C', glow: '#FF9E2C' },
        factory_brass: { tank: '#9A8B7A', frame: '#3B342E', hazard: '#C94A38', hardware: '#D4A24C', concrete: '#524E4A', glow: '#FFBE42' },
        cobalt_refinery: { tank: '#DCE4EC', frame: '#2E4360', hazard: '#2F6FD6', hardware: '#B8C4D0', concrete: '#4C5460', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drumH = (siloHeight - 1.95) * S;
    const plinthH = 0.28 * S;
    const hopperBotY = plinthH + 0.56 * S;
    const drumBotY = hopperBotY + 0.72 * S;
    const drumTopY = drumBotY + drumH;
    const domeH = 0.58 * S;
    const domeTopY = drumTopY + domeH;

    const L = strictLayout({
        S,
        plinthW: 3.10 * S,
        plinthH,
        plinthD: 3.10 * S,
        rTank: 1.08 * S,
        rHopper: 0.34 * S,
        hopperBotY,
        drumBotY,
        drumH,
        drumTopY,
        domeH,
        domeTopY,
        rGear: 0.24 * S,
        rTurbine: 0.42 * S,
        rRail: 0.96 * S,
        portY: plinthH + 0.58 * S,
        portX: 1.24 * S,
        roofMountY: hasRoofTurbine ? domeTopY + 0.56 * S : domeTopY + 0.24 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matTank = makeMat('mat_silo_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.66, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_silo_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.50, metalness: 0.44, hdrMetalness: 0.76
    });
    const matHazard = makeMat('mat_silo_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14
    });
    const matHardware = makeMat('mat_silo_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGearRadialZ = makeMat('mat_silo_gear_z', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matTurbineRadialY = makeMat('mat_silo_turbine_y', 'metal_hardware', {
        color: pal.tank, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_silo_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
        if (matByName.mat_silo_tank) matByName.mat_silo_tank.color.set(p.tank);
        if (matByName.mat_silo_frame) matByName.mat_silo_frame.color.set(p.frame);
        if (matByName.mat_silo_hazard) matByName.mat_silo_hazard.color.set(p.hazard);
        if (matByName.mat_silo_hardware) matByName.mat_silo_hardware.color.set(p.hardware);
        if (matByName.mat_silo_gear_z) matByName.mat_silo_gear_z.color.set(p.hardware);
        if (matByName.mat_silo_turbine_y) matByName.mat_silo_turbine_y.color.set(p.tank);
        if (matByName.mat_silo_beacon) {
            matByName.mat_silo_beacon.color.set(g);
            setDayEmissive(matByName.mat_silo_beacon, g, 0.26);
            setNightEmissive(matByName.mat_silo_beacon, g, 1.60);
        }
    });

    // 1. Concrete Foundation Plinth & Corner Anchor Pads
    const plinth = markNamedPart(makeMesh('silo_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, L.smoothness), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('silo_plinth_collar', makeLatheProfile([
        [0, 0], [L.rTank + 0.24 * S, 0], [L.rTank + 0.24 * S, 0.08 * S], [L.rTank + 0.16 * S, 0.12 * S], [0, 0.12 * S]
    ], 16), matConcrete);
    plinthCap.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(plinthCap);

    // 2. Main Sculpted Silo Tank (Conical Hopper + Ribbed Cylindrical Drum + Domed Crown)
    const tankProfile = [
        [0, L.hopperBotY],
        [L.rHopper, L.hopperBotY],
        [L.rHopper + 0.04 * S, L.hopperBotY + 0.08 * S],
        [L.rTank, L.drumBotY],
        [L.rTank, L.drumBotY + L.drumH * 0.32],
        [L.rTank + 0.022 * S, L.drumBotY + L.drumH * 0.34],
        [L.rTank, L.drumBotY + L.drumH * 0.36],
        [L.rTank, L.drumBotY + L.drumH * 0.66],
        [L.rTank + 0.022 * S, L.drumBotY + L.drumH * 0.68],
        [L.rTank, L.drumBotY + L.drumH * 0.70],
        [L.rTank, L.drumTopY],
        [L.rTank * 0.94, L.drumTopY + L.domeH * 0.28],
        [L.rTank * 0.74, L.drumTopY + L.domeH * 0.66],
        [L.rTank * 0.44, L.domeTopY - 0.03 * S],
        [0, L.domeTopY]
    ];
    const tankMesh = markNamedPart(makeMesh('silo_main_tank', makeLatheProfile(tankProfile, 24, null, 34), matTank));
    animGroup.add(tankMesh);

    // 3. Structural Steel Support Legs, Footpads & Cross Bracing
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.09 * S, 0.32 * S, 0.02 * S, 1, 2.5));
    const legRingR = L.rTank + 0.06 * S;
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    const legTopY = L.drumBotY + 0.38 * S;
    const legPositions = [];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const lx = Math.cos(ang) * legRingR;
        const lz = Math.sin(ang) * legRingR;
        legPositions.push([lx, lz]);
        const pad = makeMesh(`silo_leg_pad_${i + 1}`, footPadGeo, matFrame);
        pad.position.set(lx, L.plinthH + 0.035 * S, lz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        makeStrutBetween(`silo_support_leg_${i + 1}`, [lx, L.plinthH + 0.04 * S, lz], [Math.cos(ang) * (L.rTank - 0.04 * S), legTopY, Math.sin(ang) * (L.rTank - 0.04 * S)], [0.105 * S, 0.092 * S], matFrame, { parent: animGroup, embed: 0.03 * S, radialSeg: 10 });
        makeStrutBetween(`silo_leg_gusset_${i + 1}`, [lx, L.plinthH + 0.42 * S, lz], [Math.cos(ang) * (L.rHopper + 0.14 * S), L.hopperBotY + 0.24 * S, Math.sin(ang) * (L.rHopper + 0.14 * S)], 0.048 * S, matFrame, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
    }
    footPadGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = legPositions[i];
        const b = legPositions[(i + 1) % 4];
        makeStrutBetween(`silo_skirt_tie_${i + 1}`, [a[0], L.plinthH + 0.48 * S, a[1]], [b[0], L.plinthH + 0.48 * S, b[1]], 0.038 * S, matFrame, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 });
    }

    // 4. Reinforcing Girdle Hoops
    const hoopGeo = new THREE.TorusGeometry(L.rTank + 0.032 * S, 0.038 * S, 8, 28);
    hoopGeo.rotateX(Math.PI * 0.5);
    const hoopFracs = [0.06, 0.50, 0.94];
    for (let h = 0; h < hoopFracs.length; h++) {
        const hoop = makeMesh(`silo_hoop_band_${h + 1}`, hoopGeo, h === 1 ? matHazard : matFrame);
        hoop.position.set(0, L.drumBotY + L.drumH * hoopFracs[h], 0);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    // 5. Lower Discharge Manifold, Pipe Flanges & Always-Active Rotary Valve Gear
    const dischargeBody = markNamedPart(makeMesh('silo_discharge_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.54 * S, 0.72 * S, 0.04 * S, 2, 2.5)), matFrame));
    dischargeBody.position.set(0, L.plinthH + 0.34 * S, 0);
    animGroup.add(dischargeBody);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.125 * S, 0.05 * S], [0.125 * S, 0.86 * S], [0.18 * S, 0.86 * S], [0.18 * S, 0.92 * S], [0, 0.92 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const pipe = markNamedPart(makeMesh(`silo_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        pipe.rotation.z = -sgn * Math.PI * 0.5;
        pipe.position.set(sgn * 0.32 * S, L.portY, 0);
        animGroup.add(pipe);
    }
    flangeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.14 * S, L.portY, 0.44 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.45), 0.08 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('silo_discharge_gear', cogGeo, matGearRadialZ)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.07 * S], [0.08 * S, -0.07 * S], [0.08 * S, 0.07 * S], [0, 0.07 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('silo_gear_hub', hubGeo, matFrame));
    hubGeo.dispose();

    // 6. Front Control Cabinet with Circular Pressure Gauge
    const cabinet = markNamedPart(makeMesh('silo_control_cabinet', makeRecessedPanel(0.46 * S, 0.58 * S, 0.24 * S, 0.05 * S, 0.08 * S, 0.018 * S), matFrame));
    cabinet.position.set(0.42 * S, L.plinthH + 0.56 * S, 0.72 * S);
    animGroup.add(cabinet);
    makeStrutBetween('silo_cabinet_post', [0.42 * S, L.plinthH, 0.72 * S], [0.42 * S, L.plinthH + 0.32 * S, 0.72 * S], 0.055 * S, matFrame, { parent: animGroup, embed: 0.03 * S });

    const matGauge = makeCanvasDecal('mat_silo_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.35, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('silo_gauge_dial', cabinet, matGauge, [0.22 * S, 0.22 * S], { face: '+z', shape: 'circle', insideRecess: true, offsetUV: [0, 0.08 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    const gaugeBezelGeo = new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 16);
    const gaugeBezel = makeMesh('silo_gauge_bezel', gaugeBezelGeo, matHardware);
    gaugeBezel.position.set(0.42 * S, L.plinthH + 0.64 * S, 0.80 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    // 7. Front Level Sight-Glass & 512px Industrial Stencil Decal
    const sightFrame = makeMesh('silo_sight_frame', makeRecessedPanel(0.20 * S, L.drumH * 0.52, 0.14 * S, 0.035 * S, 0.06 * S, 0.012 * S), matFrame);
    sightFrame.position.set(0.48 * S, L.drumBotY + L.drumH * 0.50, L.rTank * 0.90);
    sightFrame.rotation.y = 0.44;
    const sightTube = makeMesh('silo_sight_level_glow', makeRoundedBox(0.08 * S, L.drumH * 0.44, 0.05 * S, 0.02 * S, 1, 2.6), matGlow, false);
    sightTube.position.set(0.50 * S, L.drumBotY + L.drumH * 0.50, L.rTank * 0.94);
    sightTube.rotation.y = 0.44;
    animGroup.add(sightFrame, sightTube);

    const matStencil = makeCanvasDecal('mat_silo_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#222730';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 64); ctx2d.lineTo(sx + 28, h - 64);
            ctx2d.lineTo(sx + 56, h - 16); ctx2d.lineTo(sx + 28, h - 16);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SILO 04', w * 0.5, 118, w - 64);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PRESSURIZED HOPPER', w * 0.5, 168, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('silo_front_stencil', tankMesh, matStencil, [0.92 * S, 0.46 * S], {
        face: '+z', offsetUV: [-0.08 * S, 0.45 * S], surfaceOffset: 0.010 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Rear Inspection Hatch (Back-3/4 Polish)
    const backHatch = markNamedPart(makeMesh('silo_rear_hatch', makeRecessedPanel(0.58 * S, 0.72 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.016 * S), matFrame));
    backHatch.position.set(0, L.drumBotY + L.drumH * 0.28, -(L.rTank + 0.02 * S));
    backHatch.rotation.y = Math.PI;
    animGroup.add(backHatch);

    // 9. Top Maintenance Catwalk Ring, Guardrails & Aviation Warning Beacon
    const catwalkGeo = new THREE.TorusGeometry(L.rRail, 0.09 * S, 8, 24);
    catwalkGeo.rotateX(Math.PI * 0.5);
    const catwalk = markNamedPart(makeMesh('silo_roof_catwalk', catwalkGeo, matFrame));
    catwalk.position.set(0, L.drumTopY + 0.14 * S, 0);
    animGroup.add(catwalk);
    catwalkGeo.dispose();

    const railGeo = new THREE.TorusGeometry(L.rRail + 0.02 * S, 0.024 * S, 6, 24);
    railGeo.rotateX(Math.PI * 0.5);
    const topRail = makeMesh('silo_roof_rail_top', railGeo, matHazard);
    topRail.position.set(0, L.drumTopY + 0.58 * S, 0);
    const midRail = makeMesh('silo_roof_rail_mid', railGeo, matFrame);
    midRail.position.set(0, L.drumTopY + 0.36 * S, 0);
    animGroup.add(topRail, midRail);
    railGeo.dispose();

    const postCount = 8;
    for (let p = 0; p < postCount; p++) {
        const a = (p / postCount) * Math.PI * 2;
        const px = Math.cos(a) * (L.rRail + 0.02 * S);
        const pz = Math.sin(a) * (L.rRail + 0.02 * S);
        makeStrutBetween(`silo_rail_post_${p + 1}`, [px, L.drumTopY + 0.10 * S, pz], [px, L.drumTopY + 0.60 * S, pz], 0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    const beaconX = 0.66 * S;
    const beaconZ = 0.66 * S;
    makeStrutBetween('silo_beacon_mast', [beaconX, L.drumTopY + 0.14 * S, beaconZ], [beaconX, L.drumTopY + 0.92 * S, beaconZ], 0.032 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    const beaconBulb = makeMesh('silo_aviation_beacon', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(beaconX, L.drumTopY + 0.98 * S, beaconZ);
    animGroup.add(beaconBulb);

    // 10. Roof Exhaust Turbine (Rotary Pivot) OR Sealed Pressure Hatch
    if (hasRoofTurbine) {
        const neckMesh = makeMesh('silo_turbine_neck', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.34 * S, 0.18 * S], [0.28 * S, 0.22 * S], [0, 0.22 * S]
        ], 14), matFrame);
        neckMesh.position.set(0, L.domeTopY - 0.05 * S, 0);
        animGroup.add(neckMesh);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.domeTopY + 0.26 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const turbCap = makeMesh('silo_turbine_cap', makeLatheProfile([
            [0, -0.10 * S], [L.rTurbine, -0.10 * S], [L.rTurbine * 1.04, 0.02 * S], [L.rTurbine * 0.72, 0.16 * S], [0, 0.20 * S]
        ], 16), matTurbineRadialY);
        rotorPivot.add(turbCap);

        const vaneGeo = makeRoundedBox(0.045 * S, 0.24 * S, 0.14 * S, 0.01 * S, 1, 2.5);
        for (let v = 0; v < 6; v++) {
            const va = (v / 6) * Math.PI * 2;
            const vane = makeMesh(`silo_turbine_vane_${v + 1}`, vaneGeo, matHardware);
            vane.position.set(Math.cos(va) * (L.rTurbine * 0.84), 0.01 * S, Math.sin(va) * (L.rTurbine * 0.84));
            vane.rotation.set(0, -va + 0.38, 0);
            rotorPivot.add(vane);
        }
        vaneGeo.dispose();
    } else {
        const hatchCap = markNamedPart(makeMesh('silo_roof_hatch', makeLatheProfile([
            [0, 0], [0.46 * S, 0], [0.46 * S, 0.10 * S], [0.38 * S, 0.16 * S], [0, 0.18 * S]
        ], 16), matFrame));
        hatchCap.position.set(0, L.domeTopY - 0.04 * S, 0);
        animGroup.add(hatchCap);
    }

    // 11. Asymmetric Side Pneumatic Fill Pipe & Caged Maintenance Ladder
    if (hasSidePipeAndLadder) {
        const pipePts = [
            [L.rTank + 0.30 * S, L.plinthH + 0.04 * S, -0.22 * S],
            [L.rTank + 0.30 * S, L.drumTopY + 0.18 * S, -0.22 * S],
            [L.rTank + 0.12 * S, L.drumTopY + 0.42 * S, -0.18 * S],
            [0.52 * S, L.domeTopY - 0.10 * S, -0.10 * S]
        ];
        const fillPipe = markNamedPart(makeMesh('silo_pneumatic_fill_pipe', makeTaperedTube(pipePts, 0.095 * S, 18, 10), matHardware));
        animGroup.add(fillPipe);

        for (const frac of [0.25, 0.72]) {
            const by = L.drumBotY + L.drumH * frac;
            makeStrutBetween(`silo_pipe_bracket_${frac > 0.5 ? 'top' : 'bot'}`, [L.rTank - 0.02 * S, by, -0.22 * S], [L.rTank + 0.30 * S, by, -0.22 * S], 0.036 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        }

        const ladX = -(L.rTank + 0.16 * S);
        const ladBotY = L.plinthH + 0.04 * S;
        const ladTopY = L.drumTopY + 0.54 * S;
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`silo_ladder_rail_${dz > 0 ? 'f' : 'b'}`, [ladX, ladBotY, dz], [ladX, ladTopY, dz], 0.026 * S, matHazard, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }
        const rungCount = Math.max(6, Math.round((ladTopY - ladBotY) / (0.44 * S)));
        for (let r = 0; r < rungCount; r++) {
            const ry = ladBotY + (r + 0.5) * ((ladTopY - ladBotY) / rungCount);
            makeStrutBetween(`silo_ladder_rung_${r + 1}`, [ladX, ry, -0.18 * S], [ladX, ry, 0.18 * S], 0.018 * S, matHardware, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        }
        const cageGeo = new THREE.TorusGeometry(0.24 * S, 0.018 * S, 6, 12, Math.PI * 1.15);
        cageGeo.rotateX(Math.PI * 0.5);
        cageGeo.rotateY(Math.PI * 0.42);
        for (let c = 0; c < 3; c++) {
            const cy = L.drumBotY + L.drumH * (0.28 + c * 0.30);
            const hoop = makeMesh(`silo_ladder_cage_${c + 1}`, cageGeo, matFrame);
            hoop.position.set(ladX - 0.06 * S, cy, 0);
            animGroup.add(hoop);
            makeStrutBetween(`silo_ladder_tie_${c + 1}`, [-(L.rTank - 0.02 * S), cy, 0], [ladX, cy, 0], 0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        }
        cageGeo.dispose();
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', animGroup, [0, L.roofMountY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(tankMesh, { name: 'col_silo_tank', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}