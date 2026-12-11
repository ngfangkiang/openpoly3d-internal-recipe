// Asset: farm_tractor | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Agricultural Utility Tractor

export const meta = {
    id: 'farm_tractor',
    name: 'Farm Utility Tractor',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_loader'],
    sceneTags: ['vehicle', 'tractor', 'farm', 'agriculture', 'utility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_green', options: ['meadow_green', 'harvest_red', 'orchard_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.72, min: 3.4, max: 4.1, step: 0.08 },
        hasFrontLoader: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Loader', values: { colorway: 'meadow_green', accentColor: '', chassisLength: 3.72, hasFrontLoader: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Orchard Compact', values: { colorway: 'orchard_blue', accentColor: '', chassisLength: 3.4, hasFrontLoader: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Harvest Loader Open', values: { colorway: 'harvest_red', accentColor: '', chassisLength: 4.1, hasFrontLoader: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harvest Duty', values: { colorway: 'meadow_green', accentColor: '#FF9E2C', chassisLength: 3.88, hasFrontLoader: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Plow Utility', values: { colorway: 'harvest_red', accentColor: '#FFF6E5', chassisLength: 3.64, hasFrontLoader: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['farm_grain_trailer', 'farm_red_barn', 'farm_hay_bale_stack', 'farm_windmill_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_green', 'harvest_red', 'orchard_blue'], 'meadow_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.4, 4.1, 3.72);
    const hasFrontLoader = options.hasFrontLoader !== undefined ? Boolean(options.hasFrontLoader) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasFrontLoader, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_green: { body: '#2E7D32', stripe: '#E5B82A', rim: '#E5B82A', roof: '#2E7D32', iron: '#282E36', trim: '#23272F', caliper: '#D4A24C', light: '#FFF3C4', beacon: '#FF9E2C', badge: 'RD-420' },
        harvest_red: { body: '#C62828', stripe: '#EEF3F8', rim: '#D8DEE6', roof: '#EEF3F8', iron: '#262B32', trim: '#22262E', caliper: '#E63946', light: '#FFF3C4', beacon: '#FF9E2C', badge: 'HV-580' },
        orchard_blue: { body: '#235EA8', stripe: '#EEF3F8', rim: '#EEF3F8', roof: '#EEF3F8', iron: '#252A33', trim: '#1F242C', caliper: '#38BDF8', light: '#E0F7FF', beacon: '#FF9E2C', badge: 'OB-360' }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_green;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        hoodW: 0.90 * S,
        frameW: 0.76 * S,
        rFrontWheel: 0.44 * S,
        frontTireW: 0.28 * S,
        rRearWheel: 0.72 * S,
        rearTireW: 0.44 * S,
        frontAxleZ: chassisLength * 0.34 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        frontTrackHalfW: 0.78 * S,
        rearTrackHalfW: 0.88 * S,
        cabFloorY: 1.04 * S,
        beltlineY: 1.50 * S,
        roofY: 2.44 * S,
        cabinHalfW: 0.62 * S,
        roofHalfW: 0.56 * S,
        doorFrontZ: 0.36 * S,
        doorRearZ: -0.32 * S,
        cabRearBotZ: -1.04 * S,
        cabRearTopZ: -0.92 * S,
        cabFrontTopZ: 0.16 * S,
        hoodTopY: 1.58 * S,
        hoodBotY: 0.96 * S,
        noseZ: chassisLength * 0.48 * S,
        hasFrontLoader: hasFrontLoader ? 1 : 0
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_tractor_body', 'primary_surface', { color: pal.body, roughness: Math.max(0.22, rl.armorOrPaint), metalness: 0.16, hdrClearcoat: 0.76 });
    const matRoof = makeMat('mat_tractor_roof', 'primary_surface', { color: pal.roof, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.65 });
    const matIron = makeMat('mat_tractor_iron', 'secondary_trim', { color: pal.iron, roughness: 0.70, metalness: 0.36, hdrMetalness: 0.62, microKind: 'metal' });
    const matTrim = makeMat('mat_tractor_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'leather' });
    const matTire = makeMat('mat_tractor_tire', 'secondary_trim', { color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_tractor_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.80, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_tractor_rotor', 'metal_hardware', { color: '#58606B', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_tractor_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_tractor_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlass = makeMat('mat_tractor_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_tractor_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tractor_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tractor_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matHoodDecal = makeCanvasDecal('mat_tractor_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, Math.floor(h * 0.36), w - 32, Math.floor(h * 0.22));
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(16, Math.floor(h * 0.58), w - 32, Math.floor(h * 0.08));
        ctx.fillStyle = '#14181F';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.badge, 36, Math.floor(h * 0.47), w * 0.55);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('TURBO 4WD', w - 32, Math.floor(h * 0.22), w * 0.42);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.08 });

    const matSmvDecal = makeCanvasDecal('mat_tractor_smv_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.92, h * 0.88);
        ctx.lineTo(w * 0.08, h * 0.88);
        ctx.closePath();
        ctx.fillStyle = '#D92626';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.28);
        ctx.lineTo(w * 0.76, h * 0.78);
        ctx.lineTo(w * 0.24, h * 0.78);
        ctx.closePath();
        ctx.fillStyle = '#FF7A1A';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.04 });

    const matDashDecal = makeCanvasDecal('mat_tractor_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141920';
        ctx.fillRect(0, 0, w, h);
        const drawDial = (cx, cy, r, col, lbl) => {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#1E2630';
            ctx.fill();
            ctx.lineWidth = 6;
            ctx.strokeStyle = col;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + r * 0.65, cy - r * 0.45);
            ctx.strokeStyle = '#FF5252';
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.fillStyle = '#E2E8F0';
            ctx.font = 'bold 20px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(lbl, cx, cy + r * 0.52, r * 1.4);
        };
        drawDial(w * 0.22, h * 0.5, h * 0.34, '#38BDF8', 'RPM');
        drawDial(w * 0.50, h * 0.5, h * 0.38, '#4ADE80', 'KM/H');
        drawDial(w * 0.78, h * 0.5, h * 0.34, '#FBBF24', 'TEMP');
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.25, metalness: 0.05,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.2,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.2, nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_green;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tractor_body) matByName.mat_tractor_body.color.set(p.body);
        if (matByName.mat_tractor_roof) matByName.mat_tractor_roof.color.set(p.roof);
        if (matByName.mat_tractor_rim) matByName.mat_tractor_rim.color.set(p.rim);
        if (matByName.mat_tractor_caliper) matByName.mat_tractor_caliper.color.set(p.caliper);
        if (matByName.mat_tractor_light) {
            matByName.mat_tractor_light.color.set(lx);
            setDayEmissive(matByName.mat_tractor_light, lx, 0.28);
            setNightEmissive(matByName.mat_tractor_light, lx, 1.55);
        }
        if (matByName.mat_tractor_beacon) {
            matByName.mat_tractor_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tractor_beacon, bx, 0.45);
            setNightEmissive(matByName.mat_tractor_beacon, bx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Heavy Cast-Iron Transmission Spine, Differential & Axles
    const spineLen = (L.noseZ - (L.rearAxleZ - 0.34 * S));
    const spineMidZ = (L.noseZ + (L.rearAxleZ - 0.34 * S)) * 0.5;
    const spineMesh = markNamedPart(makeMesh('tractor_cast_frame', bakeConvexEdgeHighlight(
        makeRoundedBox(L.frameW, 0.42 * S, spineLen, 0.04 * S, 2, 2.4)
    ), matIron));
    spineMesh.position.set(0, 0.80 * S, spineMidZ);
    chassisPivot.add(spineMesh);

    const diffHousing = makeMesh('rear_differential', bakeConvexEdgeHighlight(
        makeRoundedBox(0.96 * S, 0.54 * S, 0.66 * S, 0.07 * S, 2, 2.3)
    ), matIron);
    diffHousing.position.set(0, L.rRearWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);

    const fuelTank = makeMesh('fuel_tank_l', bakeConvexEdgeHighlight(
        makeRoundedBox(0.28 * S, 0.38 * S, 0.64 * S, 0.05 * S, 2, 2.4)
    ), matTrim);
    fuelTank.position.set(0.48 * S, 0.78 * S, 0.04 * S);
    const toolbox = makeMesh('side_toolbox_r', bakeConvexEdgeHighlight(
        makeRoundedBox(0.24 * S, 0.28 * S, 0.50 * S, 0.03 * S, 2, 2.5)
    ), matIron);
    toolbox.position.set(-0.46 * S, 0.82 * S, 0.08 * S);
    chassisPivot.add(fuelTank, toolbox);

    // Side boarding steps on both sides below cab doors
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, sy] of [[1, 0.54 * S], [2, 0.80 * S]]) {
            const step = makeMesh(`cab_step_${tag}_${idx}`, makeRoundedBox(0.22 * S, 0.038 * S, 0.48 * S, 0.008 * S, 1, 2.6), matIron);
            step.position.set(sgn * (L.cabinHalfW - 0.04 * S), sy, 0.02 * S);
            chassisPivot.add(step);
        }
        for (const sz of [-0.18 * S, 0.22 * S]) {
            makeStrutBetween(`step_rail_${tag}_${sz > 0 ? 'f' : 'r'}`, [sgn * (L.cabinHalfW - 0.10 * S), 0.54 * S, sz], [sgn * (L.cabinHalfW - 0.10 * S), L.cabFloorY + 0.02 * S, sz], 0.018 * S, matIron, { parent: chassisPivot });
        }
    }

    // 2. Sculpted Engine Hood, Front Grille, Side Louvers & Headlights
    const hoodLen = L.noseZ - L.doorFrontZ;
    const hoodMidZ = (L.noseZ + L.doorFrontZ) * 0.5;
    const hoodH = L.hoodTopY - L.hoodBotY;
    const hoodMesh = markNamedPart(makeMesh('engine_hood', bakeConvexEdgeHighlight(
        makeRoundedBox(L.hoodW, hoodH, hoodLen, 0.085 * S, { segments: 3, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom' })
    ), matBody));
    hoodMesh.position.set(0, L.hoodBotY + hoodH * 0.5, hoodMidZ);
    chassisPivot.add(hoodMesh);

    const hoodCap = makeMesh('hood_top_ridge', bakeConvexEdgeHighlight(
        makeRoundedBox(L.hoodW * 0.62, 0.065 * S, hoodLen * 0.88, 0.024 * S, 2, 2.5)
    ), matBody);
    hoodCap.position.set(0, L.hoodTopY + 0.018 * S, hoodMidZ - 0.02 * S);
    chassisPivot.add(hoodCap);

    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.hoodW * 0.72, hoodH * 0.68, 0.09 * S, 0.032 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.hoodBotY + hoodH * 0.48, L.noseZ - 0.015 * S);
    chassisPivot.add(frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`hood_louver_${tag}`, makeRecessedPanel(0.06 * S, hoodH * 0.36, hoodLen * 0.34, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * (L.hoodW * 0.47), L.hoodBotY + hoodH * 0.46, hoodMidZ + hoodLen * 0.16);
        chassisPivot.add(louver);

        mountSurfaceDecal(`hood_badge_${tag}`, hoodMesh, matHoodDecal, [hoodLen * 0.52, hoodH * 0.30], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [sgn * (-0.12 * S), 0.11 * S], conformToSurface: 'auto'
        });

        const hlHousing = makeMesh(`headlight_pod_${tag}`, makeRoundedBox(0.16 * S, 0.12 * S, 0.11 * S, 0.024 * S, 2, 2.5), matTrim);
        hlHousing.position.set(sgn * (L.hoodW * 0.34), L.hoodBotY + hoodH * 0.22, L.noseZ + 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.08 * S, 0.03 * S, 0.012 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * (L.hoodW * 0.34), L.hoodBotY + hoodH * 0.22, L.noseZ + 0.062 * S);
        chassisPivot.add(hlHousing, hlLens);
    }

    // Hero Asymmetry: Tall Right Exhaust Stack (-X) + Left Air Pre-Cleaner Snorkel (+X)
    const mufflerGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.02 * S], [0.075 * S, 0.42 * S], [0, 0.44 * S]], 12);
    const muffler = makeMesh('exhaust_muffler_r', mufflerGeo, matIron);
    muffler.position.set(-L.hoodW * 0.54, 1.18 * S, L.doorFrontZ + 0.26 * S);
    mufflerGeo.dispose();
    const exhaustPipe = makeMesh('exhaust_stack_r', makeTaperedTube([
        [-L.hoodW * 0.54, 1.56 * S, L.doorFrontZ + 0.26 * S],
        [-L.hoodW * 0.56, 2.02 * S, L.doorFrontZ + 0.24 * S],
        [-L.hoodW * 0.58, 2.44 * S, L.doorFrontZ + 0.20 * S],
        [-L.hoodW * 0.68, 2.58 * S, L.doorFrontZ + 0.16 * S]
    ], [0.042 * S, 0.040 * S, 0.038 * S, 0.044 * S], 14, 10), matChrome);
    chassisPivot.add(muffler, exhaustPipe);
    makeStrutBetween('exhaust_bracket_r', [-L.hoodW * 0.44, 1.48 * S, L.doorFrontZ + 0.26 * S], [-L.hoodW * 0.54, 1.48 * S, L.doorFrontZ + 0.26 * S], 0.018 * S, matIron, { parent: chassisPivot });

    const snorkelPipe = makeMesh('air_snorkel_l', makeTaperedTube([
        [L.hoodW * 0.44, 1.38 * S, L.doorFrontZ + 0.22 * S],
        [L.hoodW * 0.52, 1.72 * S, L.doorFrontZ + 0.20 * S],
        [L.hoodW * 0.52, 2.08 * S, L.doorFrontZ + 0.18 * S]
    ], 0.032 * S, 10, 8), matTrim);
    const preCleanerGeo = makeLatheProfile([[0, 0], [0.072 * S, 0.015 * S], [0.078 * S, 0.11 * S], [0.088 * S, 0.13 * S], [0, 0.15 * S]], 12);
    const preCleaner = makeMesh('air_precleaner_l', preCleanerGeo, matTrim);
    preCleaner.position.set(L.hoodW * 0.52, 2.06 * S, L.doorFrontZ + 0.18 * S);
    preCleanerGeo.dispose();
    chassisPivot.add(snorkelPipe, preCleaner);

    // 3. Panoramic Tractor Cab (Greenhouse + Openable Doors + Mirrors + Interior)
    const cabPlatform = makeMesh('cab_floor_deck', bakeConvexEdgeHighlight(
        makeRoundedBox(L.cabinHalfW * 2.0, 0.14 * S, L.doorFrontZ - L.cabRearBotZ + 0.08 * S, 0.03 * S, 2, 2.5)
    ), matIron);
    cabPlatform.position.set(0, L.cabFloorY, (L.doorFrontZ + L.cabRearBotZ) * 0.5);
    chassisPivot.add(cabPlatform);

    const gh = buildVehicleGreenhouse('tractor_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        roofThick: 0.12 * S, pillarRadius: 0.042 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matRoof, trim: matTrim, glass: matGlass });

    // Cab roof overhanging sun visor + worklights + rotating safety beacon
    const roofCanopy = makeMesh('cab_roof_canopy', bakeConvexEdgeHighlight(
        makeRoundedBox(L.roofHalfW * 2.24, 0.11 * S, (L.cabFrontTopZ - L.cabRearTopZ) + 0.34 * S, 0.04 * S, 2, 2.4)
    ), matRoof);
    roofCanopy.position.set(0, L.roofY + 0.055 * S, (L.cabFrontTopZ + L.cabRearTopZ) * 0.5 + 0.04 * S);
    chassisPivot.add(roofCanopy);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fWork = makeMesh(`roof_worklight_f_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.06 * S, 0.012 * S, 1, 2.6), matLight, false);
        fWork.position.set(sgn * 0.40 * S, L.roofY + 0.045 * S, L.cabFrontTopZ + 0.22 * S);
        const rWork = makeMesh(`roof_worklight_r_${tag}`, makeRoundedBox(0.13 * S, 0.06 * S, 0.055 * S, 0.012 * S, 1, 2.6), matLight, false);
        rWork.position.set(sgn * 0.38 * S, L.roofY + 0.045 * S, L.cabRearTopZ - 0.14 * S);
        chassisPivot.add(fWork, rWork);
    }

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.056 * S, 0.05 * S], [0, 0.055 * S]], 12);
    const beaconBase = makeMesh('beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(-0.34 * S, L.roofY + 0.105 * S, L.cabRearTopZ + 0.20 * S);
    beaconBaseGeo.dispose();
    chassisPivot.add(beaconBase);

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [-0.34 * S, L.roofY + 0.155 * S, L.cabRearTopZ + 0.20 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 60, spinAxis: 'y' }
    }));
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.01 * S], [0.048 * S, 0.08 * S], [0.032 * S, 0.115 * S], [0, 0.125 * S]], 12);
    beaconPivot.add(makeMesh('beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDomeGeo.dispose();

    // Articulated cab doors & side mirrors
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.cabFloorY + 0.06 * S, beltlineY: L.beltlineY, bodyHalfW: L.cabinHalfW,
            recessDepth: 0.15 * S, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matIron, glass: matGlass }, { scale: S });
    }

    // Centerline Tractor Cabin Interior (Sprung Seat + Steering Column + Dashboard + Levers)
    const seatBase = makeMesh('operator_seat_pedestal', makeRoundedBox(0.32 * S, 0.22 * S, 0.34 * S, 0.03 * S, 2, 2.5), matIron);
    seatBase.position.set(0, L.cabFloorY + 0.17 * S, -0.44 * S);
    const seatCushion = makeMesh('operator_seat_cushion', makeRoundedBox(0.46 * S, 0.11 * S, 0.44 * S, 0.035 * S, 2, 2.4), matTrim);
    seatCushion.position.set(0, L.cabFloorY + 0.31 * S, -0.42 * S);
    const seatBack = makeMesh('operator_seat_back', makeRoundedBox(0.44 * S, 0.48 * S, 0.11 * S, 0.035 * S, 2, 2.4), matTrim);
    seatBack.position.set(0, L.cabFloorY + 0.56 * S, -0.60 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('operator_seat_headrest', makeRoundedBox(0.24 * S, 0.16 * S, 0.09 * S, 0.03 * S, 2, 2.4), matTrim);
    seatHeadrest.position.set(0, L.cabFloorY + 0.86 * S, -0.64 * S);
    const dashConsole = makeMesh('tractor_dash_console', makeRoundedBox(0.84 * S, 0.38 * S, 0.26 * S, 0.04 * S, 2, 2.4), matTrim);
    dashConsole.position.set(0, L.cabFloorY + 0.32 * S, L.doorFrontZ - 0.16 * S);
    chassisPivot.add(seatBase, seatCushion, seatBack, seatHeadrest, dashConsole);

    mountSurfaceDecal('tractor_dash_gauges', dashConsole, matDashDecal, [0.44 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.06 * S]
    });

    makeStrutBetween('steering_column', [0, L.cabFloorY + 0.28 * S, L.doorFrontZ - 0.18 * S], [0, L.cabFloorY + 0.62 * S, L.doorFrontZ - 0.36 * S], 0.026 * S, matIron, { parent: chassisPivot });
    const steerRimGeo = new THREE.TorusGeometry(0.17 * S, 0.020 * S, 8, 18);
    const steerWheel = makeMesh('steering_wheel', steerRimGeo, matTrim);
    steerWheel.position.set(0, L.cabFloorY + 0.64 * S, L.doorFrontZ - 0.37 * S);
    steerWheel.rotation.x = 0.85;
    steerRimGeo.dispose();
    chassisPivot.add(steerWheel);

    for (const [idx, lx] of [[1, -0.34 * S], [2, -0.42 * S]]) {
        makeStrutBetween(`hydraulic_lever_${idx}`, [lx, L.cabFloorY + 0.22 * S, -0.26 * S], [lx, L.cabFloorY + 0.48 * S, -0.18 * S], 0.011 * S, matChrome, { parent: chassisPivot });
        const knobGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        const knob = makeMesh(`lever_knob_${idx}`, knobGeo, idx === 1 ? matBody : matCaliper);
        knob.position.set(lx, L.cabFloorY + 0.49 * S, -0.18 * S);
        knobGeo.dispose();
        chassisPivot.add(knob);
    }

    // Wide Rear Mudguard Fenders + Taillights + SMV Warning Triangle
    const fenderArc = [
        [-0.84 * S, -0.10 * S], [-0.80 * S, 0.28 * S], [-0.46 * S, 0.68 * S],
        [0.0, 0.82 * S], [0.46 * S, 0.68 * S], [0.76 * S, 0.26 * S],
        [0.64 * S, 0.20 * S], [0.40 * S, 0.56 * S], [0.0, 0.70 * S],
        [-0.40 * S, 0.56 * S], [-0.68 * S, 0.22 * S], [-0.72 * S, -0.10 * S]
    ];
    const rearFenderGeo = makeBeveledExtrude(fenderArc, L.rearTireW + 0.10 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = makeMesh(`rear_fender_${tag}`, rearFenderGeo, matBody);
        fender.position.set(sgn * (L.rearTrackHalfW - 0.02 * S), L.rRearWheel + 0.04 * S, L.rearAxleZ);
        chassisPivot.add(fender);

        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.08 * S, 0.018 * S, 2, 2.5), matTrim);
        tlPod.position.set(sgn * (L.rearTrackHalfW - 0.08 * S), L.rRearWheel + 0.44 * S, L.rearAxleZ - 0.72 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * (L.rearTrackHalfW - 0.08 * S), L.rRearWheel + 0.44 * S, L.rearAxleZ - 0.762 * S);
        chassisPivot.add(tlPod, tlLens);
    }
    rearFenderGeo.dispose();

    const smvPlate = makeMesh('smv_sign_plate', makeRoundedBox(0.32 * S, 0.30 * S, 0.024 * S, 0.008 * S, 1, 2.6), matIron);
    smvPlate.position.set(0, L.cabFloorY + 0.34 * S, L.cabRearBotZ - 0.06 * S);
    chassisPivot.add(smvPlate);
    mountSurfaceDecal('smv_warning_decal', smvPlate, matSmvDecal, [0.27 * S, 0.25 * S], { face: '-z', surfaceOffset: 0.0045 * S });

    // 4. Articulated Rear 3-Point Hitch
    const hitchPivot = markNamedPart(mountPivotAtLocal('hitch_pivot', chassisPivot, [0, L.rRearWheel - 0.12 * S, L.rearAxleZ - 0.34 * S], {
        role: 'rear_hitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 18] }
    }));
    const hitchHost = makeOffsetGroup(hitchPivot, 'hitch_offset', { rot: [-openAmount * 0.22, 0, 0] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`hitch_lower_arm_${tag}`, [sgn * 0.28 * S, 0, 0.04 * S], [sgn * 0.38 * S, -0.14 * S, -0.44 * S], 0.032 * S, matIron, { parent: hitchHost });
        makeStrutBetween(`hitch_lift_rod_${tag}`, [sgn * 0.32 * S, 0.32 * S, -0.08 * S], [sgn * 0.35 * S, -0.08 * S, -0.28 * S], 0.020 * S, matChrome, { parent: hitchHost });
    }
    makeStrutBetween('hitch_drawbar', [-0.38 * S, -0.14 * S, -0.44 * S], [0.38 * S, -0.14 * S, -0.44 * S], 0.028 * S, matIron, { parent: hitchHost });
    makeStrutBetween('hitch_top_link', [0, 0.30 * S, 0.04 * S], [0, 0.24 * S, -0.42 * S], 0.024 * S, matChrome, { parent: hitchHost });

    // 5. Front Loader Assembly (Structure Knob) vs. Front Counterweight Suitcase Rack
    let activeToolHost = hitchHost;
    let activeToolPos = [0, -0.14 * S, -0.46 * S];

    if (hasFrontLoader) {
        const towerZ = L.doorFrontZ + 0.34 * S;
        const towerHalfX = L.hoodW * 0.5 + 0.11 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tower = makeMesh(`loader_tower_${tag}`, bakeConvexEdgeHighlight(
                makeRoundedBox(0.11 * S, 0.78 * S, 0.24 * S, 0.022 * S, 2, 2.5)
            ), matIron);
            tower.position.set(sgn * towerHalfX, 1.18 * S, towerZ);
            chassisPivot.add(tower);
            makeStrutBetween(`loader_subframe_${tag}`, [sgn * (L.frameW * 0.44), 0.80 * S, towerZ], [sgn * towerHalfX, 0.86 * S, towerZ], 0.04 * S, matIron, { parent: chassisPivot });
        }

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, 1.54 * S, towerZ], {
            role: 'loader_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-46, 12] }
        }));
        const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.42, 0, 0] });
        const boomFwdZ = (L.noseZ - towerZ) + 0.66 * S;
        const boomKneeZ = boomFwdZ * 0.54;
        const boomKneeY = 0.06 * S;
        const boomTipY = -0.96 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arm = makeMesh(`loader_boom_arm_${tag}`, makeTaperedTube([
                [sgn * towerHalfX, 0, 0],
                [sgn * towerHalfX, boomKneeY, boomKneeZ],
                [sgn * towerHalfX, boomTipY, boomFwdZ]
            ], [0.068 * S, 0.062 * S, 0.052 * S], 12, 8, { profile: 'rect', squareness: 0.75 }), matBody);
            boomHost.add(arm);

            buildTelescopingPiston(
                `loader_piston_${tag}`,
                chassisPivot, [sgn * towerHalfX, 0.94 * S, towerZ + 0.06 * S],
                boomHost, [sgn * towerHalfX, boomKneeY - 0.04 * S, boomKneeZ * 0.82],
                [0.044 * S, 0.026 * S],
                { cylinder: matIron, rod: matChrome },
                { maxStrokeRatio: 2.0 }
            );
        }

        const crossTube = makeMesh('loader_cross_tube', makeTaperedTube([
            [-towerHalfX, boomKneeY - 0.14 * S, boomKneeZ + 0.24 * S],
            [towerHalfX, boomKneeY - 0.14 * S, boomKneeZ + 0.24 * S]
        ], 0.048 * S, 8, 10), matIron);
        boomHost.add(crossTube);

        const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', boomHost, [0, boomTipY, boomFwdZ], {
            role: 'loader_bucket', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 65] }
        }));
        const bucketHost = makeOffsetGroup(bucketPivot, 'bucket_offset', { rot: [openAmount * 0.28, 0, 0] });
        const bucketW = 1.62 * S;
        const bucketProfile = [
            [-0.12 * S, -0.14 * S], [0.56 * S, -0.14 * S], [0.60 * S, -0.07 * S],
            [0.06 * S, -0.04 * S], [0.02 * S, 0.36 * S], [0.16 * S, 0.44 * S],
            [0.10 * S, 0.50 * S], [-0.10 * S, 0.40 * S], [-0.14 * S, 0.04 * S]
        ];
        const bucketShell = markNamedPart(makeMesh('loader_bucket_shell', makeBeveledExtrude(bucketProfile, bucketW, 0.016 * S, { axis: 'x', bevelSegments: 2 }), matIron));
        bucketHost.add(bucketShell);

        const sidePlateProfile = [[-0.12 * S, -0.14 * S], [0.56 * S, -0.14 * S], [0.14 * S, 0.46 * S], [-0.12 * S, 0.40 * S]];
        const sidePlateGeo = makeBeveledExtrude(sidePlateProfile, 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 });
        for (const sgn of [-1, 1]) {
            const sp = makeMesh(`bucket_side_${sgn > 0 ? 'l' : 'r'}`, sidePlateGeo, matIron);
            sp.position.set(sgn * (bucketW * 0.5 - 0.018 * S), 0, 0);
            bucketHost.add(sp);
        }
        sidePlateGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const tx = -bucketW * 0.42 + (i / 5) * bucketW * 0.84;
            const tooth = makeMesh(`bucket_tooth_${i + 1}`, makeRoundedBox(0.055 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.6), matChrome);
            tooth.position.set(tx, -0.12 * S, 0.62 * S);
            bucketHost.add(tooth);
        }

        addAutoCollider(bucketHost, { name: 'col_loader_bucket', type: 'box', parentNode: bucketHost, layer: 'vehicle' });
        activeToolHost = bucketHost;
        activeToolPos = [0, 0.06 * S, 0.34 * S];
    } else {
        // Front Cast-Iron Suitcase Counterweight Rack
        const bumperBar = makeMesh('front_weight_carrier', bakeConvexEdgeHighlight(
            makeRoundedBox(0.84 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.5)
        ), matIron);
        bumperBar.position.set(0, 0.78 * S, L.noseZ + 0.08 * S);
        chassisPivot.add(bumperBar);
        for (let i = 0; i < 6; i++) {
            const wx = -0.30 * S + i * 0.12 * S;
            const plate = makeMesh(`front_weight_plate_${i + 1}`, bakeConvexEdgeHighlight(
                makeRoundedBox(0.095 * S, 0.38 * S, 0.26 * S, 0.020 * S, 2, 2.5)
            ), matIron);
            plate.position.set(wx, 0.76 * S, L.noseZ + 0.22 * S);
            chassisPivot.add(plate);
        }
    }

    // 6. Front Steerable Wheels & Huge Rear Agricultural Lugged Wheels
    makeStrutBetween('front_axle_beam', [-L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], [L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], 0.055 * S, matIron, { parent: chassisPivot });
    makeStrutBetween('front_tie_rod', [-L.frontTrackHalfW + 0.08 * S, L.rFrontWheel - 0.04 * S, L.frontAxleZ - 0.12 * S], [L.frontTrackHalfW - 0.08 * S, L.rFrontWheel - 0.04 * S, L.frontAxleZ - 0.12 * S], 0.022 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('rear_axle_shaft', [-L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], [L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], 0.085 * S, matIron, { parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Front steerable wheel
        const steerPivot = markNamedPart(mountPivotAtLocal(`steer_f${side}_pivot`, chassisPivot, [sgn * L.frontTrackHalfW, L.rFrontWheel, L.frontAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-36, 36] }
        }));
        const fwPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${side}`, fwPivot, {
            scale: S, wheelR: L.rFrontWheel, tireW: L.frontTireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

        // Rear oversized agricultural wheel + chevron tread lugs + hub weight
        const rwPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.rearTrackHalfW, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, rwPivot, {
            scale: S, wheelR: L.rRearWheel, tireW: L.rearTireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

        const lugGroup = makeGroup(`rear_tread_lugs_${side}`);
        const lugGeo = makeRoundedBox(L.rearTireW * 0.44, 0.048 * S, 0.095 * S, 0.010 * S, 1, 2.4);
        const lugCount = 14;
        for (let i = 0; i < lugCount; i++) {
            const ang = (i / lugCount) * Math.PI * 2;
            const halfSign = i % 2 === 0 ? 1 : -1;
            const lug = makeMesh(`rear_lug_${side}_${i}`, lugGeo, matTire);
            lug.position.set(halfSign * L.rearTireW * 0.22, Math.cos(ang) * (L.rRearWheel - 0.012 * S), Math.sin(ang) * (L.rRearWheel - 0.012 * S));
            lug.rotation.set(ang, halfSign * 0.36, 0);
            lugGroup.add(lug);
        }
        lugGeo.dispose();
        rwPivot.add(lugGroup);

        const hubCapGeo = makeLatheProfile([[0, 0], [0.15 * S, 0.02 * S], [0.13 * S, 0.10 * S], [0, 0.11 * S]], 10);
        hubCapGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const hubCap = makeMesh(`rear_hub_weight_${side}`, hubCapGeo, matIron);
        hubCap.position.set(sgn * (L.rearTireW * 0.34), 0, 0);
        hubCapGeo.dispose();
        rwPivot.add(hubCap);
    }

    // 7. Standard Sockets & Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.cabFloorY + 0.36 * S, -0.42 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', activeToolHost, activeToolPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_tractor_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}