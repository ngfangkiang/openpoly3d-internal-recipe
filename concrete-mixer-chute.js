// Asset: concrete_mixer_chute | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Swivel slew ring, hydraulic pitch piston, rolled-lip U-trough, folding extension chute & valve console

export const meta = {
    id: 'concrete_mixer_chute',
    name: 'Concrete Mixer Chute',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'chute_swivel', 'hydraulic_pitch', 'pipe_ports'],
    sceneTags: ['concrete', 'mixer', 'chute', 'construction', 'machinery', 'industrial', 'hopper', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_yellow', options: ['caterpillar_yellow', 'safety_orange', 'fleet_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chuteLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasExtensionChute: { type: 'boolean', group: 'structure', default: true },
        hasHydraulicControl: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Fleet Chute',
            values: { colorway: 'caterpillar_yellow', accentColor: '', chuteLength: 1.0, hasExtensionChute: true, hasHydraulicControl: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Short Chute',
            values: { colorway: 'safety_orange', accentColor: '', chuteLength: 0.80, hasExtensionChute: false, hasHydraulicControl: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long-Reach Heavy Chute',
            values: { colorway: 'caterpillar_yellow', accentColor: '#FF9E2C', chuteLength: 1.25, hasExtensionChute: true, hasHydraulicControl: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pour Operations',
            values: { colorway: 'fleet_blue', accentColor: '#00E5FF', chuteLength: 1.05, hasExtensionChute: true, hasHydraulicControl: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Direct-Pour Orange Rig',
            values: { colorway: 'safety_orange', accentColor: '#FF3B6B', chuteLength: 1.15, hasExtensionChute: false, hasHydraulicControl: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['concrete_mixer_truck', 'portable_cement_mixer', 'construction_site_barrier', 'tower_crane_hook'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_yellow', 'safety_orange', 'fleet_blue'], 'caterpillar_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chuteLength = clamp(options.chuteLength, 0.80, 1.25, 1.0);
    const hasExtensionChute = options.hasExtensionChute !== undefined ? Boolean(options.hasExtensionChute) : true;
    const hasHydraulicControl = options.hasHydraulicControl !== undefined ? Boolean(options.hasHydraulicControl) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, chuteLength, hasExtensionChute, hasHydraulicControl, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_yellow: { body: '#E5A320', frame: '#363D46', steel: '#C2CEDB', concrete: '#78808A', glow: '#FF9E2C' },
        safety_orange: { body: '#DF5B1F', frame: '#313740', steel: '#C6D1DC', concrete: '#7A818A', glow: '#FFB02E' },
        fleet_blue: { body: '#2E67BD', frame: '#2E3540', steel: '#CBD6E2', concrete: '#777F89', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chuteLength,
        baseW: 1.18 * S,
        baseH: 0.16 * S,
        baseD: 1.08 * S,
        stanchionZ: -0.34 * S,
        stanchionH: 1.24 * S,
        slewY: 0.66 * S,
        slewZ: 0.06 * S,
        rSlew: 0.24 * S,
        trunnionOffY: 0.24 * S,
        trunnionOffZ: 0.08 * S,
        mainLen: 1.08 * chuteLength * S,
        extLen: 0.64 * chuteLength * S,
        rTroughIn: 0.175 * S,
        troughWall: 0.032 * S,
        troughH: 0.29 * S,
        troughLip: 0.042 * S,
        rGear: 0.14 * S,
        rGauge: 0.085 * S,
        hopperY: 1.14 * S,
        hopperZ: -0.14 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_chute_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.20, hdrMetalness: 0.35,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_chute_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_chute_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGearZ = makeMat('mat_chute_gear_z', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matSlewY = makeMat('mat_chute_slew_y', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_chute_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matConcrete = makeMat('mat_chute_plinth', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matSlurry = makeMat('mat_chute_slurry', 'stone_mineral', {
        color: '#636B73', roughness: 0.50, metalness: 0.04, microKind: 'stone'
    });
    const matRubber = makeMat('mat_chute_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chute_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chute_body) matByName.mat_chute_body.color.set(p.body);
        if (matByName.mat_chute_frame) matByName.mat_chute_frame.color.set(p.frame);
        if (matByName.mat_chute_steel) matByName.mat_chute_steel.color.set(p.steel);
        if (matByName.mat_chute_beacon) {
            matByName.mat_chute_beacon.color.set(g);
            setDayEmissive(matByName.mat_chute_beacon, g, 0.30);
            setNightEmissive(matByName.mat_chute_beacon, g, 1.55);
        }
    });

    // Helper profile for rolled-lip U-channel steel trough
    const makeUChannelProfile = (rIn, wall, hTop, lip) => {
        const rOut = rIn + wall;
        const pts = [
            [-(rOut + lip), hTop],
            [-(rOut + lip), hTop - wall],
            [-rOut, hTop - wall]
        ];
        const segs = 10;
        for (let i = 0; i <= segs; i++) {
            const ang = Math.PI + (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * rOut, rOut + Math.sin(ang) * rOut]);
        }
        pts.push([rOut, hTop - wall]);
        pts.push([rOut + lip, hTop - wall]);
        pts.push([rOut + lip, hTop]);
        pts.push([rIn, hTop]);
        for (let i = 0; i <= segs; i++) {
            const ang = Math.PI * 2 - (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * rIn, rOut + Math.sin(ang) * rIn]);
        }
        pts.push([-rIn, hTop]);
        return pts;
    };

    // 1. Heavy Concrete Anchor Plinth & Bolts
    const basePlinth = markNamedPart(makeMesh(
        'chute_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth)),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, -0.06 * S);
    animGroup.add(basePlinth);

    const steelPlate = markNamedPart(makeMesh(
        'chute_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.055 * S, L.baseD * 0.84, 0.015 * S, 2, smooth)),
        matFrame
    ));
    steelPlate.position.set(0, L.baseH + 0.022 * S, -0.06 * S);
    animGroup.add(steelPlate);

    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`chute_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.36), L.baseH + 0.058 * S, -0.06 * S + sz * (L.baseD * 0.34));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Rear A-Frame Stanchion & Collector Hopper Assembly
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.stanchionH, 0.18 * S, 0.024 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const leg = markNamedPart(makeMesh(`chute_stanchion_leg_${sgn > 0 ? 'l' : 'r'}`, legGeo, matFrame));
        leg.position.set(sgn * 0.30 * S, L.baseH + L.stanchionH * 0.48, L.stanchionZ);
        leg.rotation.z = sgn * 0.07;
        animGroup.add(leg);

        const gusset = makeMesh(
            `chute_stanchion_gusset_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.06 * S, 0.24 * S, 0.26 * S, 0.012 * S, 1, smooth),
            matBody
        );
        gusset.position.set(sgn * 0.34 * S, L.baseH + 0.14 * S, L.stanchionZ + 0.12 * S);
        animGroup.add(gusset);
    }
    legGeo.dispose();

    const rearCrossbar = makeMesh(
        'chute_stanchion_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, smooth)),
        matFrame
    );
    rearCrossbar.position.set(0, L.baseH + 0.46 * S, L.stanchionZ);
    animGroup.add(rearCrossbar);

    const rearHatch = markNamedPart(makeMesh(
        'chute_rear_inspection_hatch',
        makeRecessedPanel(0.46 * S, 0.34 * S, 0.12 * S, 0.045 * S, 0.036 * S, 0.010 * S, { face: '-z' }),
        matBody
    ));
    rearHatch.position.set(0, L.baseH + 0.46 * S, L.stanchionZ - 0.055 * S);
    animGroup.add(rearHatch);

    // Flared Collector Hopper (Watertight closed funnel shell + open-feel recessed throat)
    const hopperBody = markNamedPart(makeMesh(
        'chute_collector_hopper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.46 * S, 0.56 * S, 0.045 * S, 2, smooth, 1.24)),
        matBody
    ));
    hopperBody.position.set(0, L.hopperY + 0.16 * S, L.hopperZ);
    animGroup.add(hopperBody);

    const hopperRim = makeMesh(
        'chute_hopper_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.075 * S, 0.72 * S, 0.022 * S, 2, smooth)),
        matFrame
    );
    hopperRim.position.set(0, L.hopperY + 0.40 * S, L.hopperZ);
    animGroup.add(hopperRim);

    const hopperMouth = makeMesh(
        'chute_hopper_throat_pool',
        makeRoundedBox(0.70 * S, 0.04 * S, 0.56 * S, 0.012 * S, 1, smooth),
        matSlurry
    );
    hopperMouth.position.set(0, L.hopperY + 0.425 * S, L.hopperZ);
    animGroup.add(hopperMouth);

    // Rear Mixer Drum Inlet Flange (port_a)
    const inletFlangeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.045 * S],
        [0.165 * S, 0.045 * S], [0.165 * S, 0.18 * S],
        [0.20 * S, 0.18 * S], [0.20 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    const inletFlange = markNamedPart(makeMesh('chute_inlet_flange', inletFlangeGeo, matFrame));
    inletFlange.rotation.x = -Math.PI * 0.5;
    inletFlange.position.set(0, L.hopperY + 0.16 * S, L.hopperZ - 0.26 * S);
    animGroup.add(inletFlange);
    inletFlangeGeo.dispose();

    // Hopper side hazard & ID plate decal
    const matHazardDecal = makeCanvasDecal('mat_chute_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F0B429';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 10, 48);
            ctx2d.lineTo(i - 32, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#F0B429';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 56, w - 20, h - 66);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MIX-04', w * 0.5, h * 0.56, w - 48);
        ctx2d.fillStyle = '#F0B429';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('SWIVEL CHUTE · MAX 35°', w * 0.5, h * 0.82, w - 48);
    }, { width: 512, height: 256, roughness: 0.45 });
    mountSurfaceDecal('chute_hazard_stencil', hopperBody, matHazardDecal, [0.36 * S, 0.18 * S], {
        face: '+x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Stationary Slew Pedestal Column & Hydraulic Pump Drive Gear (gear_pivot)
    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.27 * S, 0.08 * S],
        [0.21 * S, 0.12 * S], [0.21 * S, L.slewY - L.baseH - 0.06 * S],
        [0.25 * S, L.slewY - L.baseH - 0.03 * S], [0.25 * S, L.slewY - L.baseH], [0, L.slewY - L.baseH]
    ], 18);
    const slewPedestal = markNamedPart(makeMesh('chute_slew_pedestal', pedestalGeo, matFrame));
    slewPedestal.position.set(0, L.baseH + 0.03 * S, L.slewZ);
    animGroup.add(slewPedestal);
    pedestalGeo.dispose();

    // Structural bridge linking rear stanchion to slew pedestal
    makeStrutBetween('chute_pedestal_brace_l', [-0.26 * S, L.baseH + 0.34 * S, L.stanchionZ + 0.04 * S], [-0.14 * S, L.slewY - 0.14 * S, L.slewZ], 0.042 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
    makeStrutBetween('chute_pedestal_brace_r', [0.26 * S, L.baseH + 0.34 * S, L.stanchionZ + 0.04 * S], [0.14 * S, L.slewY - 0.14 * S, L.slewZ], 0.042 * S, matFrame, { embed: 0.03 * S, parent: animGroup });

    // Rotary Hydraulic Pump Drive Gear on Rear-Right Gearbox (gear_pivot)
    const pumpBox = makeMesh(
        'chute_pump_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.22 * S, 0.025 * S, 2, smooth)),
        matFrame
    );
    pumpBox.position.set(-0.34 * S, L.baseH + 0.34 * S, L.stanchionZ + 0.12 * S);
    animGroup.add(pumpBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.34 * S, L.baseH + 0.34 * S, L.stanchionZ + 0.26 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pumpCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.48), 0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('chute_pump_drive_gear', pumpCogGeo, matGearZ)));
    pumpCogGeo.dispose();

    const pumpHubGeo = makeLatheProfile([[0, -0.055 * S], [0.055 * S, -0.055 * S], [0.055 * S, 0.055 * S], [0, 0.055 * S]], 12);
    pumpHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('chute_pump_hub', pumpHubGeo, matSteel));
    pumpHubGeo.dispose();

    // 4. Swiveling Slew Turret (turret_yaw_pivot -> barrel_pitch_pivot -> chute_ext_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, L.slewZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
    }));

    // Toothed Slew Ring Gear (radial_y AO for clean Y-axis rotation)
    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rSlew, L.rSlew * 0.84, 0.45), 0.085 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGearMesh = markNamedPart(makeMesh('chute_slew_ring_gear', slewCogGeo, matSlewY));
    slewGearMesh.position.set(0, 0.04 * S, 0);
    turretYawPivot.add(slewGearMesh);
    slewCogGeo.dispose();

    // Turret Collar & Lower Hydraulic Clevis Bracket
    const slewCap = makeMesh(
        'chute_slew_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.10 * S, 0.40 * S, 0.025 * S, 2, smooth)),
        matBody
    );
    slewCap.position.set(0, 0.11 * S, 0.02 * S);
    turretYawPivot.add(slewCap);

    const lowerClevis = makeMesh(
        'chute_lower_clevis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.22 * S, 0.018 * S, 2, smooth)),
        matFrame
    );
    lowerClevis.position.set(0, -0.14 * S, 0.18 * S);
    turretYawPivot.add(lowerClevis);
    makeStrutBetween('chute_clevis_drop', [0, 0.08 * S, 0.14 * S], [0, -0.14 * S, 0.18 * S], 0.045 * S, matFrame, { embed: 0.025 * S, parent: turretYawPivot });

    // Twin Trunnion Yoke Arms
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.24 * S, 0.16 * S, 0.016 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const yoke = markNamedPart(makeMesh(`chute_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matBody));
        yoke.position.set(sgn * 0.24 * S, L.trunnionOffY - 0.04 * S, L.trunnionOffZ);
        turretYawPivot.add(yoke);
    }
    yokeGeo.dispose();

    const trunnionPinGeo = makeLatheProfile([[0, -0.30 * S], [0.036 * S, -0.30 * S], [0.036 * S, 0.30 * S], [0, 0.30 * S]], 12);
    trunnionPinGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = makeMesh('chute_trunnion_pin', trunnionPinGeo, matSteel);
    trunnionPin.position.set(0, L.trunnionOffY, L.trunnionOffZ);
    turretYawPivot.add(trunnionPin);
    trunnionPinGeo.dispose();

    // 5. Pitching Primary U-Channel Chute (barrel_pitch_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionOffY, L.trunnionOffZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 38] }
    }));
    const chutePitchOffset = makeOffsetGroup(barrelPitchPivot, 'chute_pitch_offset', { rot: [0.22, 0, 0], pos: [0, 0, 0] });

    const mainUProfile = makeUChannelProfile(L.rTroughIn, L.troughWall, L.troughH, L.troughLip);
    const mainTroughGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainUProfile, L.mainLen, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
    const mainTrough = markNamedPart(makeMesh('chute_primary_trough', mainTroughGeo, matBody));
    mainTrough.position.set(0, 0, L.mainLen * 0.5 - 0.12 * S);
    chutePitchOffset.add(mainTrough);
    mainTroughGeo.dispose();

    // Rear End-Cap Plate sealing the back of the U-trough under the hopper
    const rearCap = makeMesh(
        'chute_trough_backplate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, L.troughH * 0.92, 0.04 * S, 0.012 * S, 2, smooth)),
        matFrame
    );
    rearCap.position.set(0, L.troughH * 0.48, -0.12 * S);
    chutePitchOffset.add(rearCap);

    // Wet Concrete Slurry Flow Stream inside the Primary U-Trough
    const slurryStream = markNamedPart(makeMesh(
        'chute_slurry_stream',
        makeRoundedBox(L.rTroughIn * 1.56, 0.085 * S, L.mainLen * 0.92, 0.028 * S, 2, 2.6),
        matSlurry
    ));
    slurryStream.position.set(0, L.troughWall + 0.052 * S, L.mainLen * 0.48 - 0.10 * S);
    chutePitchOffset.add(slurryStream);

    // Exterior Reinforcing Cradle Ribs + Upper Piston Clevis
    const ribGeo = makeRoundedBox(0.45 * S, 0.08 * S, 0.065 * S, 0.014 * S, 2, smooth);
    for (let r = 0; r < 3; r++) {
        const ribZ = (0.12 + r * 0.34) * L.mainLen - 0.08 * S;
        const rib = makeMesh(`chute_cradle_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(0, 0.04 * S, ribZ);
        chutePitchOffset.add(rib);
    }
    ribGeo.dispose();

    const upperClevis = makeMesh(
        'chute_upper_clevis',
        makeRoundedBox(0.12 * S, 0.09 * S, 0.12 * S, 0.014 * S, 1, smooth),
        matFrame
    );
    upperClevis.position.set(0, -0.02 * S, 0.44 * S);
    chutePitchOffset.add(upperClevis);

    // Operator Side Swing Handles (makeTaperedTube)
    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * (L.rTroughIn + L.troughWall + 0.01 * S), 0.18 * S, L.mainLen * 0.62],
            [sgn * (L.rTroughIn + L.troughWall + 0.11 * S), 0.19 * S, L.mainLen * 0.66],
            [sgn * (L.rTroughIn + L.troughWall + 0.11 * S), 0.19 * S, L.mainLen * 0.84],
            [sgn * (L.rTroughIn + L.troughWall + 0.01 * S), 0.18 * S, L.mainLen * 0.88]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.018 * S, 14, 8, { capEnds: true });
        const handle = markNamedPart(makeMesh(`chute_swing_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matSteel));
        chutePitchOffset.add(handle);
        handleGeo.dispose();
    }

    // Coupled Hydraulic Elevation Piston (look_at_pair across turretYawPivot -> chutePitchOffset)
    buildTelescopingPiston(
        'chute_lift_piston',
        turretYawPivot, [0, -0.14 * S, 0.24 * S],
        chutePitchOffset, [0, -0.03 * S, 0.44 * S],
        [0.052 * S, 0.032 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.02 * S, maxStrokeRatio: 1.50 }
    );

    // 6. Optional Hinged Folding Extension Chute (hasExtensionChute)
    let dischargeHost = chutePitchOffset;
    let dischargePos = [0, 0.11 * S, L.mainLen - 0.12 * S];

    if (hasExtensionChute) {
        const extHingeZ = L.mainLen - 0.13 * S;
        const chuteExtPivot = markNamedPart(mountPivotAtLocal('chute_ext_pivot', chutePitchOffset, [0, 0.03 * S, extHingeZ], {
            role: 'chute_fold', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-165, 0] }
        }));
        const chuteExtOffset = makeOffsetGroup(chuteExtPivot, 'chute_ext_offset', { rot: [0.06, 0, 0], pos: [0, 0, 0] });

        const extUProfile = makeUChannelProfile(L.rTroughIn * 0.86, L.troughWall * 0.90, L.troughH * 0.88, L.troughLip * 0.85);
        const extTroughGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(extUProfile, L.extLen, 0.007 * S, { axis: 'z', bevelSegments: 2 }));
        const extTrough = markNamedPart(makeMesh('chute_extension_trough', extTroughGeo, matBody));
        extTrough.position.set(0, -0.02 * S, L.extLen * 0.5 - 0.02 * S);
        chuteExtOffset.add(extTrough);
        extTroughGeo.dispose();

        const extSlurry = makeMesh(
            'chute_ext_slurry',
            makeRoundedBox(L.rTroughIn * 1.30, 0.065 * S, L.extLen * 0.88, 0.022 * S, 2, 2.6),
            matSlurry
        );
        extSlurry.position.set(0, 0.045 * S, L.extLen * 0.48);
        chuteExtOffset.add(extSlurry);

        // Twin Hinge Knuckles & Brass Locking Pins
        const knuckleGeo = makeRoundedBox(0.055 * S, 0.085 * S, 0.11 * S, 0.014 * S, 1, smooth);
        for (const sgn of [-1, 1]) {
            const kn = makeMesh(`chute_ext_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matFrame);
            kn.position.set(sgn * (L.rTroughIn + 0.025 * S), 0.12 * S, 0);
            chuteExtOffset.add(kn);

            const pin = makeMesh(`chute_ext_lockpin_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.5), matBrass);
            pin.position.set(sgn * (L.rTroughIn + 0.055 * S), 0.12 * S, 0);
            chuteExtOffset.add(pin);
        }
        knuckleGeo.dispose();

        // Flexible Rubber Discharge Splash Apron at Mouth
        const apron = markNamedPart(makeMesh(
            'chute_rubber_apron',
            makeRoundedBox(L.rTroughIn * 1.75, 0.18 * S, 0.032 * S, 0.008 * S, 2, smooth),
            matRubber
        ));
        apron.position.set(0, -0.06 * S, L.extLen - 0.03 * S);
        apron.rotation.x = 0.25;
        chuteExtOffset.add(apron);

        dischargeHost = chuteExtOffset;
        dischargePos = [0, 0.06 * S, L.extLen - 0.02 * S];
    }

    // 7. Optional Asymmetric Hydraulic Control Console, Gauge, Beacon & Washdown Hose (hasHydraulicControl)
    if (hasHydraulicControl) {
        const ctrlX = 0.46 * S;
        const ctrlY = L.baseH + 0.62 * S;
        const ctrlZ = L.stanchionZ + 0.02 * S;

        const ctrlPost = makeMesh('chute_ctrl_post', makeRoundedBox(0.08 * S, 0.56 * S, 0.08 * S, 0.014 * S, 1, smooth), matFrame);
        ctrlPost.position.set(ctrlX, L.baseH + 0.30 * S, ctrlZ);
        animGroup.add(ctrlPost);

        const ctrlBox = markNamedPart(makeMesh(
            'chute_hydraulic_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.22 * S, 0.026 * S, 2, smooth)),
            matFrame
        ));
        ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
        animGroup.add(ctrlBox);

        // Two Hydraulic Control Levers
        for (let lv = 0; lv < 2; lv++) {
            const leverZ = ctrlZ + (lv === 0 ? -0.045 * S : 0.045 * S);
            makeStrutBetween(
                `chute_ctrl_lever_${lv + 1}`,
                [ctrlX + 0.08 * S, ctrlY + 0.08 * S, leverZ],
                [ctrlX + 0.16 * S, ctrlY + 0.24 * S, leverZ + (lv === 0 ? -0.02 * S : 0.02 * S)],
                0.012 * S, matSteel, { embed: 0.015 * S, parent: animGroup }
            );
            const knob = makeMesh(`chute_lever_knob_${lv + 1}`, new THREE.SphereGeometry(0.024 * S, 10, 8), lv === 0 ? matBody : matRubber);
            knob.position.set(ctrlX + 0.16 * S, ctrlY + 0.24 * S, leverZ + (lv === 0 ? -0.02 * S : 0.02 * S));
            animGroup.add(knob);
        }

        // Circular Hydraulic Pressure Gauge Bezel + Decal (clipCircle: true, shape: 'circle')
        const gaugeHousingGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.05 * S], [L.rGauge * 0.92, 0.06 * S], [0, 0.06 * S]
        ], 16);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('chute_pressure_gauge_case', gaugeHousingGeo, matBrass));
        gaugeHousing.position.set(ctrlX, ctrlY + 0.02 * S, ctrlZ + 0.105 * S);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_chute_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7F9FC';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E242D';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#E04832';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.15); ctx2d.stroke();
            ctx2d.fillStyle = '#1E242D';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
            ctx2d.strokeStyle = '#E04832';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#1E242D';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
        mountSurfaceDecal('chute_pressure_gauge_face', gaugeHousing, matGaugeDial, [L.rGauge * 1.65, L.rGauge * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Localized Rotary Warning Beacon on Top of Console
        const beaconBase = makeMesh(
            'chute_beacon_base',
            makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 12),
            matFrame
        );
        beaconBase.position.set(ctrlX - 0.04 * S, ctrlY + 0.15 * S, ctrlZ);
        const beaconDome = markNamedPart(makeMesh('chute_warning_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false));
        beaconDome.position.set(ctrlX - 0.04 * S, ctrlY + 0.215 * S, ctrlZ);
        animGroup.add(beaconBase, beaconDome);

        // Coiled Flexible Hydraulic Line Connecting Console to Slew Pedestal
        const hosePts = [
            [ctrlX - 0.10 * S, ctrlY - 0.12 * S, ctrlZ + 0.04 * S],
            [ctrlX - 0.14 * S, ctrlY - 0.28 * S, ctrlZ + 0.16 * S],
            [0.24 * S, L.baseH + 0.22 * S, L.slewZ - 0.06 * S],
            [0.16 * S, L.baseH + 0.32 * S, L.slewZ]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.022 * S, 16, 8, { capEnds: true });
        animGroup.add(makeMesh('chute_hydraulic_hose', hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.hopperY + 0.16 * S, L.hopperZ - 0.48 * S], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', dischargeHost, dischargePos, [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(basePlinth, { name: 'col_chute_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(hopperBody, { name: 'col_chute_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mainTrough, { name: 'col_chute_trough', type: 'box', parentNode: chutePitchOffset, layer: 'mechanism' });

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