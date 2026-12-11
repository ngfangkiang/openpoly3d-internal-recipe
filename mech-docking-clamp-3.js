// Asset: mech_docking_clamp | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Articulated Mech Bay Docking Clamp

export const meta = {
    id: 'mech_docking_clamp',
    name: 'Mech Docking Clamp',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_clamp'],
    sceneTags: ['mech', 'docking', 'clamp', 'hangar', 'factory', 'industrial', 'machinery', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hangar_yellow', options: ['hangar_yellow', 'orbital_slate', 'crimson_bay'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hangar Yellow Clamp',
            values: { colorway: 'hangar_yellow', accentColor: '', clampOpen: 0.25, armSpan: 1.0, hasTelemetryMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bay Clamp',
            values: { colorway: 'orbital_slate', accentColor: '', clampOpen: 0.0, armSpan: 0.85, hasTelemetryMast: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Cradle',
            values: { colorway: 'crimson_bay', accentColor: '#FF9E2C', clampOpen: 0.6, armSpan: 1.2, hasTelemetryMast: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Lock',
            values: { colorway: 'hangar_yellow', accentColor: '#00E5FF', clampOpen: 0.15, armSpan: 1.05, hasTelemetryMast: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Orbital Gantry',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', clampOpen: 0.85, armSpan: 1.1, hasTelemetryMast: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mech_power_conduit_tower', 'hangar_hydraulic_lift_pad', 'mech_ammo_loader_arm', 'orbital_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_yellow', 'orbital_slate', 'crimson_bay'], 'hangar_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampOpen = clamp(options.clampOpen, 0.0, 1.0, 0.25);
    const armSpan = clamp(options.armSpan, 0.85, 1.2, 1.0);
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampOpen, armSpan, hasTelemetryMast, nightMode, scale: S });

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
        hangar_yellow: { armor: '#D99B26', frame: '#363D47', gear: '#D4A24C', rotor: '#B8C4D0', base: '#282D35', glow: '#00E5FF' },
        orbital_slate: { armor: '#5D6B7A', frame: '#2E343D', gear: '#B8C4D0', rotor: '#DCE4EC', base: '#22262E', glow: '#FF9E2C' },
        crimson_bay: { armor: '#B83B3B', frame: '#343942', gear: '#D4A24C', rotor: '#B8C4D0', base: '#252930', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armSpan,
        clampOpen,
        hasTelemetryMast,
        baseW: 1.56 * S * armSpan,
        baseH: 0.20 * S,
        baseD: 1.12 * S,
        plinthW: 1.18 * S * armSpan,
        plinthH: 0.42 * S,
        plinthD: 0.78 * S,
        jawPivotX: 0.56 * S * armSpan,
        jawPivotY: 0.58 * S,
        jawPivotZ: 0.14 * S,
        driveAxleY: 0.46 * S,
        driveGearZ: 0.44 * S,
        rGear: 0.24 * S,
        rotorY: 0.65 * S,
        rotorZ: -0.04 * S,
        rRotor: 0.25 * S,
        portX: 0.68 * S * armSpan,
        portY: 0.42 * S,
        portZ: -0.18 * S,
        rGauge: 0.088 * S,
        openRad: THREE.MathUtils.degToRad(clampOpen * 34)
    });

    const matArmor = makeMat('mat_clamp_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.22,
        hdrMetalness: 0.48,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_clamp_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_clamp_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_clamp_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_clamp_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.16,
        metalness: 0.60,
        hdrMetalness: 0.95
    });
    const matBase = makeMat('mat_clamp_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matRubber = makeMat('mat_clamp_rubber', 'secondary_trim', {
        color: '#20242B',
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_clamp_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clamp_armor) matByName.mat_clamp_armor.color.set(p.armor);
        if (matByName.mat_clamp_frame) matByName.mat_clamp_frame.color.set(p.frame);
        if (matByName.mat_clamp_gear) matByName.mat_clamp_gear.color.set(p.gear);
        if (matByName.mat_clamp_rotor) matByName.mat_clamp_rotor.color.set(p.rotor);
        if (matByName.mat_clamp_base) matByName.mat_clamp_base.color.set(p.base);
        if (matByName.mat_clamp_beacon) {
            matByName.mat_clamp_beacon.color.set(g);
            setDayEmissive(matByName.mat_clamp_beacon, g, 0.35);
            setNightEmissive(matByName.mat_clamp_beacon, g, 1.6);
        }
    });

    // 1. Primary Anchor Slab & Corner Footpads
    const baseSlab = markNamedPart(makeMesh(
        'clamp_anchor_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.4)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const footPadGeo = makeRoundedBox(0.26 * S, 0.06 * S, 0.26 * S, 0.014 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`clamp_footpad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.43), L.baseH + 0.015 * S, sz * (L.baseD * 0.39));
            animGroup.add(pad);
            const bolt = makeMesh(`clamp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.038 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    // 2. Central Gantry Pedestal & Recessed Service Bay
    const pedestal = markNamedPart(makeMesh(
        'clamp_gantry_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, 2.45)),
        matArmor
    ));
    pedestal.position.set(0, L.baseH + L.plinthH * 0.5 - 0.015 * S, -0.04 * S);
    animGroup.add(pedestal);

    const rearBay = makeMesh(
        'clamp_rear_service_bay',
        makeRecessedPanel(0.76 * S * armSpan, 0.30 * S, 0.10 * S, 0.045 * S, 0.05 * S, 0.01 * S, { upAxis: '-z' }),
        matFrame
    );
    rearBay.position.set(0, L.baseH + 0.22 * S, -0.04 * S - L.plinthD * 0.5 - 0.03 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.62 * S * armSpan, 0.024 * S, 0.04 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`clamp_rear_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(0, L.baseH + 0.13 * S + i * 0.062 * S, -0.04 * S - L.plinthD * 0.5 - 0.045 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_clamp_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 62, 0);
            ctx2d.lineTo(i * 44 + 40, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#15181E';
        ctx2d.fillRect(28, 36, w - 56, h - 72);
        ctx2d.strokeStyle = '#E6A82E';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(28, 36, w - 56, h - 72);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MECH BAY 04', w * 0.5, h * 0.5, w - 76);
    }, { width: 256, height: 128, transparent: false, roughness: 0.55 });
    mountSurfaceDecal('clamp_front_stencil', pedestal, matStencil, [0.46 * S, 0.16 * S], {
        face: '+z',
        offsetUV: [0, -0.10 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 3. Flanged Hydraulic Pipe Ports (port_a, port_b) & Rear Conduit
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.038 * S],
        [0.125 * S, 0.038 * S], [0.125 * S, 0.16 * S],
        [0.095 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`clamp_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.plinthW * 0.5 - 0.02 * S), L.portY, L.portZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-0.36 * S * armSpan, L.baseH + 0.08 * S, -0.44 * S],
        [-0.22 * S * armSpan, L.baseH + 0.05 * S, -0.52 * S],
        [0.22 * S * armSpan, L.baseH + 0.05 * S, -0.52 * S],
        [0.36 * S * armSpan, L.baseH + 0.08 * S, -0.44 * S]
    ], 0.036 * S, 14, 8);
    animGroup.add(makeMesh('clamp_rear_hydraulic_hose', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 4. Front Drive Spur Gear (gear_pivot — radial_z AO, centered at local [0,0,0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.driveAxleY, L.driveGearZ], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rGear, L.rGear * 0.80, 0.46), 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('clamp_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.075 * S], [0.09 * S, -0.075 * S], [0.09 * S, 0.075 * S], [0, 0.075 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('clamp_drive_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // 5. Central Dorsal Mag-Lock Coupling Rotor (rotor_pivot — radial_y AO, centered at local [0,0,0])
    const lockCollar = makeMesh(
        'clamp_maglock_collar',
        makeLatheProfile([[0, 0], [L.rRotor * 1.15, 0], [L.rRotor * 1.08, 0.055 * S], [0, 0.055 * S]], 18),
        matFrame
    );
    lockCollar.position.set(0, L.rotorY - 0.05 * S, L.rotorZ);
    animGroup.add(lockCollar);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY + 0.02 * S, L.rotorZ], {
        role: 'maglock_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S], [L.rRotor, -0.032 * S], [L.rRotor, 0.022 * S],
        [L.rRotor * 0.82, 0.042 * S], [L.rRotor * 0.48, 0.042 * S],
        [L.rRotor * 0.42, 0.018 * S], [0, 0.018 * S]
    ], 18));
    rotorPivot.add(markNamedPart(makeMesh('clamp_maglock_disc', rotorDiscGeo, matRotor)));
    rotorDiscGeo.dispose();

    const lugGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.085 * S, 0.01 * S, 1, 2.4);
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) / 2 + Math.PI * 0.25;
        const lug = makeMesh(`clamp_maglock_lug_${k + 1}`, lugGeo, matFrame);
        lug.position.set(Math.cos(ang) * L.rRotor * 0.68, 0.045 * S, Math.sin(ang) * L.rRotor * 0.68);
        lug.rotation.y = -ang;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    const coreGlow = makeMesh('clamp_maglock_core_glow', new THREE.CylinderGeometry(0.075 * S, 0.085 * S, 0.028 * S, 12), matBeacon, false);
    coreGlow.position.set(0, 0.024 * S, 0);
    rotorPivot.add(coreGlow);

    // 6. Articulated Left & Right Heavy Clamping Jaws + Telescoping Hydraulic Pistons
    const jawHosts = {};
    const jawMeshes = {};
    const knuckleGeo = makeLatheProfile([[0, -0.14 * S], [0.105 * S, -0.14 * S], [0.105 * S, 0.14 * S], [0, 0.14 * S]], 12);
    knuckleGeo.rotateX(Math.PI * 0.5);

    const buildJawProfile = (sgn) => {
        const pts = [
            [-0.06 * S, -0.07 * S],
            [0.24 * S * armSpan, 0.08 * S],
            [0.34 * S * armSpan, 0.58 * S],
            [0.18 * S * armSpan, 0.96 * S],
            [-0.14 * S * armSpan, 0.90 * S],
            [-0.10 * S * armSpan, 0.74 * S],
            [0.12 * S * armSpan, 0.54 * S],
            [0.06 * S * armSpan, 0.16 * S],
            [-0.08 * S, 0.07 * S]
        ];
        if (sgn > 0) return pts;
        return pts.map(([x, y]) => [-x, y]).reverse();
    };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Fixed gantry shoulder trunnion housing
        const knuckle = makeMesh(`clamp_trunnion_${tag}`, knuckleGeo, matFrame);
        knuckle.position.set(sgn * L.jawPivotX, L.jawPivotY, L.jawPivotZ);
        animGroup.add(knuckle);

        // Anchor bracket for hydraulic piston base on gantry flank
        const baseClevis = makeMesh(`clamp_piston_clevis_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.12 * S, 0.015 * S, 1, 2.4), matFrame);
        baseClevis.position.set(sgn * (L.baseW * 0.44), L.baseH + 0.07 * S, L.jawPivotZ);
        animGroup.add(baseClevis);

        const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, animGroup, [sgn * L.jawPivotX, L.jawPivotY, L.jawPivotZ], {
            role: 'clamp_jaw',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-38, 12] } : { z: [-12, 38] }
        }));
        const jawHost = makeOffsetGroup(jawPivot, `jaw_${tag}_open_offset`, { rot: [0, 0, -sgn * L.openRad] });
        jawHosts[tag] = jawHost;

        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildJawProfile(sgn), 0.22 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }));
        const armMesh = markNamedPart(makeMesh(`clamp_jaw_arm_${tag}`, armGeo, matArmor));
        jawHost.add(armMesh);
        armGeo.dispose();

        // Outer structural reinforcement plate
        const ribMesh = makeMesh(`clamp_jaw_rib_${tag}`, makeRoundedBox(0.065 * S, 0.40 * S, 0.16 * S, 0.012 * S, 1, 2.4), matFrame);
        ribMesh.position.set(sgn * (0.29 * S * armSpan), 0.35 * S, 0);
        ribMesh.rotation.z = -sgn * 0.18;
        jawHost.add(ribMesh);

        // Inner knurled rubberized grip pad
        const gripPad = makeMesh(`clamp_jaw_pad_${tag}`, makeRoundedBox(0.07 * S, 0.30 * S, 0.20 * S, 0.014 * S, 1, 2.4), matRubber);
        gripPad.position.set(sgn * (0.06 * S * armSpan), 0.46 * S, 0);
        gripPad.rotation.z = sgn * 0.14;
        jawHost.add(gripPad);

        // Upper lock-claw magnetic tip pad + localized lock indicator strip
        const tipPad = makeMesh(`clamp_jaw_tip_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.18 * S, 0.012 * S, 1, 2.4), matFrame);
        tipPad.position.set(-sgn * (0.06 * S * armSpan), 0.81 * S, 0);
        tipPad.rotation.z = sgn * 0.22;
        jawHost.add(tipPad);

        const tipBeacon = makeMesh(`clamp_jaw_led_${tag}`, makeRoundedBox(0.05 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4), matBeacon, false);
        tipBeacon.position.set(sgn * (0.18 * S * armSpan), 0.93 * S, 0);
        tipBeacon.rotation.z = sgn * 0.35;
        jawHost.add(tipBeacon);

        jawMeshes[tag] = jawHost;

        // Articulated telescoping hydraulic piston bridging gantry base -> jaw outer elbow
        buildTelescopingPiston(
            `clamp_piston_${tag}`,
            animGroup,
            [sgn * (L.baseW * 0.44), L.baseH + 0.09 * S, L.jawPivotZ],
            jawHost,
            [sgn * (0.25 * S * armSpan), 0.36 * S, 0],
            [0.048 * S, 0.028 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }
    knuckleGeo.dispose();

    // 7. Asymmetric Hero Telemetry Mast & Circular Pressure Gauge (hasTelemetryMast structure toggle)
    if (hasTelemetryMast) {
        const mastGroup = makeGroup('clamp_telemetry_mast_group');
        animGroup.add(mastGroup);

        const mastX = L.baseW * 0.42;
        const mastZ = -L.baseD * 0.34;
        const mastBaseY = L.baseH;
        const mastTopY = L.baseH + 1.18 * S;

        const mastPost = markNamedPart(makeStrutBetween(
            'clamp_telemetry_post',
            [mastX, mastBaseY, mastZ],
            [mastX + 0.06 * S, mastTopY, mastZ],
            [0.048 * S, 0.036 * S],
            matFrame,
            { embedA: 0.02 * S, embedB: 0.02 * S, radialSeg: 10, parent: mastGroup }
        ));
        makeStrutBetween(
            'clamp_telemetry_brace',
            [mastX - 0.14 * S, mastBaseY + 0.24 * S, mastZ + 0.06 * S],
            [mastX + 0.03 * S, mastBaseY + 0.56 * S, mastZ],
            0.024 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: mastGroup }
        );

        const consoleBox = markNamedPart(makeMesh(
            'clamp_telemetry_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.14 * S, 0.02 * S, 2, 2.4)),
            matArmor
        ));
        consoleBox.position.set(mastX + 0.05 * S, mastTopY - 0.26 * S, mastZ + 0.04 * S);
        mastGroup.add(consoleBox);

        const matScreen = makeCanvasDecal('mat_clamp_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LOCK: READY', 26, 56, w - 52);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('HYD: 420 BAR', 26, 102, w - 52);
            for (let b = 0; b < 6; b++) {
                ctx2d.fillStyle = b < 4 ? glowHex : '#2B3A48';
                ctx2d.fillRect(26 + b * 34, 134, 24, 48);
            }
        }, {
            width: 256,
            height: 256,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        mountSurfaceDecal('clamp_telemetry_display', consoleBox, matScreen, [0.21 * S, 0.17 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: mastGroup
        });

        // Circular analog pressure gauge with lathe brass bezel + clipCircle decal
        const gaugeDrumGeo = makeLatheProfile([
            [0, -0.035 * S], [L.rGauge, -0.035 * S], [L.rGauge, 0.035 * S],
            [L.rGauge * 0.92, 0.042 * S], [0, 0.042 * S]
        ], 16);
        gaugeDrumGeo.rotateX(Math.PI * 0.5);
        const gaugeDrum = makeMesh('clamp_pressure_gauge_body', gaugeDrumGeo, matGear);
        gaugeDrum.position.set(mastX + 0.04 * S, mastTopY - 0.52 * S, mastZ + 0.05 * S);
        mastGroup.add(gaugeDrum);
        gaugeDrumGeo.dispose();

        const matGauge = makeCanvasDecal('mat_clamp_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181D24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.65);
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
            ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.2
        });
        mountSurfaceDecal('clamp_pressure_gauge_face', gaugeDrum, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: mastGroup
        });

        // Mast top warning beacon dome + side whip antenna
        const beaconCap = makeMesh('clamp_mast_beacon_cap', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.045 * S], [0, 0.045 * S]], 12), matFrame);
        beaconCap.position.set(mastX + 0.06 * S, mastTopY - 0.01 * S, mastZ);
        mastGroup.add(beaconCap);

        const beaconDome = makeMesh('clamp_mast_beacon_dome', new THREE.SphereGeometry(0.055 * S, 12, 8), matBeacon, false);
        beaconDome.position.set(mastX + 0.06 * S, mastTopY + 0.06 * S, mastZ);
        mastGroup.add(beaconDome);

        makeStrutBetween(
            'clamp_comms_antenna',
            [mastX + 0.16 * S, mastTopY - 0.18 * S, mastZ],
            [mastX + 0.22 * S, mastTopY + 0.34 * S, mastZ - 0.04 * S],
            [0.014 * S, 0.006 * S],
            matChrome,
            { embedA: 0.02 * S, radialSeg: 6, parent: mastGroup }
        );
        void mastPost;
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', jawHosts.l, [-0.10 * S * armSpan, 0.84 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseSlab, pedestal], { name: 'col_clamp_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(jawMeshes.l, { name: 'col_jaw_l', type: 'box', parentNode: jawHosts.l, layer: 'mechanism' });
    addAutoCollider(jawMeshes.r, { name: 'col_jaw_r', type: 'box', parentNode: jawHosts.r, layer: 'mechanism' });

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