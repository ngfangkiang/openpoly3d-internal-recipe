// Asset: armored_train_locomotive | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Armored Rail Locomotive with sloped glacis hull, 6 flanged rail wheels, articulated cab & optional elevated roof turret
// Rig: wheeled_vehicle (chassis_pivot -> 6x wheel_*_pivot, turret_pivot -> barrel_pitch_pivot -> recoil_pivot)

export const meta = {
    id: 'armored_train_locomotive',
    name: 'Armored Train Locomotive',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'combat_turret', 'rail_locomotive'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'armored', 'military', 'rail', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_slate', options: ['ironclad_slate', 'desert_sandstorm', 'imperial_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.6, max: 8.8, step: 0.55 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        hasCowcatcher: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironclad Assault',
            values: { colorway: 'ironclad_slate', accentColor: '', bodyLength: 7.6, hasRoofTurret: true, hasCowcatcher: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Scout',
            values: { colorway: 'desert_sandstorm', accentColor: '', bodyLength: 6.6, hasRoofTurret: false, hasCowcatcher: true, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Dreadnought Heavy',
            values: { colorway: 'ironclad_slate', accentColor: '#FF9E2C', bodyLength: 8.8, hasRoofTurret: true, hasCowcatcher: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Crimson Night Patrol',
            values: { colorway: 'imperial_crimson', accentColor: '#00E5FF', bodyLength: 7.6, hasRoofTurret: true, hasCowcatcher: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Command Escort',
            values: { colorway: 'desert_sandstorm', accentColor: '#FF9E2C', bodyLength: 8.15, hasRoofTurret: false, hasCowcatcher: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'armored_flatcar_artillery',
        'heavy_rail_turret_wagon',
        'military_railway_track_straight',
        'armored_troop_carrier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        buildElevatedTurret, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_slate', 'desert_sandstorm', 'imperial_crimson'], 'ironclad_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 6.6, 8.8, 7.6);
    const hasRoofTurret = options.hasRoofTurret !== undefined ? Boolean(options.hasRoofTurret) : true;
    const hasCowcatcher = options.hasCowcatcher !== undefined ? Boolean(options.hasCowcatcher) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasRoofTurret, hasCowcatcher, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironclad_slate: {
            armor: '#4A545E', armorDark: '#2D343C', trim: '#232830',
            steel: '#9AA6B2', brass: '#D4A24C', stripe: '#D99B26', light: '#FFE4A8'
        },
        desert_sandstorm: {
            armor: '#B69A72', armorDark: '#6B5842', trim: '#2D2824',
            steel: '#949CA4', brass: '#C9963B', stripe: '#C94A38', light: '#FFBE6B'
        },
        imperial_crimson: {
            armor: '#7D2E36', armorDark: '#2F262A', trim: '#1E2026',
            steel: '#AEB8C4', brass: '#DFAF52', stripe: '#E8C568', light: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_slate;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = bodyLength * S;
    const halfL = len * 0.5;
    const rWheel = 0.44 * S;
    const wheelW = 0.22 * S;
    const deckY = rWheel * 2 + 0.14 * S;
    const hullH = 1.48 * S;
    const cabW = 2.42 * S;
    const cabLen = Math.max(2.15 * S, len * 0.30);
    const cabRearZ = -halfL + 0.26 * S;
    const cabFrontZ = cabRearZ + cabLen;
    const cabCenterZ = (cabRearZ + cabFrontZ) * 0.5;
    const cabRoofY = deckY + 1.96 * S;
    const hullRearZ = cabFrontZ - 0.10 * S;
    const hullFrontZ = halfL - 0.32 * S;
    const hullLen = hullFrontZ - hullRearZ;
    const hullCenterZ = (hullRearZ + hullFrontZ) * 0.5;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        width: 2.46 * S,
        halfW: 1.23 * S,
        rWheel,
        wheelW,
        trackHalfW: 0.86 * S,
        frontAxleZ: halfL * 0.56,
        midAxleZ: 0.08 * S,
        rearAxleZ: -halfL * 0.56,
        underframeBotY: rWheel * 2 + 0.04 * S,
        deckY,
        hullH,
        hullTopY: deckY + hullH,
        hullRearZ,
        hullFrontZ,
        hullLen,
        hullCenterZ,
        cabW,
        cabHalfW: cabW * 0.5,
        cabLen,
        cabRearZ,
        cabFrontZ,
        cabCenterZ,
        cabRoofY,
        rStack: 0.28 * S,
        rDome: 0.36 * S,
        rBuffer: 0.16 * S,
        rDrum: 0.16 * S,
        rBarrel: 0.062 * S,
        hasRoofTurret,
        hasCowcatcher
    });

    const matArmor = makeMat('mat_loco_armor', 'primary_surface', {
        color: pal.armor,
        roughness: clamp(roleProfile?.roughnessLadder?.armorOrPaint, 0.36, 0.54, 0.44),
        metalness: 0.34, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matArmorDark = makeMat('mat_loco_armor_dark', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.64, metalness: 0.28, hdrMetalness: 0.52, microKind: 'metal'
    });
    const matTrim = makeMat('mat_loco_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.18, microKind: 'metal'
    });
    const matSteel = makeMat('mat_loco_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWheelSteel = makeMat('mat_loco_wheel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matWheelHub = makeMat('mat_loco_wheel_hub', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.54, metalness: 0.34, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_loco_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_loco_rubber', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_loco_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_loco_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_loco_taillight', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabGlow = makeMat('mat_loco_cab_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.24, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('decal_loco_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, 26, w - 32, 18);
        ctx.fillRect(16, h - 44, w - 32, 14);
        ctx.fillStyle = '#1B2026';
        ctx.fillRect(28, 56, 118, h - 112);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(28, 56, 118, h - 112);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', 87, h * 0.52, 98);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('IRONCLAD', 166, h * 0.42, 320);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ARMORED DIV // RAIL-07', 166, h * 0.68, 320);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12, transparent: true });

    const roofDecalMat = makeCanvasDecal('decal_loco_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('R-07', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.10, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_slate;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_loco_armor) matByName.mat_loco_armor.color.set(p.armor);
        if (matByName.mat_loco_armor_dark) matByName.mat_loco_armor_dark.color.set(p.armorDark);
        if (matByName.mat_loco_trim) matByName.mat_loco_trim.color.set(p.trim);
        if (matByName.mat_loco_steel) matByName.mat_loco_steel.color.set(p.steel);
        if (matByName.mat_loco_wheel_steel) matByName.mat_loco_wheel_steel.color.set(p.steel);
        if (matByName.mat_loco_wheel_hub) matByName.mat_loco_wheel_hub.color.set(p.armorDark);
        if (matByName.mat_loco_brass) matByName.mat_loco_brass.color.set(p.brass);
        if (matByName.mat_loco_light) {
            matByName.mat_loco_light.color.set(lx);
            setDayEmissive(matByName.mat_loco_light, lx, 0.28);
            setNightEmissive(matByName.mat_loco_light, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-3, 3], z: [-3, 3] }
    }));

    // 1. Heavy Underframe Spine, Side Girders & Running Boards
    const underframeMesh = markNamedPart(makeMesh(
        'loco_underframe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.24 * S, L.length, 0.028 * S, 2, 2.4)),
        matTrim
    ));
    underframeMesh.position.set(0, L.deckY - 0.10 * S, 0);
    chassisPivot.add(underframeMesh);

    const centralKeel = makeMesh(
        'underframe_central_keel',
        makeRoundedBox(1.16 * S, 0.34 * S, L.length * 0.90, 0.024 * S, 2, 2.4),
        matTrim
    );
    centralKeel.position.set(0, L.rWheel + 0.24 * S, 0);
    chassisPivot.add(centralKeel);

    const runningBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, L.length * 0.96, 0.014 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const board = makeMesh(`running_board_${tag}`, runningBoardGeo, matArmorDark);
        board.position.set(sgn * (L.halfW - 0.02 * S), L.deckY + 0.02 * S, 0);
        chassisPivot.add(board);
    }
    runningBoardGeo.dispose();

    // Armored skirt aprons strictly between wheel axles (zero wheel-arch clipping)
    const skirtIntervals = [
        [L.frontAxleZ + L.rWheel + 0.10 * S, L.halfL - 0.10 * S, 'front'],
        [L.midAxleZ + L.rWheel + 0.10 * S, L.frontAxleZ - L.rWheel - 0.10 * S, 'midf'],
        [L.rearAxleZ + L.rWheel + 0.10 * S, L.midAxleZ - L.rWheel - 0.10 * S, 'midr'],
        [-L.halfL + 0.10 * S, L.rearAxleZ - L.rWheel - 0.10 * S, 'rear']
    ];
    for (const [zA, zB, segTag] of skirtIntervals) {
        const segLen = zB - zA;
        if (segLen < 0.22 * S) continue;
        const zMid = (zA + zB) * 0.5;
        const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.42 * S, segLen, 0.018 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const apron = makeMesh(`armor_skirt_${segTag}_${sgn > 0 ? 'l' : 'r'}`, apronGeo, matArmorDark);
            apron.position.set(sgn * (L.halfW - 0.07 * S), L.deckY - 0.24 * S, zMid);
            chassisPivot.add(apron);
        }
        apronGeo.dispose();
    }

    // 2. Sloped Armored Boiler / Engine Hull (Lofted Hexagonal Armor Profile)
    const hullProfile = [
        [-1.08 * S, 0],
        [-1.12 * S, 0.46 * S],
        [-0.96 * S, 1.18 * S],
        [-0.64 * S, L.hullH],
        [0.64 * S, L.hullH],
        [0.96 * S, 1.18 * S],
        [1.12 * S, 0.46 * S],
        [1.08 * S, 0]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, L.deckY, L.hullRearZ], [0, L.deckY, L.hullRearZ + L.hullLen * 0.78], [0, L.deckY, L.hullFrontZ]],
        [
            { t: 0.0, profile: hullProfile, scaleX: 1.0, scaleY: 1.0 },
            { t: 0.78, profile: hullProfile, scaleX: 1.0, scaleY: 1.0 },
            { t: 1.0, profile: hullProfile, scaleX: 0.84, scaleY: 0.76 }
        ],
        { tubularSeg: lodSeg(14, 8), radialSeg: 8, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    const hullMesh = markNamedPart(makeMesh('armored_boiler_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Upper Armored Boiler Spine Plate (Host for roof stencil decal)
    const hoodTopPlate = makeMesh(
        'hull_top_armor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.10 * S, L.hullLen * 0.72, 0.018 * S, 2, 2.4)),
        matArmorDark
    );
    hoodTopPlate.position.set(0, L.hullTopY + 0.03 * S, L.hullRearZ + L.hullLen * 0.38);
    chassisPivot.add(hoodTopPlate);

    // Side Armor Plates + Lateral Radiator Louvers + 512px Livery Decals
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.62 * S, L.hullLen * 0.62, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePlate = makeMesh(`hull_side_plate_${tag}`, sidePlateGeo, matArmor);
        sidePlate.position.set(sgn * 1.11 * S, L.deckY + 0.44 * S, L.hullRearZ + L.hullLen * 0.36);
        chassisPivot.add(sidePlate);

        mountSurfaceDecal(`decal_side_${tag}`, sidePlate, sideDecalMat, [L.hullLen * 0.44, 0.44 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });

        const louver = makeMesh(
            `side_radiator_louver_${tag}`,
            makeRecessedPanel(0.08 * S, 0.46 * S, 1.12 * S, 0.036 * S, 0.045 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        louver.position.set(sgn * 1.01 * S, L.deckY + 1.02 * S, L.hullRearZ + L.hullLen * 0.38);
        chassisPivot.add(louver);

        for (let i = 0; i < 4; i++) {
            const ribZ = L.hullRearZ + L.hullLen * (0.20 + i * 0.14);
            const rib = makeMesh(
                `armor_band_rib_${tag}_${i}`,
                makeRoundedBox(0.06 * S, 0.56 * S, 0.09 * S, 0.012 * S, 1, 2.4),
                matArmorDark
            );
            rib.position.set(sgn * 1.14 * S, L.deckY + 0.44 * S, ribZ);
            chassisPivot.add(rib);
        }
    }
    sidePlateGeo.dispose();

    // 3. Armored Smokestack, Steam Dome & Asymmetric Hero Accents
    const stackProfile = [
        [0, 0],
        [L.rStack * 1.24, 0],
        [L.rStack * 1.24, 0.12 * S],
        [L.rStack * 0.94, 0.18 * S],
        [L.rStack * 0.86, 0.46 * S],
        [L.rStack * 1.14, 0.56 * S],
        [L.rStack * 1.14, 0.64 * S],
        [L.rStack * 0.72, 0.64 * S],
        [L.rStack * 0.66, 0.44 * S],
        [0, 0.44 * S]
    ];
    const stackMesh = markNamedPart(makeMesh('armored_smokestack', makeLatheProfile(stackProfile, lodSeg(14, 10)), matTrim));
    stackMesh.position.set(0, L.hullTopY + 0.02 * S, L.hullFrontZ - 0.96 * S);
    chassisPivot.add(stackMesh);

    const stackRing = makeMesh('smokestack_brass_collar', makeLatheProfile([
        [0, 0], [L.rStack * 1.18, 0], [L.rStack * 1.18, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(14, 10)), matBrass);
    stackRing.position.set(0, L.hullTopY + 0.54 * S, L.hullFrontZ - 0.96 * S);
    chassisPivot.add(stackRing);

    const domeProfile = [
        [0, 0],
        [L.rDome * 1.16, 0],
        [L.rDome * 1.16, 0.09 * S],
        [L.rDome, 0.14 * S],
        [L.rDome * 0.92, 0.34 * S],
        [L.rDome * 0.62, 0.46 * S],
        [0, 0.50 * S]
    ];
    const domeMesh = markNamedPart(makeMesh('armored_steam_dome', makeLatheProfile(domeProfile, lodSeg(14, 10)), matArmorDark));
    domeMesh.position.set(0, L.hullTopY + 0.03 * S, L.hullRearZ + L.hullLen * 0.24);
    chassisPivot.add(domeMesh);

    // Mount top tactical stencil decal strictly between steam dome and smokestack
    mountSurfaceDecal('decal_hood_top', hoodTopPlate, roofDecalMat, [0.84 * S, 0.44 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.06 * S]
    });

    // Hero Asymmetry 1: Left-side external armored exhaust conduit + brass whistle
    const exhaustPipeGeo = makeTaperedTube(
        [
            [0.72 * S, L.hullTopY - 0.08 * S, L.hullRearZ + 0.24 * S],
            [0.98 * S, L.hullTopY - 0.12 * S, L.hullCenterZ],
            [0.86 * S, L.hullTopY + 0.04 * S, L.hullFrontZ - 1.18 * S],
            [0.24 * S, L.hullTopY + 0.18 * S, L.hullFrontZ - 0.96 * S]
        ],
        [0.085 * S, 0.085 * S, 0.075 * S, 0.068 * S],
        lodSeg(14, 8), 8
    );
    chassisPivot.add(makeMesh('asym_left_exhaust_pipe', exhaustPipeGeo, matSteel));
    exhaustPipeGeo.dispose();

    const whistleMesh = makeMesh('asym_brass_whistle', makeLatheProfile([
        [0, 0], [0.07 * S, 0], [0.06 * S, 0.26 * S], [0.08 * S, 0.30 * S], [0, 0.32 * S]
    ], 10), matBrass);
    whistleMesh.position.set(0.46 * S, L.hullTopY + 0.04 * S, L.hullRearZ + 0.34 * S);
    chassisPivot.add(whistleMesh);

    // Hero Asymmetry 2: Right-side armored stowage crate & comms whip antenna
    const stowCrate = makeMesh(
        'asym_right_stowage_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.82 * S, 0.018 * S, 2, 2.4)),
        matArmorDark
    );
    stowCrate.position.set(-L.halfW + 0.04 * S, L.deckY + 0.22 * S, L.hullRearZ + 0.62 * S);
    chassisPivot.add(stowCrate);

    const whipAntGeo = makeTaperedTube(
        [
            [-L.cabHalfW + 0.14 * S, L.cabRoofY - 0.06 * S, L.cabRearZ + 0.28 * S],
            [-L.cabHalfW + 0.10 * S, L.cabRoofY + 0.56 * S, L.cabRearZ + 0.22 * S],
            [-L.cabHalfW + 0.04 * S, L.cabRoofY + 1.12 * S, L.cabRearZ + 0.12 * S]
        ],
        [0.026 * S, 0.016 * S, 0.008 * S],
        8, 6
    );
    chassisPivot.add(makeMesh('asym_comms_antenna', whipAntGeo, matSteel));
    whipAntGeo.dispose();

    // 4. Front Nose Glacis, Armored Cyclops Searchlight, Marker Lamps & Optional Cowcatcher
    const noseCap = makeMesh(
        'front_glacis_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.58 * S, 0.92 * S, 0.22 * S, 0.026 * S, 2, 2.4)),
        matArmorDark
    );
    noseCap.position.set(0, L.deckY + 0.54 * S, L.hullFrontZ - 0.02 * S);
    chassisPivot.add(noseCap);

    const searchlightHousing = markNamedPart(makeMesh('front_searchlight_housing', makeLatheProfile([
        [0, 0], [0.26 * S, 0], [0.30 * S, 0.16 * S], [0.32 * S, 0.32 * S], [0.24 * S, 0.32 * S], [0, 0.28 * S]
    ], lodSeg(14, 10)), matTrim));
    searchlightHousing.rotation.x = Math.PI * 0.5;
    searchlightHousing.position.set(0, L.deckY + 0.72 * S, L.hullFrontZ + 0.06 * S);
    chassisPivot.add(searchlightHousing);

    const searchlightLens = makeMesh('front_searchlight_lens', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.04 * S], [0, 0.06 * S]
    ], lodSeg(12, 8)), matLight, false);
    searchlightLens.rotation.x = Math.PI * 0.5;
    searchlightLens.position.set(0, L.deckY + 0.72 * S, L.hullFrontZ + 0.34 * S);
    chassisPivot.add(searchlightLens);

    const searchlightBrow = makeMesh(
        'front_searchlight_brow',
        makeRoundedBox(0.66 * S, 0.07 * S, 0.34 * S, 0.014 * S, 1, 2.4),
        matArmor
    );
    searchlightBrow.position.set(0, L.deckY + 1.02 * S, L.hullFrontZ + 0.22 * S);
    chassisPivot.add(searchlightBrow);

    // Front & Rear Spring Buffers + Marker Lamps
    const bufferGeo = makeLatheProfile([
        [0, 0], [L.rBuffer * 0.85, 0], [L.rBuffer * 0.85, 0.10 * S],
        [L.rBuffer * 0.48, 0.12 * S], [L.rBuffer * 0.48, 0.28 * S],
        [L.rBuffer, 0.30 * S], [L.rBuffer, 0.36 * S], [0, 0.36 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fLampBezel = makeMesh(`front_lamp_bezel_${tag}`, makeRoundedBox(0.20 * S, 0.20 * S, 0.14 * S, 0.016 * S, 1, 2.4), matTrim);
        fLampBezel.position.set(sgn * 0.88 * S, L.deckY + 0.22 * S, L.halfL - 0.06 * S);
        const fLampLens = makeMesh(`front_lamp_lens_${tag}`, makeRoundedBox(0.13 * S, 0.13 * S, 0.04 * S, 0.010 * S, 1, 2.6), matLight, false);
        fLampLens.position.set(sgn * 0.88 * S, L.deckY + 0.22 * S, L.halfL + 0.02 * S);
        chassisPivot.add(fLampBezel, fLampLens);

        const rearBuf = makeMesh(`rear_buffer_${tag}`, bufferGeo, matSteel);
        rearBuf.rotation.x = -Math.PI * 0.5;
        rearBuf.position.set(sgn * 0.82 * S, L.deckY - 0.10 * S, -L.halfL + 0.02 * S);
        chassisPivot.add(rearBuf);

        const rLampBezel = makeMesh(`rear_taillight_bezel_${tag}`, makeRoundedBox(0.20 * S, 0.20 * S, 0.12 * S, 0.016 * S, 1, 2.4), matTrim);
        rLampBezel.position.set(sgn * 0.92 * S, L.deckY + 0.24 * S, -L.halfL + 0.06 * S);
        const rLampLens = makeMesh(`rear_taillight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.13 * S, 0.04 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        rLampLens.position.set(sgn * 0.92 * S, L.deckY + 0.24 * S, -L.halfL - 0.01 * S);
        chassisPivot.add(rLampBezel, rLampLens);
    }

    if (L.hasCowcatcher) {
        const plowPts = [
            [-L.halfW * 0.96, 0],
            [L.halfW * 0.96, 0],
            [0, 0.82 * S]
        ];
        const plowBase = markNamedPart(makeMesh(
            'armored_cowcatcher_plow',
            bakeConvexEdgeHighlight(makeBeveledExtrude(plowPts, 0.18 * S, 0.022 * S, { axis: 'y', bevelSegments: 2 })),
            matArmorDark
        ));
        plowBase.position.set(0, 0.24 * S, L.halfL - 0.08 * S);
        chassisPivot.add(plowBase);

        const plowTopLip = makeMesh(
            'cowcatcher_top_plate',
            bakeConvexEdgeHighlight(makeBeveledExtrude(plowPts, 0.10 * S, 0.016 * S, { axis: 'y', bevelSegments: 2 })),
            matArmor
        );
        plowTopLip.position.set(0, L.deckY - 0.14 * S, L.halfL - 0.14 * S);
        chassisPivot.add(plowTopLip);

        for (let i = -2; i <= 2; i++) {
            const frac = i / 2;
            const xTop = frac * L.halfW * 0.80;
            const zTip = L.halfL - 0.06 * S + (1 - Math.abs(frac)) * 0.72 * S;
            makeStrutBetween(
                `cowcatcher_rib_${i + 2}`,
                [xTop, L.deckY - 0.12 * S, L.halfL - 0.06 * S],
                [xTop * 0.92, 0.28 * S, zTip],
                0.042 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot }
            );
        }
    } else {
        for (const sgn of [-1, 1]) {
            const frontBuf = makeMesh(`front_buffer_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
            frontBuf.rotation.x = Math.PI * 0.5;
            frontBuf.position.set(sgn * 0.82 * S, L.deckY - 0.10 * S, L.halfL - 0.02 * S);
            chassisPivot.add(frontBuf);
        }
        const frontCoupler = makeMesh('front_coupler_hook', makeRoundedBox(0.28 * S, 0.22 * S, 0.34 * S, 0.02 * S, 1, 2.4), matTrim);
        frontCoupler.position.set(0, L.deckY - 0.12 * S, L.halfL + 0.12 * S);
        chassisPivot.add(frontCoupler);
    }
    bufferGeo.dispose();

    // Rear Coupler Drawbar & Twin Pneumatic Brake Hoses
    const rearCoupler = makeMesh('rear_coupler_block', makeRoundedBox(0.32 * S, 0.22 * S, 0.42 * S, 0.02 * S, 1, 2.4), matTrim);
    rearCoupler.position.set(0, L.deckY - 0.12 * S, -L.halfL - 0.14 * S);
    chassisPivot.add(rearCoupler);
    for (const sgn of [-1, 1]) {
        const hoseGeo = makeTaperedTube(
            [
                [sgn * 0.38 * S, L.deckY - 0.16 * S, -L.halfL + 0.04 * S],
                [sgn * 0.44 * S, L.deckY - 0.42 * S, -L.halfL - 0.14 * S],
                [sgn * 0.28 * S, L.deckY - 0.48 * S, -L.halfL - 0.06 * S]
            ],
            [0.030 * S, 0.028 * S, 0.026 * S], 8, 6
        );
        chassisPivot.add(makeMesh(`rear_brake_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 5. Rear Armored Command Cab (Sloped Walls, Vision Slits, Rear Door & Handrails)
    const cabBody = markNamedPart(makeMesh(
        'armored_command_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 1.84 * S, L.cabLen, 0.036 * S, 2, 2.4, 0.90)),
        matArmor
    ));
    cabBody.position.set(0, L.deckY + 0.90 * S, L.cabCenterZ);
    chassisPivot.add(cabBody);

    const cabRoofCap = markNamedPart(makeMesh(
        'cab_armored_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, 0.16 * S, L.cabLen * 1.04, 0.028 * S, 2, 2.4)),
        matArmorDark
    ));
    cabRoofCap.position.set(0, L.cabRoofY - 0.06 * S, L.cabCenterZ);
    chassisPivot.add(cabRoofCap);

    // Front Armored Windshield Slits + Warm Interior Glow
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fVisor = makeMesh(
            `cab_front_slit_${tag}`,
            makeRecessedPanel(0.68 * S, 0.28 * S, 0.10 * S, 0.040 * S, 0.055 * S, 0.010 * S),
            matTrim
        );
        fVisor.position.set(sgn * 0.52 * S, L.cabRoofY - 0.36 * S, L.cabFrontZ - 0.06 * S);
        const fGlow = makeMesh(`cab_front_glow_${tag}`, makeRoundedBox(0.56 * S, 0.17 * S, 0.02 * S, 0.006 * S, 1, 2.4), matCabGlow, false);
        fGlow.position.set(sgn * 0.52 * S, L.cabRoofY - 0.36 * S, L.cabFrontZ - 0.05 * S);
        const fGlass = makeMesh(`cab_front_glass_${tag}`, makeRoundedBox(0.58 * S, 0.18 * S, 0.02 * S, 0.006 * S, 1, 2.4), matGlass, false);
        fGlass.position.set(sgn * 0.52 * S, L.cabRoofY - 0.36 * S, L.cabFrontZ - 0.02 * S);
        chassisPivot.add(fVisor, fGlow, fGlass);

        // Side Armored Cab Slits
        const sVisor = makeMesh(
            `cab_side_slit_${tag}`,
            makeRecessedPanel(0.10 * S, 0.30 * S, 0.96 * S, 0.040 * S, 0.055 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sVisor.position.set(sgn * (L.cabHalfW - 0.11 * S), L.cabRoofY - 0.44 * S, L.cabCenterZ + 0.12 * S);
        const sGlass = makeMesh(`cab_side_glass_${tag}`, makeRoundedBox(0.02 * S, 0.18 * S, 0.82 * S, 0.006 * S, 1, 2.4), matGlass, false);
        sGlass.position.set(sgn * (L.cabHalfW - 0.07 * S), L.cabRoofY - 0.44 * S, L.cabCenterZ + 0.12 * S);
        chassisPivot.add(sVisor, sGlass);

        // Cab Entry Grab Rails (back_34 detail)
        makeStrutBetween(
            `cab_handrail_${tag}`,
            [sgn * (L.cabHalfW - 0.04 * S), L.deckY + 0.18 * S, L.cabRearZ + 0.16 * S],
            [sgn * (L.cabHalfW - 0.08 * S), L.cabRoofY - 0.24 * S, L.cabRearZ + 0.16 * S],
            0.024 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot }
        );
    }

    // Rear Bulkhead Armored Door & Gangway Detail (back_34 polish)
    const rearDoor = markNamedPart(makeMesh(
        'cab_rear_armored_door',
        makeRecessedPanel(0.84 * S, 1.38 * S, 0.10 * S, 0.055 * S, 0.05 * S, 0.012 * S, { upAxis: '-z' }),
        matArmorDark
    ));
    rearDoor.position.set(0, L.deckY + 0.78 * S, L.cabRearZ - 0.03 * S);
    chassisPivot.add(rearDoor);

    const doorWheel = makeMesh('rear_door_lock_wheel', new THREE.TorusGeometry(0.11 * S, 0.020 * S, 6, 12), matBrass);
    doorWheel.position.set(0.22 * S, L.deckY + 0.82 * S, L.cabRearZ - 0.09 * S);
    chassisPivot.add(doorWheel);

    // 6. Roof Armament: Elevated Autocannon Turret OR Armored Observation Cupola
    let turretRes = null;
    if (L.hasRoofTurret) {
        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.cabRoofY,
            turretZ: L.cabCenterZ,
            frontDeckY: L.hullTopY + 0.68 * S,
            barrelOffsetZ: 0.16 * S,
            trunnionHeight: 0.42 * S,
            cradleHalfW: 0.34 * S,
            recoilStroke: 0.22 * S
        }, { frame: matTrim, trim: matArmorDark, armor: matArmor });

        const turretMantlet = markNamedPart(makeMesh(
            'turret_armored_mantlet',
            bakeConvexEdgeHighlight(makeRoundedBox(turretRes.cradleInnerHalfW * 1.84, 0.42 * S, 0.76 * S, 0.028 * S, 2, 2.4)),
            matArmor
        ));
        turretMantlet.position.set(0, 0.02 * S, 0.02 * S);
        turretRes.barrelPitch.add(turretMantlet);

        const opticHood = makeMesh('turret_optic_sight', makeRoundedBox(0.18 * S, 0.14 * S, 0.28 * S, 0.016 * S, 1, 2.4), matArmorDark);
        opticHood.position.set(0.18 * S, 0.28 * S, 0.12 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.12 * S, 0.08 * S, 0.03 * S, 0.006 * S, 1, 2.4), matLight, false);
        opticLens.position.set(0.18 * S, 0.28 * S, 0.26 * S);
        turretRes.barrelPitch.add(opticHood, opticLens);

        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum, 0], [L.rDrum, 0.16 * S], [L.rDrum * 0.84, 0.18 * S], [0, 0.18 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const drum = makeMesh(`turret_ammo_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matArmorDark);
            drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            drum.position.set(sgn * (turretRes.cradleInnerHalfW * 0.94), 0.02 * S, -0.06 * S);
            turretRes.barrelPitch.add(drum);
        }
        drumGeo.dispose();

        const barrelLen = 1.62 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0],
            [L.rBarrel * 1.48, 0],
            [L.rBarrel * 1.38, barrelLen * 0.28],
            [L.rBarrel * 1.05, barrelLen * 0.32],
            [L.rBarrel * 0.92, barrelLen * 0.84],
            [L.rBarrel * 1.45, barrelLen * 0.86],
            [L.rBarrel * 1.45, barrelLen],
            [L.rBarrel * 0.72, barrelLen],
            [L.rBarrel * 0.72, barrelLen * 0.92],
            [0, barrelLen * 0.92]
        ], lodSeg(12, 8));
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('turret_main_barrel', barrelGeo, matSteel));
        barrelMesh.position.set(0, 0.02 * S, 0.36 * S);
        turretRes.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0.02 * S, 0.36 * S + barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        addAutoCollider(turretRes.turretYaw, { name: 'col_loco_turret', type: 'box', parentNode: turretRes.turretYaw, layer: 'vehicle' });
    } else {
        const cupolaMesh = markNamedPart(makeMesh('cab_observation_cupola', makeLatheProfile([
            [0, 0], [0.58 * S, 0], [0.54 * S, 0.34 * S], [0.46 * S, 0.42 * S], [0, 0.44 * S]
        ], 8), matArmor));
        cupolaMesh.position.set(0, L.cabRoofY, L.cabCenterZ);
        chassisPivot.add(cupolaMesh);

        const cupolaHatch = makeMesh('cupola_top_hatch', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.34 * S, 0.07 * S], [0, 0.09 * S]
        ], 8), matArmorDark);
        cupolaHatch.position.set(0, L.cabRoofY + 0.42 * S, L.cabCenterZ);
        chassisPivot.add(cupolaHatch);

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5;
            const port = makeMesh(`cupola_viewport_${k}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.06 * S, 0.01 * S, 1, 2.4), matGlass, false);
            port.position.set(Math.sin(ang) * 0.53 * S, L.cabRoofY + 0.22 * S, L.cabCenterZ + Math.cos(ang) * 0.53 * S);
            port.rotation.y = ang;
            chassisPivot.add(port);
        }
        addSocket('pintle_mount', chassisPivot, [0, L.cabRoofY + 0.52 * S, L.cabCenterZ], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    }

    // 7. Six Flanged Steel Railway Wheels, Axles, Bogie Journals & Side Coupling Rods
    const wheelProfile = [
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.96, -L.wheelW * 0.5],
        [L.rWheel * 1.07, -L.wheelW * 0.46],
        [L.rWheel * 1.07, -L.wheelW * 0.28],
        [L.rWheel * 1.00, -L.wheelW * 0.24],
        [L.rWheel * 1.00, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ];
    const railWheelGeo = makeLatheProfile(wheelProfile, lodSeg(18, 12));
    const hubCapGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rWheel * 0.34, -0.06 * S], [L.rWheel * 0.30, 0.08 * S], [0, 0.10 * S]
    ], 10);
    const spokeGeo = makeRoundedBox(0.055 * S, 0.055 * S, L.rWheel * 1.48, 0.010 * S, 1, 2.4);

    const axles = [
        ['f', L.frontAxleZ],
        ['m', L.midAxleZ],
        ['r', L.rearAxleZ]
    ];

    for (const [axleTag, zPos] of axles) {
        makeStrutBetween(
            `rail_axle_shaft_${axleTag}`,
            [-L.trackHalfW - 0.18 * S, L.rWheel, zPos],
            [L.trackHalfW + 0.18 * S, L.rWheel, zPos],
            0.075 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot }
        );

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`, chassisPivot,
                [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));

            const wheelMesh = makeMesh(`rail_wheel_${axleTag}${side}`, railWheelGeo, matWheelSteel);
            wheelMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wPivot.add(wheelMesh);

            const hubMesh = makeMesh(`rail_hub_${axleTag}${side}`, hubCapGeo, matWheelHub);
            hubMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            hubMesh.position.set(sgn * (L.wheelW * 0.42), 0, 0);
            wPivot.add(hubMesh);

            for (let sp = 0; sp < 3; sp++) {
                const spoke = makeMesh(`rail_spoke_${axleTag}${side}_${sp}`, spokeGeo, matWheelHub);
                spoke.position.set(sgn * (L.wheelW * 0.36), 0, 0);
                spoke.rotation.x = (sp * Math.PI) / 3;
                wPivot.add(spoke);
            }

            // Outer Bogie Journal Suspension Bracket (anchored to underframe)
            const journalBox = makeMesh(
                `bogie_journal_${axleTag}${side}`,
                makeRoundedBox(0.16 * S, 0.24 * S, 0.26 * S, 0.018 * S, 1, 2.4),
                matArmorDark
            );
            journalBox.position.set(sgn * (L.trackHalfW + L.wheelW * 0.72), L.rWheel, zPos);
            chassisPivot.add(journalBox);

            makeStrutBetween(
                `bogie_hanger_${axleTag}${side}`,
                [sgn * (L.trackHalfW + L.wheelW * 0.72), L.rWheel + 0.10 * S, zPos],
                [sgn * (L.trackHalfW + L.wheelW * 0.72), L.deckY - 0.10 * S, zPos],
                0.055 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot }
            );
        }
    }
    railWheelGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // Heavy Side Coupling Rods bridging front-mid-rear bogie journals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rodX = sgn * (L.trackHalfW + L.wheelW * 0.88);
        makeStrutBetween(
            `side_coupling_rod_${tag}`,
            [rodX, L.rWheel, L.rearAxleZ],
            [rodX, L.rWheel, L.frontAxleZ],
            0.038 * S, matSteel, { embed: 0.04 * S, parent: chassisPivot }
        );
    }

    // 8. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.56 * S, L.cabCenterZ], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider([underframeMesh, hullMesh, cabBody, cabRoofCap], { name: 'col_loco_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}