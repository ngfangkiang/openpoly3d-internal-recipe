// Asset: airport_jet_bridge | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Articulated passenger boarding bridge with slewing rotunda, telescoping tunnel, hydraulic elevation bogie, and docking cab.

export const meta = {
    id: 'airport_jet_bridge',
    name: 'Airport Jet Bridge',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'telescoping_bridge', 'night_beacon'],
    sceneTags: ['airport', 'jet_bridge', 'aerobridge', 'boarding_bridge', 'aviation', 'terminal', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_white', options: ['international_white', 'aviation_blue', 'cargo_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tunnelExtension: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasGlassTunnel: { type: 'boolean', group: 'structure', default: true },
        hasServiceStairs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'International Glass Gate',
            values: { colorway: 'international_white', accentColor: '', tunnelExtension: 0.35, hasGlassTunnel: true, hasServiceStairs: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Retracted Cargo Bridge',
            values: { colorway: 'cargo_yellow', accentColor: '', tunnelExtension: 0.0, hasGlassTunnel: false, hasServiceStairs: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Reach Widebody Gate',
            values: { colorway: 'aviation_blue', accentColor: '', tunnelExtension: 1.0, hasGlassTunnel: true, hasServiceStairs: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Boarding Gate',
            values: { colorway: 'international_white', accentColor: '#00E5FF', tunnelExtension: 0.5, hasGlassTunnel: true, hasServiceStairs: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Utility Steel Tunnel',
            values: { colorway: 'aviation_blue', accentColor: '#FF9E2C', tunnelExtension: 0.7, hasGlassTunnel: false, hasServiceStairs: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_pushback_tug', 'airport_baggage_cart', 'airport_control_tower', 'airport_boarding_stairs'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_white', 'aviation_blue', 'cargo_yellow'], 'international_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tunnelExtension = clamp(options.tunnelExtension, 0.0, 1.0, 0.35);
    const hasGlassTunnel = options.hasGlassTunnel !== undefined ? Boolean(options.hasGlassTunnel) : true;
    const hasServiceStairs = options.hasServiceStairs !== undefined ? Boolean(options.hasServiceStairs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tunnelExtension, hasGlassTunnel, hasServiceStairs, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        international_white: { body: '#E8EDF2', trim: '#2F6FD6', frame: '#3A414A', concrete: '#7A828E', glow: '#FF9E2C', signBg: '#1B3B6F' },
        aviation_blue: { body: '#DCE5EF', trim: '#1E4E8C', frame: '#2E3540', concrete: '#6E7682', glow: '#00E5FF', signBg: '#14294A' },
        cargo_yellow: { body: '#E5B84B', trim: '#3A414A', frame: '#282E36', concrete: '#727984', glow: '#FF6B2C', signBg: '#23272E' }
    };
    const pal = PALETTES[colorway] || PALETTES.international_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tunnelExtension,
        hasGlassTunnel,
        hasServiceStairs,
        rPedestal: 1.02 * S,
        pedestalH: 0.38 * S,
        rPier: 0.60 * S,
        deckY: 3.15 * S,
        rRotunda: 1.44 * S,
        rotundaH: 2.74 * S,
        rotundaZ: -4.40 * S,
        slewY: 2.93 * S,
        outerLen: 4.50 * S,
        outerW: 2.26 * S,
        outerH: 2.58 * S,
        innerLen: 4.30 * S,
        innerW: 1.98 * S,
        innerH: 2.30 * S,
        maxSlide: 2.50 * S,
        slideDist: tunnelExtension * 2.50 * S,
        cabLen: 1.58 * S,
        cabW: 2.16 * S,
        cabH: 2.48 * S,
        canopyLen: 0.72 * S,
        colSpanX: 1.28 * S,
        rColumn: 0.14 * S,
        rWheel: 0.44 * S,
        tireW: 0.24 * S,
        bogieTrack: 0.88 * S
    });

    const matBody = makeMat('mat_jb_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48
    });
    const matFrame = makeMat('mat_jb_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78
    });
    const matChrome = makeMat('mat_jb_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_jb_slew_gear', 'metal_hardware', {
        color: '#565F6C', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matHazard = makeMat('mat_jb_hazard', 'secondary_trim', {
        color: '#E5A823', roughness: 0.46, metalness: 0.12
    });
    const matRubber = makeMat('mat_jb_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_jb_tire', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRim = makeMat('mat_jb_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matConcrete = makeMat('mat_jb_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02
    });
    const matGlass = makeMat('mat_jb_glass', 'glass_clear', {
        color: '#7CC4E8', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_jb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCabinLight = makeMat('mat_jb_cabin_light', 'emissive_core', {
        color: '#FFF3D6', roughness: 0.18, metalness: 0.04,
        emissive: '#FFE4A8', emissiveIntensity: nightMode ? 1.20 : 0.12,
        dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE4A8', nightEmissiveIntensity: 1.20
    });

    const matGateSign = makeCanvasDecal('mat_jb_gate_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        ctx2d.fillRect(0, 0, w, 16);
        ctx2d.fillRect(0, h - 16, w, 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GATE A12', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 192,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#D8EEFF', nightEmissiveIntensity: 0.95
    });

    const matHazardDecal = makeCanvasDecal('mat_jb_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5A823';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2228';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - h + 32, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 128 });

    const matConsoleDecal = makeCanvasDecal('mat_jb_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 34, 88, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 72, 152, 18);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('DOCK OK', 28, 134, w - 56);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jb_body) matByName.mat_jb_body.color.set(p.body);
        if (matByName.mat_jb_trim) matByName.mat_jb_trim.color.set(p.trim);
        if (matByName.mat_jb_frame) matByName.mat_jb_frame.color.set(p.frame);
        if (matByName.mat_jb_concrete) matByName.mat_jb_concrete.color.set(p.concrete);
        if (matByName.mat_jb_beacon) {
            matByName.mat_jb_beacon.color.set(g);
            setDayEmissive(matByName.mat_jb_beacon, g, 0.32);
            setNightEmissive(matByName.mat_jb_beacon, g, 1.65);
        }
        if (matByName.mat_jb_cabin_light) {
            setDayEmissive(matByName.mat_jb_cabin_light, '#FFE4A8', 0.12);
            setNightEmissive(matByName.mat_jb_cabin_light, '#FFE4A8', 1.20);
        }
        if (matByName.mat_jb_console_screen) {
            setDayEmissive(matByName.mat_jb_console_screen, g, 0.25);
            setNightEmissive(matByName.mat_jb_console_screen, g, 1.25);
        }
    });

    // ---- 1. Grounded Fixed Rotunda Pedestal & Central Pier (animGroup) ----
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPedestal, 0], [L.rPedestal, L.pedestalH * 0.72],
        [L.rPedestal * 0.90, L.pedestalH], [0, L.pedestalH]
    ], 20);
    const rotundaPlinth = markNamedPart(makeMesh('jb_rotunda_plinth', plinthGeo, matConcrete));
    rotundaPlinth.position.set(0, 0, L.rotundaZ);
    animGroup.add(rotundaPlinth);
    plinthGeo.dispose();

    const pierTopY = L.slewY - 0.06 * S;
    const pierGeo = makeLatheProfile([
        [0, L.pedestalH - 0.04 * S],
        [L.rPier * 1.12, L.pedestalH - 0.04 * S],
        [L.rPier * 1.12, L.pedestalH + 0.14 * S],
        [L.rPier, L.pedestalH + 0.22 * S],
        [L.rPier, pierTopY - 0.18 * S],
        [L.rPier * 1.18, pierTopY - 0.10 * S],
        [L.rPier * 1.18, pierTopY],
        [0, pierTopY]
    ], 20);
    const rotundaPier = markNamedPart(makeMesh('jb_rotunda_pier', pierGeo, matFrame));
    rotundaPier.position.set(0, 0, L.rotundaZ);
    animGroup.add(rotundaPier);
    pierGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const bolt = makeMesh(`jb_plinth_bolt_${i + 1}`, anchorBoltGeo, matChrome);
        bolt.position.set(Math.cos(ang) * L.rPedestal * 0.80, L.pedestalH + 0.02 * S, L.rotundaZ + Math.sin(ang) * L.rPedestal * 0.80);
        animGroup.add(bolt);
    }
    anchorBoltGeo.dispose();

    // ---- 2. Rotating Rotunda & Outer Fixed Tunnel (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, L.rotundaZ], {
        role: 'rotunda_slew', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-60, 60] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rPier * 1.32, L.rPier * 1.16, 0.45), 0.14 * S, 0.015 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('jb_rotunda_slew_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.01 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const rotDrumBaseY = 0.08 * S;
    const rotDrumGeo = makeLatheProfile([
        [0, rotDrumBaseY],
        [L.rRotunda * 0.94, rotDrumBaseY],
        [L.rRotunda, rotDrumBaseY + 0.12 * S],
        [L.rRotunda, rotDrumBaseY + L.rotundaH - 0.14 * S],
        [L.rRotunda + 0.08 * S, rotDrumBaseY + L.rotundaH - 0.08 * S],
        [L.rRotunda + 0.08 * S, rotDrumBaseY + L.rotundaH],
        [L.rRotunda * 0.88, rotDrumBaseY + L.rotundaH + 0.08 * S],
        [0, rotDrumBaseY + L.rotundaH + 0.08 * S]
    ], 24);
    const rotundaDrum = markNamedPart(makeMesh('jb_rotunda_drum', rotDrumGeo, matBody));
    turretYawPivot.add(rotundaDrum);
    rotDrumGeo.dispose();

    const rotTrimBandGeo = makeLatheProfile([
        [L.rRotunda - 0.02 * S, rotDrumBaseY + 0.18 * S],
        [L.rRotunda + 0.03 * S, rotDrumBaseY + 0.18 * S],
        [L.rRotunda + 0.03 * S, rotDrumBaseY + 0.42 * S],
        [L.rRotunda - 0.02 * S, rotDrumBaseY + 0.42 * S]
    ], 24);
    turretYawPivot.add(makeMesh('jb_rotunda_trim_band', rotTrimBandGeo, matTrim));
    rotTrimBandGeo.dispose();

    // Rear terminal vestibule interface collar (-Z side of rotunda)
    const termCollar = markNamedPart(makeMesh(
        'jb_terminal_vestibule',
        makeRecessedPanel(1.74 * S, 2.22 * S, 0.44 * S, 0.22 * S, 0.28 * S, 0.04 * S, { upAxis: '-z' }),
        matFrame
    ));
    termCollar.position.set(0, rotDrumBaseY + 0.14 * S + 1.11 * S, -L.rRotunda - 0.12 * S);
    turretYawPivot.add(termCollar);

    const termBellows = makeMesh('jb_terminal_seal_ring', makeRoundedBox(1.88 * S, 2.34 * S, 0.16 * S, 0.04 * S, 2, 2.4), matRubber);
    termBellows.position.set(0, rotDrumBaseY + 0.14 * S + 1.11 * S, -L.rRotunda - 0.34 * S);
    turretYawPivot.add(termBellows);

    // Rotunda roof aviation beacon + asymmetric comms mast
    const rotTopY = rotDrumBaseY + L.rotundaH + 0.08 * S;
    const beaconPed = makeMesh('jb_rotunda_beacon_base', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.11 * S, 0.16 * S], [0, 0.16 * S]], 10), matFrame);
    beaconPed.position.set(0, rotTopY - 0.02 * S, 0);
    const beaconDome = makeMesh('jb_rotunda_beacon_dome', new THREE.SphereGeometry(0.11 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(0, rotTopY + 0.18 * S, 0);
    turretYawPivot.add(beaconPed, beaconDome);

    const mastBase = makeMesh('jb_roof_comms_base', makeRoundedBox(0.28 * S, 0.12 * S, 0.28 * S, 0.03 * S, 1, 2.5), matFrame);
    mastBase.position.set(0.68 * S, rotTopY + 0.04 * S, -0.35 * S);
    const mastPole = makeStrutBetween('jb_roof_comms_mast', [0.68 * S, rotTopY + 0.06 * S, -0.35 * S], [0.68 * S, rotTopY + 0.92 * S, -0.35 * S], [0.032 * S, 0.018 * S], matChrome, { parent: turretYawPivot });
    const mastDish = makeMesh('jb_roof_comms_sensor', makeRoundedBox(0.24 * S, 0.16 * S, 0.14 * S, 0.03 * S, 1, 2.4), matTrim);
    mastDish.position.set(0.68 * S, rotTopY + 0.86 * S, -0.31 * S);
    turretYawPivot.add(mastBase, mastDish);
    void mastPole;

    // Outer fixed tunnel extending +Z from rotunda
    const tunnelFloorLocalY = L.deckY - L.slewY; // +0.22 * S
    const outerStartZ = L.rRotunda * 0.68;
    const outerEndZ = outerStartZ + L.outerLen;
    const outerCenterZ = (outerStartZ + outerEndZ) * 0.5;

    const outerFloor = markNamedPart(makeMesh('jb_outer_tunnel_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.outerW, 0.24 * S, L.outerLen, 0.04 * S, 2, 2.5)), matFrame));
    outerFloor.position.set(0, tunnelFloorLocalY, outerCenterZ);
    const outerRoof = markNamedPart(makeMesh('jb_outer_tunnel_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.outerW + 0.08 * S, 0.22 * S, L.outerLen + 0.06 * S, 0.045 * S, 2, 2.5)), matBody));
    outerRoof.position.set(0, tunnelFloorLocalY + L.outerH, outerCenterZ);
    turretYawPivot.add(outerFloor, outerRoof);

    // Upper & lower fascia beams along both sides of outer tunnel
    const fasciaBotGeo = makeRoundedBox(0.14 * S, 0.44 * S, L.outerLen - 0.04 * S, 0.03 * S, 1, 2.5);
    const fasciaTopGeo = makeRoundedBox(0.16 * S, 0.42 * S, L.outerLen - 0.04 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fBot = makeMesh(`jb_outer_fascia_bot_${tag}`, fasciaBotGeo, matBody);
        fBot.position.set(sgn * (L.outerW * 0.5 - 0.06 * S), tunnelFloorLocalY + 0.30 * S, outerCenterZ);
        const fTop = makeMesh(`jb_outer_fascia_top_${tag}`, fasciaTopGeo, matTrim);
        fTop.position.set(sgn * (L.outerW * 0.5 - 0.05 * S), tunnelFloorLocalY + L.outerH - 0.24 * S, outerCenterZ);
        turretYawPivot.add(fBot, fTop);

        mountSurfaceDecal(`jb_gate_sign_${tag}`, fTop, matGateSign, [1.55 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x',
            offsetUV: [0, 0],
            surfaceOffset: 0.008 * S,
            parent: turretYawPivot
        });
    }
    fasciaBotGeo.dispose();
    fasciaTopGeo.dispose();

    // Outer tunnel walls: glass panoramic bays vs solid ribbed aluminum
    const outerWallH = L.outerH - 0.88 * S;
    const outerWallMidY = tunnelFloorLocalY + 0.50 * S + outerWallH * 0.5;
    if (hasGlassTunnel) {
        const glassPaneGeo = makeRoundedBox(0.05 * S, outerWallH + 0.08 * S, L.outerLen - 0.24 * S, 0.01 * S, 1, 2.4);
        const mullionGeo = makeRoundedBox(0.12 * S, outerWallH + 0.14 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        const railGeo = makeRoundedBox(0.05 * S, 0.05 * S, L.outerLen - 0.30 * S, 0.012 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pane = makeMesh(`jb_outer_glass_${tag}`, glassPaneGeo, matGlass, false);
            pane.position.set(sgn * (L.outerW * 0.5 - 0.10 * S), outerWallMidY, outerCenterZ);
            turretYawPivot.add(pane);
            for (let m = 0; m < 5; m++) {
                const mz = outerStartZ + 0.28 * S + (m / 4) * (L.outerLen - 0.56 * S);
                const mul = makeMesh(`jb_outer_mullion_${tag}_${m + 1}`, mullionGeo, matFrame);
                mul.position.set(sgn * (L.outerW * 0.5 - 0.04 * S), outerWallMidY, mz);
                turretYawPivot.add(mul);
            }
            const rail = makeMesh(`jb_outer_handrail_${tag}`, railGeo, matChrome);
            rail.position.set(sgn * (L.outerW * 0.5 - 0.24 * S), tunnelFloorLocalY + 1.02 * S, outerCenterZ);
            turretYawPivot.add(rail);
        }
        glassPaneGeo.dispose();
        mullionGeo.dispose();
        railGeo.dispose();

        const outerLightStrip = makeMesh('jb_outer_light_strip', makeRoundedBox(0.24 * S, 0.05 * S, L.outerLen - 0.40 * S, 0.015 * S, 1, 2.4), matCabinLight, false);
        outerLightStrip.position.set(0, tunnelFloorLocalY + L.outerH - 0.14 * S, outerCenterZ);
        turretYawPivot.add(outerLightStrip);
    } else {
        const solidWallGeo = makeRoundedBox(0.12 * S, outerWallH + 0.12 * S, L.outerLen - 0.08 * S, 0.025 * S, 1, 2.5);
        const ribGeo = makeRoundedBox(0.06 * S, outerWallH + 0.10 * S, 0.11 * S, 0.015 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wall = makeMesh(`jb_outer_solid_wall_${tag}`, solidWallGeo, matBody);
            wall.position.set(sgn * (L.outerW * 0.5 - 0.06 * S), outerWallMidY, outerCenterZ);
            turretYawPivot.add(wall);
            for (let r = 0; r < 6; r++) {
                const rz = outerStartZ + 0.30 * S + (r / 5) * (L.outerLen - 0.60 * S);
                const rib = makeMesh(`jb_outer_wall_rib_${tag}_${r + 1}`, ribGeo, matFrame);
                rib.position.set(sgn * (L.outerW * 0.5 + 0.01 * S), outerWallMidY, rz);
                turretYawPivot.add(rib);
            }
        }
        solidWallGeo.dispose();
        ribGeo.dispose();
    }

    // Outer tunnel front telescoping wiper-seal frame
    const mouthFrame = makeMesh('jb_outer_mouth_collar', makeRoundedBox(L.outerW + 0.14 * S, 0.18 * S, 0.22 * S, 0.04 * S, 1, 2.5), matRubber);
    mouthFrame.position.set(0, tunnelFloorLocalY + L.outerH + 0.02 * S, outerEndZ - 0.04 * S);
    turretYawPivot.add(mouthFrame);

    // Roof HVAC condenser pack + asymmetric under-tunnel PCA air duct (macro asymmetry)
    const hvacBody = markNamedPart(makeMesh('jb_roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.48 * S, 1.38 * S, 0.06 * S, 2, 2.5)), matBody));
    hvacBody.position.set(0, tunnelFloorLocalY + L.outerH + 0.32 * S, outerStartZ + 1.35 * S);
    const hvacGrille = makeMesh('jb_roof_hvac_grille', makeRecessedPanel(1.12 * S, 0.10 * S, 0.96 * S, 0.12 * S, 0.06 * S, 0.02 * S, { upAxis: '+y' }), matFrame);
    hvacGrille.position.set(0, tunnelFloorLocalY + L.outerH + 0.55 * S, outerStartZ + 1.35 * S);
    turretYawPivot.add(hvacBody, hvacGrille);

    const pcaUnit = markNamedPart(makeMesh('jb_under_pca_unit', makeRoundedBox(0.68 * S, 0.56 * S, 1.48 * S, 0.06 * S, 2, 2.5), matFrame));
    pcaUnit.position.set(-0.56 * S, tunnelFloorLocalY - 0.36 * S, outerStartZ + 1.65 * S);
    const pcaHoseGeo = makeTaperedTube([
        [-0.56 * S, tunnelFloorLocalY - 0.36 * S, outerStartZ + 2.32 * S],
        [-0.78 * S, tunnelFloorLocalY - 0.58 * S, outerStartZ + 3.05 * S],
        [-0.54 * S, tunnelFloorLocalY - 0.42 * S, outerStartZ + 3.80 * S]
    ], 0.12 * S, 12, 10);
    const pcaHose = makeMesh('jb_under_pca_duct', pcaHoseGeo, matHazard);
    turretYawPivot.add(pcaUnit, pcaHose);
    pcaHoseGeo.dispose();

    // ---- 3. Telescoping Inner Tunnel + Elevation Columns + Drive Bogie (tunnel_slide_pivot) ----
    const tunnelSlidePivot = markNamedPart(mountPivotAtLocal('tunnel_slide_pivot', turretYawPivot, [0, 0, outerEndZ], {
        role: 'tunnel_telescope', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.maxSlide] }, defaultOpenRatio: tunnelExtension
    }));
    const tunnelSlideOffset = makeOffsetGroup(tunnelSlidePivot, 'tunnel_slide_offset', { rot: [0, 0, 0], pos: [0, 0, L.slideDist] });

    const innerFrontZ = 0.72 * S;
    const innerRearZ = innerFrontZ - L.innerLen;
    const innerCenterZ = (innerFrontZ + innerRearZ) * 0.5;
    const innerFloorY = tunnelFloorLocalY + 0.12 * S;

    const innerFloor = markNamedPart(makeMesh('jb_inner_tunnel_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, 0.20 * S, L.innerLen, 0.035 * S, 2, 2.5)), matFrame));
    innerFloor.position.set(0, innerFloorY, innerCenterZ);
    const innerRoof = markNamedPart(makeMesh('jb_inner_tunnel_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.04 * S, 0.18 * S, L.innerLen, 0.035 * S, 2, 2.5)), matBody));
    innerRoof.position.set(0, innerFloorY + L.innerH, innerCenterZ);
    tunnelSlideOffset.add(innerFloor, innerRoof);

    const innerWallH = L.innerH - 0.78 * S;
    const innerWallMidY = innerFloorY + 0.44 * S + innerWallH * 0.5;
    const inBotGeo = makeRoundedBox(0.11 * S, 0.38 * S, L.innerLen - 0.06 * S, 0.025 * S, 1, 2.5);
    const inTopGeo = makeRoundedBox(0.12 * S, 0.36 * S, L.innerLen - 0.06 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const iBot = makeMesh(`jb_inner_fascia_bot_${tag}`, inBotGeo, matBody);
        iBot.position.set(sgn * (L.innerW * 0.5 - 0.05 * S), innerFloorY + 0.25 * S, innerCenterZ);
        const iTop = makeMesh(`jb_inner_fascia_top_${tag}`, inTopGeo, matTrim);
        iTop.position.set(sgn * (L.innerW * 0.5 - 0.05 * S), innerFloorY + L.innerH - 0.20 * S, innerCenterZ);
        tunnelSlideOffset.add(iBot, iTop);
    }
    inBotGeo.dispose();
    inTopGeo.dispose();

    if (hasGlassTunnel) {
        const inGlassGeo = makeRoundedBox(0.045 * S, innerWallH + 0.06 * S, L.innerLen - 0.24 * S, 0.008 * S, 1, 2.4);
        const inMulGeo = makeRoundedBox(0.10 * S, innerWallH + 0.12 * S, 0.09 * S, 0.018 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pane = makeMesh(`jb_inner_glass_${tag}`, inGlassGeo, matGlass, false);
            pane.position.set(sgn * (L.innerW * 0.5 - 0.08 * S), innerWallMidY, innerCenterZ);
            tunnelSlideOffset.add(pane);
            for (let m = 0; m < 4; m++) {
                const mz = innerRearZ + 0.35 * S + (m / 3) * (L.innerLen - 0.70 * S);
                const mul = makeMesh(`jb_inner_mullion_${tag}_${m + 1}`, inMulGeo, matFrame);
                mul.position.set(sgn * (L.innerW * 0.5 - 0.03 * S), innerWallMidY, mz);
                tunnelSlideOffset.add(mul);
            }
        }
        inGlassGeo.dispose();
        inMulGeo.dispose();

        const innerLight = makeMesh('jb_inner_light_strip', makeRoundedBox(0.20 * S, 0.045 * S, L.innerLen - 0.45 * S, 0.012 * S, 1, 2.4), matCabinLight, false);
        innerLight.position.set(0, innerFloorY + L.innerH - 0.12 * S, innerCenterZ);
        tunnelSlideOffset.add(innerLight);
    } else {
        const inSolidGeo = makeRoundedBox(0.10 * S, innerWallH + 0.10 * S, L.innerLen - 0.10 * S, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const wall = makeMesh(`jb_inner_solid_wall_${sgn > 0 ? 'l' : 'r'}`, inSolidGeo, matBody);
            wall.position.set(sgn * (L.innerW * 0.5 - 0.05 * S), innerWallMidY, innerCenterZ);
            tunnelSlideOffset.add(wall);
        }
        inSolidGeo.dispose();
    }

    // Twin hydraulic elevation columns straddling the front of the inner tunnel
    const colZ = 0.18 * S;
    const groundLocalY = -L.slewY; // Exact world Y = 0 in turret_yaw_pivot / tunnel_slide_offset space
    const bogieAxleY = groundLocalY + L.rWheel;
    const crossBeamTopY = innerFloorY + L.innerH + 0.24 * S;
    const bolsterBotY = innerFloorY - 0.22 * S;

    const topCrossbeam = markNamedPart(makeMesh('jb_elev_top_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.48 * S, 0.28 * S, 0.42 * S, 0.04 * S, 2, 2.5)), matFrame));
    topCrossbeam.position.set(0, crossBeamTopY, colZ);
    const botBolster = markNamedPart(makeMesh('jb_elev_bot_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.42 * S, 0.26 * S, 0.48 * S, 0.04 * S, 2, 2.5)), matFrame));
    botBolster.position.set(0, bolsterBotY, colZ);
    tunnelSlideOffset.add(topCrossbeam, botBolster);

    const upperColH = crossBeamTopY - (bolsterBotY - 1.10 * S);
    const upperColGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.25, 0], [L.rColumn * 1.25, upperColH], [0, upperColH]
    ], 14);
    const lowerRamH = (bolsterBotY - 0.90 * S) - (bogieAxleY + 0.16 * S);
    const lowerRamGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 0.84, 0], [L.rColumn * 0.84, lowerRamH], [0, lowerRamH]
    ], 14);
    const collarGeo = makeLatheProfile([
        [L.rColumn * 0.95, 0], [L.rColumn * 1.48, 0], [L.rColumn * 1.48, 0.22 * S], [L.rColumn * 0.95, 0.22 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.colSpanX;
        const upCol = markNamedPart(makeMesh(`jb_elev_column_upper_${tag}`, upperColGeo, matFrame));
        upCol.position.set(cx, bolsterBotY - 1.10 * S, colZ);
        const ram = makeMesh(`jb_elev_column_ram_${tag}`, lowerRamGeo, matChrome);
        ram.position.set(cx, bogieAxleY + 0.16 * S, colZ);
        const colRing = makeMesh(`jb_elev_hazard_collar_${tag}`, collarGeo, matHazard);
        colRing.position.set(cx, bolsterBotY - 1.12 * S, colZ);
        tunnelSlideOffset.add(upCol, ram, colRing);

        makeStrutBetween(
            `jb_elev_gusset_${tag}`,
            [cx * 0.86, bolsterBotY - 0.04 * S, colZ],
            [sgn * (L.innerW * 0.42), innerFloorY - 0.06 * S, colZ - 0.72 * S],
            0.055 * S, matFrame, { parent: tunnelSlideOffset }
        );
    }
    upperColGeo.dispose();
    lowerRamGeo.dispose();
    collarGeo.dispose();

    // Drive bogie assembly (wheels touch exact world Y = 0)
    const bogieSteerPivot = markNamedPart(mountPivotAtLocal('bogie_steer_pivot', tunnelSlideOffset, [0, bogieAxleY, colZ], {
        role: 'bogie_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 90] }
    }));

    const bogieBeam = markNamedPart(makeMesh('jb_bogie_axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 + 0.36 * S, 0.30 * S, 0.56 * S, 0.05 * S, 2, 2.5)), matHazard));
    bogieBeam.position.set(0, 0.18 * S, 0);
    const bogieMotor = makeMesh('jb_bogie_drive_motor', makeRoundedBox(0.72 * S, 0.44 * S, 0.62 * S, 0.06 * S, 2, 2.5), matFrame);
    bogieMotor.position.set(0, 0.16 * S, 0);
    bogieSteerPivot.add(bogieBeam, bogieMotor);

    const bogieStrobe = makeMesh('jb_bogie_warning_beacon', new THREE.SphereGeometry(0.085 * S, 8, 6), matBeacon, false);
    bogieStrobe.position.set(0, 0.42 * S, 0.24 * S);
    bogieSteerPivot.add(bogieStrobe);

    const tireGeo = makeLatheProfile([
        [0, -L.tireW * 0.5],
        [L.rWheel * 0.84, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.34],
        [L.rWheel, L.tireW * 0.34],
        [L.rWheel * 0.84, L.tireW * 0.5],
        [0, L.tireW * 0.5]
    ], 18);
    tireGeo.rotateZ(Math.PI * 0.5);

    const rimGeo = makeLatheProfile([
        [0, -L.tireW * 0.54],
        [L.rWheel * 0.54, -L.tireW * 0.54],
        [L.rWheel * 0.58, -L.tireW * 0.44],
        [L.rWheel * 0.58, L.tireW * 0.44],
        [L.rWheel * 0.54, L.tireW * 0.54],
        [0, L.tireW * 0.54]
    ], 14);
    rimGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, bogieSteerPivot, [sgn * L.bogieTrack, 0, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const tireOuter = makeMesh(`jb_bogie_tire_${tag}_outer`, tireGeo, matTire);
        tireOuter.position.set(sgn * (L.tireW * 0.54), 0, 0);
        const tireInner = makeMesh(`jb_bogie_tire_${tag}_inner`, tireGeo, matTire);
        tireInner.position.set(-sgn * (L.tireW * 0.54), 0, 0);
        const rimOuter = makeMesh(`jb_bogie_rim_${tag}`, rimGeo, matRim);
        rimOuter.position.set(sgn * (L.tireW * 0.54), 0, 0);
        wheelPivot.add(tireOuter, tireInner, rimOuter);

        makeStrutBetween(
            `jb_bogie_axle_shaft_${tag}`,
            [0, 0, 0],
            [sgn * L.bogieTrack, 0, 0],
            0.09 * S, matFrame, { parent: bogieSteerPivot }
        );
    }
    tireGeo.dispose();
    rimGeo.dispose();

    // ---- 4. Articulated Aircraft Docking Cab & Accordion Canopy (cab_yaw_pivot) ----
    const cabPivotZ = innerFrontZ + 0.14 * S;
    const cabYawPivot = markNamedPart(mountPivotAtLocal('cab_yaw_pivot', tunnelSlideOffset, [0, innerFloorY, cabPivotZ], {
        role: 'docking_cab_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));

    // Circular rotunda transition collar sealing tunnel-to-cab articulation
    const cabCollarGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.innerW * 0.54, -0.06 * S],
        [L.innerW * 0.54, L.cabH + 0.04 * S],
        [0, L.cabH + 0.04 * S]
    ], 18);
    cabYawPivot.add(makeMesh('jb_cab_rotunda_collar', cabCollarGeo, matRubber));
    cabCollarGeo.dispose();

    const cabCenterZ = L.cabLen * 0.5;
    const cabBody = markNamedPart(makeMesh('jb_docking_cab_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabLen, 0.06 * S, 2, 2.5)), matBody));
    cabBody.position.set(0, L.cabH * 0.5, cabCenterZ);
    const cabSkirt = makeMesh('jb_docking_cab_skirt', makeRoundedBox(L.cabW + 0.08 * S, 0.34 * S, L.cabLen + 0.06 * S, 0.04 * S, 1, 2.5), matFrame);
    cabSkirt.position.set(0, 0.14 * S, cabCenterZ);
    const cabRoofCap = makeMesh('jb_docking_cab_roof', makeRoundedBox(L.cabW + 0.12 * S, 0.16 * S, L.cabLen + 0.10 * S, 0.04 * S, 1, 2.5), matTrim);
    cabRoofCap.position.set(0, L.cabH + 0.04 * S, cabCenterZ);
    cabYawPivot.add(cabBody, cabSkirt, cabRoofCap);

    // Hazard stripe decals on cab lower skirt
    mountSurfaceDecal('jb_cab_hazard_l', cabSkirt, matHazardDecal, [L.cabLen * 0.86, 0.24 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: cabYawPivot });
    mountSurfaceDecal('jb_cab_hazard_r', cabSkirt, matHazardDecal, [L.cabLen * 0.86, 0.24 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: cabYawPivot });

    // Operator observation bay on -X side of cab + control console display
    const opWindowFrame = makeMesh('jb_cab_operator_bay', makeRecessedPanel(0.24 * S, 1.05 * S, 0.96 * S, 0.10 * S, 0.16 * S, 0.03 * S, { upAxis: '-x' }), matFrame);
    opWindowFrame.position.set(-L.cabW * 0.5 - 0.02 * S, L.cabH * 0.60, cabCenterZ + 0.14 * S);
    const opGlass = makeMesh('jb_cab_operator_glass', makeRoundedBox(0.05 * S, 0.84 * S, 0.76 * S, 0.01 * S, 1, 2.4), matGlass, false);
    opGlass.position.set(-L.cabW * 0.5 - 0.05 * S, L.cabH * 0.60, cabCenterZ + 0.14 * S);
    const opConsole = makeMesh('jb_cab_control_console', makeRoundedBox(0.32 * S, 0.38 * S, 0.48 * S, 0.03 * S, 1, 2.5), matFrame);
    opConsole.position.set(-L.cabW * 0.5 + 0.18 * S, L.cabH * 0.42, cabCenterZ + 0.14 * S);
    cabYawPivot.add(opWindowFrame, opGlass, opConsole);
    mountSurfaceDecal('jb_cab_console_ui', opConsole, matConsoleDecal, [0.34 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.006 * S, parent: cabYawPivot });

    // Dual roof apron floodlights on front of cab
    const floodHousingGeo = makeRoundedBox(0.26 * S, 0.14 * S, 0.20 * S, 0.03 * S, 1, 2.5);
    const floodLensGeo = makeRoundedBox(0.20 * S, 0.09 * S, 0.04 * S, 0.01 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fh = makeMesh(`jb_cab_floodlight_${tag}`, floodHousingGeo, matFrame);
        fh.position.set(sgn * 0.62 * S, L.cabH + 0.18 * S, L.cabLen - 0.12 * S);
        const fl = makeMesh(`jb_cab_flood_lens_${tag}`, floodLensGeo, matCabinLight, false);
        fl.position.set(sgn * 0.62 * S, L.cabH + 0.18 * S, L.cabLen - 0.01 * S);
        cabYawPivot.add(fh, fl);
    }
    floodHousingGeo.dispose();
    floodLensGeo.dispose();

    // Accordion rubber aircraft docking canopy bellows (+Z face of cab)
    const canopyStartZ = L.cabLen - 0.04 * S;
    const cabPortal = makeMesh('jb_cab_front_portal', makeRecessedPanel(1.56 * S, 2.08 * S, 0.28 * S, 0.18 * S, 0.20 * S, 0.03 * S, { upAxis: '+z' }), matFrame);
    cabPortal.position.set(0, 1.12 * S, canopyStartZ + 0.02 * S);
    cabYawPivot.add(cabPortal);

    const pleatCount = 5;
    const pleatW = L.cabW + 0.06 * S;
    const pleatH = L.cabH + 0.06 * S;
    const pleatArchPts = [
        [-pleatW * 0.5, 0],
        [-pleatW * 0.5, pleatH * 0.88],
        [-pleatW * 0.34, pleatH],
        [pleatW * 0.34, pleatH],
        [pleatW * 0.5, pleatH * 0.88],
        [pleatW * 0.5, 0],
        [pleatW * 0.38, 0],
        [pleatW * 0.38, pleatH * 0.84],
        [pleatW * 0.26, pleatH * 0.90],
        [-pleatW * 0.26, pleatH * 0.90],
        [-pleatW * 0.38, pleatH * 0.84],
        [-pleatW * 0.38, 0]
    ];
    const pleatGeo = makeBeveledExtrude(pleatArchPts, 0.10 * S, 0.018 * S, { axis: 'z', bevelSegments: 1 });
    for (let p = 0; p < pleatCount; p++) {
        const pz = canopyStartZ + 0.08 * S + p * (L.canopyLen / pleatCount);
        const pleat = makeMesh(`jb_canopy_pleat_${p + 1}`, pleatGeo, matRubber);
        pleat.position.set(0, 0.02 * S, pz);
        cabYawPivot.add(pleat);
    }
    pleatGeo.dispose();

    const bumperPad = markNamedPart(makeMesh('jb_canopy_bumper_pad', makeRoundedBox(L.cabW * 0.96, 0.26 * S, 0.18 * S, 0.05 * S, 2, 2.4), matHazard));
    bumperPad.position.set(0, 0.12 * S, canopyStartZ + L.canopyLen + 0.04 * S);
    cabYawPivot.add(bumperPad);

    // ---- 5. Optional Side Apron Service Staircase (hasServiceStairs) ----
    if (hasServiceStairs) {
        const stairGroundY = -(L.slewY + innerFloorY); // Exact world Y = 0 in cab_yaw_pivot space
        const sideDoor = makeMesh('jb_cab_service_door', makeRecessedPanel(0.22 * S, 1.88 * S, 0.86 * S, 0.10 * S, 0.14 * S, 0.025 * S, { upAxis: '+x' }), matFrame);
        sideDoor.position.set(L.cabW * 0.5 + 0.01 * S, 1.04 * S, cabCenterZ);
        cabYawPivot.add(sideDoor);

        const platX = L.cabW * 0.5 + 0.62 * S;
        const platW = 1.28 * S;
        const platD = 1.12 * S;
        const landing = markNamedPart(makeMesh('jb_stair_landing', bakeConvexEdgeHighlight(makeRoundedBox(platW, 0.14 * S, platD, 0.025 * S, 1, 2.5)), matFrame));
        landing.position.set(platX, 0.02 * S, cabCenterZ);
        cabYawPivot.add(landing);

        // Landing safety guardrails
        const guardTopY = 1.06 * S;
        const outerX = L.cabW * 0.5 + platW - 0.06 * S;
        const frontZ = cabCenterZ + platD * 0.5 - 0.06 * S;
        const backZ = cabCenterZ - platD * 0.5 + 0.06 * S;
        makeStrutBetween('jb_landing_post_f', [outerX, 0.04 * S, frontZ], [outerX, guardTopY, frontZ], 0.028 * S, matHazard, { parent: cabYawPivot });
        makeStrutBetween('jb_landing_post_b', [outerX, 0.04 * S, backZ], [outerX, guardTopY, backZ], 0.028 * S, matHazard, { parent: cabYawPivot });
        makeStrutBetween('jb_landing_rail_side', [outerX, guardTopY, frontZ], [outerX, guardTopY, backZ], 0.026 * S, matHazard, { parent: cabYawPivot });
        makeStrutBetween('jb_landing_rail_front', [L.cabW * 0.5 + 0.04 * S, guardTopY, frontZ], [outerX, guardTopY, frontZ], 0.026 * S, matHazard, { parent: cabYawPivot });

        // Diagonal stair flight descending toward -Z strictly outside the +X elevation column
        const stairCenterX = L.cabW * 0.5 + 0.88 * S;
        const stairW = 0.72 * S;
        const stairTopZ = backZ;
        const stairBotZ = backZ - 2.65 * S;

        for (const sx of [-stairW * 0.46, stairW * 0.46]) {
            const tag = sx > 0 ? 'outer' : 'inner';
            makeStrutBetween(
                `jb_stair_stringer_${tag}`,
                [stairCenterX + sx, 0.02 * S, stairTopZ],
                [stairCenterX + sx, stairGroundY + 0.06 * S, stairBotZ],
                0.048 * S, matFrame, { parent: cabYawPivot }
            );
            makeStrutBetween(
                `jb_stair_handrail_${tag}`,
                [stairCenterX + sx, guardTopY, stairTopZ],
                [stairCenterX + sx, stairGroundY + 1.00 * S, stairBotZ],
                0.024 * S, matHazard, { parent: cabYawPivot }
            );
            makeStrutBetween(
                `jb_stair_bot_post_${tag}`,
                [stairCenterX + sx, stairGroundY + 0.06 * S, stairBotZ],
                [stairCenterX + sx, stairGroundY + 1.00 * S, stairBotZ],
                0.026 * S, matHazard, { parent: cabYawPivot }
            );
        }

        const stepCount = 10;
        const treadGeo = makeRoundedBox(stairW - 0.06 * S, 0.055 * S, 0.24 * S, 0.012 * S, 1, 2.5);
        for (let si = 1; si <= stepCount; si++) {
            const t = si / (stepCount + 1);
            const sy = (1 - t) * 0.02 * S + t * (stairGroundY + 0.08 * S);
            const sz = (1 - t) * stairTopZ + t * stairBotZ;
            const tread = makeMesh(`jb_stair_tread_${si}`, treadGeo, matChrome);
            tread.position.set(stairCenterX, sy, sz);
            cabYawPivot.add(tread);
        }
        treadGeo.dispose();

        const stairFootPad = makeMesh('jb_stair_foot_pad', makeRoundedBox(stairW + 0.18 * S, 0.08 * S, 0.52 * S, 0.02 * S, 1, 2.5), matConcrete);
        stairFootPad.position.set(stairCenterX, stairGroundY + 0.04 * S, stairBotZ - 0.14 * S);
        cabYawPivot.add(stairFootPad);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', turretYawPivot, [0, rotDrumBaseY + 1.25 * S, -L.rRotunda - 0.44 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', cabYawPivot, [0, 1.15 * S, canopyStartZ + L.canopyLen + 0.12 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('beacon_fx', turretYawPivot, [0, rotTopY + 0.30 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([rotundaPlinth, rotundaPier], { name: 'col_rotunda_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([rotundaDrum, outerFloor, outerRoof], { name: 'col_outer_bridge', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([innerFloor, innerRoof, topCrossbeam, bogieBeam], { name: 'col_inner_bogie', type: 'box', parentNode: tunnelSlideOffset, layer: 'mechanism' });
    addAutoCollider([cabBody, bumperPad], { name: 'col_docking_cab', type: 'box', parentNode: cabYawPivot, layer: 'mechanism' });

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