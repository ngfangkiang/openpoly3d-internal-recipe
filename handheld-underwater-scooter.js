// Asset: handheld_underwater_scooter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Hydrodynamic Diver Propulsion Vehicle (DPV) with rotary ducted thruster, dual ergonomic grips, OLED telemetry bay, and optional action camera.

export const meta = {
    id: 'handheld_underwater_scooter',
    name: 'Handheld Underwater Scooter',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_propulsion', 'rotary_thruster', 'night_headlamp'],
    sceneTags: ['product', 'underwater', 'scooter', 'diving', 'dpv', 'thruster', 'marine', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_yellow', options: ['rescue_yellow', 'ocean_cobalt', 'stealth_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.74, min: 0.60, max: 0.88, step: 0.04 },
        bladeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasActionCam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reef Explorer Yellow', values: { colorway: 'rescue_yellow', accentColor: '', bodyLength: 0.74, bladeCount: 4, hasActionCam: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travel DPV', values: { colorway: 'ocean_cobalt', accentColor: '', bodyLength: 0.60, bladeCount: 3, hasActionCam: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Dive Pro Max', values: { colorway: 'stealth_coral', accentColor: '', bodyLength: 0.88, bladeCount: 5, hasActionCam: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Night Dive', values: { colorway: 'ocean_cobalt', accentColor: '#00E5FF', bodyLength: 0.74, bladeCount: 5, hasActionCam: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Freedive', values: { colorway: 'stealth_coral', accentColor: '#FF9E2C', bodyLength: 0.68, bladeCount: 3, hasActionCam: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['diving_oxygen_tank', 'waterproof_action_camera', 'underwater_dive_computer', 'coral_reef_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_yellow', 'ocean_cobalt', 'stealth_coral'], 'rescue_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.60, 0.88, 0.74);
    const bladeCount = clampInt(options.bladeCount, 3, 5, 4);
    const hasActionCam = options.hasActionCam !== undefined ? Boolean(options.hasActionCam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, bladeCount, hasActionCam, nightMode, scale: S });

    const PALETTES = {
        rescue_yellow: { hull: '#F2B829', rubber: '#262C35', metal: '#B8C4D0', accent: '#E05336', glow: '#00E5FF' },
        ocean_cobalt: { hull: '#2F6FD6', rubber: '#1F2530', metal: '#C4D0DC', accent: '#FF9E2C', glow: '#00E5FF' },
        stealth_coral: { hull: '#3C4654', rubber: '#1D222B', metal: '#D4A24C', accent: '#FF5A5F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const halfL = bodyLength * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfL,
        bodyY: 0.25 * S,
        rHull: 0.125 * S,
        rShroudIn: 0.118 * S,
        rShroudOut: 0.146 * S,
        shroudLen: 0.21 * S,
        shroudCenterZ: -halfL - 0.055 * S,
        propZ: -halfL - 0.045 * S,
        rHub: 0.036 * S,
        handleSpanX: 0.31 * S,
        gripLen: 0.145 * S,
        rGrip: 0.024 * S,
        gripY: 0.245 * S,
        gripZ: -halfL * 0.32,
        skidHalfX: 0.135 * S,
        skidY: 0.022 * S,
        skidLen: bodyLength * 0.62 * S,
        dorsalW: 0.175 * S,
        dorsalH: 0.088 * S,
        dorsalD: bodyLength * 0.54 * S,
        rHeadlamp: 0.064 * S,
        bladeCount,
        hasActionCam
    });

    const matHull = makeMat('mat_scooter_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
    });
    const matRubber = makeMat('mat_scooter_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_scooter_grip', 'secondary_trim', {
        color: '#20262E', roughness: 0.86, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_scooter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_scooter_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.78
    });
    const matProp = makeMat('mat_scooter_prop', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_scooter_glass', 'glass_clear', {
        color: '#9BE4FA', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_scooter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCamLed = makeMat('mat_scooter_cam_led', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.40
    });

    const matScreen = makeCanvasDecal('mat_scooter_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('18.4m', 32, 96, 220);
        ctx2d.fillStyle = '#E8F6FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('TURBO II', 32, 152, 220);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? '#3FB950' : '#2A3544';
            ctx2d.fillRect(300 + i * 44, 48, 32, 102);
        }
        ctx2d.fillStyle = '#9FB4C8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('BAT 84%', 300, 186, 180);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matSideBadge = makeCanvasDecal('mat_scooter_side_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181E27';
        ctx2d.fillRect(14, 24, w - 28, h - 48);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(14, 24, 26, h - 48);
        ctx2d.fillStyle = '#F4F8FC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DPV-40M', 58, 92, w - 90);
        ctx2d.fillStyle = '#9DB0C4';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HYDRO JET', 60, 134, w - 90);
    }, { width: 512, height: 180, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scooter_hull) matByName.mat_scooter_hull.color.set(p.hull);
        if (matByName.mat_scooter_rubber) matByName.mat_scooter_rubber.color.set(p.rubber);
        if (matByName.mat_scooter_metal) matByName.mat_scooter_metal.color.set(p.metal);
        if (matByName.mat_scooter_accent) matByName.mat_scooter_accent.color.set(p.accent);
        if (matByName.mat_scooter_prop) matByName.mat_scooter_prop.color.set(p.accent);
        if (matByName.mat_scooter_glow) {
            matByName.mat_scooter_glow.color.set(g);
            setDayEmissive(matByName.mat_scooter_glow, g, 0.32);
            setNightEmissive(matByName.mat_scooter_glow, g, 1.65);
        }
        if (matByName.mat_scooter_screen) {
            setDayEmissive(matByName.mat_scooter_screen, g, 0.30);
            setNightEmissive(matByName.mat_scooter_screen, g, 1.25);
        }
        if (matByName.mat_scooter_cam_led) {
            setDayEmissive(matByName.mat_scooter_cam_led, '#FF3B4E', 0.30);
            setNightEmissive(matByName.mat_scooter_cam_led, '#FF3B4E', 1.40);
        }
    });

    const hullGroup = makeGroup('scooter_hull_group');
    animGroup.add(hullGroup);

    const hullProfile = [
        [0, -L.halfL],
        [L.rHull * 0.56, -L.halfL],
        [L.rHull * 0.78, -L.halfL * 0.72],
        [L.rHull * 0.96, -L.halfL * 0.28],
        [L.rHull * 1.02, L.halfL * 0.16],
        [L.rHull * 0.96, L.halfL * 0.52],
        [L.rHull * 0.78, L.halfL * 0.80],
        [L.rHull * 0.56, L.halfL * 0.94],
        [L.rHeadlamp * 0.88, L.halfL],
        [0, L.halfL]
    ];
    const hullGeo = makeLatheProfile(hullProfile, lodSeg(22, 14), [1.08, 1.0, 0.96]);
    const hullMesh = markNamedPart(makeMesh('scooter_hull_main', hullGeo, matHull));
    hullMesh.rotation.x = Math.PI * 0.5;
    hullMesh.position.set(0, L.bodyY, 0);
    hullGroup.add(hullMesh);
    hullGeo.dispose();

    const noseBumperGeo = new THREE.TorusGeometry(L.rHull * 0.74, 0.022 * S, 8, lodSeg(20, 12));
    const noseBumper = markNamedPart(makeMesh('scooter_nose_bumper', noseBumperGeo, matRubber));
    noseBumper.position.set(0, L.bodyY, L.halfL * 0.82);
    hullGroup.add(noseBumper);
    noseBumperGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rHeadlamp * 0.76, -0.022 * S],
        [L.rHeadlamp * 1.06, -0.022 * S],
        [L.rHeadlamp * 1.08, 0.012 * S],
        [L.rHeadlamp * 0.94, 0.024 * S],
        [L.rHeadlamp * 0.78, 0.018 * S],
        [L.rHeadlamp * 0.76, -0.022 * S]
    ], lodSeg(20, 12));
    const lampBezel = markNamedPart(makeMesh('scooter_headlamp_bezel', bezelGeo, matMetal));
    lampBezel.rotation.x = Math.PI * 0.5;
    lampBezel.position.set(0, L.bodyY, L.halfL + 0.004 * S);
    hullGroup.add(lampBezel);
    bezelGeo.dispose();

    const emitterGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rHeadlamp * 0.74, -0.008 * S],
        [L.rHeadlamp * 0.72, 0.010 * S],
        [0, 0.014 * S]
    ], lodSeg(16, 10));
    const lampEmitter = markNamedPart(makeMesh('scooter_headlamp_emitter', emitterGeo, matGlow, false));
    lampEmitter.rotation.x = Math.PI * 0.5;
    lampEmitter.position.set(0, L.bodyY, L.halfL + 0.006 * S);
    hullGroup.add(lampEmitter);
    emitterGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0.0],
        [L.rHeadlamp * 0.78, 0.0],
        [L.rHeadlamp * 0.74, 0.018 * S],
        [L.rHeadlamp * 0.42, 0.032 * S],
        [0, 0.036 * S]
    ], lodSeg(16, 10));
    const lampLens = markNamedPart(makeMesh('scooter_headlamp_lens', lensGeo, matGlass, false));
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.position.set(0, L.bodyY, L.halfL + 0.012 * S);
    hullGroup.add(lampLens);
    lensGeo.dispose();

    const dorsalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dorsalW, L.dorsalH, L.dorsalD, 0.026 * S, 3, roleProfile.smoothness, 0.88));
    const dorsalCowling = markNamedPart(makeMesh('scooter_dorsal_cowling', dorsalGeo, matHull));
    dorsalCowling.position.set(0, L.bodyY + L.rHull * 0.84, -0.01 * S);
    hullGroup.add(dorsalCowling);
    dorsalGeo.dispose();

    const dashRecessGeo = makeRecessedPanel(L.dorsalW * 0.72, 0.034 * S, L.dorsalD * 0.46, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' });
    const dashRecess = markNamedPart(makeMesh('scooter_dash_recess', dashRecessGeo, matRubber));
    dashRecess.position.set(0, L.bodyY + L.rHull * 0.84 + L.dorsalH * 0.46, -L.dorsalD * 0.14);
    hullGroup.add(dashRecess);
    dashRecessGeo.dispose();

    mountSurfaceDecal('scooter_telemetry_screen', dashRecess, matScreen, [L.dorsalW * 0.54, L.dorsalD * 0.32], {
        face: '+y', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: hullGroup
    });

    for (const sx of [-1, 1]) {
        const badgePlateGeo = makeRoundedBox(0.018 * S, 0.068 * S, L.dorsalD * 0.56, 0.006 * S, 2, 2.5);
        const badgePlate = makeMesh(`scooter_side_plate_${sx > 0 ? 'l' : 'r'}`, badgePlateGeo, matRubber);
        badgePlate.position.set(sx * (L.rHull * 1.01), L.bodyY + 0.012 * S, L.halfL * 0.14);
        hullGroup.add(badgePlate);
        badgePlateGeo.dispose();

        mountSurfaceDecal(`scooter_side_decal_${sx > 0 ? 'l' : 'r'}`, badgePlate, matSideBadge, [L.dorsalD * 0.48, 0.054 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: hullGroup
        });
    }

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.088 * S, 0.008 * S, 2, 2.5));
    const batteryLatch = markNamedPart(makeMesh('scooter_battery_latch', latchGeo, matAccent));
    batteryLatch.position.set(L.dorsalW * 0.50, L.bodyY + L.rHull * 0.88, -L.dorsalD * 0.24);
    hullGroup.add(batteryLatch);
    latchGeo.dispose();

    const towGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 14);
    const towRing = makeMesh('scooter_bow_tow_ring', towGeo, matMetal);
    towRing.rotation.y = Math.PI * 0.5;
    towRing.position.set(0, L.bodyY - L.rHull * 0.72, L.halfL * 0.68);
    hullGroup.add(towRing);
    towGeo.dispose();

    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.065 * S, L.skidLen * 0.92, 0.018 * S, 2, 2.5));
    const keel = markNamedPart(makeMesh('scooter_ventral_keel', keelGeo, matRubber));
    keel.position.set(0, L.bodyY - L.rHull * 0.88, -0.02 * S);
    hullGroup.add(keel);
    keelGeo.dispose();

    const skidGeo = makeRoundedBox(0.044 * S, 0.044 * S, L.skidLen, 0.016 * S, 2, 2.5);
    const padGeo = makeRoundedBox(0.054 * S, 0.016 * S, 0.088 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`scooter_skid_${tag}`, skidGeo, matRubber));
        skid.position.set(sx * L.skidHalfX, L.skidY, -0.02 * S);
        hullGroup.add(skid);

        for (const sz of [-1, 1]) {
            const zPos = -0.02 * S + sz * (L.skidLen * 0.34);
            makeStrutBetween(`scooter_skid_strut_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.skidHalfX, L.skidY + 0.012 * S, zPos],
                [sx * (L.rHull * 0.52), L.bodyY - L.rHull * 0.68, zPos * 0.92],
                [0.016 * S, 0.019 * S], matMetal, { embed: 0.014 * S, parent: hullGroup });

            const pad = makeMesh(`scooter_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matAccent);
            pad.position.set(sx * L.skidHalfX, L.skidY + 0.024 * S, zPos);
            hullGroup.add(pad);
        }
    }
    skidGeo.dispose();
    padGeo.dispose();

    const shroudHalfLen = L.shroudLen * 0.5;
    const shroudProfile = [
        [L.rShroudIn, -shroudHalfLen],
        [L.rShroudOut * 0.94, -shroudHalfLen],
        [L.rShroudOut * 1.03, -shroudHalfLen * 0.35],
        [L.rShroudOut * 1.04, shroudHalfLen * 0.35],
        [L.rShroudOut * 0.96, shroudHalfLen],
        [L.rShroudIn * 1.04, shroudHalfLen],
        [L.rShroudIn * 0.98, 0],
        [L.rShroudIn, -shroudHalfLen]
    ];
    const shroudGeo = makeLatheProfile(shroudProfile, lodSeg(24, 16));
    const shroudMesh = markNamedPart(makeMesh('scooter_thruster_shroud', shroudGeo, matHull));
    shroudMesh.rotation.x = Math.PI * 0.5;
    shroudMesh.position.set(0, L.bodyY, L.shroudCenterZ);
    hullGroup.add(shroudMesh);
    shroudGeo.dispose();

    const nozzleTrimGeo = new THREE.TorusGeometry(L.rShroudOut * 0.98, 0.013 * S, 8, lodSeg(24, 14));
    const nozzleTrimRear = makeMesh('scooter_nozzle_trim_rear', nozzleTrimGeo, matRubber);
    nozzleTrimRear.position.set(0, L.bodyY, L.shroudCenterZ - shroudHalfLen + 0.008 * S);
    hullGroup.add(nozzleTrimRear);
    nozzleTrimGeo.dispose();

    const motorPodGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rHub * 0.95, -0.045 * S],
        [L.rHub * 1.12, 0.02 * S],
        [L.rHull * 0.58, 0.11 * S],
        [0, 0.11 * S]
    ], lodSeg(16, 10));
    const motorPod = markNamedPart(makeMesh('scooter_motor_pod', motorPodGeo, matMetal));
    motorPod.rotation.x = Math.PI * 0.5;
    motorPod.position.set(0, L.bodyY, -L.halfL - 0.015 * S);
    hullGroup.add(motorPod);
    motorPodGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        makeStrutBetween(`scooter_stator_vane_${i}`,
            [c * (L.rHub * 0.72), L.bodyY + s * (L.rHub * 0.72), L.shroudCenterZ + 0.045 * S],
            [c * (L.rShroudIn + 0.014 * S), L.bodyY + s * (L.rShroudIn + 0.014 * S), L.shroudCenterZ + 0.045 * S],
            0.011 * S, matMetal, { embed: 0.010 * S, parent: hullGroup });
    }

    const grilleRingGeo = new THREE.TorusGeometry(L.rShroudIn * 0.62, 0.007 * S, 6, lodSeg(18, 12));
    const grilleRing = makeMesh('scooter_grille_ring', grilleRingGeo, matRubber);
    grilleRing.position.set(0, L.bodyY, L.shroudCenterZ - shroudHalfLen + 0.016 * S);
    hullGroup.add(grilleRing);
    grilleRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        makeStrutBetween(`scooter_grille_bar_${i}`,
            [0, L.bodyY, L.shroudCenterZ - shroudHalfLen + 0.016 * S],
            [c * (L.rShroudIn + 0.010 * S), L.bodyY + s * (L.rShroudIn + 0.010 * S), L.shroudCenterZ - shroudHalfLen + 0.016 * S],
            0.006 * S, matRubber, { embed: 0.008 * S, parent: hullGroup });
    }

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.020 * S],
        [0.095 * S, -0.012 * S],
        [0.075 * S, 0.024 * S],
        [0, 0.028 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const glowStripGeo = makeRoundedBox(0.058 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fin = markNamedPart(makeMesh(`scooter_shroud_fin_${tag}`, finGeo, matRubber));
        fin.position.set(sx * (L.rShroudOut - 0.012 * S), L.bodyY, L.shroudCenterZ);
        if (sx < 0) fin.rotation.y = Math.PI;
        hullGroup.add(fin);

        const strip = makeMesh(`scooter_status_strip_${tag}`, glowStripGeo, matGlow, false);
        strip.position.set(sx * (L.rShroudOut + 0.036 * S), L.bodyY + 0.012 * S, L.shroudCenterZ + 0.008 * S);
        hullGroup.add(strip);
    }
    finGeo.dispose();
    glowStripGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bodyY, L.propZ], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 160, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spinnerGeo = makeLatheProfile([
        [0, -0.048 * S],
        [L.rHub * 0.72, -0.036 * S],
        [L.rHub, -0.008 * S],
        [L.rHub, 0.036 * S],
        [0, 0.036 * S]
    ], lodSeg(16, 10));
    const spinnerMesh = makeMesh('scooter_prop_hub', spinnerGeo, matMetal);
    spinnerMesh.rotation.x = Math.PI * 0.5;
    rotorPivot.add(spinnerMesh);
    spinnerGeo.dispose();

    const bladeSpan = L.rShroudIn - L.rHub - 0.012 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0],
        [0.014 * S, 0],
        [0.026 * S, bladeSpan * 0.58],
        [0.018 * S, bladeSpan],
        [-0.018 * S, bladeSpan * 0.94],
        [-0.024 * S, bladeSpan * 0.45]
    ], 0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`scooter_blade_holder_${i}`);
        bladeHolder.rotation.z = ang;
        const bladeMesh = makeMesh(`scooter_prop_blade_${i}`, bladeGeo, matProp);
        bladeMesh.position.set(0, L.rHub * 0.78, 0);
        bladeMesh.rotation.y = 0.46;
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.18, -L.gripLen * 0.5],
        [L.rGrip * 1.20, -L.gripLen * 0.40],
        [L.rGrip * 0.94, -L.gripLen * 0.34],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.94, L.gripLen * 0.36],
        [L.rGrip * 1.24, L.gripLen * 0.42],
        [L.rGrip * 1.22, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], lodSeg(16, 10));
    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.056 * S, 0.006 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armGeo = makeTaperedTube([
            [sx * (L.rHull * 0.78), L.bodyY + 0.006 * S, L.halfL * 0.24],
            [sx * (L.handleSpanX * 0.72), L.bodyY + 0.010 * S, L.halfL * 0.14],
            [sx * (L.handleSpanX + 0.018 * S), L.gripY + 0.004 * S, L.gripZ + L.gripLen * 0.46]
        ], [0.028 * S, 0.024 * S, 0.021 * S], lodSeg(14, 10), lodSeg(10, 8), {
            profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1]
        });
        const armMesh = markNamedPart(makeMesh(`scooter_handle_arm_${tag}`, armGeo, matHull));
        hullGroup.add(armMesh);
        armGeo.dispose();

        makeStrutBetween(`scooter_handle_brace_${tag}`,
            [sx * (L.rHull * 0.72), L.bodyY - 0.018 * S, L.gripZ - L.gripLen * 0.34],
            [sx * (L.handleSpanX + 0.006 * S), L.gripY - 0.006 * S, L.gripZ - L.gripLen * 0.40],
            [0.016 * S, 0.014 * S], matMetal, { embed: 0.014 * S, parent: hullGroup });

        const gripMesh = markNamedPart(makeMesh(`scooter_grip_${tag}`, gripGeo, matGrip));
        gripMesh.rotation.x = Math.PI * 0.5;
        gripMesh.position.set(sx * L.handleSpanX, L.gripY, L.gripZ);
        hullGroup.add(gripMesh);

        const triggerPivot = markNamedPart(mountPivotAtLocal(`trigger_${tag}_pivot`, animGroup,
            [sx * (L.handleSpanX - 0.012 * S), L.gripY - L.rGrip * 1.05, L.gripZ + L.gripLen * 0.22], {
                role: 'throttle_trigger', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
            }));
        const trigMesh = makeMesh(`scooter_trigger_${tag}`, triggerGeo, matAccent);
        trigMesh.position.set(0, -0.010 * S, -0.020 * S);
        triggerPivot.add(trigMesh);
    }
    gripGeo.dispose();
    triggerGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const lanyardLoop = makeMesh('scooter_lanyard_loop', lanyardGeo, matAccent);
    lanyardLoop.position.set(-L.handleSpanX, L.gripY - 0.012 * S, L.gripZ - L.gripLen * 0.52);
    hullGroup.add(lanyardLoop);
    lanyardGeo.dispose();

    if (L.hasActionCam) {
        const camBaseY = L.bodyY + L.rHull * 0.84 + L.dorsalH * 0.46;
        const camZ = L.dorsalD * 0.28;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.072 * S, 0.008 * S, 2, 2.5));
        const camRail = markNamedPart(makeMesh('scooter_cam_mount', railGeo, matMetal));
        camRail.position.set(0, camBaseY + 0.006 * S, camZ);
        hullGroup.add(camRail);
        railGeo.dispose();

        const thumbGeo = makeLatheProfile([
            [0, -0.026 * S], [0.008 * S, -0.026 * S], [0.008 * S, 0.018 * S],
            [0.018 * S, 0.020 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const thumbScrew = makeMesh('scooter_cam_thumbscrew', thumbGeo, matAccent);
        thumbScrew.rotation.z = -Math.PI * 0.5;
        thumbScrew.position.set(0.036 * S, camBaseY + 0.014 * S, camZ);
        hullGroup.add(thumbScrew);
        thumbGeo.dispose();

        const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.068 * S, 0.056 * S, 0.014 * S, 2, 2.5));
        const camBody = markNamedPart(makeMesh('scooter_action_cam', camBodyGeo, matRubber));
        camBody.position.set(0, camBaseY + 0.052 * S, camZ);
        hullGroup.add(camBody);
        camBodyGeo.dispose();

        const camBarrelGeo = makeLatheProfile([
            [0, -0.008 * S], [0.024 * S, -0.008 * S], [0.024 * S, 0.016 * S], [0.019 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const camBarrel = makeMesh('scooter_cam_lens_bezel', camBarrelGeo, matMetal);
        camBarrel.rotation.x = Math.PI * 0.5;
        camBarrel.position.set(0.018 * S, camBaseY + 0.056 * S, camZ + 0.026 * S);
        hullGroup.add(camBarrel);
        camBarrelGeo.dispose();

        const camGlassGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
        const camGlass = makeMesh('scooter_cam_lens_glass', camGlassGeo, matGlass, false);
        camGlass.scale.set(1, 1, 0.45);
        camGlass.position.set(0.018 * S, camBaseY + 0.056 * S, camZ + 0.042 * S);
        hullGroup.add(camGlass);
        camGlassGeo.dispose();

        const camLedGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const camLed = makeMesh('scooter_cam_rec_led', camLedGeo, matCamLed, false);
        camLed.position.set(-0.026 * S, camBaseY + 0.072 * S, camZ + 0.027 * S);
        hullGroup.add(camLed);
        camLedGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`scooter_dorsal_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.dorsalW * 0.42), L.bodyY + L.rHull * 0.84 + L.dorsalH * 0.44, -0.01 * S + sz * (L.dorsalD * 0.40));
            hullGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const labelY = L.bodyY + L.rHull * 0.84 + L.dorsalH + (L.hasActionCam ? 0.14 * S : 0.08 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [-L.handleSpanX, L.gripY, L.gripZ], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_offhand', animGroup, [L.handleSpanX, L.gripY, L.gripZ], [0, 0, 0], { provides: 'tool' });
    addSocket('thruster_fx', animGroup, [0, L.bodyY, L.shroudCenterZ - shroudHalfLen - 0.02 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([hullMesh, shroudMesh, dorsalCowling, keel], { name: 'col_scooter_hull', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(hullGroup, { name: 'col_scooter_handles', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}