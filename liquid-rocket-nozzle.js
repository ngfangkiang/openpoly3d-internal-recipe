// Asset: liquid_rocket_nozzle | Pack: space_pack | OpenPoly3D V1.0 Recipe
// De Laval regenerative-cooled liquid rocket engine nozzle on a static-fire test cradle
// Rig: rotary_mechanism (top axial preburner rotor, optional turbopump gear & TVC gimbal pistons)

export const meta = {
    id: 'liquid_rocket_nozzle',
    name: 'Liquid Rocket Nozzle',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'nozzle', 'aerospace', 'propulsion', 'space', 'machinery', 'engine'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'inconel_titanium', options: ['inconel_titanium', 'copper_regen', 'carbon_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coolingRibs: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasTurbopump: { type: 'boolean', group: 'structure', default: true },
        hasGimbalFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Inconel Full Engine',
            values: { colorway: 'inconel_titanium', accentColor: '', coolingRibs: 12, hasTurbopump: true, hasGimbalFrame: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Vacuum Bell',
            values: { colorway: 'carbon_ceramic', accentColor: '', coolingRibs: 8, hasTurbopump: false, hasGimbalFrame: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Copper Booster',
            values: { colorway: 'copper_regen', accentColor: '', coolingRibs: 16, hasTurbopump: true, hasGimbalFrame: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Static-Fire Hot Test',
            values: { colorway: 'inconel_titanium', accentColor: '#FF9E2C', coolingRibs: 14, hasTurbopump: true, hasGimbalFrame: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Gimballed Bell',
            values: { colorway: 'copper_regen', accentColor: '#00E5FF', coolingRibs: 10, hasTurbopump: false, hasGimbalFrame: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_fuel_tank', 'launch_pad_umbilical_tower', 'cryogenic_propellant_pump', 'rcs_thruster_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['inconel_titanium', 'copper_regen', 'carbon_ceramic'], 'inconel_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coolingRibs = clampInt(options.coolingRibs, 8, 16, 12);
    const hasTurbopump = options.hasTurbopump !== undefined ? Boolean(options.hasTurbopump) : true;
    const hasGimbalFrame = options.hasGimbalFrame !== undefined ? Boolean(options.hasGimbalFrame) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, coolingRibs, hasTurbopump, hasGimbalFrame, nightMode, scale: S });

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
        inconel_titanium: {
            bell: '#8E99A6',
            stand: '#3A414A',
            trim: '#D4A24C',
            chrome: '#C8D4E0',
            rubber: '#252932',
            glow: '#00E5FF',
            throat: '#FF9E2C'
        },
        copper_regen: {
            bell: '#B8734A',
            stand: '#343B44',
            trim: '#D9A758',
            chrome: '#C4CED8',
            rubber: '#23272E',
            glow: '#FF9E2C',
            throat: '#FF6B2B'
        },
        carbon_ceramic: {
            bell: '#464E5A',
            stand: '#2E343D',
            trim: '#9AA6B4',
            chrome: '#BCC8D4',
            rubber: '#1E2229',
            glow: '#00E5FF',
            throat: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.inconel_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);
    const throatHex = resolveHex(accentColor, pal.throat);

    const L = strictLayout({
        S,
        coolingRibs,
        footH: 0.055 * S,
        ringBotY: 0.045 * S,
        ringTopY: 0.145 * S,
        rStandOuter: 0.80 * S,
        rStandInner: 0.60 * S,
        thrustRingY: 1.56 * S,
        rThrustOuter: 0.54 * S,
        rThrustInner: 0.36 * S,
        gimbalY: 1.46 * S,
        chamberTopY: 1.44 * S,
        chamberBotY: 1.12 * S,
        throatY: 0.94 * S,
        exitY: 0.20 * S,
        rChamber: 0.25 * S,
        rThroat: 0.165 * S,
        rExit: 0.46 * S,
        wallThick: 0.036 * S,
        domeTopY: 1.90 * S,
        topRotorY: 1.94 * S,
        rRotor: 0.19 * S,
        tpX: 0.56 * S,
        tpY: 1.14 * S,
        tpZ: 0.04 * S,
        rGear: 0.145 * S,
        portY: 1.66 * S,
        rGauge: 0.095 * S
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matBell = makeMat('mat_nozzle_bell', 'primary_surface', {
        color: pal.bell, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matStand = makeMat('mat_nozzle_stand', 'secondary_trim', {
        color: pal.stand, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_nozzle_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matChrome = makeMat('mat_nozzle_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_nozzle_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matRotorY = makeMat('mat_nozzle_rotor_y', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorZ = makeMat('mat_nozzle_rotor_z', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_nozzle_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matThroatGlow = makeMat('mat_nozzle_throat_glow', 'emissive_core', {
        color: throatHex, roughness: 0.16, metalness: 0.06,
        emissive: throatHex, emissiveIntensity: nightMode ? 1.70 : 0.22,
        dayEmissive: throatHex, dayEmissiveIntensity: 0.22,
        nightEmissive: throatHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.inconel_titanium;
        const g = rHex(applied.accentColor, p.glow);
        const t = rHex(applied.accentColor, p.throat);
        if (matByName.mat_nozzle_bell) matByName.mat_nozzle_bell.color.set(p.bell);
        if (matByName.mat_nozzle_stand) matByName.mat_nozzle_stand.color.set(p.stand);
        if (matByName.mat_nozzle_brass) matByName.mat_nozzle_brass.color.set(p.trim);
        if (matByName.mat_nozzle_chrome) matByName.mat_nozzle_chrome.color.set(p.chrome);
        if (matByName.mat_nozzle_rotor_y) matByName.mat_nozzle_rotor_y.color.set(p.chrome);
        if (matByName.mat_nozzle_rotor_z) matByName.mat_nozzle_rotor_z.color.set(p.trim);
        if (matByName.mat_nozzle_beacon) {
            matByName.mat_nozzle_beacon.color.set(g);
            setDayEmissive(matByName.mat_nozzle_beacon, g, 0.30);
            setNightEmissive(matByName.mat_nozzle_beacon, g, 1.55);
        }
        if (matByName.mat_nozzle_throat_glow) {
            matByName.mat_nozzle_throat_glow.color.set(t);
            setDayEmissive(matByName.mat_nozzle_throat_glow, t, 0.22);
            setNightEmissive(matByName.mat_nozzle_throat_glow, t, 1.70);
        }
    });

    // ---- 1. Static-Fire Test Cradle & Thrust Frame (animGroup) ----
    const standRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStandInner, L.ringBotY],
        [L.rStandOuter, L.ringBotY],
        [L.rStandOuter, L.ringTopY - 0.015 * S],
        [L.rStandOuter - 0.025 * S, L.ringTopY],
        [L.rStandInner + 0.025 * S, L.ringTopY],
        [L.rStandInner, L.ringTopY - 0.015 * S],
        [L.rStandInner, L.ringBotY]
    ], 24));
    const standRing = markNamedPart(makeMesh('nozzle_stand_ring', standRingGeo, matStand));
    animGroup.add(standRing);

    const footGeo = makeRoundedBox(0.22 * S, L.footH, 0.22 * S, 0.015 * S, 2, smoothVal);
    const boltGeo = makeRoundedBox(0.05 * S, 0.036 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rFoot = (L.rStandOuter + L.rStandInner) * 0.5;
        const foot = makeMesh(`nozzle_foot_pad_${i + 1}`, footGeo, matRubber);
        foot.position.set(ca * rFoot, L.footH * 0.5, sa * rFoot);
        foot.rotation.y = -ang;
        animGroup.add(foot);

        makeStrutBetween(
            `nozzle_stand_leg_${i + 1}`,
            [ca * rFoot, L.ringTopY - 0.02 * S, sa * rFoot],
            [ca * (L.rThrustOuter - 0.05 * S), L.thrustRingY, sa * (L.rThrustOuter - 0.05 * S)],
            [0.048 * S, 0.038 * S],
            matStand,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const boltA = makeMesh(`nozzle_base_bolt_${i * 2 + 1}`, boltGeo, matBrass);
        boltA.position.set(ca * (rFoot + 0.04 * S), L.ringTopY + 0.014 * S, sa * (rFoot + 0.04 * S));
        const midAng = ang + Math.PI * 0.25;
        const boltB = makeMesh(`nozzle_base_bolt_${i * 2 + 2}`, boltGeo, matBrass);
        boltB.position.set(Math.cos(midAng) * rFoot, L.ringTopY + 0.014 * S, Math.sin(midAng) * rFoot);
        animGroup.add(boltA, boltB);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const thrustRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rThrustInner, L.thrustRingY - 0.055 * S],
        [L.rThrustOuter, L.thrustRingY - 0.055 * S],
        [L.rThrustOuter, L.thrustRingY + 0.065 * S],
        [L.rThrustInner, L.thrustRingY + 0.065 * S],
        [L.rThrustInner, L.thrustRingY - 0.055 * S]
    ], 24));
    const thrustRing = markNamedPart(makeMesh('nozzle_thrust_ring', thrustRingGeo, matStand));
    animGroup.add(thrustRing);

    // Front telemetry plate + stencil decal + status beacon
    const teleBox = markNamedPart(makeMesh('nozzle_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.10 * S, 0.014 * S, 2, smoothVal)), matStand));
    teleBox.position.set(0, L.thrustRingY + 0.005 * S, L.rThrustOuter + 0.02 * S);
    animGroup.add(teleBox);

    const matStencil = makeCanvasDecal('mat_nozzle_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LOX/CH4-09', w * 0.5, h * 0.38, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('300 BAR · REGEN', w * 0.5, h * 0.72, w - 36);
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('nozzle_spec_stencil', teleBox, matStencil, [0.22 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const beaconBase = makeMesh('nozzle_beacon_base', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.038 * S, 0.045 * S], [0, 0.045 * S]
    ], 10), matStand);
    beaconBase.position.set(-0.24 * S, L.thrustRingY + 0.06 * S, 0.40 * S);
    const beacon = makeMesh('nozzle_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beacon.position.set(-0.24 * S, L.thrustRingY + 0.112 * S, 0.40 * S);
    animGroup.add(beaconBase, beacon);

    // ---- 2. Upper Preburner Dome, Propellant Inlet Flanges & Top Axial Rotor ----
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.thrustRingY - 0.02 * S],
        [L.rThrustInner + 0.03 * S, L.thrustRingY - 0.02 * S],
        [L.rThrustInner + 0.03 * S, L.thrustRingY + 0.09 * S],
        [0.32 * S, L.thrustRingY + 0.22 * S],
        [0.24 * S, L.domeTopY],
        [0, L.domeTopY]
    ], 20));
    const preburnerDome = markNamedPart(makeMesh('nozzle_preburner_dome', domeGeo, matBell));
    animGroup.add(preburnerDome);

    const shroudGeo = makeLatheProfile([
        [0.21 * S, L.domeTopY - 0.02 * S],
        [0.245 * S, L.domeTopY - 0.02 * S],
        [0.245 * S, L.topRotorY + 0.075 * S],
        [0.21 * S, L.topRotorY + 0.075 * S],
        [0.21 * S, L.domeTopY - 0.02 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('nozzle_intake_shroud', shroudGeo, matStand)));

    // Mandatory centered Y-axis rotary impeller (present in all presets)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topRotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.04 * S], [0.075 * S, -0.04 * S], [0.068 * S, 0.025 * S], [0.028 * S, 0.08 * S], [0, 0.095 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('nozzle_rotor_hub', rotorHubGeo, matRotorY)));
    const bladeGeo = makeRoundedBox(0.13 * S, 0.034 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`nozzle_rotor_blade_${b + 1}`, bladeGeo, matRotorY);
        blade.position.set(Math.cos(ang) * 0.115 * S, 0.01 * S, Math.sin(ang) * 0.115 * S);
        blade.rotation.y = -ang;
        blade.rotation.x = 0.42;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Standard flanged pipe ports on -X / +X upper manifold
    const portFlangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.145 * S, 0], [0.145 * S, 0.035 * S],
        [0.115 * S, 0.035 * S], [0.115 * S, 0.17 * S], [0.08 * S, 0.17 * S], [0.08 * S, 0]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`nozzle_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matBrass));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.34 * S, L.portY, 0);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    // ---- 3. Gimbaled De Laval Parabolic Bell Nozzle (gimbal_pivot) ----
    const gimbalPivot = markNamedPart(mountPivotAtLocal('gimbal_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'gimbal_joint', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const yokeMesh = makeMesh('nozzle_gimbal_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.025 * S, 2, smoothVal)), matChrome);
    yokeMesh.position.set(0, 0.04 * S, 0);
    gimbalPivot.add(yokeMesh);

    const evalBellOuterR = (yWorld) => {
        if (yWorld >= L.chamberBotY) return L.rChamber;
        if (yWorld >= L.throatY) {
            const u = (yWorld - L.throatY) / (L.chamberBotY - L.throatY);
            const s = u * u * (3 - 2 * u);
            return L.rThroat + (L.rChamber - L.rThroat) * s;
        }
        const v = (L.throatY - yWorld) / (L.throatY - L.exitY);
        const curve = Math.pow(v, 0.68);
        return L.rThroat + (L.rExit - L.rThroat) * curve;
    };

    // Watertight thick-walled converging-diverging De Laval lathe profile (in gimbalPivot local Y)
    const bellPairs = [];
    const innerSteps = 10;
    bellPairs.push([0, L.chamberBotY - L.gimbalY]);
    bellPairs.push([L.rThroat - L.wallThick, L.throatY - L.gimbalY]);
    for (let i = 1; i <= innerSteps; i++) {
        const yW = L.throatY - (i / innerSteps) * (L.throatY - L.exitY);
        const rOut = evalBellOuterR(yW);
        bellPairs.push([Math.max(0.05 * S, rOut - L.wallThick), yW - L.gimbalY]);
    }
    bellPairs.push([L.rExit - L.wallThick * 0.45, L.exitY - 0.012 * S - L.gimbalY]);
    bellPairs.push([L.rExit, L.exitY - L.gimbalY]);
    const outerSteps = 12;
    for (let i = 1; i <= outerSteps; i++) {
        const yW = L.exitY + (i / outerSteps) * (L.throatY - L.exitY);
        bellPairs.push([evalBellOuterR(yW), yW - L.gimbalY]);
    }
    bellPairs.push([L.rChamber * 0.88, (L.throatY + L.chamberBotY) * 0.5 - L.gimbalY]);
    bellPairs.push([L.rChamber, L.chamberBotY - L.gimbalY]);
    bellPairs.push([L.rChamber, L.chamberTopY - L.gimbalY]);
    bellPairs.push([0, L.chamberTopY - L.gimbalY]);

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPairs, 28));
    const bellMesh = markNamedPart(makeMesh('nozzle_bell_body', bellGeo, matBell));
    gimbalPivot.add(bellMesh);

    // Localized recessed combustion throat glow core
    const throatGlowGeo = makeLatheProfile([
        [0, L.throatY - 0.02 * S - L.gimbalY],
        [L.rThroat - L.wallThick - 0.008 * S, L.throatY - 0.02 * S - L.gimbalY],
        [L.rThroat - L.wallThick + 0.012 * S, L.throatY + 0.09 * S - L.gimbalY],
        [0, L.throatY + 0.11 * S - L.gimbalY]
    ], 16);
    gimbalPivot.add(makeMesh('nozzle_throat_glow', throatGlowGeo, matThroatGlow, false));

    // Upper chamber bolted collar & regenerative manifolds / hoop stiffeners
    const collarGeo = makeLatheProfile([
        [L.rChamber - 0.01 * S, L.chamberBotY + 0.04 * S - L.gimbalY],
        [L.rChamber + 0.055 * S, L.chamberBotY + 0.04 * S - L.gimbalY],
        [L.rChamber + 0.055 * S, L.chamberBotY + 0.11 * S - L.gimbalY],
        [L.rChamber - 0.01 * S, L.chamberBotY + 0.11 * S - L.gimbalY],
        [L.rChamber - 0.01 * S, L.chamberBotY + 0.04 * S - L.gimbalY]
    ], 22);
    gimbalPivot.add(markNamedPart(makeMesh('nozzle_chamber_collar', collarGeo, matStand)));

    const hoopSpecs = [
        { name: 'nozzle_regen_manifold_top', yW: L.throatY + 0.02 * S, tubeR: 0.036 * S, mat: matBrass },
        { name: 'nozzle_stiffener_band_1', yW: L.exitY + (L.throatY - L.exitY) * 0.62, tubeR: 0.022 * S, mat: matStand },
        { name: 'nozzle_stiffener_band_2', yW: L.exitY + (L.throatY - L.exitY) * 0.30, tubeR: 0.024 * S, mat: matStand },
        { name: 'nozzle_regen_manifold_bot', yW: L.exitY + 0.045 * S, tubeR: 0.032 * S, mat: matBrass }
    ];
    for (const hs of hoopSpecs) {
        const rHoop = evalBellOuterR(hs.yW) + hs.tubeR * 0.45;
        const hoopGeo = new THREE.TorusGeometry(rHoop, hs.tubeR, 8, 26);
        hoopGeo.rotateX(Math.PI * 0.5);
        const hoopMesh = makeMesh(hs.name, hoopGeo, hs.mat);
        hoopMesh.position.set(0, hs.yW - L.gimbalY, 0);
        gimbalPivot.add(hoopMesh);
        hoopGeo.dispose();
    }

    // Longitudinal regenerative cooling ribs conforming to the parabolic bell
    const ribSamples = 7;
    const ribBasePts = [];
    for (let sIdx = 0; sIdx <= ribSamples; sIdx++) {
        const yW = L.throatY + 0.02 * S - (sIdx / ribSamples) * (L.throatY - L.exitY - 0.025 * S);
        const rW = evalBellOuterR(yW) + 0.008 * S;
        ribBasePts.push([rW, yW - L.gimbalY, 0]);
    }
    const ribGeo = makeTaperedTube(ribBasePts, [0.015 * S, 0.013 * S], 10, 6);
    for (let r = 0; r < L.coolingRibs; r++) {
        const ang = (r / L.coolingRibs) * Math.PI * 2;
        const rib = makeMesh(`nozzle_cooling_rib_${r + 1}`, ribGeo, matBrass);
        rib.rotation.y = ang;
        gimbalPivot.add(rib);
    }
    ribGeo.dispose();

    // ---- 4. Optional Structure: Asymmetric Side Turbopump & Drive Gear ----
    if (hasTurbopump) {
        makeStrutBetween(
            'nozzle_tp_mount_top',
            [L.rThrustOuter - 0.04 * S, L.thrustRingY - 0.02 * S, 0.04 * S],
            [L.tpX, L.tpY + 0.14 * S, L.tpZ],
            0.034 * S,
            matStand,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'nozzle_tp_mount_bot',
            [L.rStandOuter * 0.84, L.ringTopY, 0.04 * S],
            [L.tpX, L.tpY - 0.14 * S, L.tpZ],
            0.032 * S,
            matStand,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const voluteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.15 * S], [0.16 * S, -0.15 * S], [0.19 * S, -0.09 * S],
            [0.19 * S, 0.09 * S], [0.15 * S, 0.14 * S], [0, 0.14 * S]
        ], 18));
        voluteGeo.rotateX(Math.PI * 0.5);
        const voluteMesh = markNamedPart(makeMesh('nozzle_turbopump_volute', voluteGeo, matStand));
        voluteMesh.position.set(L.tpX, L.tpY, L.tpZ);
        animGroup.add(voluteMesh);

        // Curved propellant feed ducts from turbopump to upper manifold & side port
        const upperDuctGeo = makeTaperedTube([
            [L.tpX, L.tpY + 0.12 * S, L.tpZ],
            [L.tpX + 0.02 * S, L.tpY + 0.34 * S, L.tpZ],
            [0.34 * S, L.portY - 0.04 * S, L.tpZ * 0.5],
            [0.26 * S, L.portY + 0.02 * S, 0]
        ], [0.046 * S, 0.042 * S], 14, 10);
        animGroup.add(markNamedPart(makeMesh('nozzle_tp_feed_duct_upper', upperDuctGeo, matChrome)));

        const lowerDuctGeo = makeTaperedTube([
            [L.tpX, L.tpY - 0.12 * S, L.tpZ - 0.04 * S],
            [L.tpX - 0.02 * S, L.throatY - 0.02 * S, -0.14 * S],
            [L.rThroat + 0.14 * S, L.throatY + 0.02 * S, -0.18 * S]
        ], [0.038 * S, 0.034 * S], 12, 8);
        animGroup.add(makeMesh('nozzle_tp_feed_duct_lower', lowerDuctGeo, matBrass));

        // Centered Z-axis turbopump drive gear
        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.tpX, L.tpY, L.tpZ + 0.175 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 60, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.45), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
        gearPivot.add(markNamedPart(makeMesh('nozzle_tp_drive_gear', cogGeo, matRotorZ)));
        const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.055 * S, -0.045 * S], [0.055 * S, 0.045 * S], [0, 0.045 * S]], 12);
        gearHubGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('nozzle_tp_gear_hub', gearHubGeo, matStand));

        // Circular cryogenic pressure gauge on turbopump back/side face
        const gaugeHostGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.88, 0.052 * S], [0, 0.052 * S]
        ], 16);
        gaugeHostGeo.rotateX(Math.PI * 0.5);
        const gaugeHost = makeMesh('nozzle_tp_gauge_housing', gaugeHostGeo, matBrass);
        gaugeHost.position.set(L.tpX, L.tpY + 0.24 * S, L.tpZ + 0.04 * S);
        animGroup.add(gaugeHost);

        const matGauge = makeCanvasDecal('mat_nozzle_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.15);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.55);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('nozzle_tp_pressure_gauge', gaugeHost, matGauge, [L.rGauge * 1.68, L.rGauge * 1.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 5. Optional Structure: Dual TVC Gimbal Actuators (look_at_pair) ----
    if (hasGimbalFrame) {
        const tvcAngles = [-Math.PI * 0.72, Math.PI * 0.28];
        const tvcTags = ['r', 'l'];
        const lugGeo = makeRoundedBox(0.08 * S, 0.07 * S, 0.08 * S, 0.012 * S, 1, 2.5);
        for (let i = 0; i < 2; i++) {
            const ang = tvcAngles[i];
            const tag = tvcTags[i];
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);

            const ptA = [ca * (L.rThrustOuter - 0.04 * S), L.thrustRingY - 0.04 * S, sa * (L.rThrustOuter - 0.04 * S)];
            const ptBLocal = [ca * (L.rChamber + 0.04 * S), L.chamberBotY + 0.075 * S - L.gimbalY, sa * (L.rChamber + 0.04 * S)];

            const topMount = makeMesh(`nozzle_tvc_mount_${tag}`, lugGeo, matStand);
            topMount.position.set(ptA[0], ptA[1], ptA[2]);
            animGroup.add(topMount);

            const botLug = makeMesh(`nozzle_tvc_lug_${tag}`, lugGeo, matBrass);
            botLug.position.set(ptBLocal[0], ptBLocal[1], ptBLocal[2]);
            gimbalPivot.add(botLug);

            buildTelescopingPiston(
                `tvc_piston_${tag}`,
                animGroup, ptA,
                gimbalPivot, ptBLocal,
                [0.032 * S, 0.018 * S],
                { cylinder: matStand, rod: matChrome },
                { embed: 0.015 * S, maxStrokeRatio: 0.35 }
            );
        }
        lugGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.51 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.51 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', gimbalPivot, [0, L.exitY - L.gimbalY, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([standRing, thrustRing], { name: 'col_nozzle_cradle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bellMesh, { name: 'col_nozzle_bell', type: 'capsule', parentNode: gimbalPivot, axis: 'y', layer: 'mechanism' });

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