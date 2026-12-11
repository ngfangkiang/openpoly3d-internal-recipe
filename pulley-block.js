// Asset: pulley_block | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy industrial hoisting pulley block with spinning grooved sheaves, bow shackle, swivel hook, and load telemetry pod.

export const meta = {
    id: 'pulley_block',
    name: 'Heavy Industrial Pulley Block',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hoist_rigging'],
    sceneTags: ['pulley', 'block', 'hoist', 'sheave', 'crane', 'rigging', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'foundry_iron', 'marine_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sheaveCount: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasRopeAndGuard: { type: 'boolean', group: 'structure', default: true },
        hasLoadSensor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Single', values: { colorway: 'hazard_yellow', accentColor: '', sheaveCount: 1, hasRopeAndGuard: true, hasLoadSensor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Iron', values: { colorway: 'foundry_iron', accentColor: '', sheaveCount: 1, hasRopeAndGuard: false, hasLoadSensor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple Marine Hoist', values: { colorway: 'marine_brass', accentColor: '', sheaveCount: 3, hasRopeAndGuard: true, hasLoadSensor: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Telemetry Twin', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', sheaveCount: 2, hasRopeAndGuard: true, hasLoadSensor: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Twin Foundry Rig', values: { colorway: 'foundry_iron', accentColor: '#FF9E2C', sheaveCount: 2, hasRopeAndGuard: false, hasLoadSensor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['overhead_gantry_winch', 'steel_cargo_shackle', 'industrial_chain_hoist', 'factory_cable_reel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'foundry_iron', 'marine_brass'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sheaveCount = clampInt(options.sheaveCount, 1, 3, 1);
    const hasRopeAndGuard = options.hasRopeAndGuard !== undefined ? Boolean(options.hasRopeAndGuard) : true;
    const hasLoadSensor = options.hasLoadSensor !== undefined ? Boolean(options.hasLoadSensor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, sheaveCount, hasRopeAndGuard, hasLoadSensor, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { cheek: '#E5A924', iron: '#343B44', sheave: '#B8C4D0', brass: '#D4A24C', rope: '#A68356', rubber: '#262A30', glow: '#FF9E2C' },
        foundry_iron: { cheek: '#4A5260', iron: '#2A3038', sheave: '#C2CDD8', brass: '#C99642', rope: '#7E7265', rubber: '#1F2329', glow: '#FF3B6B' },
        marine_brass: { cheek: '#2C5E6E', iron: '#323A42', sheave: '#D4A24C', brass: '#E2B866', rope: '#C2A87D', rubber: '#24292E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const sheaveThick = 0.135 * S;
    const dividerThick = 0.032 * S;
    const sheaveGap = 0.018 * S;
    const cheekThick = 0.052 * S;
    const innerD = sheaveCount * sheaveThick + (sheaveCount - 1) * dividerThick + sheaveCount * 2 * sheaveGap;

    const L = strictLayout({
        S,
        sheaveCount,
        rSheave: 0.32 * S,
        rGroove: 0.255 * S,
        rHub: 0.105 * S,
        rAxle: 0.062 * S,
        rBolt: 0.030 * S,
        rRope: 0.032 * S,
        rRoller: 0.038 * S,
        rShackle: 0.036 * S,
        rHook: 0.044 * S,
        sheaveThick,
        dividerThick,
        sheaveGap,
        cheekThick,
        innerD,
        cheekZ: innerD * 0.5 + cheekThick * 0.5,
        outerZ: innerD * 0.5 + cheekThick,
        axleY: 1.06 * S,
        topPinY: 1.50 * S,
        botPinY: 0.62 * S,
        hookPivotY: 0.48 * S,
        cheekHalfW: 0.36 * S
    });

    const matCheek = makeMat('mat_pulley_cheek', 'primary_surface', {
        color: pal.cheek,
        roughness: 0.44,
        metalness: 0.40,
        hdrMetalness: 0.72,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pulley_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.52,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matSheave = makeMat('mat_pulley_sheave', 'metal_hardware', {
        color: pal.sheave,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_pulley_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matRope = makeMat('mat_pulley_rope', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matRubber = makeMat('mat_pulley_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pulley_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.40,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_pulley_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matNameplate = makeCanvasDecal('mat_pulley_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i + 20 - 32, 32);
            ctx2d.lineTo(i - 32, 32);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 32);
            ctx2d.lineTo(i + 20, h - 32);
            ctx2d.lineTo(i + 20 - 32, h);
            ctx2d.lineTo(i - 32, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 38, w - 24, h - 76);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`WLL ${sheaveCount * 5}T · ${sheaveCount * 50}KN`, w * 0.5, h * 0.43, w - 56);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OPENPOLY HOIST · ISO-4309', w * 0.5, h * 0.66, w - 56);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.35 });

    const matRearPlate = makeCanvasDecal('mat_pulley_rearplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('INSPECT PIN & LATCH', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('GREASE EVERY 200H', w * 0.5, h * 0.66, w - 56);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.30 });

    const matScreen = makeCanvasDecal('mat_pulley_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${(sheaveCount * 3.4).toFixed(1)} T`, w * 0.5, h * 0.42, w - 40);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, h * 0.68, (w - 56) * 0.72, 22);
        ctx2d.strokeStyle = '#6C7A89';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(28, h * 0.68, w - 56, 22);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pulley_cheek) matByName.mat_pulley_cheek.color.set(p.cheek);
        if (matByName.mat_pulley_iron) matByName.mat_pulley_iron.color.set(p.iron);
        if (matByName.mat_pulley_sheave) matByName.mat_pulley_sheave.color.set(p.sheave);
        if (matByName.mat_pulley_brass) matByName.mat_pulley_brass.color.set(p.brass);
        if (matByName.mat_pulley_rope) matByName.mat_pulley_rope.color.set(p.rope);
        if (matByName.mat_pulley_rubber) matByName.mat_pulley_rubber.color.set(p.rubber);
        if (matByName.mat_pulley_beacon) {
            matByName.mat_pulley_beacon.color.set(g);
            setDayEmissive(matByName.mat_pulley_beacon, g, 0.28);
            setNightEmissive(matByName.mat_pulley_beacon, g, 1.55);
        }
        if (matByName.mat_pulley_screen) {
            setDayEmissive(matByName.mat_pulley_screen, g, 0.30);
            setNightEmissive(matByName.mat_pulley_screen, g, 1.35);
        }
    });

    // 1. Twin Sculpted Steel Cheek Plates (+ internal divider plates for multi-sheave blocks)
    const cheekPts = [
        [-0.22 * S, 0.46 * S],
        [0.22 * S, 0.46 * S],
        [0.37 * S, 0.14 * S],
        [0.37 * S, -0.14 * S],
        [0.25 * S, -0.46 * S],
        [-0.25 * S, -0.46 * S],
        [-0.37 * S, -0.14 * S],
        [-0.37 * S, 0.14 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.075 * S, cornerSegments: 4, bevelSegments: 2
    }));
    const frontCheek = markNamedPart(makeMesh('pulley_cheek_front', cheekGeo, matCheek));
    frontCheek.position.set(0, L.axleY, L.cheekZ);
    const rearCheek = markNamedPart(makeMesh('pulley_cheek_rear', cheekGeo, matCheek));
    rearCheek.position.set(0, L.axleY, -L.cheekZ);
    animGroup.add(frontCheek, rearCheek);
    cheekGeo.dispose();

    // Raised axle boss collars on outer front and rear cheek plates
    const bossGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.018 * S],
        [0.105 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    const frontBoss = makeMesh('pulley_axle_boss_front', bossGeo, matIron);
    frontBoss.rotation.x = Math.PI * 0.5;
    frontBoss.position.set(0, L.axleY, L.outerZ - 0.006 * S);
    const rearBoss = makeMesh('pulley_axle_boss_rear', bossGeo, matIron);
    rearBoss.rotation.x = -Math.PI * 0.5;
    rearBoss.position.set(0, L.axleY, -(L.outerZ - 0.006 * S));
    animGroup.add(frontBoss, rearBoss);
    bossGeo.dispose();

    // Mount capacity nameplate on front cheek apron & inspection plate on rear cheek apron
    mountSurfaceDecal('pulley_front_nameplate', frontCheek, matNameplate, [0.25 * S, 0.125 * S], {
        face: '+z', offsetUV: [0, -0.25 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('pulley_rear_inspection', rearCheek, matRearPlate, [0.25 * S, 0.125 * S], {
        face: '-z', offsetUV: [0, -0.25 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Multi-sheave internal divider cheek plates
    if (sheaveCount > 1) {
        const divPts = [
            [-0.18 * S, 0.42 * S],
            [0.18 * S, 0.42 * S],
            [0.33 * S, 0.10 * S],
            [0.33 * S, -0.10 * S],
            [0.20 * S, -0.42 * S],
            [-0.20 * S, -0.42 * S],
            [-0.33 * S, -0.10 * S],
            [-0.33 * S, 0.10 * S]
        ];
        const divGeo = makeBeveledExtrude(divPts, L.dividerThick, 0.006 * S, {
            axis: 'z', cornerRadius: 0.06 * S, cornerSegments: 3, bevelSegments: 1
        });
        const pitch = L.sheaveThick + L.dividerThick + L.sheaveGap * 2;
        for (let d = 0; d < sheaveCount - 1; d++) {
            const zDiv = -((sheaveCount - 2) * 0.5) * pitch + d * pitch;
            const divMesh = makeMesh(`pulley_divider_plate_${d + 1}`, divGeo, matIron);
            divMesh.position.set(0, L.axleY, zDiv);
            animGroup.add(divMesh);
        }
        divGeo.dispose();
    }

    // 2. Central Axle Shaft, Front Hex Head, Rear Castle Nut & Brass Grease Zerk
    const axleLen = L.outerZ * 2 + 0.095 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleLen * 0.5],
        [L.rAxle, -axleLen * 0.5],
        [L.rAxle, axleLen * 0.5],
        [0, axleLen * 0.5]
    ], 16);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('pulley_axle_shaft', axleGeo, matIron));
    axleShaft.position.set(0, L.axleY, 0);
    animGroup.add(axleShaft);
    axleGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * 0.092 * S, Math.sin(a) * 0.092 * S]);
    }
    const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.045 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const axleNutF = makeMesh('pulley_axle_nut_front', hexNutGeo, matBrass);
    axleNutF.position.set(0, L.axleY, L.outerZ + 0.036 * S);
    const axleNutR = makeMesh('pulley_axle_nut_rear', hexNutGeo, matBrass);
    axleNutR.position.set(0, L.axleY, -(L.outerZ + 0.036 * S));
    animGroup.add(axleNutF, axleNutR);
    hexNutGeo.dispose();

    const zerkGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.012 * S, 0.034 * S], [0.018 * S, 0.044 * S], [0, 0.048 * S]
    ], 10);
    const zerkF = makeMesh('pulley_grease_zerk', zerkGeo, matBrass);
    zerkF.rotation.x = Math.PI * 0.5;
    zerkF.position.set(0, L.axleY, L.outerZ + 0.056 * S);
    animGroup.add(zerkF);
    zerkGeo.dispose();

    // 3. Structural Tie-Rod Spacer Bolts & Corner Hardware (Front + Rear)
    const tieCoords = [
        [-0.21 * S, L.axleY + 0.31 * S],
        [0.21 * S, L.axleY + 0.31 * S],
        [-0.22 * S, L.axleY - 0.31 * S],
        [0.22 * S, L.axleY - 0.31 * S]
    ];
    const tieShaftGeo = makeLatheProfile([
        [0, -(L.outerZ + 0.028 * S)],
        [L.rBolt, -(L.outerZ + 0.028 * S)],
        [L.rBolt, L.outerZ + 0.028 * S],
        [0, L.outerZ + 0.028 * S]
    ], 10);
    tieShaftGeo.rotateX(Math.PI * 0.5);
    const smallBoltPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        smallBoltPts.push([Math.cos(a) * 0.046 * S, Math.sin(a) * 0.046 * S]);
    }
    const smallNutGeo = makeBeveledExtrude(smallBoltPts, 0.028 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 });
    for (const [idx, [tx, ty]] of tieCoords.entries()) {
        const rod = makeMesh(`pulley_tie_rod_${idx + 1}`, tieShaftGeo, matIron);
        rod.position.set(tx, ty, 0);
        const nutF = makeMesh(`pulley_tie_nut_f_${idx + 1}`, smallNutGeo, matBrass);
        nutF.position.set(tx, ty, L.outerZ + 0.016 * S);
        const nutR = makeMesh(`pulley_tie_nut_r_${idx + 1}`, smallNutGeo, matBrass);
        nutR.position.set(tx, ty, -(L.outerZ + 0.016 * S));
        animGroup.add(rod, nutF, nutR);
    }
    tieShaftGeo.dispose();
    smallNutGeo.dispose();

    // 4. Spinning Grooved Sheave Assembly (`gear_pivot`, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hs = L.sheaveThick * 0.5;
    const sheaveGeo = makeLatheProfile([
        [0, -hs],
        [L.rHub, -hs],
        [L.rHub, -hs * 0.55],
        [L.rGroove - 0.028 * S, -hs * 0.55],
        [L.rSheave - 0.014 * S, -hs],
        [L.rSheave, -hs * 0.88],
        [L.rSheave, -hs * 0.62],
        [L.rGroove + 0.018 * S, -hs * 0.34],
        [L.rGroove, -hs * 0.14],
        [L.rGroove, hs * 0.14],
        [L.rGroove + 0.018 * S, hs * 0.34],
        [L.rSheave, hs * 0.62],
        [L.rSheave, hs * 0.88],
        [L.rSheave - 0.014 * S, hs],
        [L.rGroove - 0.028 * S, hs * 0.55],
        [L.rHub, hs * 0.55],
        [L.rHub, hs],
        [0, hs]
    ], 28);
    sheaveGeo.rotateX(Math.PI * 0.5);

    const bushingGeo = makeLatheProfile([
        [0, -(hs + 0.010 * S)],
        [L.rHub * 0.84, -(hs + 0.010 * S)],
        [L.rHub * 0.84, hs + 0.010 * S],
        [0, hs + 0.010 * S]
    ], 16);
    bushingGeo.rotateX(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox((L.rGroove - 0.02 * S) * 1.9, 0.036 * S, hs * 1.42, 0.008 * S, 1, 2.5);
    const sheavePitch = L.sheaveThick + L.dividerThick + L.sheaveGap * 2;
    const sheaveZList = [];
    for (let sIdx = 0; sIdx < sheaveCount; sIdx++) {
        const sz = -((sheaveCount - 1) * 0.5) * sheavePitch + sIdx * sheavePitch;
        sheaveZList.push(sz);
        const wheel = markNamedPart(makeMesh(`pulley_sheave_${sIdx + 1}`, sheaveGeo, matSheave));
        wheel.position.set(0, 0, sz);
        const bush = makeMesh(`pulley_sheave_bushing_${sIdx + 1}`, bushingGeo, matBrass);
        bush.position.set(0, 0, sz);
        gearPivot.add(wheel, bush);
        for (let k = 0; k < 3; k++) {
            const sp = makeMesh(`pulley_sheave_${sIdx + 1}_spoke_${k + 1}`, spokeGeo, matSheave);
            sp.position.set(0, 0, sz);
            sp.rotation.z = (k * Math.PI) / 3;
            gearPivot.add(sp);
        }
    }
    sheaveGeo.dispose();
    bushingGeo.dispose();
    spokeGeo.dispose();

    // 5. Upper Head Clevis Block & Articulated Top Bow Shackle (`shackle_pivot`)
    const topBlockW = 0.24 * S;
    const topBlockH = 0.14 * S;
    const topBlockD = L.innerD + 0.024 * S;
    const topClevis = markNamedPart(makeMesh('pulley_top_clevis', bakeConvexEdgeHighlight(makeRoundedBox(topBlockW, topBlockH, topBlockD, 0.022 * S, 2, 2.5)), matIron));
    topClevis.position.set(0, L.topPinY - 0.045 * S, 0);
    animGroup.add(topClevis);

    const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.topPinY, 0], {
        role: 'clevis_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-28, 28] }
    }));
    const shacklePinLen = L.outerZ * 2 + 0.08 * S;
    const shacklePinGeo = makeLatheProfile([
        [0, -shacklePinLen * 0.5],
        [0.036 * S, -shacklePinLen * 0.5],
        [0.036 * S, shacklePinLen * 0.5],
        [0, shacklePinLen * 0.5]
    ], 12);
    shacklePinGeo.rotateX(Math.PI * 0.5);
    shacklePivot.add(makeMesh('pulley_shackle_pin', shacklePinGeo, matBrass));
    shacklePinGeo.dispose();

    const bowPts = [
        [-0.085 * S, 0.0, 0],
        [-0.125 * S, 0.095 * S, 0],
        [-0.115 * S, 0.215 * S, 0],
        [-0.060 * S, 0.295 * S, 0],
        [0.0, 0.320 * S, 0],
        [0.060 * S, 0.295 * S, 0],
        [0.115 * S, 0.215 * S, 0],
        [0.125 * S, 0.095 * S, 0],
        [0.085 * S, 0.0, 0]
    ];
    const shackleBow = markNamedPart(makeMesh('pulley_shackle_bow', makeTaperedTube(bowPts, L.rShackle, 20, 10, { capEnds: true }), matIron));
    shacklePivot.add(shackleBow);
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`pulley_shackle_ear_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.016 * S, 1, 2.5), matIron);
        ear.position.set(sgn * 0.085 * S, 0.012 * S, 0);
        shacklePivot.add(ear);
    }

    // 6. Lower Crosshead Trunnion, Rubber Bumper & Swivel Load Hook (`rotor_pivot`)
    const botTrunnion = markNamedPart(makeMesh('pulley_lower_trunnion', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, L.innerD + 0.024 * S, 0.022 * S, 2, 2.5)), matIron));
    botTrunnion.position.set(0, L.botPinY + 0.03 * S, 0);
    animGroup.add(botTrunnion);

    const bumperGeo = makeLatheProfile([
        [0, 0],
        [0.108 * S, 0],
        [0.122 * S, 0.022 * S],
        [0.122 * S, 0.056 * S],
        [0.105 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 16);
    const bumperMesh = makeMesh('pulley_rubber_bumper', bumperGeo, matRubber);
    bumperMesh.position.set(0, L.hookPivotY + 0.015 * S, 0);
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hookPivotY, 0], {
        role: 'swivel_hook', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const collarGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.085 * S, -0.055 * S],
        [0.092 * S, -0.025 * S],
        [0.092 * S, 0.035 * S],
        [0.068 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('pulley_swivel_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const hookPts = [
        [0, 0.015 * S, 0],
        [0, -0.095 * S, 0],
        [-0.048 * S, -0.175 * S, 0],
        [-0.118 * S, -0.255 * S, 0],
        [-0.128 * S, -0.355 * S, 0],
        [-0.062 * S, -0.432 * S, 0],
        [0.048 * S, -0.438 * S, 0],
        [0.128 * S, -0.372 * S, 0],
        [0.145 * S, -0.278 * S, 0],
        [0.112 * S, -0.215 * S, 0]
    ];
    const hookRadii = [
        0.048 * S, 0.044 * S, 0.046 * S, 0.050 * S, 0.054 * S,
        0.058 * S, 0.054 * S, 0.044 * S, 0.032 * S, 0.022 * S
    ];
    const hookMesh = markNamedPart(makeMesh('pulley_forged_hook', makeTaperedTube(hookPts, hookRadii, 24, 12, { capEnds: true }), matIron));
    rotorPivot.add(hookMesh);

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', rotorPivot, [-0.038 * S, -0.145 * S, 0], {
        role: 'safety_latch', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-42, 0] }
    }));
    const latchBar = makeStrutBetween('pulley_safety_latch', [0, 0, 0], [0.148 * S, -0.088 * S, 0], [0.014 * S, 0.011 * S], matBrass, {
        embed: 0.012 * S, radialSeg: 8, parent: latchPivot
    });
    markNamedPart(latchBar);

    // 7. Optional Braided Hoist Cable & Anti-Jump Rope Keeper Guard (`hasRopeAndGuard`)
    if (hasRopeAndGuard) {
        const rWrap = L.rGroove + L.rRope * 0.78;
        for (const [sIdx, sz] of sheaveZList.entries()) {
            const ropePts = [
                [-rWrap - 0.015 * S, L.axleY - 0.42 * S, sz],
                [-rWrap - 0.008 * S, L.axleY - 0.16 * S, sz],
                [-rWrap, L.axleY, sz]
            ];
            for (let a = 1; a <= 9; a++) {
                const ang = Math.PI - (a / 10) * Math.PI;
                ropePts.push([Math.cos(ang) * rWrap, L.axleY + Math.sin(ang) * rWrap, sz]);
            }
            ropePts.push([rWrap, L.axleY, sz]);
            ropePts.push([rWrap + 0.008 * S, L.axleY - 0.18 * S, sz]);
            ropePts.push([rWrap + 0.022 * S, L.axleY - 0.44 * S, sz]);

            const ropeMesh = makeMesh(`pulley_hoist_rope_${sIdx + 1}`, makeTaperedTube(ropePts, L.rRope, 26, 10, { capEnds: true }), matRope);
            animGroup.add(ropeMesh);

            const ferruleGeo = makeLatheProfile([
                [0, -0.042 * S], [L.rRope * 1.38, -0.042 * S], [L.rRope * 1.38, 0.042 * S], [0, 0.042 * S]
            ], 12);
            const ferruleL = makeMesh(`pulley_rope_ferrule_l_${sIdx + 1}`, ferruleGeo, matBrass);
            ferruleL.position.set(-rWrap - 0.015 * S, L.axleY - 0.41 * S, sz);
            const ferruleR = makeMesh(`pulley_rope_ferrule_r_${sIdx + 1}`, ferruleGeo, matBrass);
            ferruleR.position.set(rWrap + 0.022 * S, L.axleY - 0.43 * S, sz);
            animGroup.add(ferruleL, ferruleR);
            ferruleGeo.dispose();
        }

        // Upper anti-jump rope keeper roller across cheek ears
        const rollerLen = L.innerD + 0.04 * S;
        const rollerGeo = makeLatheProfile([
            [0, -rollerLen * 0.5],
            [L.rRoller, -rollerLen * 0.5],
            [L.rRoller, rollerLen * 0.5],
            [0, rollerLen * 0.5]
        ], 14);
        rollerGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const keeper = makeMesh(`pulley_rope_keeper_${sgn > 0 ? 'l' : 'r'}`, rollerGeo, matBrass);
            keeper.position.set(sgn * 0.285 * S, L.axleY + 0.245 * S, 0);
            animGroup.add(keeper);
        }
        rollerGeo.dispose();
    }

    // 8. Optional Asymmetric Digital Load-Cell Telemetry Pod & Status Beacon (`hasLoadSensor`)
    if (hasLoadSensor) {
        const podX = L.cheekHalfW + 0.088 * S;
        const podY = L.axleY + 0.05 * S;
        const podW = 0.145 * S;
        const podH = 0.24 * S;
        const podD = 0.175 * S;

        // Mounting bridge bracket embedded into right cheek edge
        makeStrutBetween('pulley_sensor_arm_top', [L.cheekHalfW - 0.03 * S, podY + 0.065 * S, L.cheekZ], [podX - 0.04 * S, podY + 0.065 * S, 0], 0.024 * S, matIron, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('pulley_sensor_arm_bot', [L.cheekHalfW - 0.03 * S, podY - 0.065 * S, -L.cheekZ], [podX - 0.04 * S, podY - 0.065 * S, 0], 0.024 * S, matIron, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });

        const podBody = markNamedPart(makeMesh('pulley_telemetry_pod', bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.018 * S, 2, 2.5)), matIron));
        podBody.position.set(podX, podY, 0);
        animGroup.add(podBody);

        const screenBezel = makeMesh('pulley_screen_bezel', makeRecessedPanel(0.026 * S, 0.145 * S, 0.125 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' }), matBrass);
        screenBezel.position.set(podX + podW * 0.5 + 0.004 * S, podY, 0);
        animGroup.add(screenBezel);

        mountSurfaceDecal('pulley_telemetry_screen', screenBezel, matScreen, [0.098 * S, 0.116 * S], {
            face: '+x', insideRecess: true, recessDepth: 0.011 * S, surfaceOffset: 0.003 * S, parent: animGroup
        });

        const screenGlass = makeMesh('pulley_screen_glass', makeRoundedBox(0.006 * S, 0.118 * S, 0.100 * S, 0.002 * S, 1, 2.4), matGlass, false);
        screenGlass.position.set(podX + podW * 0.5 + 0.014 * S, podY, 0);
        animGroup.add(screenGlass);

        // Top status beacon on telemetry pod
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 12);
        const beaconBase = makeMesh('pulley_beacon_base', beaconBaseGeo, matBrass);
        beaconBase.position.set(podX, podY + podH * 0.5 - 0.008 * S, 0);
        const beaconDome = makeMesh('pulley_status_beacon', new THREE.SphereGeometry(0.034 * S, 12, 8), matBeacon, false);
        beaconDome.position.set(podX, podY + podH * 0.5 + 0.032 * S, 0);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', shacklePivot, [0, 0.25 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('port_b', rotorPivot, [0, -0.37 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small', 'pickup'] });

    addAutoCollider([frontCheek, rearCheek, topClevis, botTrunnion], {
        name: 'col_pulley_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(rotorPivot, {
        name: 'col_pulley_hook', type: 'capsule', parentNode: rotorPivot, layer: 'mechanism'
    });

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