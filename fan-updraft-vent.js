// Asset: fan_updraft_vent | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial bellmouth floor updraft vent with pitched airfoil rotor, safety grille, and intake manifold.
// Rig: rotary_mechanism (rotor_pivot Y-spin 42 RPM) | Sub-Archetype: 16C_precision_machinery

export const meta = {
    id: 'fan_updraft_vent',
    name: 'Fan Updraft Vent',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'updraft_lift', 'pipe_ports'],
    sceneTags: ['fan', 'updraft', 'vent', 'turbine', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'factory_brass', 'clean_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSafetyGrille: { type: 'boolean', group: 'structure', default: true },
        hasIntakeBlower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Steel Vent',
            values: { colorway: 'hazard_steel', accentColor: '', bladeCount: 6, hasSafetyGrille: true, hasIntakeBlower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Duct',
            values: { colorway: 'clean_lab', accentColor: '', bladeCount: 4, hasSafetyGrille: false, hasIntakeBlower: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Turbine',
            values: { colorway: 'factory_brass', accentColor: '', bladeCount: 8, hasSafetyGrille: true, hasIntakeBlower: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Updraft',
            values: { colorway: 'hazard_steel', accentColor: '#00E5FF', bladeCount: 7, hasSafetyGrille: true, hasIntakeBlower: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Brass Rotor',
            values: { colorway: 'factory_brass', accentColor: '#FF9E2C', bladeCount: 5, hasSafetyGrille: false, hasIntakeBlower: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_exhaust_stack', 'hydraulic_press_rig', 'factory_conveyor_drive', 'steam_pressure_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'factory_brass', 'clean_lab'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSafetyGrille = options.hasSafetyGrille !== undefined ? Boolean(options.hasSafetyGrille) : true;
    const hasIntakeBlower = options.hasIntakeBlower !== undefined ? Boolean(options.hasIntakeBlower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyGrille, hasIntakeBlower, nightMode, scale: S });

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
        hazard_steel: {
            housing: '#4A5260',
            trim: '#2E333B',
            blade: '#B8C4D0',
            brass: '#D4A24C',
            hazard: '#E59A24',
            base: '#252932',
            glow: '#00E5FF'
        },
        factory_brass: {
            housing: '#3E464F',
            trim: '#2B3038',
            blade: '#D4A24C',
            brass: '#E2B662',
            hazard: '#C94B3B',
            base: '#23262E',
            glow: '#FF9E2C'
        },
        clean_lab: {
            housing: '#C8D2DC',
            trim: '#46505C',
            blade: '#9EB0C2',
            brass: '#B8C4D0',
            hazard: '#2F6FD6',
            base: '#343B46',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasSafetyGrille,
        hasIntakeBlower,
        smoothness: roleProfile.smoothness || 2.45,
        plinthW: 1.66 * S,
        plinthH: 0.18 * S,
        plinthD: 1.66 * S,
        shroudBaseY: 0.16 * S,
        shroudH: 0.62 * S,
        shroudTopY: 0.78 * S,
        rShroudOuter: 0.74 * S,
        rShroudInner: 0.60 * S,
        rLipOuter: 0.80 * S,
        rotorY: 0.48 * S,
        rHub: 0.18 * S,
        rBladeTip: 0.565 * S,
        pipeY: 0.44 * S,
        intakeW: 0.40 * S,
        intakeH: 0.48 * S,
        intakeD: 0.66 * S,
        intakeX: 0.86 * S,
        rGaugeCap: 0.105 * S
    });

    const matBase = makeMat('mat_vent_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matHousing = makeMat('mat_vent_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.46,
        hdrMetalness: 0.80,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_vent_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matBlade = makeMat('mat_vent_blade', 'metal_hardware', {
        color: pal.blade,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRotorTrim = makeMat('mat_vent_rotor_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_vent_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_vent_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.36,
        metalness: 0.10
    });
    const matGlow = makeMat('mat_vent_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_base) matByName.mat_vent_base.color.set(p.base);
        if (matByName.mat_vent_housing) matByName.mat_vent_housing.color.set(p.housing);
        if (matByName.mat_vent_trim) matByName.mat_vent_trim.color.set(p.trim);
        if (matByName.mat_vent_blade) matByName.mat_vent_blade.color.set(p.blade);
        if (matByName.mat_vent_rotor_trim) matByName.mat_vent_rotor_trim.color.set(p.trim);
        if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
        if (matByName.mat_vent_hazard) matByName.mat_vent_hazard.color.set(p.hazard);
        if (matByName.mat_vent_beacon) {
            matByName.mat_vent_beacon.color.set(g);
            setDayEmissive(matByName.mat_vent_beacon, g, 0.30);
            setNightEmissive(matByName.mat_vent_beacon, g, 1.55);
        }
    });

    // Primary Foundation Plinth & Corner Anchor Plates
    const plinth = markNamedPart(makeMesh(
        'vent_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, L.smoothness)),
        matBase
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const anchorPadGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.01 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.020 * S, 0.038 * S], [0, 0.038 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`vent_anchor_pad_${tag}`, anchorPadGeo, matTrim);
            pad.position.set(sx * (L.plinthW * 0.39), L.plinthH + 0.012 * S, sz * (L.plinthD * 0.39));
            animGroup.add(pad);
            const bolt = makeMesh(`vent_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.39), L.plinthH + 0.026 * S, sz * (L.plinthD * 0.39));
            animGroup.add(bolt);
        }
    }
    anchorPadGeo.dispose();
    boltGeo.dispose();

    // Primary Bellmouth Venturi Shroud (watertight double-walled solid ring)
    const shroudProfile = [
        [L.rShroudOuter + 0.04 * S, 0],
        [L.rShroudOuter + 0.04 * S, 0.08 * S],
        [L.rShroudOuter, 0.12 * S],
        [L.rShroudOuter, L.shroudH - 0.10 * S],
        [L.rLipOuter, L.shroudH - 0.045 * S],
        [L.rLipOuter - 0.025 * S, L.shroudH],
        [L.rShroudInner + 0.045 * S, L.shroudH],
        [L.rShroudInner, L.shroudH - 0.065 * S],
        [L.rShroudInner, 0.05 * S],
        [L.rShroudInner + 0.035 * S, 0],
        [L.rShroudOuter + 0.04 * S, 0]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile(shroudProfile, lodSeg(28, 18), null, 34));
    const shroud = markNamedPart(makeMesh('vent_bellmouth_shroud', shroudGeo, matHousing));
    shroud.position.set(0, L.shroudBaseY, 0);
    animGroup.add(shroud);

    // Upper Hazard Accent Collar Band
    const collarProfile = [
        [L.rShroudOuter + 0.018 * S, 0],
        [L.rShroudOuter + 0.018 * S, 0.075 * S],
        [L.rShroudOuter - 0.008 * S, 0.075 * S],
        [L.rShroudOuter - 0.008 * S, 0],
        [L.rShroudOuter + 0.018 * S, 0]
    ];
    const collarMesh = makeMesh('vent_hazard_collar', makeLatheProfile(collarProfile, lodSeg(28, 18), null, 30), matHazard);
    collarMesh.position.set(0, L.shroudBaseY + L.shroudH - 0.19 * S, 0);
    animGroup.add(collarMesh);

    // Internal Plenum Floor & Central Stator Motor Core
    const plenumGeo = makeLatheProfile([
        [0, 0],
        [L.rShroudInner + 0.03 * S, 0],
        [L.rShroudInner + 0.03 * S, 0.07 * S],
        [L.rHub * 1.45, 0.09 * S],
        [0, 0.09 * S]
    ], lodSeg(20, 12));
    const plenumFloor = makeMesh('vent_plenum_floor', plenumGeo, matTrim);
    plenumFloor.position.set(0, L.shroudBaseY + 0.01 * S, 0);
    animGroup.add(plenumFloor);

    const statorGeo = makeLatheProfile([
        [0, 0],
        [L.rHub * 1.15, 0],
        [L.rHub * 1.12, 0.14 * S],
        [L.rHub * 0.88, 0.24 * S],
        [L.rHub * 0.45, 0.28 * S],
        [0, 0.28 * S]
    ], lodSeg(16, 10));
    const stator = markNamedPart(makeMesh('vent_motor_stator', statorGeo, matTrim));
    stator.position.set(0, L.shroudBaseY + 0.07 * S, 0);
    animGroup.add(stator);

    // Four Radial Stator Support Struts (below rotor sweep plane)
    const strutY = L.shroudBaseY + 0.16 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [Math.cos(ang) * (L.rHub * 0.92), strutY, Math.sin(ang) * (L.rHub * 0.92)];
        const pB = [Math.cos(ang) * (L.rShroudInner + 0.03 * S), strutY, Math.sin(ang) * (L.rShroudInner + 0.03 * S)];
        makeStrutBetween(`vent_stator_strut_${i + 1}`, pA, pB, [0.032 * S, 0.026 * S], matTrim, {
            embed: 0.015 * S,
            radialSeg: 8,
            parent: animGroup
        });
    }

    // Four Exterior Diagonal Buttress Ribs (45/135/225/315 deg)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, 0.18 * S, 0.018 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`vent_buttress_rib_${i + 1}`, ribGeo, matTrim);
        const rRib = L.rShroudOuter + 0.01 * S;
        rib.position.set(Math.sin(ang) * rRib, L.shroudBaseY + 0.23 * S, Math.cos(ang) * rRib);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Front (+Z) Caution Nameplate Housing + 512px Stencil Decal
    const frontBox = markNamedPart(makeMesh(
        'vent_front_nameplate_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.14 * S, 0.018 * S, 2, 2.5)),
        matTrim
    ));
    frontBox.position.set(0, L.shroudBaseY + 0.24 * S, L.rShroudOuter + 0.02 * S);
    animGroup.add(frontBox);

    const matStencil = makeCanvasDecal('mat_vent_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - 42, 42);
            ctx2d.lineTo(x - 42, 42);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 42);
            ctx2d.lineTo(x + stripeW, h - 42);
            ctx2d.lineTo(x + stripeW - 42, h);
            ctx2d.lineTo(x - 42, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 54, w - 36, h - 108);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UPDRAFT', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CAUTION HIGH FLOW', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08 });
    mountSurfaceDecal('vent_front_caution_decal', frontBox, matStencil, [0.48 * S, 0.22 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Rear (-Z) Electrical Junction Box & Cooling Fins (back_34 detail)
    const rearBox = markNamedPart(makeMesh(
        'vent_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.38 * S, 0.20 * S, 0.022 * S, 2, 2.5)),
        matHousing
    ));
    rearBox.position.set(0, L.shroudBaseY + 0.26 * S, -(L.rShroudOuter + 0.02 * S));
    animGroup.add(rearBox);

    const finGeo = makeRoundedBox(0.42 * S, 0.026 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`vent_rear_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, L.shroudBaseY + 0.14 * S + f * 0.075 * S, -(L.rShroudOuter + 0.13 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Left (-X) Pipe Port Flange (OD = 0.25 * S)
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0],
        [0.165 * S, 0],
        [0.165 * S, 0.042 * S],
        [0.125 * S, 0.042 * S],
        [0.125 * S, 0.18 * S],
        [0.085 * S, 0.18 * S],
        [0.085 * S, 0]
    ], lodSeg(16, 10));
    const portLeft = markNamedPart(makeMesh('vent_pipe_flange_l', flangeGeo, matTrim));
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(-(L.rShroudOuter - 0.03 * S), L.pipeY, 0);
    animGroup.add(portLeft);

    // Asymmetric Status Beacon Mast (back-left corner of plinth, clear of rotor sweep)
    const beaconX = -0.64 * S;
    const beaconZ = -0.64 * S;
    const beaconMast = makeMesh(
        'vent_beacon_mast',
        makeLatheProfile([
            [0, 0],
            [0.075 * S, 0],
            [0.065 * S, 0.05 * S],
            [0.036 * S, 0.07 * S],
            [0.036 * S, 0.62 * S],
            [0.068 * S, 0.64 * S],
            [0.068 * S, 0.68 * S],
            [0, 0.68 * S]
        ], lodSeg(12, 8)),
        matTrim
    );
    beaconMast.position.set(beaconX, L.plinthH - 0.015 * S, beaconZ);
    animGroup.add(beaconMast);

    const beaconCore = makeMesh('vent_beacon_core', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
    beaconCore.position.set(beaconX, L.plinthH + 0.715 * S, beaconZ);
    animGroup.add(beaconCore);

    const beaconDome = makeMesh(
        'vent_beacon_dome',
        makeLatheProfile([
            [0.064 * S, 0],
            [0.064 * S, 0.065 * S],
            [0.050 * S, 0.11 * S],
            [0.024 * S, 0.132 * S],
            [0, 0.138 * S]
        ], lodSeg(12, 8)),
        matGlass,
        false
    );
    beaconDome.position.set(beaconX, L.plinthH + 0.66 * S, beaconZ);
    animGroup.add(beaconDome);

    // Rotary Fan Blade Assembly (Strictly Centered on rotor_pivot [0, L.rotorY, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.09 * S],
        [L.rHub, -0.09 * S],
        [L.rHub, 0.03 * S],
        [L.rHub * 0.82, 0.11 * S],
        [L.rHub * 0.35, 0.16 * S],
        [0, 0.175 * S]
    ], lodSeg(18, 12));
    rotorPivot.add(markNamedPart(makeMesh('vent_rotor_hub', hubGeo, matBlade)));

    const hubCollarGeo = makeLatheProfile([
        [L.rHub - 0.01 * S, -0.075 * S],
        [L.rHub + 0.022 * S, -0.075 * S],
        [L.rHub + 0.022 * S, 0.015 * S],
        [L.rHub - 0.01 * S, 0.015 * S],
        [L.rHub - 0.01 * S, -0.075 * S]
    ], lodSeg(18, 12));
    rotorPivot.add(makeMesh('vent_rotor_collar', hubCollarGeo, matRotorTrim));

    // Pitched Airfoil Fan Blades (radial_y AO safe)
    const bladePath = [
        [L.rHub * 0.80, 0, 0],
        [L.rHub + (L.rBladeTip - L.rHub) * 0.35, 0.008 * S, 0],
        [L.rHub + (L.rBladeTip - L.rHub) * 0.72, 0.012 * S, 0],
        [L.rBladeTip, 0.006 * S, 0]
    ];
    const bladeStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.030 * S, chord: 0.15 * S, twistDeg: 32 },
        { t: 0.35, profile: 'airfoil', thickness: 0.026 * S, chord: 0.21 * S, twistDeg: 26 },
        { t: 0.72, profile: 'airfoil', thickness: 0.022 * S, chord: 0.23 * S, twistDeg: 20 },
        { t: 1.0, profile: 'airfoil', thickness: 0.016 * S, chord: 0.19 * S, twistDeg: 15 }
    ];
    const bladeGeo = makeLoftSurface(bladePath, bladeStations, {
        tubularSeg: lodSeg(10, 6),
        radialSeg: lodSeg(12, 8),
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1]
    });
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const blade = makeMesh(`vent_rotor_blade_${b + 1}`, bladeGeo, matBlade);
        blade.rotation.y = ang;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Optional Top Safety Louver Grille (hasSafetyGrille structure knob)
    if (L.hasSafetyGrille) {
        const grilleY = L.shroudTopY - 0.032 * S;
        const ringRadii = [0.28 * S, 0.46 * S];
        for (let rIdx = 0; rIdx < ringRadii.length; rIdx++) {
            const rGeo = new THREE.TorusGeometry(ringRadii[rIdx], 0.016 * S, 8, lodSeg(24, 14));
            rGeo.rotateX(Math.PI * 0.5);
            const ring = makeMesh(`vent_grille_ring_${rIdx + 1}`, rGeo, matTrim);
            ring.position.set(0, grilleY, 0);
            animGroup.add(ring);
            rGeo.dispose();
        }
        const barLen = (L.rShroudInner + 0.025 * S) * 2;
        const barGeoX = makeRoundedBox(barLen, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5);
        const barX = makeMesh('vent_grille_bar_x', barGeoX, matTrim);
        barX.position.set(0, grilleY + 0.010 * S, 0);
        animGroup.add(barX);
        barGeoX.dispose();

        const barGeoZ = makeRoundedBox(0.026 * S, 0.022 * S, barLen, 0.005 * S, 1, 2.5);
        const barZ = makeMesh('vent_grille_bar_z', barGeoZ, matTrim);
        barZ.position.set(0, grilleY - 0.010 * S, 0);
        animGroup.add(barZ);
        barGeoZ.dispose();

        const centerCap = makeMesh(
            'vent_grille_center_cap',
            makeLatheProfile([[0, -0.022 * S], [0.085 * S, -0.022 * S], [0.085 * S, 0.014 * S], [0.068 * S, 0.026 * S], [0, 0.026 * S]], 12),
            matBrass
        );
        centerCap.position.set(0, grilleY + 0.006 * S, 0);
        animGroup.add(centerCap);
    }

    // Optional Side Intake Manifold + Pressure Gauge (hasIntakeBlower structure knob)
    if (L.hasIntakeBlower) {
        const intakeBox = markNamedPart(makeMesh(
            'vent_intake_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(L.intakeW, L.intakeH, L.intakeD, 0.028 * S, 2, L.smoothness)),
            matHousing
        ));
        intakeBox.position.set(L.intakeX, L.plinthH + L.intakeH * 0.5 - 0.015 * S, 0);
        animGroup.add(intakeBox);

        const ductBridge = makeMesh(
            'vent_intake_throat',
            makeRoundedBox(0.24 * S, 0.34 * S, 0.44 * S, 0.016 * S, 1, 2.5),
            matTrim
        );
        ductBridge.position.set(L.rShroudOuter - 0.02 * S, L.plinthH + 0.22 * S, 0);
        animGroup.add(ductBridge);

        const sideRecess = makeMesh(
            'vent_intake_louver_panel',
            makeRecessedPanel(0.07 * S, 0.30 * S, 0.46 * S, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: '+x' }),
            matTrim
        );
        sideRecess.position.set(L.intakeX + L.intakeW * 0.5 + 0.012 * S, L.plinthH + L.intakeH * 0.5 - 0.015 * S, 0);
        animGroup.add(sideRecess);

        const portRight = markNamedPart(makeMesh('vent_pipe_flange_r', flangeGeo, matTrim));
        portRight.rotation.z = -Math.PI * 0.5;
        portRight.position.set(L.intakeX + L.intakeW * 0.5 - 0.01 * S, L.pipeY, 0);
        animGroup.add(portRight);

        // Circular Pressure Gauge on Front (+Z) Face of Intake Manifold
        const gaugeHostGeo = makeLatheProfile([
            [0, 0],
            [L.rGaugeCap + 0.015 * S, 0],
            [L.rGaugeCap + 0.015 * S, 0.045 * S],
            [L.rGaugeCap, 0.055 * S],
            [0, 0.055 * S]
        ], lodSeg(16, 10));
        gaugeHostGeo.rotateX(Math.PI * 0.5);
        const gaugeHost = makeMesh('vent_gauge_housing', gaugeHostGeo, matBrass);
        gaugeHost.position.set(L.intakeX, L.plinthH + L.intakeH * 0.62, L.intakeD * 0.5 - 0.01 * S);
        animGroup.add(gaugeHost);

        const matGauge = makeCanvasDecal('mat_vent_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#E59A24';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.75, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PSI', w * 0.5, h * 0.74, w * 0.5);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25
        });
        const gaugeDialSize = L.rGaugeCap * 2 * 0.88;
        mountSurfaceDecal('vent_pressure_gauge_dial', gaugeHost, matGauge, [gaugeDialSize, gaugeDialSize], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const ledStrip = makeMesh('vent_intake_status_led', makeRoundedBox(0.18 * S, 0.028 * S, 0.025 * S, 0.006 * S, 1, 2.4), matGlow, false);
        ledStrip.position.set(L.intakeX, L.plinthH + L.intakeH * 0.22, L.intakeD * 0.5 + 0.008 * S);
        animGroup.add(ledStrip);
    } else {
        const portRight = markNamedPart(makeMesh('vent_pipe_flange_r', flangeGeo, matTrim));
        portRight.rotation.z = -Math.PI * 0.5;
        portRight.position.set(L.rShroudOuter - 0.03 * S, L.pipeY, 0);
        animGroup.add(portRight);
    }
    flangeGeo.dispose();

    // Standard Pipe & Updraft VFX Sockets + Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rShroudOuter + 0.15 * S), L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    const rightPortX = L.hasIntakeBlower ? (L.intakeX + L.intakeW * 0.5 + 0.17 * S) : (L.rShroudOuter + 0.15 * S);
    addSocket('port_b', animGroup, [rightPortX, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.shroudTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_vent_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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