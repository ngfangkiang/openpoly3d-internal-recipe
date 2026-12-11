// Asset: rocket_landing_leg | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (articulated leg + telescoping piston + rotary drive gear)
// Authoring: Procedural Three.js r187+ WebGL2/WebGPU-safe modular recipe

export const meta = {
    id: 'rocket_landing_leg',
    name: 'Rocket Landing Leg',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_deploy', 'pipe_ports'],
    sceneTags: ['rocket', 'landing_leg', 'aerospace', 'space', 'hydraulic', 'thruster', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'carbon_stealth', 'lunar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        hasThrusterPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Deployed',
            values: { colorway: 'orbital_white', accentColor: '', legLength: 1.0, hasHeatShield: true, hasThrusterPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Truss',
            values: { colorway: 'carbon_stealth', accentColor: '', legLength: 0.84, hasHeatShield: false, hasThrusterPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Lunar Foil Leg',
            values: { colorway: 'lunar_gold', accentColor: '', legLength: 1.2, hasHeatShield: true, hasThrusterPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pad Telemetry',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', legLength: 1.05, hasHeatShield: true, hasThrusterPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth Exposed A-Frame',
            values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', legLength: 1.0, hasHeatShield: false, hasThrusterPod: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_booster_stage', 'rcs_thruster_cluster', 'lunar_cargo_lander', 'launch_pad_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'carbon_stealth', 'lunar_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legLength = clamp(options.legLength, 0.82, 1.22, 1.0);
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const hasThrusterPod = options.hasThrusterPod !== undefined ? Boolean(options.hasThrusterPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legLength, hasHeatShield, hasThrusterPod, nightMode, scale: S });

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
        orbital_white: {
            armor: '#E6ECF2',
            frame: '#3A414A',
            thermal: '#2B3038',
            gear: '#D4A24C',
            chrome: '#DCE4EC',
            rubber: '#23272F',
            glow: '#00E5FF'
        },
        carbon_stealth: {
            armor: '#363D47',
            frame: '#232830',
            thermal: '#1E222A',
            gear: '#B8C4D0',
            chrome: '#C8D4E0',
            rubber: '#1C2026',
            glow: '#FF9E2C'
        },
        lunar_gold: {
            armor: '#D6A448',
            frame: '#3E4550',
            thermal: '#2D323A',
            gear: '#E6C272',
            chrome: '#DCE4EC',
            rubber: '#252930',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hingeYRaw = 0.48 * S;
    const ankleYRaw = 0.14 * S;
    const reachZRaw = 1.22 * S * legLength;
    const legDyRaw = ankleYRaw - hingeYRaw;
    const strutLenRaw = Math.hypot(legDyRaw, reachZRaw);
    const legPitchRaw = Math.atan2(-legDyRaw, reachZRaw);

    const L = strictLayout({
        S,
        legLength,
        hullW: 0.72 * S,
        hullH: 1.72 * S,
        hullD: 0.34 * S,
        hullZ: -0.58 * S,
        hullBotY: 0.24 * S,
        hullMidY: 0.24 * S + 0.86 * S,
        hullTopY: 0.24 * S + 1.72 * S,
        hingeY: hingeYRaw,
        hingeZ: -0.34 * S,
        clevisHalfW: 0.24 * S,
        ankleHalfW: 0.11 * S,
        ankleY: ankleYRaw,
        reachZ: reachZRaw,
        strutLen: strutLenRaw,
        legPitch: legPitchRaw,
        upperMountY: 1.66 * S,
        upperMountZ: -0.32 * S,
        rGear: 0.16 * S,
        rPad: 0.36 * S,
        rTank: 0.115 * S,
        rFlange: 0.095 * S,
        manifoldY: 1.22 * S,
        manifoldZ: -0.36 * S
    });

    const matArmor = makeMat('mat_leg_armor', 'primary_surface', {
        color: pal.armor,
        roughness: colorway === 'lunar_gold' ? 0.34 : 0.44,
        metalness: colorway === 'lunar_gold' ? 0.52 : 0.14,
        hdrMetalness: colorway === 'lunar_gold' ? 0.86 : 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_leg_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'carbon_weave'
    });
    const matThermal = makeMat('mat_leg_thermal', 'secondary_trim', {
        color: pal.thermal,
        roughness: 0.68,
        metalness: 0.12,
        microKind: 'carbon_weave'
    });
    const matChrome = makeMat('mat_leg_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_leg_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_leg_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_leg_beacon', 'emissive_core', {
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

    const matGaugeDecal = makeCanvasDecal('mat_leg_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });

    const matStencilDecal = makeCanvasDecal('mat_leg_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 8, 42);
            ctx2d.lineTo(i * 64 - 24, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LL-04', w * 0.5, h * 0.58, w * 0.84);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HYD 340 BAR // LOCK', w * 0.5, h * 0.84, w * 0.86);
    }, {
        width: 512,
        height: 256,
        roughness: 0.45,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leg_armor) {
            matByName.mat_leg_armor.color.set(p.armor);
            const isGold = applied.colorway === 'lunar_gold';
            setBasePbr(matByName.mat_leg_armor, {
                roughness: isGold ? 0.34 : 0.44,
                metalness: isGold ? 0.52 : 0.14,
                hdrMetalness: isGold ? 0.86 : 0.24
            });
        }
        if (matByName.mat_leg_frame) matByName.mat_leg_frame.color.set(p.frame);
        if (matByName.mat_leg_thermal) matByName.mat_leg_thermal.color.set(p.thermal);
        if (matByName.mat_leg_gear) matByName.mat_leg_gear.color.set(p.gear);
        if (matByName.mat_leg_chrome) matByName.mat_leg_chrome.color.set(p.chrome);
        if (matByName.mat_leg_rubber) matByName.mat_leg_rubber.color.set(p.rubber);
        if (matByName.mat_leg_beacon) {
            matByName.mat_leg_beacon.color.set(g);
            setDayEmissive(matByName.mat_leg_beacon, g, 0.30);
            setNightEmissive(matByName.mat_leg_beacon, g, 1.55);
        }
        if (matByName.mat_leg_gauge_decal) {
            setDayEmissive(matByName.mat_leg_gauge_decal, g, 0.22);
            setNightEmissive(matByName.mat_leg_gauge_decal, g, 1.25);
        }
        if (matByName.mat_leg_stencil_decal) {
            setDayEmissive(matByName.mat_leg_stencil_decal, g, 0.12);
            setNightEmissive(matByName.mat_leg_stencil_decal, g, 0.85);
        }
    });

    // ---- 1. Booster Hull Mounting Bulkhead (Primary Static Base) ----
    const bulkhead = markNamedPart(makeMesh(
        'hull_bulkhead_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.05 * S, 2, 2.5)),
        matArmor
    ));
    bulkhead.position.set(0, L.hullMidY, L.hullZ);
    animGroup.add(bulkhead);

    const topCap = markNamedPart(makeMesh(
        'hull_top_aero_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.92, 0.16 * S, L.hullD * 0.90, 0.04 * S, 2, 2.45, 0.78)),
        matThermal
    ));
    topCap.position.set(0, L.hullTopY + 0.06 * S, L.hullZ);
    animGroup.add(topCap);

    const lowerBumper = markNamedPart(makeMesh(
        'hull_lower_skirt_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.94, 0.14 * S, L.hullD * 0.94, 0.03 * S, 2, 2.5)),
        matThermal
    ));
    lowerBumper.position.set(0, L.hullBotY - 0.03 * S, L.hullZ);
    animGroup.add(lowerBumper);

    const rearBay = makeMesh(
        'hull_rear_service_bay',
        makeRecessedPanel(0.46 * S, 0.82 * S, 0.07 * S, 0.045 * S, 0.035 * S, 0.01 * S, { face: '-z' }),
        matFrame
    );
    rearBay.position.set(0, L.hullMidY - 0.04 * S, L.hullZ - L.hullD * 0.5 - 0.025 * S);
    animGroup.add(rearBay);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.hullH * 0.88, 0.08 * S, 0.016 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`hull_rear_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sgn * (L.hullW * 0.38), L.hullMidY, L.hullZ - L.hullD * 0.5 - 0.02 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.24 * S, 0.26 * S, 0.022 * S, 2, 2.55));
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`hull_clevis_lug_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matFrame);
        lug.position.set(sgn * (L.clevisHalfW + 0.065 * S), L.hingeY, L.hingeZ - 0.06 * S);
        animGroup.add(lug);
    }
    trunnionGeo.dispose();

    const axlePinGeo = makeLatheProfile([
        [0, -L.clevisHalfW - 0.14 * S],
        [0.056 * S, -L.clevisHalfW - 0.14 * S],
        [0.056 * S, -L.clevisHalfW - 0.11 * S],
        [0.042 * S, -L.clevisHalfW - 0.11 * S],
        [0.042 * S, L.clevisHalfW + 0.11 * S],
        [0.056 * S, L.clevisHalfW + 0.11 * S],
        [0.056 * S, L.clevisHalfW + 0.14 * S],
        [0, L.clevisHalfW + 0.14 * S]
    ], 14);
    const axlePin = markNamedPart(makeMesh('hull_hinge_axle_pin', axlePinGeo, matChrome));
    axlePin.rotation.z = -Math.PI * 0.5;
    axlePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(axlePin);
    axlePinGeo.dispose();

    const upperClevis = markNamedPart(makeMesh(
        'hull_upper_piston_clevis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.24 * S, 0.026 * S, 2, 2.55)),
        matFrame
    ));
    upperClevis.position.set(0, L.upperMountY, L.upperMountZ - 0.06 * S);
    animGroup.add(upperClevis);

    const upperPinGeo = makeLatheProfile([
        [0, -0.155 * S], [0.045 * S, -0.155 * S], [0.045 * S, 0.155 * S], [0, 0.155 * S]
    ], 12);
    const upperPin = makeMesh('hull_upper_piston_pin', upperPinGeo, matChrome);
    upperPin.rotation.z = -Math.PI * 0.5;
    upperPin.position.set(0, L.upperMountY, L.upperMountZ);
    animGroup.add(upperPin);
    upperPinGeo.dispose();

    // Hydraulic Drive Manifold & Rotary Drive Gear (rotary_mechanism mandatory pivot)
    const manifold = markNamedPart(makeMesh(
        'hull_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.34 * S, 0.18 * S, 0.028 * S, 2, 2.55)),
        matFrame
    ));
    manifold.position.set(0, L.manifoldY, L.manifoldZ);
    animGroup.add(manifold);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.11 * S, L.manifoldY, L.manifoldZ + 0.115 * S], {
        role: 'hydraulic_drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('mach_drive_cog', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.042 * S], [0.064 * S, -0.042 * S], [0.064 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('mach_drive_hub', hubGeo, matChrome));
    hubGeo.dispose();

    const dialPodGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.042 * S], [0.082 * S, 0.048 * S], [0, 0.048 * S]
    ], 16);
    const dialPod = makeMesh('hull_pressure_dial_pod', dialPodGeo, matThermal);
    dialPod.rotation.x = Math.PI * 0.5;
    dialPod.position.set(-0.14 * S, L.manifoldY, L.manifoldZ + 0.085 * S);
    animGroup.add(dialPod);
    dialPodGeo.dispose();

    mountSurfaceDecal('hull_pressure_gauge_face', dialPod, matGaugeDecal, [0.14 * S, 0.14 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const dialRimGeo = new THREE.TorusGeometry(0.084 * S, 0.010 * S, 8, 16);
    const dialRim = makeMesh('hull_pressure_dial_rim', dialRimGeo, matGear);
    dialRim.position.set(-0.14 * S, L.manifoldY, L.manifoldZ + 0.132 * S);
    animGroup.add(dialRim);
    dialRimGeo.dispose();

    // Twin Umbilical Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 1.15, 0],
        [L.rFlange * 1.15, 0.035 * S],
        [L.rFlange * 0.82, 0.035 * S],
        [L.rFlange * 0.82, 0.14 * S],
        [L.rFlange * 0.58, 0.14 * S],
        [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`hull_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.hullW * 0.48), L.hullBotY + 0.52 * S, L.hullZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Top Status Beacon
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const beaconBase = makeMesh('hull_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.18 * S, L.hullTopY + 0.13 * S, L.hullZ);
    const beaconDome = makeMesh('hull_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 8), matBeacon, false);
    beaconDome.position.set(-0.18 * S, L.hullTopY + 0.19 * S, L.hullZ);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Side Telemetry Antenna & Conduit (Asymmetry on -X side)
    const conduitPts = [
        [-0.24 * S, L.manifoldY, L.manifoldZ],
        [-0.39 * S, L.manifoldY - 0.08 * S, L.hullZ + 0.08 * S],
        [-0.40 * S, L.hullBotY + 0.68 * S, L.hullZ + 0.06 * S],
        [-0.36 * S, L.hullBotY + 0.52 * S, L.hullZ]
    ];
    const conduit = makeMesh('hull_hyd_conduit_r', makeTaperedTube(conduitPts, 0.022 * S, 12, 8), matChrome);
    animGroup.add(conduit);

    const antennaMast = makeStrutBetween(
        'hull_telemetry_antenna',
        [-0.26 * S, L.hullTopY + 0.10 * S, L.hullZ - 0.06 * S],
        [-0.30 * S, L.hullTopY + 0.50 * S, L.hullZ - 0.10 * S],
        [0.016 * S, 0.008 * S],
        matChrome,
        { embed: 0.02 * S, parent: animGroup }
    );
    const antennaTip = makeMesh('hull_antenna_tip', new THREE.SphereGeometry(0.020 * S, 8, 6), matBeacon, false);
    antennaTip.position.set(-0.30 * S, L.hullTopY + 0.51 * S, L.hullZ - 0.10 * S);
    animGroup.add(antennaTip);

    // Optional Macro Asymmetric RCS Thruster Pod & Helium Accumulator (+X side)
    if (hasThrusterPod) {
        const tankGeo = makeLatheProfile([
            [0, -0.34 * S],
            [L.rTank * 0.72, -0.32 * S],
            [L.rTank, -0.24 * S],
            [L.rTank, 0.24 * S],
            [L.rTank * 0.72, 0.32 * S],
            [0, 0.34 * S]
        ], 14);
        const tankMesh = markNamedPart(makeMesh('pod_helium_accumulator', tankGeo, matArmor));
        tankMesh.position.set(L.hullW * 0.5 + L.rTank + 0.02 * S, L.hullMidY + 0.16 * S, L.hullZ + 0.02 * S);
        animGroup.add(tankMesh);
        tankGeo.dispose();

        const strapGeo = makeRoundedBox(L.rTank * 2.15, 0.045 * S, L.rTank * 2.15, 0.012 * S, 1, 2.5);
        for (const dy of [-0.15 * S, 0.15 * S]) {
            const strap = makeMesh(`pod_tank_strap_${dy > 0 ? 'top' : 'bot'}`, strapGeo, matFrame);
            strap.position.set(L.hullW * 0.5 + L.rTank * 0.75, L.hullMidY + 0.16 * S + dy, L.hullZ + 0.02 * S);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const rcsHousing = markNamedPart(makeMesh(
            'pod_rcs_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.5)),
            matThermal
        ));
        rcsHousing.position.set(L.hullW * 0.5 + 0.09 * S, L.hullTopY - 0.14 * S, L.hullZ + 0.03 * S);
        animGroup.add(rcsHousing);

        const nozzleGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.028 * S, 0.04 * S],
            [0.062 * S, 0.14 * S],
            [0.052 * S, 0.14 * S],
            [0, 0.04 * S]
        ], 12);
        const nozzleSide = makeMesh('pod_rcs_nozzle_side', nozzleGeo, matChrome);
        nozzleSide.rotation.z = -Math.PI * 0.5;
        nozzleSide.position.set(L.hullW * 0.5 + 0.18 * S, L.hullTopY - 0.14 * S, L.hullZ + 0.03 * S);
        const nozzleFwd = makeMesh('pod_rcs_nozzle_fwd', nozzleGeo, matChrome);
        nozzleFwd.rotation.x = Math.PI * 0.5;
        nozzleFwd.position.set(L.hullW * 0.5 + 0.09 * S, L.hullTopY - 0.14 * S, L.hullZ + 0.13 * S);
        animGroup.add(nozzleSide, nozzleFwd);
        nozzleGeo.dispose();

        addSocket('thruster_fx', animGroup, [L.hullW * 0.5 + 0.32 * S, L.hullTopY - 0.14 * S, L.hullZ + 0.03 * S], [0, Math.PI * 0.5, 0], {
            accepts: ['vfx_thruster']
        });
    }

    // ---- 2. Articulated Main A-Frame Landing Leg ----
    const legHingePivot = markNamedPart(mountPivotAtLocal('leg_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'landing_leg_hinge',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-65, 10] }
    }));
    const legOffset = makeOffsetGroup(legHingePivot, 'leg_hinge_offset', { rot: [L.legPitch, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `leg_aframe_strut_${tag}`,
            [sgn * L.clevisHalfW, 0, 0],
            [sgn * L.ankleHalfW, 0, L.strutLen],
            [0.056 * S, 0.042 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 10, parent: legOffset }
        );
        const rootCuff = makeMesh(
            `leg_clevis_cuff_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.16 * S, 0.02 * S, 1, 2.5)),
            matArmor
        );
        rootCuff.position.set(sgn * L.clevisHalfW, 0, 0.04 * S);
        legOffset.add(rootCuff);
    }

    const crossZ1 = L.strutLen * 0.32;
    const crossW1 = (L.clevisHalfW * 0.68 + L.ankleHalfW * 0.32) * 2.0;
    const crossBar1 = makeMesh('leg_cross_brace_1', bakeConvexEdgeHighlight(makeRoundedBox(crossW1, 0.068 * S, 0.075 * S, 0.016 * S, 1, 2.5)), matFrame);
    crossBar1.position.set(0, 0, crossZ1);
    legOffset.add(crossBar1);

    const crossZ2 = L.strutLen * 0.62;
    const crossW2 = (L.clevisHalfW * 0.38 + L.ankleHalfW * 0.62) * 2.0;
    const pistonYoke = markNamedPart(makeMesh('leg_piston_yoke', bakeConvexEdgeHighlight(makeRoundedBox(crossW2 + 0.04 * S, 0.11 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matFrame));
    pistonYoke.position.set(0, 0.02 * S, crossZ2);
    legOffset.add(pistonYoke);

    makeStrutBetween(
        'leg_diag_truss',
        [-crossW1 * 0.44, 0, crossZ1],
        [crossW2 * 0.44, 0, crossZ2],
        0.024 * S,
        matChrome,
        { embed: 0.02 * S, radialSeg: 8, parent: legOffset }
    );

    const ankleKnuckle = markNamedPart(makeMesh(
        'leg_ankle_knuckle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ankleHalfW * 2.4, 0.13 * S, 0.16 * S, 0.026 * S, 2, 2.5)),
        matFrame
    ));
    ankleKnuckle.position.set(0, 0, L.strutLen - 0.02 * S);
    legOffset.add(ankleKnuckle);

    // Optional Aerodynamic Thermal Clamshell Fairing (structure knob)
    if (hasHeatShield) {
        const shieldPath = [
            [0, 0.055 * S, 0.10 * S],
            [0, 0.062 * S, L.strutLen * 0.42],
            [0, 0.055 * S, L.strutLen * 0.74],
            [0, 0.048 * S, L.strutLen - 0.10 * S]
        ];
        const shieldStations = [
            { t: 0.0, profile: 'd_trim', scaleX: 0.075 * S, scaleY: L.clevisHalfW * 1.18 },
            { t: 0.45, profile: 'd_trim', scaleX: 0.092 * S, scaleY: (L.clevisHalfW * 0.58 + L.ankleHalfW * 0.42) * 1.24 },
            { t: 0.80, profile: 'd_trim', scaleX: 0.072 * S, scaleY: (L.clevisHalfW * 0.24 + L.ankleHalfW * 0.76) * 1.20 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.048 * S, scaleY: L.ankleHalfW * 1.25 }
        ];
        const shieldGeo = makeLoftSurface(shieldPath, shieldStations, {
            tubularSeg: 14,
            radialSeg: 12,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0],
            smoothCapNormals: true
        });
        const shieldMesh = markNamedPart(makeMesh('leg_aero_heatshield', shieldGeo, matArmor));
        legOffset.add(shieldMesh);

        const ribGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.045 * S, 0.008 * S, 1, 2.5);
        for (const frac of [0.28, 0.56]) {
            const rib = makeMesh(`leg_shield_rib_${frac < 0.4 ? '1' : '2'}`, ribGeo, matThermal);
            rib.position.set(0, 0.115 * S, L.strutLen * frac);
            legOffset.add(rib);
        }
        ribGeo.dispose();

        const stencilPlate = makeMesh(
            'leg_stencil_plate',
            makeRoundedBox(0.24 * S, 0.018 * S, 0.14 * S, 0.004 * S, 1, 2.6),
            matThermal
        );
        stencilPlate.position.set(0, 0.132 * S, L.strutLen * 0.42);
        legOffset.add(stencilPlate);
        mountSurfaceDecal('leg_serial_stencil', stencilPlate, matStencilDecal, [0.22 * S, 0.11 * S], {
            face: '+y',
            surfaceOffset: 0.0045 * S,
            parent: legOffset
        });
    } else {
        mountSurfaceDecal('hull_front_serial_stencil', bulkhead, matStencilDecal, [0.42 * S, 0.21 * S], {
            face: '+z',
            offsetUV: [0, -0.18 * S],
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });
    }

    // ---- 3. Telescoping Hydraulic Deployment Piston (look_at_pair) ----
    animGroup.updateMatrixWorld(true);
    const piston = buildTelescopingPiston(
        'leg_hydraulic_piston',
        animGroup,
        [0, L.upperMountY, L.upperMountZ],
        legOffset,
        [0, 0.068 * S, crossZ2],
        [0.064 * S, 0.038 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.025 * S, overlapRatio: 0.35, maxStrokeRatio: 1.55 }
    );

    const cylCollarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.082 * S, 0], [0.082 * S, 0.075 * S], [0.062 * S, 0.075 * S]
    ], 14);
    cylCollarGeo.rotateX(Math.PI * 0.5);
    const cylCollar = makeMesh('leg_piston_seal_collar', cylCollarGeo, matGear);
    cylCollar.position.set(0, 0, piston.restLengthMeters * 0.52);
    piston.cylPivot.add(cylCollar);
    cylCollarGeo.dispose();

    // ---- 4. Articulated Crush-Core Landing Footpad ----
    const footpadPivot = markNamedPart(mountPivotAtLocal('footpad_pivot', legOffset, [0, 0, L.strutLen], {
        role: 'footpad_gimbal',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-28, 28], z: [-18, 18] }
    }));
    const footpadOffset = makeOffsetGroup(footpadPivot, 'footpad_offset', { rot: [-L.legPitch, 0, 0] });

    const padDishGeo = makeLatheProfile([
        [0, -L.ankleY + 0.024 * S],
        [L.rPad * 0.94, -L.ankleY + 0.024 * S],
        [L.rPad, -L.ankleY + 0.048 * S],
        [L.rPad * 0.88, -L.ankleY + 0.092 * S],
        [L.rPad * 0.46, -L.ankleY + 0.115 * S],
        [0, -L.ankleY + 0.115 * S]
    ], 16);
    const padDish = markNamedPart(makeMesh('footpad_armor_dish', padDishGeo, matArmor));
    footpadOffset.add(padDish);
    padDishGeo.dispose();

    const treadGeo = makeLatheProfile([
        [0, -L.ankleY],
        [L.rPad * 0.96, -L.ankleY],
        [L.rPad * 0.99, -L.ankleY + 0.026 * S],
        [0, -L.ankleY + 0.026 * S]
    ], 16);
    const padTread = markNamedPart(makeMesh('footpad_rubber_tread', treadGeo, matRubber));
    footpadOffset.add(padTread);
    treadGeo.dispose();

    const crushCoreGeo = makeLatheProfile([
        [0, -L.ankleY + 0.09 * S],
        [0.115 * S, -L.ankleY + 0.09 * S],
        [0.095 * S, -L.ankleY + 0.125 * S],
        [0.110 * S, -L.ankleY + 0.150 * S],
        [0.088 * S, 0.02 * S],
        [0, 0.02 * S]
    ], 14);
    const crushCore = makeMesh('footpad_crush_bellows', crushCoreGeo, matChrome);
    footpadOffset.add(crushCore);
    crushCoreGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.062 * S, 0.14 * S, 0.014 * S, 1, 2.5));
    const boltGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.038 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = Math.sin(ang) * (L.rPad * 0.80);
        const cz = Math.cos(ang) * (L.rPad * 0.80);
        const cleat = makeMesh(`footpad_anchor_cleat_${i + 1}`, cleatGeo, matThermal);
        cleat.position.set(cx, -L.ankleY + 0.068 * S, cz);
        cleat.rotation.y = ang;
        footpadOffset.add(cleat);

        const bolt = makeMesh(`footpad_rim_bolt_${i + 1}`, boltGeo, matGear);
        bolt.position.set(Math.sin(ang) * (L.rPad * 0.58), -L.ankleY + 0.108 * S, Math.cos(ang) * (L.rPad * 0.58));
        footpadOffset.add(bolt);
    }
    cleatGeo.dispose();
    boltGeo.dispose();

    const padLedGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const padLed = makeMesh('footpad_landing_led', padLedGeo, matBeacon, false);
    padLed.position.set(0, -L.ankleY + 0.068 * S, L.rPad * 0.94);
    footpadOffset.add(padLed);
    padLedGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.hullW * 0.48 - 0.14 * S, L.hullBotY + 0.52 * S, L.hullZ], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.hullW * 0.48 + 0.14 * S, L.hullBotY + 0.52 * S, L.hullZ], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([bulkhead, topCap, lowerBumper], { name: 'col_leg_bulkhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(legOffset, { name: 'col_leg_strut', type: 'box', parentNode: legOffset, layer: 'mechanism' });
    addAutoCollider([padDish, padTread], { name: 'col_leg_footpad', type: 'box', parentNode: footpadOffset, layer: 'mechanism' });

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