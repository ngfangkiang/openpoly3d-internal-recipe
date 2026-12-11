// Asset: chopper_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Custom raked-fork V-twin chopper motorcycle (16A_wheeled_aircraft / wheeled_vehicle)
// Features: Parametric fork rake, V-twin finned engine, asymmetric dual shotgun exhausts, ape hangers, articulated kickstand & sissy bar.

export const meta = {
    id: 'chopper_bike',
    name: 'Custom Chopper Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.55,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'mountable_bike'],
    sceneTags: ['vehicle', 'motorcycle', 'chopper', 'cruiser', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'flame_crimson', options: ['flame_crimson', 'midnight_chrome', 'desert_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        forkRakeDeg: { type: 'number', group: 'proportion', default: 38, min: 30, max: 46, step: 4 },
        hasSissyBar: { type: 'boolean', group: 'structure', default: true },
        kickstandDown: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Flame Custom',
            values: { colorway: 'flame_crimson', accentColor: '', forkRakeDeg: 38, hasSissyBar: true, kickstandDown: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bobber',
            values: { colorway: 'midnight_chrome', accentColor: '', forkRakeDeg: 30, hasSissyBar: false, kickstandDown: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Easy Rider Max',
            values: { colorway: 'desert_brass', accentColor: '', forkRakeDeg: 46, hasSissyBar: true, kickstandDown: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Neon',
            values: { colorway: 'midnight_chrome', accentColor: '#00E5FF', forkRakeDeg: 42, hasSissyBar: true, kickstandDown: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Drag Stretcher',
            values: { colorway: 'desert_brass', accentColor: '#FF9E2C', forkRakeDeg: 46, hasSissyBar: false, kickstandDown: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['custom_cafe_racer', 'cruiser_sidecar_rig', 'highway_gas_station', 'biker_leather_rider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, buildVehicleWheel,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['flame_crimson', 'midnight_chrome', 'desert_brass'], 'flame_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const forkRakeDeg = clamp(options.forkRakeDeg, 30, 46, 38);
    const hasSissyBar = options.hasSissyBar !== undefined ? Boolean(options.hasSissyBar) : true;
    const kickstandDown = Boolean(options.kickstandDown);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, forkRakeDeg, hasSissyBar, kickstandDown, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        flame_crimson: {
            paint: '#B82534', stripe: '#FF9E2C', frame: '#23272F', leather: '#4B2E1E',
            rim: '#CFD8E2', caliper: '#D93848', light: '#FFF0C2', brass: '#D4A24C'
        },
        midnight_chrome: {
            paint: '#1F2633', stripe: '#00E5FF', frame: '#161A22', leather: '#2B292D',
            rim: '#DCE4EC', caliper: '#00B4D8', light: '#D8F8FF', brass: '#B8C4D0'
        },
        desert_brass: {
            paint: '#2E5B47', stripe: '#E2B45A', frame: '#262320', leather: '#6B3E24',
            rim: '#D4A24C', caliper: '#C87D28', light: '#FFE4A3', brass: '#D8A348'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.flame_crimson;
    const headLightHex = resolveHex(accentColor, pal.light);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const rakeRad = (forkRakeDeg * Math.PI) / 180;
    const rFrontWheel = 0.38 * S;
    const rRearWheel = 0.34 * S;
    const neckY = 0.94 * S;
    const neckZ = 0.56 * S;
    const forkDropY = neckY - rFrontWheel;
    const forkRunZ = forkDropY * Math.tan(rakeRad);
    const frontAxleZ = neckZ + forkRunZ;
    const rearAxleZ = -0.82 * S;

    const L = strictLayout({
        S,
        rakeRad,
        rFrontWheel,
        rRearWheel,
        frontTireW: 0.13 * S,
        rearTireW: 0.25 * S,
        neckY,
        neckZ,
        frontAxleZ,
        rearAxleZ,
        frameBotY: 0.20 * S,
        frameHalfW: 0.135 * S,
        engineZ: 0.02 * S,
        engineY: 0.34 * S,
        seatTopY: 0.65 * S,
        seatZ: -0.34 * S,
        tankRearZ: -0.14 * S,
        tankFrontZ: 0.50 * S,
        forkSpacingX: 0.125 * S,
        kickLen: 0.30 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matPaint = makeMat('mat_chopper_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.18, metalness: 0.16, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matFrame = makeMat('mat_chopper_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.24, microKind: 'metal'
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.96
    });
    const matEngine = makeMat('mat_chopper_engine', 'metal_hardware', {
        color: '#88929E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_chopper_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_chopper_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_chopper_rubber', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.18, metalness: 0.56, hdrMetalness: 0.94, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_chopper_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_chopper_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#9FD8F2', roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.68, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_chopper_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.10, metalness: 0.06,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: headLightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_chopper_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matAmberLight = makeMat('mat_chopper_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.30 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.30, nightUseAccent: false
    });

    const matTankDecal = makeCanvasDecal('decal_chopper_tank', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.56);
        ctx.quadraticCurveTo(w * 0.45, h * 0.24, w - 34, h * 0.46);
        ctx.quadraticCurveTo(w * 0.48, h * 0.54, 52, h * 0.72);
        ctx.stroke();

        ctx.fillStyle = '#F7F1E3';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-88', w * 0.56, h * 0.44, w * 0.52);

        ctx.strokeStyle = '#F7F1E3';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.66);
        ctx.lineTo(w * 0.86, h * 0.54);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.22, metalness: 0.15 });

    const matSpeedoDecal = makeCanvasDecal('decal_chopper_speedo', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#14171D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 8;
        ctx.stroke();

        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            const x0 = cx + Math.cos(ang) * r * 0.72;
            const y0 = cy + Math.sin(ang) * r * 0.72;
            const x1 = cx + Math.cos(ang) * r * 0.88;
            const y1 = cy + Math.sin(ang) * r * 0.88;
            ctx.strokeStyle = i >= 8 ? '#FF3B4E' : '#F4F7FA';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FF3B4E';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.44);
        ctx.stroke();

        ctx.fillStyle = '#DCE4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MPH', cx, cy + r * 0.46, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.08, dayEmissive: '#334155', dayEmissiveIntensity: 0.25, nightEmissive: headLightHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    const matPlateDecal = makeCanvasDecal('decal_chopper_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2EDE0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#B82534';
        ctx.fillRect(22, 22, w - 44, 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CUSTOM', w * 0.5, 48, w - 64);
        ctx.fillStyle = '#1A1F28';
        ctx.font = 'bold 88px monospace';
        ctx.fillText('CHP-88', w * 0.5, h * 0.64, w - 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.flame_crimson;
        const hlx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_paint) matByName.mat_chopper_paint.color.set(p.paint);
        if (matByName.mat_chopper_frame) matByName.mat_chopper_frame.color.set(p.frame);
        if (matByName.mat_chopper_leather) matByName.mat_chopper_leather.color.set(p.leather);
        if (matByName.mat_chopper_rim) matByName.mat_chopper_rim.color.set(p.rim);
        if (matByName.mat_chopper_caliper) matByName.mat_chopper_caliper.color.set(p.caliper);
        if (matByName.mat_chopper_brass) matByName.mat_chopper_brass.color.set(p.brass);
        if (matByName.mat_chopper_headlight) {
            matByName.mat_chopper_headlight.color.set(hlx);
            setDayEmissive(matByName.mat_chopper_headlight, hlx, 0.35);
            setNightEmissive(matByName.mat_chopper_headlight, hlx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // ---- 1. Tubular Chopper Frame & Rear Suspension ----
    const neckTubeGeo = makeLatheProfile([
        [0, -0.105 * S], [0.044 * S, -0.105 * S], [0.044 * S, -0.075 * S],
        [0.036 * S, -0.070 * S], [0.036 * S, 0.070 * S],
        [0.044 * S, 0.075 * S], [0.044 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const neckTube = markNamedPart(makeMesh('steering_head_tube', neckTubeGeo, matFrame));
    neckTube.position.set(0, L.neckY, L.neckZ);
    neckTube.rotation.x = L.rakeRad;
    chassisPivot.add(neckTube);
    neckTubeGeo.dispose();

    const backboneGeo = makeTaperedTube([
        [0, L.neckY - 0.02 * S, L.neckZ - 0.02 * S],
        [0, 0.78 * S, 0.22 * S],
        [0, 0.56 * S, -0.18 * S],
        [0, 0.48 * S, -0.44 * S]
    ], [0.030 * S, 0.028 * S, 0.026 * S, 0.024 * S], 12, 8);
    chassisPivot.add(makeMesh('frame_backbone', backboneGeo, matFrame));
    backboneGeo.dispose();

    const rearPlateX = L.rearTireW * 0.5 + 0.045 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.frameHalfW;
        makeStrutBetween(`frame_downtube_${tag}`, [sgn * 0.032 * S, L.neckY - 0.07 * S, L.neckZ - 0.03 * S], [rx, L.frameBotY + 0.02 * S, 0.42 * S], 0.022 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`frame_cradle_${tag}`, [rx, L.frameBotY + 0.02 * S, 0.42 * S], [rx, L.frameBotY + 0.02 * S, -0.42 * S], 0.022 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`frame_seat_post_${tag}`, [rx, L.frameBotY + 0.02 * S, -0.34 * S], [sgn * 0.08 * S, 0.54 * S, -0.26 * S], 0.020 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`swingarm_lower_${tag}`, [rx, L.frameBotY + 0.03 * S, -0.40 * S], [sgn * rearPlateX, L.rRearWheel, L.rearAxleZ], 0.020 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`swingarm_upper_${tag}`, [sgn * 0.09 * S, 0.52 * S, -0.36 * S], [sgn * rearPlateX, L.rRearWheel + 0.05 * S, L.rearAxleZ + 0.04 * S], 0.018 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });

        const shockGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.035 * S], [0.032 * S, 0.045 * S],
            [0.026 * S, 0.075 * S], [0.032 * S, 0.105 * S], [0.026 * S, 0.135 * S],
            [0.032 * S, 0.165 * S], [0.026 * S, 0.195 * S], [0.032 * S, 0.225 * S],
            [0.020 * S, 0.240 * S], [0.020 * S, 0.285 * S], [0, 0.285 * S]
        ], 10);
        const shock = makeMesh(`rear_shock_${tag}`, shockGeo, matChrome);
        shock.position.set(sgn * (rearPlateX + 0.015 * S), L.rRearWheel + 0.03 * S, L.rearAxleZ + 0.04 * S);
        shock.rotation.x = 0.58;
        chassisPivot.add(shock);
        shockGeo.dispose();

        const axleBlock = makeMesh(`rear_axle_block_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.075 * S, 0.095 * S, 0.008 * S, 2, 2.4)), matChrome);
        axleBlock.position.set(sgn * rearPlateX, L.rRearWheel, L.rearAxleZ);
        chassisPivot.add(axleBlock);
    }
    makeStrutBetween('frame_crossbrace_front', [-L.frameHalfW, L.frameBotY + 0.03 * S, 0.36 * S], [L.frameHalfW, L.frameBotY + 0.03 * S, 0.36 * S], 0.018 * S, matFrame, { parent: chassisPivot });
    makeStrutBetween('rear_axle_shaft', [-rearPlateX - 0.02 * S, L.rRearWheel, L.rearAxleZ], [rearPlateX + 0.02 * S, L.rRearWheel, L.rearAxleZ], 0.022 * S, matChrome, { parent: chassisPivot });

    // ---- 2. Air-Cooled 45-Degree V-Twin Engine & Asymmetric Shotgun Exhaust ----
    const engineGroup = makeGroup('vtwin_engine_group');
    engineGroup.position.set(0, L.engineY, L.engineZ);
    chassisPivot.add(engineGroup);

    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matEngine));
    engineGroup.add(crankcase);

    const gearbox = makeMesh('engine_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.4)), matEngine);
    gearbox.position.set(0, -0.02 * S, -0.22 * S);
    engineGroup.add(gearbox);

    const primaryCoverGeo = makeRoundedBox(0.055 * S, 0.17 * S, 0.44 * S, 0.024 * S, 2, 2.5);
    const primaryCover = makeMesh('primary_drive_cover', bakeConvexEdgeHighlight(primaryCoverGeo), matChrome);
    primaryCover.position.set(0.135 * S, -0.02 * S, -0.08 * S);
    engineGroup.add(primaryCover);

    const derbyGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.015 * S], [0.060 * S, 0.028 * S], [0, 0.028 * S]], 12);
    derbyGeo.rotateZ(-Math.PI * 0.5);
    const derbyCover = makeMesh('derby_clutch_cover', derbyGeo, matBrass);
    derbyCover.position.set(0.155 * S, -0.02 * S, -0.20 * S);
    engineGroup.add(derbyCover);
    derbyGeo.dispose();

    const beltGuard = makeMesh('rear_belt_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.085 * S, 0.52 * S, 0.010 * S, 2, 2.4)), matChrome);
    beltGuard.position.set(0.145 * S, -0.01 * S, -0.52 * S);
    engineGroup.add(beltGuard);

    for (const [cylTag, tiltRad, zOff] of [['front', 0.39, 0.065 * S], ['rear', -0.39, -0.065 * S]]) {
        const cylGrp = makeGroup(`vtwin_cylinder_${cylTag}`);
        cylGrp.position.set(0, 0.06 * S, zOff);
        cylGrp.rotation.x = tiltRad;
        engineGroup.add(cylGrp);

        const coreCyl = makeMesh(`cyl_core_${cylTag}`, makeRoundedBox(0.13 * S, 0.24 * S, 0.13 * S, 0.025 * S, 2, 2.4), matEngine);
        coreCyl.position.set(0, 0.12 * S, 0);
        cylGrp.add(coreCyl);

        for (let f = 0; f < 5; f++) {
            const finW = (0.185 + (f >= 3 ? 0.022 : 0)) * S;
            const fin = makeMesh(`cyl_fin_${cylTag}_${f}`, makeRoundedBox(finW, 0.016 * S, finW, 0.005 * S, 1, 2.6), matEngine);
            fin.position.set(0, (0.045 + f * 0.038) * S, 0);
            cylGrp.add(fin);
        }

        const rocker = makeMesh(`cyl_rocker_${cylTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.062 * S, 0.165 * S, 0.022 * S, 2, 2.3)), matChrome);
        rocker.position.set(0, 0.248 * S, 0);
        cylGrp.add(rocker);

        for (const pOff of [-0.026 * S, 0.026 * S]) {
            makeStrutBetween(`pushrod_${cylTag}_${pOff > 0 ? 'a' : 'b'}`, [-0.088 * S, 0.01 * S, pOff], [-0.088 * S, 0.23 * S, pOff], 0.009 * S, matChrome, { parent: cylGrp, embed: 0.012 * S });
        }
    }

    const airCleanerGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.082 * S, 0.022 * S], [0.082 * S, 0.056 * S],
        [0.064 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    airCleanerGeo.rotateZ(Math.PI * 0.5);
    const airCleaner = makeMesh('chrome_air_cleaner', airCleanerGeo, matChrome);
    airCleaner.position.set(-0.11 * S, 0.22 * S, 0.0);
    engineGroup.add(airCleaner);
    airCleanerGeo.dispose();

    const airBolt = makeMesh('air_cleaner_cap', makeRoundedBox(0.02 * S, 0.055 * S, 0.055 * S, 0.008 * S, 1, 2.5), matBrass);
    airBolt.position.set(-0.178 * S, 0.22 * S, 0);
    engineGroup.add(airBolt);

    const pipeUpperPts = [
        [-0.08 * S, L.engineY + 0.23 * S, L.engineZ + 0.15 * S],
        [-0.21 * S, L.engineY + 0.16 * S, L.engineZ + 0.18 * S],
        [-0.22 * S, L.engineY - 0.02 * S, -0.18 * S],
        [-0.23 * S, L.engineY - 0.01 * S, -0.68 * S],
        [-0.23 * S, L.engineY + 0.02 * S, -1.06 * S]
    ];
    const pipeLowerPts = [
        [-0.08 * S, L.engineY + 0.22 * S, L.engineZ - 0.14 * S],
        [-0.20 * S, L.engineY + 0.05 * S, L.engineZ - 0.18 * S],
        [-0.22 * S, L.engineY - 0.09 * S, -0.36 * S],
        [-0.23 * S, L.engineY - 0.09 * S, -0.78 * S],
        [-0.23 * S, L.engineY - 0.07 * S, -1.16 * S]
    ];
    const exhaustUpperGeo = makeTaperedTube(pipeUpperPts, [0.024 * S, 0.026 * S, 0.028 * S, 0.032 * S, 0.034 * S], 16, 10);
    const exhaustLowerGeo = makeTaperedTube(pipeLowerPts, [0.024 * S, 0.026 * S, 0.028 * S, 0.032 * S, 0.034 * S], 16, 10);
    chassisPivot.add(
        markNamedPart(makeMesh('exhaust_pipe_upper', exhaustUpperGeo, matChrome)),
        markNamedPart(makeMesh('exhaust_pipe_lower', exhaustLowerGeo, matChrome))
    );
    exhaustUpperGeo.dispose();
    exhaustLowerGeo.dispose();

    const tipCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.02 * S], [0, 0.02 * S]], 10);
    tipCapGeo.rotateX(Math.PI * 0.5);
    const tipBoreUpper = makeMesh('exhaust_bore_upper', tipCapGeo, matFrame);
    tipBoreUpper.position.set(-0.23 * S, L.engineY + 0.02 * S, -1.065 * S);
    const tipBoreLower = makeMesh('exhaust_bore_lower', tipCapGeo, matFrame);
    tipBoreLower.position.set(-0.23 * S, L.engineY - 0.07 * S, -1.165 * S);
    chassisPivot.add(tipBoreUpper, tipBoreLower);
    tipCapGeo.dispose();

    // ---- 3. Teardrop Fuel Tank, Console, Speedometer & Decals ----
    const tankPath = [
        [0, 0.68 * S, L.tankRearZ],
        [0, 0.77 * S, 0.05 * S],
        [0, 0.86 * S, 0.26 * S],
        [0, 0.90 * S, 0.42 * S],
        [0, 0.89 * S, L.tankFrontZ]
    ];
    const tankStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.055 * S, scaleY: 0.048 * S },
        { t: 0.25, profile: 'circle', scaleX: 0.135 * S, scaleY: 0.095 * S },
        { t: 0.58, profile: 'circle', scaleX: 0.185 * S, scaleY: 0.125 * S },
        { t: 0.86, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.105 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.035 * S }
    ];
    const tankGeo = makeLoftSurface(tankPath, tankStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuelTank = markNamedPart(makeMesh('teardrop_fuel_tank', tankGeo, matPaint));
    chassisPivot.add(fuelTank);
    tankGeo.dispose();

    const tankConsole = makeMesh('tank_chrome_console', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.032 * S, 0.36 * S, 0.012 * S, 2, 2.4)), matChrome);
    tankConsole.position.set(0, 0.945 * S, 0.20 * S);
    tankConsole.rotation.x = -0.34;
    chassisPivot.add(tankConsole);

    const speedoBezelGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.018 * S], [0.040 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const speedoBezel = makeMesh('tank_speedo_bezel', speedoBezelGeo, matChrome);
    speedoBezel.position.set(0, 0.978 * S, 0.28 * S);
    speedoBezel.rotation.x = -0.34;
    chassisPivot.add(speedoBezel);
    speedoBezelGeo.dispose();

    mountSurfaceDecal('tank_speedo_dial', speedoBezel, matSpeedoDecal, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S
    });

    const gasCapGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]], 12);
    const gasCap = makeMesh('fuel_gas_cap', gasCapGeo, matBrass);
    gasCap.position.set(0, 0.918 * S, 0.11 * S);
    gasCap.rotation.x = -0.34;
    chassisPivot.add(gasCap);
    gasCapGeo.dispose();

    mountSurfaceDecal('tank_emblem_l', fuelTank, matTankDecal, [0.24 * S, 0.11 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0.03 * S, 0.01 * S]
    });
    mountSurfaceDecal('tank_emblem_r', fuelTank, matTankDecal, [0.24 * S, 0.11 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [-0.03 * S, 0.01 * S]
    });

    // ---- 4. Low-Slung Quilted Saddle, Rear Fender, Taillight & Optional Sissy Bar ----
    const seatBase = markNamedPart(makeMesh('chopper_saddle_main', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.095 * S, 0.42 * S, 0.038 * S, 2, 2.3)), matLeather));
    seatBase.position.set(0, L.seatTopY - 0.045 * S, L.seatZ);
    seatBase.rotation.x = -0.14;
    chassisPivot.add(seatBase);

    const seatBolster = makeMesh('chopper_saddle_bolster', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.16 * S, 0.034 * S, 2, 2.3)), matLeather);
    seatBolster.position.set(0, L.seatTopY + 0.035 * S, L.seatZ - 0.19 * S);
    seatBolster.rotation.x = 0.42;
    chassisPivot.add(seatBolster);

    const rearFenderR = L.rRearWheel + 0.048 * S;
    const rearFenderPts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = -0.38 + (i / 8) * 1.98;
        rearFenderPts.push([0, L.rRearWheel + Math.sin(ang) * rearFenderR, L.rearAxleZ - Math.cos(ang) * rearFenderR]);
    }
    const fenderHalfW = L.rearTireW * 0.54;
    const rearFenderProfile = [
        [-fenderHalfW, -0.025 * S], [-fenderHalfW * 0.65, 0.014 * S], [0, 0.026 * S],
        [fenderHalfW * 0.65, 0.014 * S], [fenderHalfW, -0.025 * S],
        [fenderHalfW * 0.85, -0.032 * S], [0, 0.006 * S], [-fenderHalfW * 0.85, -0.032 * S]
    ];
    const rearFenderGeo = makeLoftSurface(rearFenderPts, [
        { t: 0, profile: rearFenderProfile, scale: 0.94 },
        { t: 0.5, profile: rearFenderProfile, scale: 1.0 },
        { t: 1, profile: rearFenderProfile, scale: 0.96 }
    ], { tubularSeg: 14, normalHint: [1, 0, 0], smoothCapNormals: true });
    chassisPivot.add(markNamedPart(makeMesh('rear_bobtail_fender', rearFenderGeo, matPaint)));
    rearFenderGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_fender_strut_${tag}`, [sgn * (fenderHalfW + 0.012 * S), L.rRearWheel + 0.24 * S, L.rearAxleZ + 0.16 * S], [sgn * (fenderHalfW + 0.012 * S), L.rRearWheel + 0.34 * S, L.rearAxleZ - 0.16 * S], 0.014 * S, matChrome, { parent: chassisPivot });
    }

    const tailHousing = makeMesh('rear_taillight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.082 * S, 0.022 * S, 2, 2.3)), matChrome);
    tailHousing.position.set(0, L.rRearWheel + 0.24 * S, L.rearAxleZ - rearFenderR + 0.05 * S);
    tailHousing.rotation.x = -0.52;
    const tailLens = makeMesh('rear_taillight_lens', makeRoundedBox(0.062 * S, 0.068 * S, 0.028 * S, 0.012 * S, 1, 2.5), matTailLight, false);
    tailLens.position.set(0, L.rRearWheel + 0.23 * S, L.rearAxleZ - rearFenderR + 0.015 * S);
    tailLens.rotation.x = -0.52;
    chassisPivot.add(tailHousing, tailLens);

    // Asymmetric left-side license plate mount
    makeStrutBetween('license_plate_bracket', [rearPlateX, L.rRearWheel + 0.02 * S, L.rearAxleZ], [rearPlateX + 0.09 * S, L.rRearWheel + 0.06 * S, L.rearAxleZ - 0.05 * S], 0.012 * S, matChrome, { parent: chassisPivot });
    const plateBacking = makeMesh('license_plate_backing', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.105 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matFrame);
    plateBacking.position.set(rearPlateX + 0.10 * S, L.rRearWheel + 0.07 * S, L.rearAxleZ - 0.06 * S);
    chassisPivot.add(plateBacking);
    mountSurfaceDecal('license_plate_graphic', plateBacking, matPlateDecal, [0.166 * S, 0.092 * S], {
        face: '-z', surfaceOffset: 0.0045 * S
    });

    if (hasSissyBar) {
        const sissyPts = [
            [fenderHalfW + 0.014 * S, L.rRearWheel + 0.26 * S, L.rearAxleZ + 0.05 * S],
            [fenderHalfW * 0.82, 0.96 * S, L.rearAxleZ - 0.04 * S],
            [0.055 * S, 1.32 * S, L.rearAxleZ - 0.14 * S],
            [0, 1.44 * S, L.rearAxleZ - 0.17 * S],
            [-0.055 * S, 1.32 * S, L.rearAxleZ - 0.14 * S],
            [-fenderHalfW * 0.82, 0.96 * S, L.rearAxleZ - 0.04 * S],
            [-(fenderHalfW + 0.014 * S), L.rRearWheel + 0.26 * S, L.rearAxleZ + 0.05 * S]
        ];
        const sissyGeo = makeTaperedTube(sissyPts, 0.013 * S, 20, 8);
        chassisPivot.add(markNamedPart(makeMesh('chrome_sissy_bar', sissyGeo, matChrome)));
        sissyGeo.dispose();

        const backrestPad = makeMesh('sissy_backrest_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.22 * S, 0.068 * S, 0.022 * S, 2, 2.3)), matLeather);
        backrestPad.position.set(0, 1.04 * S, L.rearAxleZ - 0.04 * S);
        backrestPad.rotation.x = -0.26;
        chassisPivot.add(backrestPad);

        // Asymmetric left-side leather saddlebag
        const saddleBag = markNamedPart(makeMesh('leather_saddlebag_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.30 * S, 0.032 * S, 2, 2.3)), matLeather));
        saddleBag.position.set(rearPlateX + 0.08 * S, L.rRearWheel + 0.17 * S, L.rearAxleZ + 0.16 * S);
        chassisPivot.add(saddleBag);

        for (const zStrap of [-0.075 * S, 0.075 * S]) {
            const buckle = makeMesh(`saddlebag_buckle_${zStrap > 0 ? 'f' : 'r'}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.032 * S, 0.005 * S, 1, 2.5), matBrass);
            buckle.position.set(rearPlateX + 0.152 * S, L.rRearWheel + 0.16 * S, L.rearAxleZ + 0.16 * S + zStrap);
            chassisPivot.add(buckle);
        }
    }

    // ---- 5. Forward Foot Controls & Articulated Kickstand ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`footpeg_mount_${tag}`, [sgn * L.frameHalfW, L.frameBotY + 0.03 * S, 0.36 * S], [sgn * 0.29 * S, L.frameBotY + 0.04 * S, 0.38 * S], 0.014 * S, matChrome, { parent: chassisPivot });
        const pegGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.105 * S], [0.016 * S, 0.115 * S], [0, 0.115 * S]], 10);
        pegGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const peg = makeMesh(`highway_footpeg_${tag}`, pegGeo, matRubber);
        peg.position.set(sgn * 0.21 * S, L.frameBotY + 0.04 * S, 0.38 * S);
        chassisPivot.add(peg);
        pegGeo.dispose();
    }

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.frameHalfW + 0.02 * S, L.frameBotY + 0.02 * S, -0.06 * S], {
        role: 'kickstand', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [0, 82], z: [0, 35] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', {
        rot: [kickstandDown ? 0.16 : 1.38, 0, kickstandDown ? 0.34 : 0.06]
    });
    makeStrutBetween('kickstand_leg', [0, 0.01 * S, 0], [0, -L.kickLen, 0], 0.012 * S, matChrome, { parent: kickstandOffset, embed: 0.01 * S });
    const kickPad = makeMesh('kickstand_footpad', makeRoundedBox(0.055 * S, 0.014 * S, 0.075 * S, 0.004 * S, 1, 2.4), matChrome);
    kickPad.position.set(0, -L.kickLen, 0);
    kickstandOffset.add(kickPad);

    // ---- 6. Rear Wheel Assembly ----
    const rearWheelPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rRearWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', rearWheelPivot, {
        scale: S, wheelR: L.rRearWheel, tireW: L.rearTireW, side: 'r', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 7. Raked Front Fork, Ape-Hanger Handlebars, Headlight & Front Wheel (steer_f_pivot) ----
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.neckY, L.neckZ], {
        role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const localFrontAxleY = L.rFrontWheel - L.neckY;
    const localFrontAxleZ = L.frontAxleZ - L.neckZ;
    const sinR = Math.sin(L.rakeRad);
    const cosR = Math.cos(L.rakeRad);

    for (const [treeTag, distAlong] of [['upper', 0.095 * S], ['lower', -0.095 * S]]) {
        const tree = makeMesh(`triple_tree_${treeTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.forkSpacingX * 2.45, 0.036 * S, 0.105 * S, 0.010 * S, 2, 2.4)), matChrome);
        tree.position.set(0, distAlong * cosR, -distAlong * sinR + 0.025 * S);
        tree.rotation.x = L.rakeRad;
        steerPivot.add(tree);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.forkSpacingX;
        const topPt = [fx, 0.11 * S * cosR, -0.11 * S * sinR + 0.03 * S];
        const midPt = [
            fx,
            topPt[1] + (localFrontAxleY - topPt[1]) * 0.56,
            topPt[2] + (localFrontAxleZ - topPt[2]) * 0.56
        ];
        const botPt = [fx, localFrontAxleY, localFrontAxleZ];

        makeStrutBetween(`fork_tube_upper_${tag}`, topPt, midPt, 0.022 * S, matChrome, { parent: steerPivot, embed: 0.025 * S });
        makeStrutBetween(`fork_slider_lower_${tag}`, midPt, botPt, 0.030 * S, matEngine, { parent: steerPivot, embed: 0.025 * S });
    }
    makeStrutBetween('front_axle_shaft', [-L.forkSpacingX - 0.02 * S, localFrontAxleY, localFrontAxleZ], [L.forkSpacingX + 0.02 * S, localFrontAxleY, localFrontAxleZ], 0.020 * S, matChrome, { parent: steerPivot });

    // Front Fender hugging front wheel
    const frontFenderR = L.rFrontWheel + 0.038 * S;
    const frontFenderPts = [];
    for (let i = 0; i <= 7; i++) {
        const ang = 0.52 + (i / 7) * 1.42;
        frontFenderPts.push([0, localFrontAxleY + Math.sin(ang) * frontFenderR, localFrontAxleZ + Math.cos(ang) * frontFenderR]);
    }
    const fHalfW = L.frontTireW * 0.58;
    const frontFenderProfile = [
        [-fHalfW, -0.018 * S], [-fHalfW * 0.6, 0.010 * S], [0, 0.018 * S],
        [fHalfW * 0.6, 0.010 * S], [fHalfW, -0.018 * S],
        [fHalfW * 0.82, -0.024 * S], [0, 0.004 * S], [-fHalfW * 0.82, -0.024 * S]
    ];
    const frontFenderGeo = makeLoftSurface(frontFenderPts, [
        { t: 0, profile: frontFenderProfile, scale: 0.92 },
        { t: 0.5, profile: frontFenderProfile, scale: 1.0 },
        { t: 1, profile: frontFenderProfile, scale: 0.92 }
    ], { tubularSeg: 12, normalHint: [1, 0, 0], smoothCapNormals: true });
    steerPivot.add(markNamedPart(makeMesh('front_chopper_fender', frontFenderGeo, matPaint)));
    frontFenderGeo.dispose();

    // Ape-Hanger Handlebars, Grips, Mirrors & Turn Signals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`handlebar_riser_${tag}`, [sgn * 0.055 * S, 0.10 * S, -0.02 * S], [sgn * 0.055 * S, 0.19 * S, -0.05 * S], 0.016 * S, matChrome, { parent: steerPivot });
        const barPts = [
            [sgn * 0.055 * S, 0.19 * S, -0.05 * S],
            [sgn * 0.17 * S, 0.21 * S, -0.06 * S],
            [sgn * 0.24 * S, 0.44 * S, -0.10 * S],
            [sgn * 0.36 * S, 0.46 * S, -0.15 * S],
            [sgn * 0.46 * S, 0.44 * S, -0.19 * S]
        ];
        const barGeo = makeTaperedTube(barPts, 0.014 * S, 14, 8);
        steerPivot.add(markNamedPart(makeMesh(`ape_hanger_bar_${tag}`, barGeo, matChrome)));
        barGeo.dispose();

        const grip = makeMesh(`handlebar_grip_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.040 * S, 0.040 * S, 0.014 * S, 2, 2.5)), matRubber);
        grip.position.set(sgn * 0.425 * S, 0.445 * S, -0.175 * S);
        grip.rotation.y = sgn * 0.34;
        steerPivot.add(grip);

        const lever = makeMesh(`hand_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4), matChrome);
        lever.position.set(sgn * 0.40 * S, 0.435 * S, -0.125 * S);
        lever.rotation.y = sgn * 0.22;
        steerPivot.add(lever);

        makeStrutBetween(`mirror_stem_${tag}`, [sgn * 0.34 * S, 0.46 * S, -0.14 * S], [sgn * 0.39 * S, 0.56 * S, -0.11 * S], 0.007 * S, matChrome, { parent: steerPivot });
        const mirrorHousing = makeMesh(`mirror_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.026 * S, 0.014 * S, 2, 2.4)), matChrome);
        mirrorHousing.position.set(sgn * 0.41 * S, 0.57 * S, -0.11 * S);
        mirrorHousing.rotation.y = sgn * 0.22;
        const mirrorGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.080 * S, 0.054 * S, 0.008 * S, 0.008 * S, 1, 2.6), matGlass, false);
        mirrorGlass.position.set(sgn * 0.41 * S, 0.57 * S, -0.122 * S);
        mirrorGlass.rotation.y = sgn * 0.22;
        steerPivot.add(mirrorHousing, mirrorGlass);

        const signal = makeMesh(`front_turn_signal_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.012 * S, 1, 2.5), matAmberLight, false);
        signal.position.set(sgn * (L.forkSpacingX + 0.042 * S), -0.02 * S, 0.08 * S);
        steerPivot.add(signal);
    }

    // Bullet Chrome Headlight + Leather Fork Tool Roll
    const headlightBodyGeo = makeLatheProfile([
        [0, -0.12 * S], [0.032 * S, -0.11 * S], [0.074 * S, -0.055 * S],
        [0.092 * S, 0.015 * S], [0.095 * S, 0.068 * S], [0.082 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);
    headlightBodyGeo.rotateX(Math.PI * 0.5);
    const headlightBody = markNamedPart(makeMesh('bullet_headlight_housing', headlightBodyGeo, matChrome));
    headlightBody.position.set(0, 0.04 * S, 0.14 * S);
    steerPivot.add(headlightBody);
    headlightBodyGeo.dispose();

    const headlightLensGeo = makeLatheProfile([[0, 0], [0.078 * S, 0], [0.072 * S, 0.018 * S], [0, 0.024 * S]], 14);
    headlightLensGeo.rotateX(Math.PI * 0.5);
    const headlightLens = makeMesh('bullet_headlight_lens', headlightLensGeo, matHeadlight, false);
    headlightLens.position.set(0, 0.04 * S, 0.205 * S);
    steerPivot.add(headlightLens);
    headlightLensGeo.dispose();

    const forkBagGeo = makeLatheProfile([
        [0, -0.115 * S], [0.042 * S, -0.115 * S], [0.048 * S, -0.095 * S],
        [0.048 * S, 0.095 * S], [0.042 * S, 0.115 * S], [0, 0.115 * S]
    ], 12);
    forkBagGeo.rotateZ(Math.PI * 0.5);
    const forkBag = makeMesh('fork_leather_tool_roll', forkBagGeo, matLeather);
    forkBag.position.set(0, -0.08 * S, 0.15 * S);
    steerPivot.add(forkBag);
    forkBagGeo.dispose();

    const frontWheelPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerPivot, [0, localFrontAxleY, localFrontAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', frontWheelPivot, {
        scale: S, wheelR: L.rFrontWheel, tireW: L.frontTireW, side: 'l', spokeCount: 7
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 8. Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('exhaust_fx_1', chassisPivot, [-0.23 * S, L.engineY + 0.02 * S, -1.07 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('exhaust_fx_2', chassisPivot, [-0.23 * S, L.engineY - 0.07 * S, -1.17 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_chopper_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerPivot, { name: 'col_chopper_fork', type: 'box', parentNode: steerPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(((L.rFrontWheel + L.rRearWheel) * 0.5).toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}