// Asset: jackhammer_pneumatic | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy-duty stylized pneumatic pavement breaker with rotary intake valve, prismatic chisel stroke & modular air manifold.

export const meta = {
    id: 'jackhammer_pneumatic',
    name: 'Pneumatic Jackhammer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pneumatic_breaker'],
    sceneTags: ['jackhammer', 'pneumatic', 'construction', 'breaker', 'machinery', 'industrial', 'tool'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_red', 'tactical_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chiselLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        hasAirManifold: { type: 'boolean', group: 'structure', default: true },
        hasMufflerShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Site Hazard Breaker',
            values: { colorway: 'hazard_yellow', accentColor: '', chiselLength: 0.34, hasAirManifold: true, hasMufflerShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Hammer',
            values: { colorway: 'tactical_steel', accentColor: '', chiselLength: 0.24, hasAirManifold: false, hasMufflerShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Bit Breaker',
            values: { colorway: 'factory_red', accentColor: '', chiselLength: 0.46, hasAirManifold: true, hasMufflerShroud: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', chiselLength: 0.34, hasAirManifold: true, hasMufflerShroud: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Muffled Red Paving Unit',
            values: { colorway: 'factory_red', accentColor: '#FF9E2C', chiselLength: 0.40, hasAirManifold: false, hasMufflerShroud: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['air_compressor_towable', 'concrete_mixer_portable', 'road_barrier_hazard', 'plate_compactor_vibratory'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_red', 'tactical_steel'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chiselLength = clamp(options.chiselLength, 0.24, 0.46, 0.34);
    const hasAirManifold = options.hasAirManifold !== undefined ? Boolean(options.hasAirManifold) : true;
    const hasMufflerShroud = options.hasMufflerShroud !== undefined ? Boolean(options.hasMufflerShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chiselLength, hasAirManifold, hasMufflerShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E6A420', cast: '#363C46', chrome: '#C2CCD6', brass: '#D4A24C', rubber: '#23272F', muffler: '#414854', glow: '#FF9E2C' },
        factory_red: { body: '#C63A3A', cast: '#323842', chrome: '#C8D2DC', brass: '#D6A64E', rubber: '#22262E', muffler: '#3C424D', glow: '#FF5A36' },
        tactical_steel: { body: '#586474', cast: '#2E343E', chrome: '#BCC8D4', brass: '#C99A49', rubber: '#20242B', muffler: '#39404A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

    const chiselLen = chiselLength * S;
    const chuckY0 = chiselLen - 0.02 * S;
    const chuckH = 0.20 * S;
    const cylY0 = chuckY0 + chuckH - 0.015 * S;
    const cylH = 0.36 * S;
    const chestY0 = cylY0 + cylH * 0.42;
    const chestH = 0.26 * S;
    const backheadY = cylY0 + cylH + 0.04 * S;
    const handleY = backheadY + 0.145 * S;

    const L = strictLayout({
        S,
        chiselLen,
        rChisel: 0.028 * S,
        rCollar: 0.052 * S,
        chuckY0,
        chuckH,
        rChuck: 0.072 * S,
        cylY0,
        cylH,
        rCyl: 0.088 * S,
        chestY0,
        chestH,
        chestW: 0.215 * S,
        chestD: 0.195 * S,
        backheadY,
        backheadW: 0.24 * S,
        backheadH: 0.095 * S,
        backheadD: 0.185 * S,
        handleY,
        handleHalfW: 0.295 * S,
        rGrip: 0.032 * S,
        tierodX: 0.108 * S,
        valveX: 0.175 * S,
        valveY: backheadY + 0.03 * S,
        rValve: 0.068 * S,
        oilerX: -0.175 * S,
        oilerY: chestY0 + 0.03 * S,
        rGauge: 0.056 * S,
        hasAirManifold,
        hasMufflerShroud
    });

    const matBody = makeMat('mat_jh_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCast = makeMat('mat_jh_cast', 'secondary_trim', {
        color: pal.cast, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_jh_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_jh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matValve = makeMat('mat_jh_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_jh_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMuffler = makeMat('mat_jh_muffler', 'secondary_trim', {
        color: pal.muffler, roughness: 0.68, metalness: 0.08, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_jh_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_jh_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A825';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + stripeW, 0);
            ctx2d.lineTo(sx + stripeW - 64, 64);
            ctx2d.lineTo(sx - 64, 64);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(16, 80, w - 32, h - 96);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PNEU-90', w * 0.5, h * 0.52, w - 56);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('90 PSI MAX', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15 });

    const matSpecRear = makeCanvasDecal('mat_jh_spec_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AIR BREAKER', w * 0.5, 58, w - 32);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('OIL DAILY', w * 0.5, 114, w - 32);
        ctx2d.fillText('1800 BPM', w * 0.5, 156, w - 32);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(28, 192, w - 56, 26);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.18 });

    const matGauge = makeCanvasDecal('mat_jh_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#E2E8F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B3B' : '#DCE4EC';
            ctx2d.lineWidth = i % 2 === 0 ? 8 : 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jh_body) matByName.mat_jh_body.color.set(p.body);
        if (matByName.mat_jh_cast) matByName.mat_jh_cast.color.set(p.cast);
        if (matByName.mat_jh_chrome) matByName.mat_jh_chrome.color.set(p.chrome);
        if (matByName.mat_jh_brass) matByName.mat_jh_brass.color.set(p.brass);
        if (matByName.mat_jh_valve) matByName.mat_jh_valve.color.set(p.brass);
        if (matByName.mat_jh_muffler) matByName.mat_jh_muffler.color.set(p.muffler);
        if (matByName.mat_jh_beacon) {
            matByName.mat_jh_beacon.color.set(g);
            setDayEmissive(matByName.mat_jh_beacon, g, 0.28);
            setNightEmissive(matByName.mat_jh_beacon, g, 1.55);
        }
        if (matByName.mat_jh_gauge) {
            setDayEmissive(matByName.mat_jh_gauge, g, 0.22);
            setNightEmissive(matByName.mat_jh_gauge, g, 1.20);
        }
    });

    // 1. Prismatic Chisel Bit Sub-Assembly (Grounded at y = 0)
    const chiselPivot = markNamedPart(mountPivotAtLocal('chisel_stroke_pivot', animGroup, [0, 0, 0], {
        role: 'chisel_stroke', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.05 * S, 0.015 * S] }, defaultOpenRatio: 0
    }));

    const chiselGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [L.rChisel * 0.85, 0.065 * S],
        [L.rChisel, 0.11 * S],
        [L.rChisel, L.chiselLen - 0.045 * S],
        [L.rCollar, L.chiselLen - 0.032 * S],
        [L.rCollar, L.chiselLen + 0.004 * S],
        [L.rChisel * 1.05, L.chiselLen + 0.016 * S],
        [L.rChisel * 1.05, L.chiselLen + 0.095 * S],
        [0, L.chiselLen + 0.095 * S]
    ], 6)), 0.12);
    const chiselMesh = markNamedPart(makeMesh('jh_chisel_bit', chiselGeo, matChrome));
    chiselPivot.add(chiselMesh);

    const collarRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCollar * 1.08, -0.012 * S], [L.rCollar * 1.12, 0],
        [L.rCollar * 1.08, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const collarRing = makeMesh('jh_chisel_collar', collarRingGeo, matCast);
    collarRing.position.set(0, L.chiselLen - 0.014 * S, 0);
    chiselPivot.add(collarRing);

    // 2. Lower Fronthead Chuck & Spring Retainer Latch
    const chuckGeo = makeLatheProfile([
        [0, 0],
        [L.rChuck * 0.80, 0],
        [L.rChuck * 0.94, 0.028 * S],
        [L.rChuck, 0.065 * S],
        [L.rChuck * 0.92, 0.115 * S],
        [L.rChuck * 1.08, 0.145 * S],
        [L.rChuck * 1.08, L.chuckH],
        [0, L.chuckH]
    ], 12);
    const chuckMesh = markNamedPart(makeMesh('jh_chuck_housing', chuckGeo, matCast));
    chuckMesh.position.set(0, L.chuckY0, 0);
    animGroup.add(chuckMesh);

    const bootGeo = makeLatheProfile([
        [0, 0],
        [L.rChuck * 1.02, 0],
        [L.rCyl * 1.04, 0.018 * S],
        [L.rChuck * 0.98, 0.036 * S],
        [L.rCyl * 1.06, 0.054 * S],
        [L.rCyl * 1.02, 0.072 * S],
        [0, 0.072 * S]
    ], 14);
    const chuckBoot = makeMesh('jh_chuck_boot', bootGeo, matRubber);
    chuckBoot.position.set(0, L.cylY0 - 0.028 * S, 0);
    animGroup.add(chuckBoot);

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', animGroup, [0, L.chuckY0 + 0.065 * S, L.rChuck * 0.92], {
        role: 'retainer_latch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
    }));
    const latchArmPts = [
        [-0.014 * S, 0.018 * S], [0.018 * S, 0.018 * S],
        [0.036 * S, -0.058 * S], [0.012 * S, -0.088 * S],
        [-0.014 * S, -0.075 * S]
    ];
    const latchYoke = makeMesh('jh_retainer_latch', bakeConvexEdgeHighlight(makeBeveledExtrude(latchArmPts, 0.068 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 })), matChrome);
    latchPivot.add(latchYoke);
    const latchFoot = makeMesh('jh_latch_pad', makeRoundedBox(0.088 * S, 0.024 * S, 0.034 * S, 0.008 * S, 2, sm), matRubber);
    latchFoot.position.set(0, -0.078 * S, 0.024 * S);
    latchPivot.add(latchFoot);
    const latchPinGeo = makeLatheProfile([[0, -0.052 * S], [0.014 * S, -0.052 * S], [0.014 * S, 0.052 * S], [0, 0.052 * S]], 10);
    latchPinGeo.rotateZ(Math.PI * 0.5);
    latchPivot.add(makeMesh('jh_latch_pin', latchPinGeo, matBrass));

    // 3. Main Pneumatic Cylinder Barrel, Cooling Fins & Enameled Valve Chest
    const cylGeo = makeLatheProfile([
        [0, 0],
        [L.rCyl * 0.96, 0],
        [L.rCyl * 1.04, 0.025 * S],
        [L.rCyl * 0.94, 0.048 * S],
        [L.rCyl, 0.075 * S],
        [L.rCyl, L.cylH - 0.05 * S],
        [L.rCyl * 1.08, L.cylH - 0.028 * S],
        [L.rCyl * 1.08, L.cylH + 0.02 * S],
        [0, L.cylH + 0.02 * S]
    ], 16);
    const cylinderMesh = markNamedPart(makeMesh('jh_cylinder_barrel', cylGeo, matCast));
    cylinderMesh.position.set(0, L.cylY0, 0);
    animGroup.add(cylinderMesh);

    const chestMesh = markNamedPart(makeMesh(
        'jh_valve_chest',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.026 * S, 2, sm, 1.05)),
        matBody
    ));
    chestMesh.position.set(0, L.chestY0 + L.chestH * 0.5, 0);
    animGroup.add(chestMesh);

    const frontBadgeBay = makeMesh(
        'jh_front_badge_bay',
        makeRecessedPanel(L.chestW * 0.78, L.chestH * 0.52, 0.022 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
        matCast
    );
    frontBadgeBay.position.set(0, L.chestY0 + L.chestH * 0.52, L.chestD * 0.5 + 0.004 * S);
    animGroup.add(frontBadgeBay);

    mountSurfaceDecal('jh_hazard_stencil', frontBadgeBay, matStencil, [L.chestW * 0.66, L.chestH * 0.36], {
        face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'jh_rear_spec_plate',
        makeRoundedBox(L.chestW * 0.66, L.chestH * 0.56, 0.020 * S, 0.006 * S, 2, sm),
        matCast
    );
    rearPlate.position.set(0, L.chestY0 + L.chestH * 0.50, -L.chestD * 0.5 - 0.005 * S);
    animGroup.add(rearPlate);

    mountSurfaceDecal('jh_rear_decal', rearPlate, matSpecRear, [L.chestW * 0.54, L.chestH * 0.44], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(L.rCyl * 2.18, 0.018 * S, L.rCyl * 2.08, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`jh_cooling_fin_${i + 1}`, finGeo, matCast);
        fin.position.set(0, L.cylY0 + 0.055 * S + i * 0.042 * S, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Twin Full-Length Chrome Tie-Rods + Acorn Nuts
    const nutGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.036 * S], [0, 0.038 * S]
    ], 6);
    const flangeEarGeo = makeRoundedBox(0.055 * S, 0.030 * S, 0.068 * S, 0.008 * S, 1, sm);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earBot = makeMesh(`jh_chuck_ear_${tag}`, flangeEarGeo, matCast);
        earBot.position.set(sgn * L.tierodX, L.chuckY0 + L.chuckH - 0.024 * S, 0);
        const earTop = makeMesh(`jh_head_ear_${tag}`, flangeEarGeo, matCast);
        earTop.position.set(sgn * L.tierodX, L.backheadY - 0.015 * S, 0);
        animGroup.add(earBot, earTop);

        makeStrutBetween(
            `jh_tierod_${tag}`,
            [sgn * L.tierodX, L.chuckY0 + L.chuckH - 0.02 * S, 0],
            [sgn * L.tierodX, L.backheadY + 0.015 * S, 0],
            0.011 * S, matChrome, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
        );

        const topNut = makeMesh(`jh_tierod_nut_top_${tag}`, nutGeo, matBrass);
        topNut.position.set(sgn * L.tierodX, L.backheadY + 0.020 * S, 0);
        const botNut = makeMesh(`jh_tierod_nut_bot_${tag}`, nutGeo, matBrass);
        botNut.rotation.x = Math.PI;
        botNut.position.set(sgn * L.tierodX, L.chuckY0 + L.chuckH - 0.035 * S, 0);
        animGroup.add(topNut, botNut);
    }
    nutGeo.dispose();
    flangeEarGeo.dispose();

    // 4. Top Backhead Cap, Anti-Vibration Isolators & Sculpted T-Handle
    const backhead = markNamedPart(makeMesh(
        'jh_backhead_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backheadW, L.backheadH, L.backheadD, 0.024 * S, 2, sm, 0.92)),
        matBody
    ));
    backhead.position.set(0, L.backheadY, 0);
    animGroup.add(backhead);

    const boltGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0, 0.018 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const capBolt = makeMesh(`jh_head_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            capBolt.position.set(sx * 0.082 * S, L.backheadY + L.backheadH * 0.46, sz * 0.056 * S);
            animGroup.add(capBolt);
        }
    }
    boltGeo.dispose();

    // Top Status Indicator LED Pod
    const ledBase = makeMesh('jh_status_bezel', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.018 * S], [0, 0.018 * S]], 12), matCast);
    ledBase.position.set(0, L.backheadY + L.backheadH * 0.46, 0.048 * S);
    const ledDome = makeMesh('jh_status_led', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0, 0.022 * S]], 12), matBeacon, false);
    ledDome.position.set(0, L.backheadY + L.backheadH * 0.46 + 0.012 * S, 0.048 * S);
    animGroup.add(ledBase, ledDome);

    // Twin Anti-Vibration Spring Towers + Ergonomic T-Handle Crossbar
    const isoGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.025 * S, 0.022 * S], [0.034 * S, 0.044 * S],
        [0.025 * S, 0.066 * S], [0.034 * S, 0.088 * S], [0.028 * S, 0.112 * S], [0, 0.112 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const iso = makeMesh(`jh_iso_bellows_${tag}`, isoGeo, matRubber);
        iso.position.set(sgn * 0.095 * S, L.backheadY + L.backheadH * 0.35, 0);
        animGroup.add(iso);
        makeStrutBetween(
            `jh_handle_riser_${tag}`,
            [sgn * 0.095 * S, L.backheadY + L.backheadH * 0.30, 0],
            [sgn * 0.118 * S, L.handleY, 0],
            0.016 * S, matChrome, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
        );
    }
    isoGeo.dispose();

    const handlePts = [
        [-L.handleHalfW, L.handleY - 0.016 * S, 0],
        [-0.14 * S, L.handleY + 0.008 * S, 0],
        [0, L.handleY + 0.018 * S, 0],
        [0.14 * S, L.handleY + 0.008 * S, 0],
        [L.handleHalfW, L.handleY - 0.016 * S, 0]
    ];
    const handleBar = markNamedPart(makeMesh(
        'jh_handle_crossbar',
        makeTaperedTube(handlePts, [0.020 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.020 * S], 18, 12, { capEnds: true }),
        matCast
    ));
    animGroup.add(handleBar);

    const gripGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.15, 0], [L.rGrip * 1.15, 0.016 * S],
        [L.rGrip * 0.92, 0.022 * S], [L.rGrip * 1.06, 0.082 * S],
        [L.rGrip * 0.95, 0.142 * S], [L.rGrip * 1.18, 0.152 * S],
        [L.rGrip * 1.18, 0.168 * S], [0, 0.168 * S]
    ], 14);
    const endCapGeo = makeLatheProfile([[0, 0], [L.rGrip * 0.85, 0], [L.rGrip * 0.72, 0.018 * S], [0, 0.020 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = markNamedPart(makeMesh(`jh_rubber_grip_${tag}`, gripGeo, matRubber));
        grip.rotation.z = -sgn * Math.PI * 0.5;
        grip.position.set(sgn * 0.138 * S, L.handleY - 0.004 * S, 0);
        const endCap = makeMesh(`jh_grip_cap_${tag}`, endCapGeo, matBrass);
        endCap.rotation.z = -sgn * Math.PI * 0.5;
        endCap.position.set(sgn * (L.handleHalfW + 0.006 * S), L.handleY - 0.014 * S, 0);
        animGroup.add(grip, endCap);
    }
    gripGeo.dispose();
    endCapGeo.dispose();

    // Pneumatic Throttle Trigger Lever (under Right Grip)
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [-0.155 * S, L.handleY - 0.024 * S, 0], {
        role: 'throttle_trigger', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 22] }
    }));
    const trigPts = [
        [0, 0.010 * S], [-0.115 * S, -0.022 * S], [-0.122 * S, -0.042 * S], [-0.010 * S, -0.014 * S]
    ];
    triggerPivot.add(makeMesh('jh_throttle_trigger', bakeConvexEdgeHighlight(makeBeveledExtrude(trigPts, 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 })), matBody));

    // 5. Mandatory Rotary Pressure Regulator Valve Wheel (`rotor_pivot`, +X Upper Boss)
    const intakeBoss = makeMesh('jh_intake_boss', makeRoundedBox(0.095 * S, 0.072 * S, 0.088 * S, 0.014 * S, 2, sm), matCast);
    intakeBoss.position.set(L.valveX - 0.025 * S, L.valveY - 0.045 * S, 0);
    animGroup.add(intakeBoss);

    makeStrutBetween(
        'jh_valve_stem',
        [L.valveX, L.valveY - 0.045 * S, 0],
        [L.valveX, L.valveY + 0.028 * S, 0],
        0.016 * S, matChrome, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );

    const couplerGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.020 * S, 0.028 * S],
        [0.020 * S, 0.068 * S], [0.026 * S, 0.074 * S], [0, 0.078 * S]
    ], 12);
    const portACoupler = makeMesh('jh_intake_coupler', couplerGeo, matBrass);
    portACoupler.rotation.z = -Math.PI * 0.5;
    portACoupler.position.set(L.valveX + 0.018 * S, L.valveY - 0.045 * S, 0);
    animGroup.add(portACoupler);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.valveX, L.valveY + 0.032 * S, 0], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.013 * S, 8, 18);
    valveRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('jh_valve_rim', valveRimGeo, matValve)));
    valveRimGeo.dispose();

    const valveHubGeo = makeLatheProfile([[0, -0.014 * S], [0.024 * S, -0.014 * S], [0.024 * S, 0.016 * S], [0, 0.020 * S]], 12);
    rotorPivot.add(makeMesh('jh_valve_hub', valveHubGeo, matValve));
    valveHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const sp1 = makeMesh('jh_valve_spoke_1', spokeGeo, matValve);
    const sp2 = makeMesh('jh_valve_spoke_2', spokeGeo, matValve);
    sp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();

    // 6. Structure Knob 1: Asymmetric Inline Air Oiler Manifold, Gauge & Whip-Hose (-X Flank)
    if (L.hasAirManifold) {
        const oilerGeo = makeLatheProfile([
            [0, -0.105 * S], [0.032 * S, -0.105 * S], [0.048 * S, -0.088 * S],
            [0.052 * S, -0.045 * S], [0.048 * S, 0], [0.052 * S, 0.045 * S],
            [0.048 * S, 0.088 * S], [0.032 * S, 0.105 * S], [0, 0.105 * S]
        ], 14);
        const oilerTank = markNamedPart(makeMesh('jh_oiler_tank', oilerGeo, matBrass));
        oilerTank.position.set(L.oilerX, L.oilerY, 0.01 * S);
        animGroup.add(oilerTank);

        makeStrutBetween('jh_oiler_brace_top', [-L.chestW * 0.45, L.oilerY + 0.055 * S, 0.01 * S], [L.oilerX + 0.02 * S, L.oilerY + 0.055 * S, 0.01 * S], 0.014 * S, matCast, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('jh_oiler_brace_bot', [-L.chestW * 0.45, L.oilerY - 0.055 * S, 0.01 * S], [L.oilerX + 0.02 * S, L.oilerY - 0.055 * S, 0.01 * S], 0.014 * S, matCast, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

        const gaugeBodyGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 1.04, 0], [L.rGauge * 1.08, 0.028 * S],
            [L.rGauge * 0.96, 0.036 * S], [0, 0.036 * S]
        ], 16);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('jh_pressure_gauge', gaugeBodyGeo, matCast));
        gaugeBody.position.set(L.oilerX, L.oilerY + 0.035 * S, 0.048 * S);
        animGroup.add(gaugeBody);

        const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.98, 0.008 * S, 8, 18);
        const gaugeRim = makeMesh('jh_gauge_bezel', gaugeRimGeo, matBrass);
        gaugeRim.position.set(L.oilerX, L.oilerY + 0.035 * S, 0.084 * S);
        animGroup.add(gaugeRim);
        gaugeRimGeo.dispose();

        const dialD = L.rGauge * 1.72;
        mountSurfaceDecal('jh_gauge_dial', gaugeBody, matGauge, [dialD, dialD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const hosePts = [
            [L.oilerX, L.oilerY - 0.095 * S, 0.01 * S],
            [L.oilerX - 0.035 * S, L.oilerY - 0.165 * S, -0.03 * S],
            [L.oilerX + 0.045 * S, L.cylY0 + 0.085 * S, -0.055 * S],
            [-L.rCyl * 0.85, L.cylY0 + 0.105 * S, -0.02 * S]
        ];
        const airHose = makeMesh('jh_whip_hose', makeTaperedTube(hosePts, 0.017 * S, 16, 10, { capEnds: true }), matRubber);
        animGroup.add(airHose);

        const portBCoupler = makeMesh('jh_oiler_coupler', couplerGeo, matBrass);
        portBCoupler.rotation.z = Math.PI * 0.5;
        portBCoupler.position.set(L.oilerX - 0.042 * S, L.oilerY + 0.01 * S, 0.01 * S);
        animGroup.add(portBCoupler);
    }
    couplerGeo.dispose();

    // 7. Structure Knob 2: Ribbed Acoustic Exhaust Muffler Shroud & Bumper Guards
    if (L.hasMufflerShroud) {
        const muffler = markNamedPart(makeMesh(
            'jh_muffler_shroud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.255 * S, 0.115 * S, 0.024 * S, 2, sm, 0.94)),
            matMuffler
        ));
        muffler.position.set(0.095 * S, L.cylY0 + 0.135 * S, -0.118 * S);
        animGroup.add(muffler);

        const louverGeo = makeRoundedBox(0.105 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const louver = makeMesh(`jh_muffler_louver_${k + 1}`, louverGeo, matCast);
            louver.position.set(0.095 * S, L.cylY0 + 0.068 * S + k * 0.044 * S, -0.172 * S);
            animGroup.add(louver);
        }
        louverGeo.dispose();

        const strapGeo = makeRoundedBox(L.rCyl * 2.34, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5);
        for (const dy of [0.075 * S, 0.185 * S]) {
            const strap = makeMesh(`jh_muffler_clamp_${dy > 0.12 * S ? 'top' : 'bot'}`, strapGeo, matChrome);
            strap.position.set(0.015 * S, L.cylY0 + dy, -0.055 * S);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const bumperGeo = makeRoundedBox(0.036 * S, 0.16 * S, 0.075 * S, 0.012 * S, 2, sm);
        for (const sgn of [-1, 1]) {
            const bumper = makeMesh(`jh_side_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
            bumper.position.set(sgn * (L.chestW * 0.5 + 0.012 * S), L.chestY0 + L.chestH * 0.5, 0.032 * S);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.valveX + 0.095 * S, L.valveY - 0.045 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket(
        'port_b', animGroup,
        L.hasAirManifold ? [L.oilerX - 0.118 * S, L.oilerY + 0.01 * S, 0.01 * S] : [-L.chestW * 0.52, L.chestY0 + L.chestH * 0.5, 0],
        [0, -Math.PI * 0.5, 0],
        { accepts: ['pipe_port'] }
    );
    addSocket('vfx_impact', chiselPivot, [0, 0.012 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_jackhammer_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(chiselPivot, { name: 'col_jackhammer_chisel', type: 'capsule', axis: 'y', parentNode: chiselPivot, layer: 'mechanism' });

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