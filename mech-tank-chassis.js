// Asset: mech_tank_chassis | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Heavy tracked mech tank chassis with slew-ring torso mount, articulated roadwheels, rear vector thrusters, and hydraulic dozer blade.
export const meta = {
    id: 'mech_tank_chassis',
    name: 'Heavy Mech Tank Chassis',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'tracked_chassis', 'modular_mech_base', 'rotating_turret_ring'],
    sceneTags: ['mech', 'tank', 'chassis', 'tracked', 'heavy_armor', 'military', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'arctic_vanguard', 'desert_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.2, max: 4.1, step: 0.15 },
        hasDozerBlade: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Siege Base', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 3.6, hasDozerBlade: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Tracked Base', values: { colorway: 'arctic_vanguard', accentColor: '', chassisLength: 3.2, hasDozerBlade: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher Open', values: { colorway: 'desert_siege', accentColor: '', chassisLength: 4.1, hasDozerBlade: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Chassis', values: { colorway: 'arctic_vanguard', accentColor: '#00E5FF', chassisLength: 3.75, hasDozerBlade: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Striker Deck', values: { colorway: 'desert_siege', accentColor: '#FF9E2C', chassisLength: 3.45, hasDozerBlade: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_mech_torso_turret', 'tactical_ammo_crate', 'armored_supply_carrier', 'mobile_radar_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        buildTrackAssembly, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'arctic_vanguard', 'desert_siege'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.2, 4.1, 3.6);
    const hasDozerBlade = options.hasDozerBlade !== undefined ? Boolean(options.hasDozerBlade) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasDozerBlade, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#556648', secondary: '#3E4A36', frame: '#2B313A', trim: '#232830', chrome: '#C2CDD8', glow: '#FF9E2C', decalBg: '#46543B' },
        arctic_vanguard: { armor: '#D6E0EA', secondary: '#8E9EAD', frame: '#323A45', trim: '#222831', chrome: '#DCE4EC', glow: '#00E5FF', decalBg: '#B8C6D4' },
        desert_siege: { armor: '#C2A476', secondary: '#8F754E', frame: '#36322D', trim: '#26231F', chrome: '#D4B88A', glow: '#FF7A29', decalBg: '#A68A5E' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = chassisLength * S;
    const L = strictLayout({
        S,
        length: len,
        halfL: len * 0.5,
        hullW: 1.56 * S,
        botY: 0.34 * S,
        deckY: 1.12 * S,
        trackCenterX: 1.08 * S,
        beltW: 0.52 * S,
        beltThick: 0.055 * S,
        rWheel: 0.28 * S,
        rSprocket: 0.30 * S,
        trackZFront: len * 0.38,
        trackZRear: -len * 0.38,
        slewY: 1.16 * S,
        slewZ: 0.06 * S,
        rTurretRing: 0.66 * S,
        hasDozerBlade
    });
    const trackCenterY = L.rWheel + L.beltThick;

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_tank_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.38, metalness: 0.20, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_tank_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matChrome = makeMat('mat_tank_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBelt = makeMat('mat_track_belt', 'secondary_trim', {
        color: '#23272E', roughness: 0.82, metalness: 0.14, microKind: 'metal'
    });
    const matRubber = makeMat('mat_wheel_rubber', 'secondary_trim', {
        color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wheel_rim', 'metal_hardware', {
        color: '#49525E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matStencil = makeCanvasDecal('mat_tank_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#E8EDF2';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(32 + i * 74, h - 28);
            ctx.lineTo(66 + i * 74, h - 28);
            ctx.lineTo(90 + i * 74, h - 68);
            ctx.lineTo(56 + i * 74, h - 68);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MT-04', w * 0.5, h * 0.40, w - 90);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#D4DCE6';
        ctx.fillText('HEAVY MECH CHASSIS', w * 0.5, h * 0.64, w - 90);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_secondary) matByName.mat_tank_secondary.color.set(p.secondary);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_chrome) matByName.mat_tank_chrome.color.set(p.chrome);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.35);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const hullProfile = [
        [-L.halfL + 0.14 * S, L.botY],
        [L.halfL - 0.34 * S, L.botY],
        [L.halfL, L.botY + 0.26 * S],
        [L.halfL - 0.16 * S, L.deckY - 0.10 * S],
        [L.halfL - 0.68 * S, L.deckY],
        [-L.halfL + 0.16 * S, L.deckY],
        [-L.halfL, L.deckY - 0.16 * S],
        [-L.halfL, L.botY + 0.16 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.045 * S, { axis: 'x', bevelSegments: 2 }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);

    const bellyPlate = makeMesh('hull_belly_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.09 * S, L.length * 0.74, 0.02 * S, 2, 2.55)), matFrame);
    bellyPlate.position.set(0, L.botY + 0.015 * S, -0.02 * S);
    const glacisCheek = makeMesh('glacis_composite_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.82, 0.08 * S, 0.62 * S, 0.02 * S, 2, 2.55)), matSecondary);
    glacisCheek.position.set(0, L.deckY - 0.14 * S, L.halfL - 0.42 * S);
    glacisCheek.rotation.x = 0.28;
    chassisPivot.add(bellyPlate, glacisCheek);

    const driverBezel = markNamedPart(makeMesh('driver_viewport_bezel', makeRecessedPanel(0.46 * S, 0.18 * S, 0.12 * S, 0.03 * S, 0.05 * S, 0.01 * S), matFrame));
    driverBezel.position.set(0, L.deckY - 0.22 * S, L.halfL - 0.12 * S);
    driverBezel.rotation.x = 0.26;
    const driverVisor = makeMesh('driver_viewport_visor', makeRoundedBox(0.36 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlow, false);
    driverVisor.position.set(0, L.deckY - 0.21 * S, L.halfL - 0.08 * S);
    driverVisor.rotation.x = 0.26;
    chassisPivot.add(driverBezel, driverVisor);

    const shackleGeo = new THREE.TorusGeometry(0.065 * S, 0.02 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.13 * S, 0.10 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.56 * S, L.deckY - 0.24 * S, L.halfL - 0.16 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.07 * S, 0.026 * S, 0.008 * S, 1, 2.6), matGlow, false);
        hlLens.position.set(sgn * 0.56 * S, L.deckY - 0.24 * S, L.halfL - 0.115 * S);
        const hlGuard = makeMesh(`headlight_guard_${tag}`, makeRoundedBox(0.27 * S, 0.025 * S, 0.11 * S, 0.006 * S, 1, 2.5), matFrame);
        hlGuard.position.set(sgn * 0.56 * S, L.deckY - 0.155 * S, L.halfL - 0.14 * S);
        const shackle = makeMesh(`front_tow_shackle_${tag}`, shackleGeo, matFrame);
        shackle.position.set(sgn * 0.44 * S, L.botY + 0.24 * S, L.halfL - 0.06 * S);
        shackle.rotation.y = Math.PI * 0.5;

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.11 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.56 * S, L.deckY - 0.24 * S, -L.halfL + 0.015 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.56 * S, L.deckY - 0.24 * S, -L.halfL - 0.014 * S);
        const rearHook = makeMesh(`rear_tow_hook_${tag}`, shackleGeo, matFrame);
        rearHook.position.set(sgn * 0.44 * S, L.botY + 0.22 * S, -L.halfL + 0.02 * S);
        rearHook.rotation.y = Math.PI * 0.5;
        chassisPivot.add(hlBezel, hlLens, hlGuard, shackle, tlBezel, tlLens, rearHook);
    }
    shackleGeo.dispose();

    const tireGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rWheel * 0.84, -0.19 * S], [L.rWheel, -0.16 * S],
        [L.rWheel, 0.16 * S], [L.rWheel * 0.84, 0.19 * S], [0, 0.19 * S]
    ], 14);
    tireGeo.rotateZ(Math.PI * 0.5);
    const rimGeo = makeLatheProfile([
        [0, -0.205 * S], [L.rWheel * 0.64, -0.205 * S], [L.rWheel * 0.64, 0.205 * S], [0, 0.205 * S]
    ], 12);
    rimGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.23 * S], [L.rWheel * 0.30, -0.23 * S], [L.rWheel * 0.24, 0.23 * S], [0, 0.23 * S]
    ], 10);
    hubGeo.rotateZ(Math.PI * 0.5);

    const sprocketPts = makeCogPoints(12, L.rSprocket, L.rSprocket - 0.042 * S, 0.46);
    const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sprocketPts, 0.16 * S, 0.012 * S, { axis: 'x' }));

    const wheelZs = [['f', L.trackZFront * 0.64], ['m', 0], ['r', L.trackZRear * 0.64]];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `track_pod_${side}`, chassisPivot,
            L.trackZFront, L.trackZRear, trackCenterY, L.rWheel, L.beltW, L.beltThick, 12,
            matBelt, matRubber
        );
        trackGrp.position.x = sgn * L.trackCenterX;

        const fenderLen = (L.trackZFront - L.trackZRear) + L.rWheel * 2.1;
        const fenderTop = markNamedPart(makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.beltW + 0.14 * S, 0.14 * S, fenderLen, 0.03 * S, 2, 2.55)), matArmor));
        fenderTop.position.set(sgn * L.trackCenterX, trackCenterY + L.rWheel + L.beltThick + 0.08 * S, 0);
        chassisPivot.add(fenderTop);

        const skirtLen = fenderLen * 0.86;
        const skirtBeam = makeMesh(`side_skirt_beam_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.30 * S, skirtLen, 0.02 * S, 2, 2.55)), matSecondary);
        skirtBeam.position.set(sgn * (L.trackCenterX + L.beltW * 0.5 + 0.055 * S), trackCenterY + L.rWheel * 0.52, 0);
        chassisPivot.add(skirtBeam);

        const eraCount = 3;
        const eraPitch = (skirtLen * 0.88) / eraCount;
        for (let i = 0; i < eraCount; i++) {
            const ez = -skirtLen * 0.44 + (i + 0.5) * eraPitch;
            const eraBlock = makeMesh(`era_tile_${side}${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.22 * S, eraPitch * 0.82, 0.012 * S, 1, 2.5)), matArmor);
            eraBlock.position.set(sgn * (L.trackCenterX + L.beltW * 0.5 + 0.11 * S), trackCenterY + L.rWheel * 0.52, ez);
            chassisPivot.add(eraBlock);
            if (i === 1) {
                mountSurfaceDecal(`decal_side_stencil_${side}`, eraBlock, matStencil, [eraPitch * 0.72, 0.18 * S], {
                    face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
                });
            }
        }

        const idler = makeMesh(`front_idler_${side}`, rimGeo, matRim);
        idler.position.set(sgn * L.trackCenterX, trackCenterY + 0.02 * S, L.trackZFront);
        const sprocket = makeMesh(`rear_sprocket_${side}`, sprocketGeo, matRim);
        sprocket.position.set(sgn * L.trackCenterX, trackCenterY + 0.02 * S, L.trackZRear);
        makeStrutBetween(`idler_axle_${side}`, [sgn * (L.hullW * 0.44), trackCenterY + 0.02 * S, L.trackZFront], [sgn * L.trackCenterX, trackCenterY + 0.02 * S, L.trackZFront], 0.055 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`sprocket_axle_${side}`, [sgn * (L.hullW * 0.44), trackCenterY + 0.02 * S, L.trackZRear], [sgn * L.trackCenterX, trackCenterY + 0.02 * S, L.trackZRear], 0.065 * S, matFrame, { parent: chassisPivot });
        chassisPivot.add(idler, sprocket);

        for (const [wTag, wz] of wheelZs) {
            makeStrutBetween(`suspension_arm_${wTag}${side}`, [sgn * (L.hullW * 0.45), trackCenterY + 0.05 * S, wz], [sgn * L.trackCenterX, trackCenterY, wz], 0.048 * S, matFrame, { parent: chassisPivot });
            const wPivot = mountPivotAtLocal(`wheel_${wTag}${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, trackCenterY, wz], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            wPivot.add(
                makeMesh(`wheel_tire_${wTag}${side}`, tireGeo, matRubber),
                makeMesh(`wheel_rim_${wTag}${side}`, rimGeo, matRim),
                makeMesh(`wheel_hub_${wTag}${side}`, hubGeo, matFrame)
            );
        }
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();
    sprocketGeo.dispose();

    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [L.rTurretRing + 0.08 * S, 0], [L.rTurretRing + 0.05 * S, 0.08 * S], [0, 0.08 * S]
    ], 20);
    const slewPedestal = makeMesh('slew_ring_pedestal', slewPedestalGeo, matFrame);
    slewPedestal.position.set(0, L.deckY - 0.02 * S, L.slewZ);
    chassisPivot.add(slewPedestal);
    slewPedestalGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewY, L.slewZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const cogPts = makeCogPoints(20, L.rTurretRing, L.rTurretRing - 0.052 * S, 0.48);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.085 * S, 0.012 * S, { axis: 'y' }));
    const cogMesh = makeMesh('turret_gear_ring', cogGeo, matChrome);
    cogMesh.position.y = 0.025 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rTurretRing * 0.88, 0], [L.rTurretRing * 0.84, 0.14 * S], [L.rTurretRing * 0.62, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const collarMesh = makeMesh('torso_gimbal_collar', collarGeo, matArmor);
    collarMesh.position.y = 0.06 * S;
    turretPivot.add(cogMesh, collarMesh);
    cogGeo.dispose();
    collarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const clampMesh = makeMesh(`torso_lock_clamp_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.24 * S, 0.025 * S, 2, 2.55)), matSecondary);
        clampMesh.position.set(Math.sin(ang) * L.rTurretRing * 0.78, 0.14 * S, Math.cos(ang) * L.rTurretRing * 0.78);
        clampMesh.rotation.y = ang;
        turretPivot.add(clampMesh);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretPivot, [0, 0.20 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreRingGeo = makeLatheProfile([
        [0, 0], [L.rTurretRing * 0.42, 0], [L.rTurretRing * 0.42, 0.05 * S], [0, 0.05 * S]
    ], 16);
    corePivot.add(makeMesh('reactor_coupling_core', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    const bayZ = -L.halfL + 0.64 * S;
    const engineBay = makeMesh('rear_engine_bay', makeRecessedPanel(0.96 * S, 0.16 * S, 0.64 * S, 0.05 * S, 0.10 * S, 0.012 * S, { upAxis: '+y' }), matFrame);
    engineBay.position.set(0, L.deckY - 0.01 * S, bayZ);
    chassisPivot.add(engineBay);
    for (let i = -1; i <= 1; i++) {
        const fin = makeMesh(`radiator_core_fin_${i + 2}`, makeRoundedBox(0.76 * S, 0.04 * S, 0.09 * S, 0.008 * S, 1, 2.5), matGlow, false);
        fin.position.set(0, L.deckY - 0.015 * S, bayZ + i * 0.16 * S);
        chassisPivot.add(fin);
    }

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_rear_pivot', chassisPivot, [0, L.deckY + 0.055 * S, bayZ - 0.30 * S], {
        role: 'engine_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_rear_offset', { rot: [-openAmount * 1.12, 0, 0] });
    const hatchLid = makeMesh('rear_engine_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.065 * S, 0.62 * S, 0.018 * S, 2, 2.55)), matSecondary);
    hatchLid.position.set(0, 0.02 * S, 0.30 * S);
    const hatchHandle = makeMesh('rear_hatch_handle', makeRoundedBox(0.24 * S, 0.03 * S, 0.045 * S, 0.008 * S, 1, 2.5), matChrome);
    hatchHandle.position.set(0, 0.065 * S, 0.54 * S);
    hatchHost.add(hatchLid, hatchHandle);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.22 * S, 0.24 * S], [0.19 * S, 0.28 * S], [0.14 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const coreDiscGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0, 0.04 * S]], 12);
    coreDiscGeo.rotateX(-Math.PI * 0.5);

    const thrusterPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, chassisPivot, [sgn * 0.52 * S, L.deckY - 0.18 * S, -L.halfL - 0.04 * S], {
            role: 'thruster_gimbal', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 18], y: [-15, 15] }
        }));
        thrusterPivots[side] = tPivot;
        const shroud = makeMesh(`thruster_shroud_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.34 * S, 0.04 * S, 2, 2.55)), matArmor);
        shroud.position.set(0, 0, -0.06 * S);
        const nozzle = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matFrame);
        nozzle.position.set(0, 0, -0.14 * S);
        const glowCore = makeMesh(`thruster_glow_${side}`, coreDiscGeo, matGlow, false);
        glowCore.position.set(0, 0, -0.34 * S);
        tPivot.add(shroud, nozzle, glowCore);
    }
    nozzleGeo.dispose();
    coreDiscGeo.dispose();

    const commsBase = makeMesh('comms_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.025 * S, 2, 2.55)), matFrame);
    commsBase.position.set(L.trackCenterX - 0.06 * S, trackCenterY + L.rWheel + L.beltThick + 0.18 * S, -L.halfL + 0.55 * S);
    const commsWhip = makeMesh('comms_whip_antenna', makeRoundedBox(0.028 * S, 0.78 * S, 0.028 * S, 0.008 * S, 1, 2.5), matChrome);
    commsWhip.position.set(L.trackCenterX - 0.06 * S, trackCenterY + L.rWheel + L.beltThick + 0.58 * S, -L.halfL + 0.55 * S);
    chassisPivot.add(commsBase, commsWhip);

    const smokeTubeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.20 * S], [0, 0.20 * S]], 8);
    for (let i = 0; i < 3; i++) {
        const tube = makeMesh(`smoke_launcher_${i + 1}`, smokeTubeGeo, matFrame);
        tube.position.set(L.hullW * 0.5 + 0.06 * S, L.deckY - 0.10 * S, L.halfL - 0.72 * S + i * 0.09 * S);
        tube.rotation.set(0.45, 0, -0.32 - i * 0.08);
        chassisPivot.add(tube);
    }
    smokeTubeGeo.dispose();

    const spareRack = makeMesh('spare_track_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.44 * S, 0.02 * S, 2, 2.55)), matBelt);
    spareRack.position.set(-L.trackCenterX + 0.04 * S, trackCenterY + L.rWheel + L.beltThick + 0.18 * S, -L.halfL + 0.62 * S);
    chassisPivot.add(spareRack);

    let dozerHost = null;
    if (L.hasDozerBlade) {
        const dozerPivot = markNamedPart(mountPivotAtLocal('dozer_pivot', chassisPivot, [0, L.botY + 0.16 * S, L.halfL - 0.18 * S], {
            role: 'dozer_blade', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 8] }, defaultOpenRatio: openAmount
        }));
        dozerHost = makeOffsetGroup(dozerPivot, 'dozer_offset', { rot: [-openAmount * 0.36, 0, 0] });
        const bladeW = L.trackCenterX * 2 + L.beltW * 0.85;
        const bladeProfile = [
            [0, -0.24 * S], [0.16 * S, -0.24 * S], [0.08 * S, 0.02 * S], [0.15 * S, 0.30 * S],
            [0.02 * S, 0.32 * S], [-0.08 * S, 0.04 * S], [-0.06 * S, -0.22 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, bladeW, 0.025 * S, { axis: 'x', bevelSegments: 2 }));
        const bladeMesh = markNamedPart(makeMesh('dozer_moldboard', bladeGeo, matArmor));
        bladeMesh.position.set(0, 0.02 * S, 0.56 * S);
        dozerHost.add(bladeMesh);

        for (let i = 0; i < 4; i++) {
            const tx = -bladeW * 0.36 + i * (bladeW * 0.24);
            const tooth = makeMesh(`dozer_tooth_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.22 * S, 0.015 * S, 1, 2.5)), matFrame);
            tooth.position.set(tx, -0.18 * S, 0.68 * S);
            dozerHost.add(tooth);
        }

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`dozer_push_arm_${tag}`, [sgn * 0.54 * S, 0, -0.02 * S], [sgn * 0.54 * S, -0.04 * S, 0.54 * S], [0.06 * S, 0.055 * S], matFrame, { parent: dozerHost });
            buildTelescopingPiston(
                `dozer_piston_${tag}`,
                chassisPivot, [sgn * 0.44 * S, L.botY + 0.48 * S, L.halfL - 0.22 * S],
                dozerHost, [sgn * 0.44 * S, 0.22 * S, 0.50 * S],
                [0.042 * S, 0.024 * S],
                { cylinder: matFrame, rod: matChrome },
                { maxStrokeRatio: 1.8 }
            );
        }
    }

    addSocket('driver_seat', chassisPivot, [0, L.deckY - 0.42 * S, L.halfL - 0.72 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', turretPivot, [0, 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });
    addSocket('thruster_fx_1', thrusterPivots.l, [0, 0, -0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterPivots.r, [0, 0, -0.36 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_turret_ring', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    if (dozerHost) {
        addAutoCollider(dozerHost, { name: 'col_dozer_blade', type: 'box', parentNode: dozerHost, layer: 'vehicle' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number(((L.trackZFront - L.trackZRear) * 0.64).toFixed(4))
        }
    });
}