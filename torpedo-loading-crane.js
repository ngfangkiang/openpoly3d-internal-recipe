// Asset: torpedo_loading_crane | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'torpedo_loading_crane',
    name: 'Torpedo Loading Crane',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ordnance_hoist'],
    sceneTags: ['crane', 'torpedo', 'naval', 'dockyard', 'military', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_grey', options: ['naval_grey', 'hazard_yellow', 'olive_ordnance'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTorpedoPayload: { type: 'boolean', group: 'structure', default: true },
        hasOperatorCab: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Naval Dockyard Hero',
            values: { colorway: 'naval_grey', accentColor: '', boomLength: 1.0, hasTorpedoPayload: true, hasOperatorCab: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Deck Hoist',
            values: { colorway: 'olive_ordnance', accentColor: '', boomLength: 0.85, hasTorpedoPayload: false, hasOperatorCab: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Extended Rig',
            values: { colorway: 'hazard_yellow', accentColor: '', boomLength: 1.2, hasTorpedoPayload: true, hasOperatorCab: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ordnance Shift',
            values: { colorway: 'naval_grey', accentColor: '#00E5FF', boomLength: 1.05, hasTorpedoPayload: true, hasOperatorCab: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unloaded Hazard Crane',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', boomLength: 1.1, hasTorpedoPayload: false, hasOperatorCab: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['torpedo_storage_rack', 'submarine_deck_hatch', 'naval_ammunition_cart', 'dockside_hydraulic_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_grey', 'hazard_yellow', 'olive_ordnance'], 'naval_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.85, 1.2, 1.0);
    const hasTorpedoPayload = options.hasTorpedoPayload !== undefined ? Boolean(options.hasTorpedoPayload) : true;
    const hasOperatorCab = options.hasOperatorCab !== undefined ? Boolean(options.hasOperatorCab) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasTorpedoPayload, hasOperatorCab, nightMode, scale: S });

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
        naval_grey: {
            hull: '#586776',
            trim: '#2F3842',
            base: '#282E36',
            brass: '#D4A24C',
            torpedo: '#2E4F46',
            warhead: '#C93B4B',
            glow: '#FF9E2C'
        },
        hazard_yellow: {
            hull: '#D99B26',
            trim: '#2C3138',
            base: '#262A32',
            brass: '#B8C4D0',
            torpedo: '#384654',
            warhead: '#D94826',
            glow: '#00E5FF'
        },
        olive_ordnance: {
            hull: '#515E46',
            trim: '#2D322A',
            base: '#252924',
            brass: '#CFA049',
            torpedo: '#2B3A42',
            warhead: '#E09B2D',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_grey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        baseW: 1.28 * S,
        baseH: 0.16 * S,
        baseD: 1.28 * S,
        pedestalH: 0.34 * S,
        rPedestal: 0.48 * S,
        slewY: 0.56 * S,
        rSlew: 0.44 * S,
        deckW: 1.18 * S,
        deckH: 0.20 * S,
        deckD: 1.32 * S,
        boomPivotY: 0.44 * S,
        boomPivotZ: -0.10 * S,
        boomLen: 2.02 * S * boomLength,
        boomPitchRad: 0.46,
        rWinch: 0.18 * S,
        rSheave: 0.12 * S,
        cableDrop: 0.56 * S,
        rTorpedo: 0.135 * S,
        torpedoLen: 1.36 * S,
        rBeacon: 0.062 * S
    });

    const matBase = makeMat('mat_crane_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.86,
        metalness: 0.05
    });
    const matHull = makeMat('mat_crane_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.42,
        metalness: 0.36,
        hdrMetalness: 0.68,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matMetal = makeMat('mat_crane_metal', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_crane_slew_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matDrumSpin = makeMat('mat_crane_drum_spin', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: '#22262C',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matTorpedo = makeMat('mat_torpedo_body', 'primary_surface', {
        color: pal.torpedo,
        roughness: 0.34,
        metalness: 0.46,
        hdrMetalness: 0.78
    });
    const matWarhead = makeMat('mat_torpedo_warhead', 'cloth_accent', {
        color: pal.warhead,
        roughness: 0.36,
        metalness: 0.24,
        hdrMetalness: 0.48
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matChevron = makeCanvasDecal('mat_crane_chevron', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5A823';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2229';
        const stripe = 44;
        for (let i = -h; i < w + h; i += stripe * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + stripe, 0);
            ctx2d.lineTo(i + stripe - h, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#14171D';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, transparent: false, roughness: 0.52 });

    const matStencil = makeCanvasDecal('mat_crane_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.85)';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#E5A823';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TORP-HOIST 04', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = '#E5A823';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('MAX LOAD 2.4T', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 160, roughness: 0.48 });

    const matGauge = makeCanvasDecal('mat_crane_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.4);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_grey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_hull) matByName.mat_crane_hull.color.set(p.hull);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_base) matByName.mat_crane_base.color.set(p.base);
        if (matByName.mat_crane_slew_gear) matByName.mat_crane_slew_gear.color.set(p.brass);
        if (matByName.mat_crane_drum_spin) matByName.mat_crane_drum_spin.color.set(p.brass);
        if (matByName.mat_torpedo_body) matByName.mat_torpedo_body.color.set(p.torpedo);
        if (matByName.mat_torpedo_warhead) matByName.mat_torpedo_warhead.color.set(p.warhead);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.32);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.65);
        }
        if (matByName.mat_crane_gauge) {
            setDayEmissive(matByName.mat_crane_gauge, g, 0.22);
            setNightEmissive(matByName.mat_crane_gauge, g, 1.25);
        }
    });

    // ---- 1. Static Dock Pedestal & Hydraulic Ports (Strictly Below L.slewY) ----
    const basePlate = markNamedPart(makeMesh(
        'crane_dock_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, L.smooth)),
        matBase
    ));
    basePlate.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlate);

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.12, 0],
        [L.rPedestal * 1.08, 0.06 * S],
        [L.rPedestal * 0.94, 0.10 * S],
        [L.rPedestal * 0.90, L.pedestalH - 0.04 * S],
        [L.rPedestal * 1.00, L.pedestalH],
        [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('crane_pedestal_column', pedGeo, matTrim));
    pedestal.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const gussetGeo = makeBeveledExtrude([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.06 * S, 0.24 * S], [0, 0.24 * S]
    ], 0.07 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const gusset = makeMesh(`crane_base_gusset_${i + 1}`, gussetGeo, matHull);
        gusset.position.set(Math.cos(ang) * (L.rPedestal * 0.78), L.baseH - 0.01 * S, Math.sin(ang) * (L.rPedestal * 0.78));
        gusset.rotation.y = -ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.065 * S, 0.045 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`crane_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matMetal);
            bolt.position.set(sx * L.baseW * 0.41, L.baseH + 0.015 * S, sz * L.baseD * 0.41);
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const junctionBox = makeMesh(
        'crane_pedestal_junction',
        makeRecessedPanel(0.36 * S, 0.24 * S, 0.14 * S, 0.03 * S, 0.035 * S, 0.01 * S, { face: '-z' }),
        matHull
    );
    junctionBox.position.set(0, L.baseH + 0.15 * S, -L.rPedestal * 0.94);
    animGroup.add(junctionBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S], [0.085 * S, 0.035 * S],
        [0.085 * S, 0.19 * S], [0.125 * S, 0.19 * S], [0.125 * S, 0.23 * S], [0, 0.23 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`crane_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.86), L.baseH + 0.16 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48),
        0.085 * S,
        0.010 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('crane_slew_ring_gear', slewGearGeo, matSlewGear));
    slewRing.position.set(0, L.baseH + L.pedestalH + 0.025 * S, 0);
    animGroup.add(slewRing);
    slewGearGeo.dispose();

    // ---- 2. 360-Degree Slewing Turret (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckPlate = markNamedPart(makeMesh(
        'crane_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.035 * S, 2, L.smooth)),
        matHull
    ));
    deckPlate.position.set(0, L.deckH * 0.5, -0.08 * S);
    turretYaw.add(deckPlate);

    const counterweight = markNamedPart(makeMesh(
        'crane_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(1.10 * S, 0.42 * S, 0.44 * S, 0.045 * S, 2, L.smooth)),
        matTrim
    ));
    counterweight.position.set(0, L.deckH + 0.18 * S, -0.56 * S);
    turretYaw.add(counterweight);
    mountSurfaceDecal('crane_counterweight_chevron', counterweight, matChevron, [0.88 * S, 0.22 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: turretYaw
    });

    const cheekPts = [
        [-0.36 * S, 0], [0.34 * S, 0], [0.22 * S, 0.36 * S],
        [0.06 * S, 0.48 * S], [-0.22 * S, 0.48 * S], [-0.36 * S, 0.26 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.085 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHull);
        cheek.position.set(sgn * 0.22 * S, L.deckH - 0.02 * S, -0.06 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const trunnionPinGeo = makeLatheProfile([
        [0, -0.32 * S], [0.068 * S, -0.32 * S], [0.068 * S, 0.32 * S], [0, 0.32 * S]
    ], 12);
    trunnionPinGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = makeMesh('crane_boom_hinge_pin', trunnionPinGeo, matMetal);
    trunnionPin.position.set(0, L.boomPivotY, L.boomPivotZ);
    turretYaw.add(trunnionPin);
    trunnionPinGeo.dispose();

    // Right-side (-X) Hydraulic Winch Drum (gear_pivot, concentric X-spin) + Oil Tank
    const winchHousing = makeMesh(
        'crane_winch_frame',
        makeRoundedBox(0.32 * S, 0.30 * S, 0.44 * S, 0.025 * S, 2, L.smooth),
        matTrim
    );
    winchHousing.position.set(-0.44 * S, L.deckH + 0.14 * S, -0.14 * S);
    turretYaw.add(winchHousing);

    const winchPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [-0.46 * S, L.deckH + 0.22 * S, -0.14 * S], {
        role: 'winch_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rWinch, -0.15 * S], [L.rWinch, -0.12 * S],
        [L.rWinch * 0.72, -0.12 * S], [L.rWinch * 0.72, 0.12 * S],
        [L.rWinch, 0.12 * S], [L.rWinch, 0.15 * S], [0, 0.15 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matDrumSpin)));
    drumGeo.dispose();

    const winchCogGeo = makeBeveledExtrude(makeCogPoints(12, L.rWinch * 0.94, L.rWinch * 0.74, 0.48), 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 });
    const winchCog = makeMesh('crane_winch_gear', winchCogGeo, matDrumSpin);
    winchCog.position.set(-0.145 * S, 0, 0);
    winchPivot.add(winchCog);
    winchCogGeo.dispose();

    const oilTankGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.34 * S], [0.10 * S, 0.38 * S], [0, 0.38 * S]
    ], 14);
    const oilTank = makeMesh('crane_hydraulic_tank', oilTankGeo, matHull);
    oilTank.position.set(-0.42 * S, L.deckH - 0.01 * S, 0.26 * S);
    turretYaw.add(oilTank);
    oilTankGeo.dispose();

    // Left-side (+X) Hero Asymmetric Operator Station (Enclosed Cab vs Remote Console)
    if (hasOperatorCab) {
        const cabBody = markNamedPart(makeMesh(
            'crane_operator_cab',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.64 * S, 0.58 * S, 0.035 * S, 2, L.smooth)),
            matHull
        ));
        cabBody.position.set(0.48 * S, L.deckH + 0.30 * S, 0.14 * S);
        turretYaw.add(cabBody);

        const cabFrontRecess = makeMesh(
            'crane_cab_window_frame',
            makeRecessedPanel(0.36 * S, 0.28 * S, 0.06 * S, 0.032 * S, 0.032 * S, 0.008 * S, { face: '+z' }),
            matTrim
        );
        cabFrontRecess.position.set(0.48 * S, L.deckH + 0.42 * S, 0.415 * S);
        turretYaw.add(cabFrontRecess);

        const cabGlass = makeMesh('crane_cab_glass', makeRoundedBox(0.30 * S, 0.22 * S, 0.02 * S, 0.006 * S, 1, 2.2), matGlass, false);
        cabGlass.position.set(0.48 * S, L.deckH + 0.42 * S, 0.428 * S);
        turretYaw.add(cabGlass);

        const cabSideGlass = makeMesh('crane_cab_side_glass', makeRoundedBox(0.02 * S, 0.22 * S, 0.34 * S, 0.006 * S, 1, 2.2), matGlass, false);
        cabSideGlass.position.set(0.708 * S, L.deckH + 0.42 * S, 0.16 * S);
        turretYaw.add(cabSideGlass);

        const cabRoofCap = makeMesh('crane_cab_roof', makeRoundedBox(0.50 * S, 0.06 * S, 0.62 * S, 0.018 * S, 2, L.smooth), matTrim);
        cabRoofCap.position.set(0.48 * S, L.deckH + 0.63 * S, 0.14 * S);
        turretYaw.add(cabRoofCap);

        const beaconPed = makeMesh('crane_beacon_pedestal', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.056 * S, 0.05 * S], [0, 0.05 * S]], 10), matTrim);
        beaconPed.position.set(0.48 * S, L.deckH + 0.65 * S, 0.14 * S);
        const beaconDome = markNamedPart(makeMesh('crane_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
        beaconDome.position.set(0.48 * S, L.deckH + 0.72 * S, 0.14 * S);
        turretYaw.add(beaconPed, beaconDome);

        const dialCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0, 0.035 * S]], 14);
        dialCapGeo.rotateZ(-Math.PI * 0.5);
        const dialPod = makeMesh('crane_pressure_dial_pod', dialCapGeo, matTrim);
        dialPod.position.set(0.70 * S, L.deckH + 0.20 * S, 0.26 * S);
        turretYaw.add(dialPod);
        dialCapGeo.dispose();
        mountSurfaceDecal('crane_pressure_gauge', dialPod, matGauge, [0.16 * S, 0.16 * S], {
            face: '+x',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: turretYaw
        });
    } else {
        const consoleStand = markNamedPart(makeMesh(
            'crane_remote_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.34 * S, 0.028 * S, 2, L.smooth)),
            matTrim
        ));
        consoleStand.position.set(0.44 * S, L.deckH + 0.20 * S, 0.20 * S);
        turretYaw.add(consoleStand);

        const gaugePodGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0, 0.04 * S]], 14);
        const gaugePod = makeMesh('crane_console_gauge_pod', gaugePodGeo, matHull);
        gaugePod.position.set(0.44 * S, L.deckH + 0.40 * S, 0.20 * S);
        turretYaw.add(gaugePod);
        gaugePodGeo.dispose();
        mountSurfaceDecal('crane_console_gauge', gaugePod, matGauge, [0.16 * S, 0.16 * S], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: turretYaw
        });

        const leverGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.13 * S], [0.030 * S, 0.15 * S], [0, 0.17 * S]], 8);
        for (const ox of [-0.07 * S, 0.07 * S]) {
            const lever = makeMesh(`crane_control_lever_${ox > 0 ? 'l' : 'r'}`, leverGeo, matMetal);
            lever.position.set(0.44 * S + ox, L.deckH + 0.40 * S, 0.30 * S);
            lever.rotation.x = 0.22;
            turretYaw.add(lever);
        }
        leverGeo.dispose();

        const mastBeacon = markNamedPart(makeMesh('crane_warning_beacon', new THREE.SphereGeometry(L.rBeacon * 0.92, 12, 10), matGlow, false));
        mastBeacon.position.set(0.44 * S, L.deckH + 0.56 * S, 0.08 * S);
        turretYaw.add(mastBeacon);
        makeStrutBetween('crane_beacon_mast', [0.44 * S, L.deckH + 0.36 * S, 0.08 * S], [0.44 * S, L.deckH + 0.53 * S, 0.08 * S], 0.018 * S, matMetal, { parent: turretYaw });
    }

    // ---- 3. Articulated Main Boom (boom_pivot -> boom_offset) + Coupled Hydraulic Piston ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-38, 22] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-L.boomPitchRad, 0, 0] });

    const boomMain = markNamedPart(makeMesh(
        'crane_boom_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, L.boomLen, 0.032 * S, 2, L.smooth)),
        matHull
    ));
    boomMain.position.set(0, 0, L.boomLen * 0.5 - 0.08 * S);
    boomOffset.add(boomMain);

    mountSurfaceDecal('crane_boom_stencil_l', boomMain, matStencil, [0.76 * S, 0.20 * S], {
        face: '+x',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        parent: boomOffset
    });
    mountSurfaceDecal('crane_boom_stencil_r', boomMain, matStencil, [0.76 * S, 0.20 * S], {
        face: '-x',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        parent: boomOffset
    });

    const ribGeo = makeRoundedBox(0.355 * S, 0.31 * S, 0.055 * S, 0.012 * S, 1, 2.4);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`crane_boom_collar_${r + 1}`, ribGeo, matTrim);
        rib.position.set(0, 0, L.boomLen * (0.24 + r * 0.26));
        boomOffset.add(rib);
    }
    ribGeo.dispose();

    const boomFloodlight = makeMesh('crane_boom_worklight', makeRoundedBox(0.14 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.4), matTrim);
    boomFloodlight.position.set(0, -0.15 * S, L.boomLen * 0.72);
    const boomLightLens = makeMesh('crane_boom_worklight_lens', makeRoundedBox(0.10 * S, 0.025 * S, 0.055 * S, 0.006 * S, 1, 2.2), matGlow, false);
    boomLightLens.position.set(0, -0.19 * S, L.boomLen * 0.72);
    boomOffset.add(boomFloodlight, boomLightLens);

    const tipClevis = makeMesh(
        'crane_head_sheave_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.32 * S, 0.30 * S, 0.03 * S, 2, L.smooth)),
        matTrim
    );
    tipClevis.position.set(0, -0.02 * S, L.boomLen - 0.02 * S);
    boomOffset.add(tipClevis);

    // Coupled Telescoping Hydraulic Lift Cylinder (turretYaw -> boomOffset)
    const deckClevis = makeMesh('crane_piston_base_lug', makeRoundedBox(0.16 * S, 0.12 * S, 0.16 * S, 0.018 * S, 1, 2.4), matTrim);
    deckClevis.position.set(0, L.deckH + 0.05 * S, 0.44 * S);
    turretYaw.add(deckClevis);

    const boomClevis = makeMesh('crane_piston_boom_lug', makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.018 * S, 1, 2.4), matTrim);
    boomClevis.position.set(0, -0.15 * S, L.boomLen * 0.44);
    boomOffset.add(boomClevis);

    buildTelescopingPiston(
        'boom_lift_piston',
        turretYaw,
        [0, L.deckH + 0.08 * S, 0.44 * S],
        boomOffset,
        [0, -0.16 * S, L.boomLen * 0.44],
        [0.068 * S, 0.042 * S],
        { cylinder: matTrim, rod: matMetal },
        { embed: 0.025 * S, maxStrokeRatio: 0.65 }
    );

    // Concentric Head Sheave Pulley (rotor_pivot, X-spin)
    const sheavePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', boomOffset, [0, -0.04 * S, L.boomLen + 0.05 * S], {
        role: 'sheave_pulley',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rSheave, -0.055 * S], [L.rSheave, -0.032 * S],
        [L.rSheave * 0.72, -0.014 * S], [L.rSheave * 0.72, 0.014 * S],
        [L.rSheave, 0.032 * S], [L.rSheave, 0.055 * S], [0, 0.055 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    sheavePivot.add(markNamedPart(makeMesh('crane_head_sheave', sheaveGeo, matDrumSpin)));
    sheaveGeo.dispose();

    // ---- 4. Level-Stabilized Hoist Spreader & Torpedo Cradle (cradle_pivot) ----
    const cradlePivot = markNamedPart(mountPivotAtLocal('cradle_pivot', boomOffset, [0, -0.04 * S, L.boomLen + 0.05 * S], {
        role: 'hoist_pendulum',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-18, 18] }
    }));
    const cradleOffset = makeOffsetGroup(cradlePivot, 'cradle_offset', { rot: [L.boomPitchRad, 0, 0] });

    makeStrutBetween('crane_hoist_cable_l', [-0.035 * S, 0, 0], [-0.035 * S, -L.cableDrop, 0], 0.014 * S, matRubber, { parent: cradleOffset });
    makeStrutBetween('crane_hoist_cable_r', [0.035 * S, 0, 0], [0.035 * S, -L.cableDrop, 0], 0.014 * S, matRubber, { parent: cradleOffset });

    const hookBlock = markNamedPart(makeMesh(
        'crane_hook_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.18 * S, 0.025 * S, 2, L.smooth)),
        matTrim
    ));
    hookBlock.position.set(0, -L.cableDrop, 0);
    cradleOffset.add(hookBlock);

    const spreaderBar = markNamedPart(makeMesh(
        'crane_spreader_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.095 * S, 0.13 * S, 0.02 * S, 2, L.smooth)),
        matHull
    ));
    spreaderBar.position.set(0, -L.cableDrop - 0.10 * S, 0);
    cradleOffset.add(spreaderBar);

    const slingGeo = makeRoundedBox(0.065 * S, 0.16 * S, 0.16 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-0.34 * S, 0.34 * S]) {
        const sling = makeMesh(`crane_cradle_yoke_${sx > 0 ? 'l' : 'r'}`, slingGeo, matTrim);
        sling.position.set(sx, -L.cableDrop - 0.19 * S, 0);
        cradleOffset.add(sling);
    }
    slingGeo.dispose();

    const torpCenterY = -L.cableDrop - 0.31 * S;
    if (hasTorpedoPayload) {
        const torpBodyGeo = makeLatheProfile([
            [0, -L.torpedoLen * 0.50],
            [L.rTorpedo * 0.34, -L.torpedoLen * 0.48],
            [L.rTorpedo * 0.72, -L.torpedoLen * 0.34],
            [L.rTorpedo, -L.torpedoLen * 0.22],
            [L.rTorpedo, L.torpedoLen * 0.28],
            [L.rTorpedo * 0.88, L.torpedoLen * 0.38],
            [L.rTorpedo * 0.52, L.torpedoLen * 0.46],
            [0, L.torpedoLen * 0.50]
        ], 18);
        torpBodyGeo.rotateZ(-Math.PI * 0.5);
        const torpMesh = markNamedPart(makeMesh('torpedo_payload_hull', torpBodyGeo, matTorpedo));
        torpMesh.position.set(0, torpCenterY, 0);
        cradleOffset.add(torpMesh);
        torpBodyGeo.dispose();

        const warheadGeo = makeLatheProfile([
            [0, L.torpedoLen * 0.24],
            [L.rTorpedo * 1.03, L.torpedoLen * 0.24],
            [L.rTorpedo * 1.03, L.torpedoLen * 0.30],
            [L.rTorpedo * 0.89, L.torpedoLen * 0.39],
            [L.rTorpedo * 0.54, L.torpedoLen * 0.47],
            [0, L.torpedoLen * 0.508]
        ], 16);
        warheadGeo.rotateZ(-Math.PI * 0.5);
        const warheadMesh = makeMesh('torpedo_warhead_nose', warheadGeo, matWarhead);
        warheadMesh.position.set(0, torpCenterY, 0);
        cradleOffset.add(warheadMesh);
        warheadGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTorpedo * 1.06, 0.022 * S, 8, 18);
        bandGeo.rotateY(Math.PI * 0.5);
        for (const sx of [-0.34 * S, 0.34 * S]) {
            const band = makeMesh(`torpedo_clamp_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matRubber);
            band.position.set(sx, torpCenterY, 0);
            cradleOffset.add(band);
        }
        bandGeo.dispose();

        const finGeo = makeRoundedBox(0.18 * S, 0.024 * S, 0.32 * S, 0.006 * S, 1, 2.3);
        const finH = makeMesh('torpedo_tail_fin_h', finGeo, matTrim);
        finH.position.set(-L.torpedoLen * 0.41, torpCenterY, 0);
        const finV = makeMesh('torpedo_tail_fin_v', finGeo, matTrim);
        finV.position.set(-L.torpedoLen * 0.41, torpCenterY, 0);
        finV.rotation.x = Math.PI * 0.5;
        cradleOffset.add(finH, finV);
        finGeo.dispose();

        const propGeo = makeBeveledExtrude(makeCogPoints(6, L.rTorpedo * 0.68, L.rTorpedo * 0.26, 0.42), 0.032 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 });
        const propMesh = makeMesh('torpedo_tail_propeller', propGeo, matDrumSpin);
        propMesh.position.set(-L.torpedoLen * 0.505, torpCenterY, 0);
        cradleOffset.add(propMesh);
        propGeo.dispose();
    } else {
        const hookGeo = new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 14, Math.PI * 1.35);
        for (const sx of [-0.34 * S, 0.34 * S]) {
            const hook = makeMesh(`crane_empty_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matMetal);
            hook.position.set(sx, -L.cableDrop - 0.31 * S, 0);
            hook.rotation.z = Math.PI * 0.85;
            cradleOffset.add(hook);
        }
        hookGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rPedestal * 0.86 + 0.23 * S), L.baseH + 0.16 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.86 + 0.23 * S, L.baseH + 0.16 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', cradleOffset, [0, torpCenterY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([basePlate, pedestal], { name: 'col_crane_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckPlate, counterweight], { name: 'col_crane_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([boomMain, tipClevis], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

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