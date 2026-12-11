// Asset: bathysphere_submersible | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Deep-sea spherical bathysphere submersible with grounded ballast sled, quartz viewport & interior cockpit,
// openable top pressure hatch, ducted spinning rear propeller, vectored side thrusters, and articulated manipulator rig.

export const meta = {
    id: 'bathysphere_submersible',
    name: 'Bathysphere Submersible',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_hatch', 'articulated_manipulator', 'pipe_ports'],
    sceneTags: ['bathysphere', 'submersible', 'submarine', 'deep_sea', 'steampunk', 'nautical', 'machinery', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_yellow', options: ['abyssal_yellow', 'brass_nautilus', 'hadal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullRadius: { type: 'number', group: 'proportion', default: 0.92, min: 0.80, max: 1.06, step: 0.04 },
        hasManipulatorRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Research Hero',
            values: { colorway: 'abyssal_yellow', accentColor: '', hullRadius: 0.92, hasManipulatorRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Sphere',
            values: { colorway: 'hadal_slate', accentColor: '', hullRadius: 0.80, hasManipulatorRig: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Nautilus Open',
            values: { colorway: 'brass_nautilus', accentColor: '', hullRadius: 1.04, hasManipulatorRig: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Trench Dive',
            values: { colorway: 'abyssal_yellow', accentColor: '#00E5FF', hullRadius: 0.96, hasManipulatorRig: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Brass Recon Hatch Ajar',
            values: { colorway: 'brass_nautilus', accentColor: '#FF9E2C', hullRadius: 0.88, hasManipulatorRig: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'deep_sea_docking_crane',
        'brass_diving_bell_winch',
        'hydrothermal_vent_beacon',
        'oceanographic_sonar_buoy'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_yellow', 'brass_nautilus', 'hadal_slate'], 'abyssal_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullRadius = clamp(options.hullRadius, 0.80, 1.06, 0.92);
    const hasManipulatorRig = options.hasManipulatorRig !== undefined ? Boolean(options.hasManipulatorRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullRadius, hasManipulatorRig, openAmount, nightMode, scale: S });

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
        abyssal_yellow: { hull: '#E8A825', brass: '#D4A24C', frame: '#323942', tank: '#C94A38', light: '#00E5FF', beacon: '#FF3B6B' },
        brass_nautilus: { hull: '#9E6236', brass: '#D9A74A', frame: '#2A2D34', tank: '#4D6B5D', light: '#FF9E2C', beacon: '#FF4E3B' },
        hadal_slate: { hull: '#3B546B', brass: '#B8C4D0', frame: '#242A33', tank: '#E06D2B', light: '#00E5FF', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const rHull = hullRadius * S;
    const L = strictLayout({
        S,
        rHull,
        sledH: 0.14 * S,
        sledHalfW: rHull * 0.88,
        sledLen: rHull * 2.35,
        sphereY: 0.34 * S + rHull,
        rViewport: rHull * 0.44,
        rSidePort: rHull * 0.21,
        rHatch: rHull * 0.36,
        hatchBaseY: 0.34 * S + rHull * 1.92,
        hatchTopY: 0.34 * S + rHull * 2.12,
        rTank: 0.14 * S,
        tankLen: rHull * 1.28,
        tailZ: -rHull * 1.38,
        propZ: -rHull * 1.56,
        rProp: rHull * 0.34,
        rShroud: rHull * 0.39,
        thrusterX: rHull * 1.24,
        thrusterY: 0.34 * S + rHull * 1.04,
        thrusterZ: -rHull * 0.18,
        rThruster: 0.17 * S
    });

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.32, metalness: 0.26, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matProp = makeMat('mat_sub_prop', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFrame = makeMat('mat_sub_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matTank = makeMat('mat_sub_tank', 'cloth_accent', {
        color: pal.tank, roughness: 0.42, metalness: 0.18, hdrClearcoat: 0.30
    });
    const matRubber = makeMat('mat_sub_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCabin = makeMat('mat_sub_cabin', 'secondary_trim', {
        color: '#252B36', roughness: 0.76, metalness: 0.06, microKind: 'leather'
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_sub_light', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sub_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matHullBadge = makeCanvasDecal('mat_sub_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(24, 24, 26, h - 48);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DSV-07', 74, h * 0.38, w - 104);
        ctx2d.fillStyle = '#9FB4C8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('MAX DEPTH 4000M', 74, h * 0.72, w - 104);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.15 });

    const matGauge = makeCanvasDecal('mat_sub_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F7F0DC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B303A';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2B303A';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B303A';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + w * 0.24, w * 0.45);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - w * 0.14);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B303A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.10,
        nightEmissive: lightHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matSonar = makeCanvasDecal('mat_sub_sonar', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1A22';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.32;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#1E7A8C';
        ctx2d.lineWidth = 4;
        for (const r of [34, 68, 98]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = lightHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + 76, cy - 58);
        ctx2d.stroke();
        ctx2d.fillStyle = lightHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('D: 2480M', w * 0.58, h * 0.36, w * 0.38);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('O2: 96%', w * 0.58, h * 0.68, w * 0.38);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.45,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
        if (matByName.mat_sub_prop) matByName.mat_sub_prop.color.set(p.brass);
        if (matByName.mat_sub_frame) matByName.mat_sub_frame.color.set(p.frame);
        if (matByName.mat_sub_tank) matByName.mat_sub_tank.color.set(p.tank);
        if (matByName.mat_sub_light) {
            matByName.mat_sub_light.color.set(lx);
            setDayEmissive(matByName.mat_sub_light, lx, 0.32);
            setNightEmissive(matByName.mat_sub_light, lx, 1.65);
        }
        if (matByName.mat_sub_beacon) {
            matByName.mat_sub_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_sub_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_sub_beacon, p.beacon, 1.50);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'submersible_hull', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] }
    }));

    // ---- 2. Grounded Landing Sled & Ballast Cradle ----
    const sledGroup = markNamedPart(new THREE.Group());
    sledGroup.name = 'sub_landing_sled';
    chassisPivot.add(sledGroup);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.sledH, L.sledLen, 0.028 * S, 2, 2.5));
    const wearPadGeo = makeRoundedBox(0.15 * S, 0.036 * S, L.sledLen * 0.92, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = makeMesh(`sub_skid_${tag}`, skidGeo, matFrame);
        skid.position.set(sgn * L.sledHalfW, 0.03 * S + L.sledH * 0.5, 0);
        const pad = makeMesh(`sub_skid_pad_${tag}`, wearPadGeo, matRubber);
        pad.position.set(sgn * L.sledHalfW, 0.018 * S, 0);
        const bowCurl = makeMesh(`sub_skid_bow_${tag}`, makeTaperedTube([
            [sgn * L.sledHalfW, 0.03 * S + L.sledH * 0.5, L.sledLen * 0.44],
            [sgn * L.sledHalfW, 0.14 * S + L.sledH * 0.5, L.sledLen * 0.54],
            [sgn * L.sledHalfW, 0.28 * S + L.sledH * 0.5, L.sledLen * 0.58]
        ], [0.068 * S, 0.056 * S, 0.044 * S], 8, 8, { capEnds: true }), matFrame);
        sledGroup.add(skid, pad, bowCurl);
    }
    skidGeo.dispose();
    wearPadGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledHalfW * 2.02, 0.10 * S, 0.16 * S, 0.02 * S, 2, 2.5));
    for (const [tag, zOff] of [['front', L.sledLen * 0.34], ['mid', 0], ['rear', -L.sledLen * 0.34]]) {
        const beam = makeMesh(`sub_sled_cross_${tag}`, crossGeo, matFrame);
        beam.position.set(0, 0.04 * S + L.sledH * 0.55, zOff);
        sledGroup.add(beam);
    }
    crossGeo.dispose();

    const ballastKeel = makeMesh('sub_ballast_keel', bakeConvexEdgeHighlight(makeRoundedBox(L.rHull * 0.86, 0.22 * S, L.rHull * 1.18, 0.035 * S, 2, 2.5)), matFrame);
    ballastKeel.position.set(0, 0.20 * S, -0.02 * S);
    sledGroup.add(ballastKeel);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `sub_cradle_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.sledHalfW, 0.12 * S, sz * L.sledLen * 0.30],
                [sx * L.rHull * 0.62, L.sphereY - L.rHull * 0.46, sz * L.rHull * 0.48],
                [0.046 * S, 0.040 * S], matFrame, { embed: 0.035 * S, parent: sledGroup }
            );
        }
    }

    // Twin compressed-air ballast tanks tucked inside the lower cradle
    const tankProfile = [
        [0, -L.tankLen * 0.5],
        [L.rTank * 0.72, -L.tankLen * 0.46],
        [L.rTank, -L.tankLen * 0.36],
        [L.rTank, L.tankLen * 0.36],
        [L.rTank * 0.72, L.tankLen * 0.46],
        [0, L.tankLen * 0.5]
    ];
    const tankGeo = makeLatheProfile(tankProfile, lodSeg(14, 10));
    tankGeo.rotateX(Math.PI * 0.5);
    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.010 * S, 0.014 * S, 6, 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * (L.sledHalfW - 0.18 * S);
        const ty = 0.28 * S + L.rTank * 0.4;
        const tank = makeMesh(`sub_ballast_tank_${tag}`, tankGeo, matTank);
        tank.position.set(tx, ty, -0.04 * S);
        sledGroup.add(tank);
        for (const zBand of [-0.34 * S, 0.28 * S]) {
            const band = makeMesh(`sub_tank_strap_${tag}_${zBand > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
            band.position.set(tx, ty, zBand);
            sledGroup.add(band);
        }
        makeStrutBetween(`sub_tank_mount_${tag}`, [tx, ty, 0], [sgn * L.rHull * 0.42, L.sphereY - L.rHull * 0.56, 0], 0.028 * S, matFrame, { embed: 0.03 * S, parent: sledGroup });
    }
    tankGeo.dispose();
    strapGeo.dispose();

    // ---- 3. Primary Pressure Sphere Hull & Equatorial Rivet Flange ----
    const hullPts = [];
    const latSegs = lodSeg(18, 12);
    for (let i = 0; i <= latSegs; i++) {
        const t = i / latSegs;
        const phi = -Math.PI * 0.5 + t * Math.PI;
        const rad = i === 0 || i === latSegs ? 0 : Math.cos(phi) * L.rHull;
        const y = Math.sin(phi) * L.rHull;
        hullPts.push([rad, y]);
    }
    const sphereGeo = makeLatheProfile(hullPts, lodSeg(26, 18));
    const sphereMesh = markNamedPart(makeMesh('sub_pressure_sphere', sphereGeo, matHull));
    sphereMesh.position.set(0, L.sphereY, 0);
    chassisPivot.add(sphereMesh);
    sphereGeo.dispose();

    const eqFlangeGeo = makeLatheProfile([
        [L.rHull * 0.96, -0.055 * S],
        [L.rHull + 0.058 * S, -0.046 * S],
        [L.rHull + 0.064 * S, 0],
        [L.rHull + 0.058 * S, 0.046 * S],
        [L.rHull * 0.96, 0.055 * S]
    ], lodSeg(26, 18));
    const eqFlange = markNamedPart(makeMesh('sub_equator_flange', eqFlangeGeo, matBrass));
    eqFlange.position.set(0, L.sphereY, 0);
    chassisPivot.add(eqFlange);
    eqFlangeGeo.dispose();

    const rivetGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.020 * S], [0.015 * S, 0.030 * S], [0, 0.030 * S]], 6);
    const rivetCount = 16;
    for (let i = 0; i < rivetCount; i++) {
        const ang = (i / rivetCount) * Math.PI * 2;
        if (Math.abs(Math.cos(ang)) < 0.25 && Math.sin(ang) > 0.5) continue;
        const bolt = makeMesh(`sub_eq_bolt_${i + 1}`, rivetGeo, matFrame);
        bolt.position.set(Math.cos(ang) * (L.rHull + 0.052 * S), L.sphereY, Math.sin(ang) * (L.rHull + 0.052 * S));
        bolt.rotation.z = -Math.PI * 0.5;
        bolt.rotation.y = -ang;
        chassisPivot.add(bolt);
    }

    // ---- 4. Hero Front Quartz Viewport & Visible Recessed Interior Cockpit ----
    const vpZ = L.rHull * 0.84;
    const vpCollarGeo = makeLatheProfile([
        [L.rViewport * 0.84, -0.14 * S],
        [L.rViewport * 1.18, -0.14 * S],
        [L.rViewport * 1.18, 0.08 * S],
        [L.rViewport * 1.06, 0.14 * S],
        [L.rViewport * 0.92, 0.14 * S],
        [L.rViewport * 0.88, 0.04 * S],
        [L.rViewport * 0.84, 0.04 * S]
    ], lodSeg(22, 16));
    vpCollarGeo.rotateX(Math.PI * 0.5);
    const vpCollar = markNamedPart(makeMesh('sub_viewport_collar', vpCollarGeo, matBrass));
    vpCollar.position.set(0, L.sphereY + 0.02 * S, vpZ);
    chassisPivot.add(vpCollar);
    vpCollarGeo.dispose();

    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const vBolt = makeMesh(`sub_vp_bolt_${i + 1}`, rivetGeo, matFrame);
        vBolt.rotation.x = Math.PI * 0.5;
        vBolt.position.set(
            Math.cos(a) * L.rViewport * 1.10,
            L.sphereY + 0.02 * S + Math.sin(a) * L.rViewport * 1.10,
            vpZ + 0.095 * S
        );
        chassisPivot.add(vBolt);
    }

    // Interior cockpit cavity, pilot seat & glowing sonar console visible through dome
    const cabinWellGeo = makeLatheProfile([
        [0, -0.26 * S],
        [L.rViewport * 0.86, -0.26 * S],
        [L.rViewport * 0.86, 0.03 * S],
        [L.rViewport * 0.82, 0.03 * S],
        [L.rViewport * 0.82, -0.22 * S],
        [0, -0.22 * S]
    ], lodSeg(18, 12));
    cabinWellGeo.rotateX(Math.PI * 0.5);
    const cabinWell = makeMesh('sub_cabin_interior', cabinWellGeo, matCabin);
    cabinWell.position.set(0, L.sphereY + 0.02 * S, vpZ - 0.02 * S);
    chassisPivot.add(cabinWell);
    cabinWellGeo.dispose();

    const seatBack = makeMesh('sub_pilot_seat', makeRoundedBox(0.28 * S, 0.34 * S, 0.09 * S, 0.025 * S, 2, 2.4), matCabin);
    seatBack.position.set(0, L.sphereY - 0.04 * S, vpZ - 0.14 * S);
    const consoleBox = makeMesh('sub_sonar_console', makeRoundedBox(0.32 * S, 0.15 * S, 0.12 * S, 0.018 * S, 2, 2.5), matFrame);
    consoleBox.position.set(0, L.sphereY - 0.16 * S, vpZ - 0.01 * S);
    consoleBox.rotation.x = -0.35;
    chassisPivot.add(seatBack, consoleBox);
    mountSurfaceDecal('sub_sonar_screen', consoleBox, matSonar, [0.26 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: chassisPivot
    });

    const domeGeo = new THREE.SphereGeometry(L.rViewport * 0.92, lodSeg(20, 14), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.48);
    domeGeo.rotateX(Math.PI * 0.5);
    const vpDome = markNamedPart(makeMesh('sub_viewport_dome', domeGeo, matGlass, false));
    vpDome.position.set(0, L.sphereY + 0.02 * S, vpZ + 0.035 * S);
    chassisPivot.add(vpDome);
    domeGeo.dispose();

    // Side Observation Portholes (±X) & Hull Identification Badges
    const sidePortGeo = makeLatheProfile([
        [L.rSidePort * 0.78, -0.06 * S],
        [L.rSidePort * 1.18, -0.06 * S],
        [L.rSidePort * 1.18, 0.055 * S],
        [L.rSidePort * 0.90, 0.075 * S],
        [L.rSidePort * 0.78, 0.055 * S]
    ], lodSeg(14, 10));
    const sidePaneGeo = new THREE.SphereGeometry(L.rSidePort * 0.84, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.40);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.rHull * 0.92;
        const py = L.sphereY + 0.14 * S;
        const pz = L.rHull * 0.24;
        const portFrame = makeMesh(`sub_side_porthole_${tag}`, sidePortGeo, matBrass);
        portFrame.rotation.z = -sgn * Math.PI * 0.5;
        portFrame.position.set(px, py, pz);
        const portPane = makeMesh(`sub_side_glass_${tag}`, sidePaneGeo, matGlass, false);
        portPane.rotation.z = -sgn * Math.PI * 0.5;
        portPane.position.set(px + sgn * 0.015 * S, py, pz);
        chassisPivot.add(portFrame, portPane);

        // Hull cheek livery plate
        const badgePlate = makeMesh(`sub_hull_plate_${tag}`, makeRoundedBox(0.036 * S, 0.18 * S, 0.34 * S, 0.008 * S, 1, 2.5), matFrame);
        badgePlate.position.set(sgn * (L.rHull * 0.96), L.sphereY - 0.16 * S, L.rHull * 0.14);
        badgePlate.rotation.y = sgn * 0.16;
        chassisPivot.add(badgePlate);
        mountSurfaceDecal(`sub_hull_badge_${tag}`, badgePlate, matHullBadge, [0.30 * S, 0.15 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.004 * S, parent: chassisPivot
        });
    }
    sidePortGeo.dispose();
    sidePaneGeo.dispose();

    // ---- 5. Top Conning Tower & Openable Pressure Hatch ----
    const coamingGeo = makeLatheProfile([
        [L.rHatch * 0.78, -0.14 * S],
        [L.rHatch * 1.14, -0.14 * S],
        [L.rHatch * 1.12, 0.16 * S],
        [L.rHatch * 1.04, 0.22 * S],
        [L.rHatch * 0.84, 0.22 * S],
        [L.rHatch * 0.84, 0.04 * S],
        [0, 0.04 * S]
    ], lodSeg(18, 12));
    const coaming = markNamedPart(makeMesh('sub_hatch_coaming', coamingGeo, matHull));
    coaming.position.set(0, L.hatchBaseY, 0);
    chassisPivot.add(coaming);
    coamingGeo.dispose();

    const coamingRim = makeMesh('sub_hatch_rim', new THREE.TorusGeometry(L.rHatch * 1.02, 0.032 * S, 8, 18), matBrass);
    coamingRim.rotation.x = Math.PI * 0.5;
    coamingRim.position.set(0, L.hatchTopY, 0);
    chassisPivot.add(coamingRim);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.hatchTopY + 0.02 * S, -L.rHatch], {
        role: 'hatch_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const lidGeo = makeLatheProfile([
        [0, 0],
        [L.rHatch * 1.04, 0],
        [L.rHatch * 1.04, 0.055 * S],
        [L.rHatch * 0.82, 0.13 * S],
        [L.rHatch * 0.36, 0.165 * S],
        [0, 0.175 * S]
    ], lodSeg(18, 12));
    const lidMesh = markNamedPart(makeMesh('sub_hatch_lid', lidGeo, matHull));
    lidMesh.position.set(0, 0, L.rHatch);
    hatchOffset.add(lidMesh);
    lidGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(0.14 * S, 0.020 * S, 8, 14);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const hatchWheel = makeMesh('sub_hatch_wheel', wheelRimGeo, matBrass);
    hatchWheel.position.set(0, 0.21 * S, L.rHatch);
    hatchOffset.add(hatchWheel);
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.26 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
    for (let s = 0; s < 2; s++) {
        const sp = makeMesh(`sub_hatch_spoke_${s + 1}`, spokeGeo, matBrass);
        sp.position.set(0, 0.21 * S, L.rHatch);
        sp.rotation.y = s * Math.PI * 0.5;
        hatchOffset.add(sp);
    }
    spokeGeo.dispose();
    makeStrutBetween('sub_hatch_wheel_stem', [0, 0.14 * S, L.rHatch], [0, 0.22 * S, L.rHatch], 0.026 * S, matFrame, { embed: 0.02 * S, parent: hatchOffset });

    const hingeKnuckle = makeMesh('sub_hatch_hinge', makeRoundedBox(0.18 * S, 0.07 * S, 0.08 * S, 0.014 * S, 1, 2.5), matBrass);
    hingeKnuckle.position.set(0, L.hatchTopY + 0.02 * S, -L.rHatch - 0.02 * S);
    chassisPivot.add(hingeKnuckle);

    // ---- 6. Aft Engineering Fairing, Dorsal Beacon Mast, Stabilizer Fins & Spinning Rear Propeller ----
    const tailGeo = makeLatheProfile([
        [0, 0],
        [L.rHull * 0.58, 0],
        [L.rHull * 0.52, -L.rHull * 0.34],
        [L.rHull * 0.30, -L.rHull * 0.70],
        [L.rHull * 0.16, -L.rHull * 0.86],
        [0, -L.rHull * 0.88]
    ], lodSeg(18, 12));
    tailGeo.rotateX(Math.PI * 0.5);
    const tailFairing = markNamedPart(makeMesh('sub_tail_fairing', tailGeo, matHull));
    tailFairing.position.set(0, L.sphereY, -L.rHull * 0.68);
    chassisPivot.add(tailFairing);
    tailGeo.dispose();

    // Hydrodynamic vertical & horizontal diving planes (2-station airfoil lofts)
    const vFinGeo = makeLoftSurface(
        [[0, 0, 0], [0, L.rHull * 0.44, -0.08 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.44 * S },
            { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const topFin = makeMesh('sub_dorsal_fin', vFinGeo, matFrame);
    topFin.position.set(0, L.sphereY + L.rHull * 0.24, -L.rHull * 1.12);
    const botFin = makeMesh('sub_ventral_fin', vFinGeo, matFrame);
    botFin.rotation.z = Math.PI;
    botFin.position.set(0, L.sphereY - L.rHull * 0.24, -L.rHull * 1.12);
    chassisPivot.add(topFin, botFin);
    vFinGeo.dispose();

    const hFinGeo = makeLoftSurface(
        [[0, 0, 0], [L.rHull * 0.44, 0, -0.06 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.056 * S, chord: 0.40 * S },
            { t: 1, profile: 'airfoil', thickness: 0.032 * S, chord: 0.22 * S }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    for (const sgn of [-1, 1]) {
        const divePlane = makeMesh(`sub_dive_plane_${sgn > 0 ? 'l' : 'r'}`, hFinGeo, matFrame);
        if (sgn < 0) divePlane.rotation.z = Math.PI;
        divePlane.position.set(sgn * L.rHull * 0.22, L.sphereY, -L.rHull * 1.12);
        chassisPivot.add(divePlane);
    }
    hFinGeo.dispose();

    // Aft dorsal recovery bail & strobe beacon (strictly clear of hatch sweep)
    const mastZ = -L.rHull * 0.92;
    const mastTopY = L.sphereY + L.rHull * 0.88;
    makeStrutBetween('sub_beacon_mast', [0, L.sphereY + L.rHull * 0.42, mastZ], [0, mastTopY, mastZ], [0.042 * S, 0.032 * S], matFrame, { embed: 0.04 * S, parent: chassisPivot });
    const beaconBase = makeMesh('sub_beacon_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.045 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]], 10), matBrass);
    beaconBase.position.set(0, mastTopY - 0.01 * S, mastZ);
    const beaconDome = makeMesh('sub_strobe_beacon', new THREE.SphereGeometry(0.054 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(0, mastTopY + 0.068 * S, mastZ);
    chassisPivot.add(beaconBase, beaconDome);

    // Rear Brass Kort Nozzle Shroud
    const shroudGeo = makeLatheProfile([
        [L.rShroud - 0.035 * S, -0.14 * S],
        [L.rShroud + 0.025 * S, -0.12 * S],
        [L.rShroud + 0.032 * S, 0.12 * S],
        [L.rShroud - 0.028 * S, 0.14 * S],
        [L.rShroud - 0.035 * S, -0.14 * S]
    ], lodSeg(22, 14));
    shroudGeo.rotateX(Math.PI * 0.5);
    const rearShroud = markNamedPart(makeMesh('sub_prop_shroud', shroudGeo, matBrass));
    rearShroud.position.set(0, L.sphereY, L.propZ);
    chassisPivot.add(rearShroud);
    shroudGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        makeStrutBetween(
            `sub_shroud_strut_${i + 1}`,
            [Math.cos(a) * L.rHull * 0.14, L.sphereY + Math.sin(a) * L.rHull * 0.14, L.tailZ - 0.02 * S],
            [Math.cos(a) * L.rShroud, L.sphereY + Math.sin(a) * L.rShroud, L.propZ + 0.08 * S],
            0.022 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot }
        );
    }

    // Centered Spinning Rear Propeller (rotor_pivot with radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.sphereY, L.propZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const propHubGeo = makeLatheProfile([
        [0, -0.11 * S],
        [0.055 * S, -0.07 * S],
        [0.078 * S, 0.04 * S],
        [0.068 * S, 0.10 * S],
        [0, 0.10 * S]
    ], 12);
    propHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('sub_prop_hub', propHubGeo, matProp)));
    propHubGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0, 0.04 * S, 0], [0, L.rProp * 0.58, 0], [0, L.rProp, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.075 * S, twistDeg: 32 },
            { t: 0.55, profile: 'airfoil', thickness: 0.018 * S, chord: 0.135 * S, twistDeg: 24 },
            { t: 1, profile: 'airfoil', thickness: 0.012 * S, chord: 0.085 * S, twistDeg: 18 }
        ],
        { tubularSeg: 5, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    for (let b = 0; b < 4; b++) {
        const blade = makeMesh(`sub_prop_blade_${b + 1}`, bladeGeo, matProp);
        blade.rotation.z = (b / 4) * Math.PI * 2;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- 7. Twin Lateral Vectored Thruster Pods (±X) ----
    const sideDuctGeo = makeLatheProfile([
        [L.rThruster - 0.024 * S, -0.11 * S],
        [L.rThruster + 0.020 * S, -0.09 * S],
        [L.rThruster + 0.022 * S, 0.09 * S],
        [L.rThruster - 0.020 * S, 0.11 * S],
        [L.rThruster - 0.024 * S, -0.11 * S]
    ], lodSeg(16, 12));
    sideDuctGeo.rotateX(Math.PI * 0.5);
    const sidePodGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.056 * S, -0.10 * S],
        [0.062 * S, 0.08 * S],
        [0.042 * S, 0.13 * S],
        [0, 0.14 * S]
    ], 10);
    sidePodGeo.rotateX(Math.PI * 0.5);
    const miniBladeGeo = makeRoundedBox(0.018 * S, L.rThruster * 1.68, 0.048 * S, 0.005 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `sub_thruster_pylon_${tag}`,
            [sgn * L.rHull * 0.86, L.thrusterY, L.thrusterZ],
            [sgn * L.thrusterX, L.thrusterY, L.thrusterZ],
            [0.048 * S, 0.036 * S], matFrame, { embed: 0.04 * S, parent: chassisPivot }
        );
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, chassisPivot, [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], {
            role: 'vectored_thruster', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
        }));
        tPivot.add(makeMesh(`sub_thruster_duct_${tag}`, sideDuctGeo, matBrass));
        tPivot.add(makeMesh(`sub_thruster_motor_${tag}`, sidePodGeo, matFrame));
        for (let b = 0; b < 3; b++) {
            const mb = makeMesh(`sub_thruster_blade_${tag}_${b + 1}`, miniBladeGeo, matProp);
            mb.rotation.z = (b / 3) * Math.PI;
            mb.rotation.y = 0.28;
            tPivot.add(mb);
        }
    }
    sideDuctGeo.dispose();
    sidePodGeo.dispose();
    miniBladeGeo.dispose();

    // ---- 8. Brow Guard, Twin Deep-Sea Floodlights & Hero Asymmetry ----
    const browBar = makeMesh('sub_brow_guard', makeTaperedTube([
        [-0.56 * S, L.sphereY + 0.34 * S, L.rHull * 0.62],
        [-0.36 * S, L.sphereY + 0.50 * S, L.rHull * 0.88],
        [0, L.sphereY + 0.54 * S, L.rHull * 0.96],
        [0.36 * S, L.sphereY + 0.50 * S, L.rHull * 0.88],
        [0.56 * S, L.sphereY + 0.34 * S, L.rHull * 0.62]
    ], 0.028 * S, 12, 8, { capEnds: true }), matFrame);
    chassisPivot.add(browBar);

    const lampBodyGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.068 * S, -0.07 * S],
        [0.105 * S, 0.05 * S],
        [0.112 * S, 0.08 * S],
        [0.092 * S, 0.08 * S],
        [0.088 * S, 0.04 * S],
        [0, 0.04 * S]
    ], 14);
    lampBodyGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = new THREE.SphereGeometry(0.086 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45);
    lampLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * 0.34 * S;
        const ly = L.sphereY + 0.55 * S;
        const lz = L.rHull * 0.90;
        const lamp = makeMesh(`sub_floodlight_${tag}`, lampBodyGeo, matBrass);
        lamp.position.set(lx, ly, lz);
        lamp.rotation.x = 0.14;
        const lens = makeMesh(`sub_floodlight_lens_${tag}`, lampLensGeo, matLight, false);
        lens.position.set(lx, ly - 0.006 * S, lz + 0.032 * S);
        lens.rotation.x = 0.14;
        chassisPivot.add(lamp, lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();

    // Hero Asymmetry 1: Starboard (-X) Brass Pressure Gauge Manifold & Braided Umbilical Hose
    const gaugeCapGeo = makeLatheProfile([
        [0, 0],
        [0.11 * S, 0],
        [0.11 * S, 0.065 * S],
        [0.098 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    gaugeCapGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('sub_pressure_gauge_housing', gaugeCapGeo, matBrass));
    gaugeHousing.position.set(-(L.rHull * 0.88), L.sphereY + 0.38 * S, -0.26 * S);
    chassisPivot.add(gaugeHousing);
    gaugeCapGeo.dispose();
    mountSurfaceDecal('sub_pressure_gauge_dial', gaugeHousing, matGauge, [0.165 * S, 0.165 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: chassisPivot
    });

    const hoseMesh = makeMesh('sub_umbilical_hose', makeTaperedTube([
        [-(L.rHull * 0.84), L.sphereY + 0.34 * S, -0.26 * S],
        [-(L.rHull * 0.98), L.sphereY + 0.10 * S, -0.52 * S],
        [-(L.rHull * 0.72), L.sphereY - 0.06 * S, -0.82 * S],
        [-(L.rHull * 0.36), L.sphereY - 0.04 * S, -L.rHull * 0.92]
    ], 0.026 * S, 12, 8, { capEnds: true }), matRubber);
    chassisPivot.add(hoseMesh);

    // Hero Asymmetry 2: Port (+X) Acoustic Sonar Transducer Mast
    const sonarX = L.rHull * 0.56;
    const sonarZ = -0.34 * S;
    const sonarBaseY = L.sphereY + L.rHull * 0.68;
    makeStrutBetween('sub_sonar_mast', [sonarX, sonarBaseY, sonarZ], [sonarX + 0.06 * S, sonarBaseY + 0.44 * S, sonarZ], [0.026 * S, 0.016 * S], matBrass, { embed: 0.04 * S, parent: chassisPivot });
    const sonarPod = makeMesh('sub_sonar_transducer', makeRoundedBox(0.095 * S, 0.11 * S, 0.11 * S, 0.024 * S, 2, 2.4), matFrame);
    sonarPod.position.set(sonarX + 0.06 * S, sonarBaseY + 0.46 * S, sonarZ);
    chassisPivot.add(sonarPod);

    // ---- 9. Structure Knob: Twin Articulated Manipulator Arms, Hydraulic Pistons & Sample Basket ----
    let clawSocketParent = chassisPivot;
    let clawSocketPos = [0, 0.24 * S, L.sledLen * 0.52];

    if (hasManipulatorRig) {
        // Front perforated specimen collection basket
        const basket = markNamedPart(makeMesh('sub_specimen_basket', makeRecessedPanel(L.sledHalfW * 1.48, 0.20 * S, 0.36 * S, 0.032 * S, 0.14 * S, 0.010 * S, { upAxis: '+y' }), matFrame));
        basket.position.set(0, 0.18 * S, L.sledLen * 0.48);
        chassisPivot.add(basket);

        const armUpperLen = 0.48 * S;
        const armForeLen = 0.44 * S;
        const jawGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.16 * S, 0.008 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shoulderPos = [sgn * (L.sledHalfW * 0.72), L.sphereY - L.rHull * 0.42, L.rHull * 0.76];
            const shoulderBracket = makeMesh(`sub_arm_mount_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.022 * S, 2, 2.5), matBrass);
            shoulderBracket.position.set(shoulderPos[0], shoulderPos[1], shoulderPos[2]);
            chassisPivot.add(shoulderBracket);

            // Nested parent -> child articulated manipulator arm
            const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, chassisPivot, shoulderPos, {
                role: 'manipulator_shoulder', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-40, 35], y: [-35, 35] }
            }));
            const armOffset = makeOffsetGroup(armPivot, `arm_${tag}_offset`, { rot: [0.22, -sgn * 0.22, 0] });
            const upperArm = makeMesh(`sub_arm_upper_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.088 * S, armUpperLen, 0.018 * S, 2, 2.5)), matFrame);
            upperArm.position.set(0, 0, armUpperLen * 0.5);
            const elbowHub = makeMesh(`sub_arm_elbow_hub_${tag}`, new THREE.SphereGeometry(0.062 * S, 10, 8), matBrass);
            elbowHub.position.set(0, 0, armUpperLen);
            armOffset.add(upperArm, elbowHub);

            // Live look_at_pair telescoping hydraulic piston bridging chassis -> upper arm
            buildTelescopingPiston(
                `arm_${tag}_piston`,
                chassisPivot,
                [shoulderPos[0] + sgn * 0.04 * S, shoulderPos[1] - 0.16 * S, shoulderPos[2] - 0.04 * S],
                armOffset,
                [sgn * 0.03 * S, -0.045 * S, armUpperLen * 0.62],
                [0.024 * S, 0.014 * S],
                { cylinder: matFrame, rod: matBrass },
                { maxStrokeRatio: 1.8 }
            );

            const forearmPivot = markNamedPart(mountPivotAtLocal(`forearm_${tag}_pivot`, armOffset, [0, 0, armUpperLen], {
                role: 'manipulator_elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 40] }
            }));
            const forearmOffset = makeOffsetGroup(forearmPivot, `forearm_${tag}_offset`, { rot: [-0.34, 0, 0] });
            const forearmMesh = makeMesh(`sub_arm_forearm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, armForeLen, 0.015 * S, 2, 2.5)), matBrass);
            forearmMesh.position.set(0, 0, armForeLen * 0.5);
            const wristCollar = makeMesh(`sub_arm_wrist_${tag}`, makeRoundedBox(0.095 * S, 0.086 * S, 0.075 * S, 0.014 * S, 1, 2.5), matFrame);
            wristCollar.position.set(0, 0, armForeLen);
            forearmOffset.add(forearmMesh, wristCollar);

            for (const jSgn of [-1, 1]) {
                const jaw = makeMesh(`sub_claw_jaw_${tag}_${jSgn > 0 ? 'l' : 'r'}`, jawGeo, matFrame);
                jaw.position.set(jSgn * 0.052 * S, 0, armForeLen + 0.095 * S);
                jaw.rotation.y = -jSgn * 0.24;
                forearmOffset.add(jaw);
            }

            if (tag === 'r') {
                clawSocketParent = forearmOffset;
                clawSocketPos = [0, 0, armForeLen + 0.14 * S];
            }
        }
        jawGeo.dispose();
    }

    rivetGeo.dispose();

    // ---- 10. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.sphereY - 0.18 * S, 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', clawSocketParent, clawSocketPos, [0, 0, 0], { accepts: ['pickup', 'tool'] });
    addSocket('thruster_fx', chassisPivot, [0, L.sphereY, L.propZ - 0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', chassisPivot, [L.sledHalfW, 0.28 * S + L.rTank * 0.4, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [-L.sledHalfW, 0.28 * S + L.rTank * 0.4, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(sphereMesh, { name: 'col_sub_hull', type: 'sphere', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(sledGroup, { name: 'col_sub_sled', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider([tailFairing, rearShroud], { name: 'col_sub_tail', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });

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