// Asset: rover_probe_chassis | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6x6/4x4 planetary exploration rover with rocker-bogie suspension, articulated sample bay, sensor mast, HGA dish, RTG core, and robotic arm.
// Rig: wheeled_vehicle single-root chassis_pivot with steerable front wheels, rolling bogies, mast pan/tilt, deployable solar wings, and arm joints.

export const meta = {
    id: 'rover_probe_chassis',
    name: 'Rover Probe Chassis',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_sample_bay', 'robotic_arm', 'sensor_mast'],
    sceneTags: ['rover', 'probe', 'space', 'scifi', 'exploration', 'wheeled_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mars_gold', options: ['mars_gold', 'lunar_ceramic', 'obsidian_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mars 6x6 Gold',
            values: { colorway: 'mars_gold', accentColor: '', chassisLength: 3.2, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4x4 Scout',
            values: { colorway: 'lunar_ceramic', accentColor: '', chassisLength: 2.8, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy 6x6 Deployed',
            values: { colorway: 'mars_gold', accentColor: '', chassisLength: 3.6, axleCount: '6x6', openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Obsidian Night Recon',
            values: { colorway: 'obsidian_recon', accentColor: '#00E5FF', chassisLength: 3.4, axleCount: '6x6', openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Lunar 4x4 Active',
            values: { colorway: 'lunar_ceramic', accentColor: '#FF9E2C', chassisLength: 3.0, axleCount: '4x4', openAmount: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_relay_beacon', 'lunar_habitat_dome', 'eva_astronaut_chibi', 'mars_sample_lander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mars_gold', 'lunar_ceramic', 'obsidian_recon'], 'mars_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.8, 3.6, 3.2);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mars_gold: {
            hull: '#EEF2F6', foil: '#D4A24C', frame: '#3A414A',
            dark: '#252A34', rim: '#B8C4D0', caliper: '#D95D39',
            solar: '#1E3A5F', light: '#00E5FF', beacon: '#FF9E2C'
        },
        lunar_ceramic: {
            hull: '#F4F6FA', foil: '#C49A45', frame: '#4B5563',
            dark: '#2B313B', rim: '#CBD5E1', caliper: '#2F6FD6',
            solar: '#1B365D', light: '#38BDF8', beacon: '#FF9E2C'
        },
        obsidian_recon: {
            hull: '#343B46', foil: '#B8893A', frame: '#232830',
            dark: '#161A20', rim: '#8892A0', caliper: '#00E5FF',
            solar: '#16263B', light: '#00E5FF', beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mars_gold;
    const lightHex = resolveHex(accentColor, pal.light);
    const is6x6 = axleCount === '6x6';

    const hullLenVal = chassisLength * 0.62 * S;
    const hullWVal = 1.38 * S;
    const hullHVal = 0.54 * S;
    const hullBotYVal = 0.62 * S;

    const L = strictLayout({
        S,
        is6x6,
        length: chassisLength * S,
        hullLen: hullLenVal,
        hullW: hullWVal,
        hullH: hullHVal,
        hullBotY: hullBotYVal,
        deckY: hullBotYVal + hullHVal,
        rWheel: 0.34 * S,
        tireW: 0.28 * S,
        trackHalfW: 1.04 * S,
        frontAxleZ: chassisLength * 0.36 * S,
        midAxleZ: -chassisLength * 0.04 * S,
        rearAxleZ: -chassisLength * 0.36 * S,
        rMast: 0.055 * S,
        mastH: 0.72 * S,
        rDish: 0.34 * S,
        rRtg: 0.14 * S
    });

    const matHull = makeMat('mat_rover_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.12, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_rover_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matFrame = makeMat('mat_rover_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'carbon_weave'
    });
    const matDark = makeMat('mat_rover_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matSolar = makeMat('mat_rover_solar', 'secondary_trim', {
        color: pal.solar, roughness: 0.18, metalness: 0.35, hdrClearcoat: 0.65, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_rover_tire', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_rover_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_rover_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_rover_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_rover_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_rover_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_rover_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.16, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_rover_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const liveryDecalMat = makeCanvasDecal('decal_rover_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A34';
        ctx.fillRect(16, 22, w - 32, h - 44);
        ctx.fillStyle = pal.foil;
        ctx.fillRect(16, 22, w - 32, 26);
        ctx.fillRect(16, h - 48, w - 32, 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RVR-09', 38, h * 0.48, 260);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PROBE CHASSIS', 40, h * 0.72, 250);
        ctx.strokeStyle = pal.foil;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w - 92, h * 0.52, 46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = lightHex;
        ctx.beginPath();
        ctx.arc(w - 92, h * 0.52, 16, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });

    const calTargetDecalMat = makeCanvasDecal('decal_cal_target', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        const cols = ['#C93B4B', '#2F6FD6', '#56A846', '#D4A24C'];
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = cols[i];
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, r * 0.84, i * Math.PI * 0.5, (i + 1) * Math.PI * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#252A34';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mars_gold;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_rover_hull) matByName.mat_rover_hull.color.set(p.hull);
        if (matByName.mat_rover_foil) matByName.mat_rover_foil.color.set(p.foil);
        if (matByName.mat_rover_frame) matByName.mat_rover_frame.color.set(p.frame);
        if (matByName.mat_rover_rim) matByName.mat_rover_rim.color.set(p.rim);
        if (matByName.mat_rover_caliper) matByName.mat_rover_caliper.color.set(p.caliper);
        if (matByName.mat_rover_light) {
            matByName.mat_rover_light.color.set(lx);
            setDayEmissive(matByName.mat_rover_light, lx, 0.32);
            setNightEmissive(matByName.mat_rover_light, lx, 1.55);
        }
        if (matByName.mat_rover_beacon) {
            matByName.mat_rover_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_rover_beacon, p.beacon, 0.28);
            setNightEmissive(matByName.mat_rover_beacon, p.beacon, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // Primary WEB (Warm Electronics Box) main hull
    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullLen, 0.065 * S, 2, 2.35, 0.94));
    const mainHull = markNamedPart(makeMesh('rover_main_hull', hullGeo, matHull));
    mainHull.position.set(0, L.hullBotY + L.hullH * 0.5, 0);
    chassisPivot.add(mainHull);

    const bellyPan = makeMesh('hull_belly_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.12 * S, L.hullLen * 0.88, 0.025 * S, 2, 2.4)), matDark);
    bellyPan.position.set(0, L.hullBotY - 0.02 * S, 0);
    chassisPivot.add(bellyPan);

    const goldWrap = makeMesh('hull_thermal_foil_band', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.026 * S, 0.16 * S, L.hullLen * 0.72, 0.018 * S, 2, 2.5)), matFoil);
    goldWrap.position.set(0, L.hullBotY + L.hullH * 0.28, -0.04 * S);
    chassisPivot.add(goldWrap);

    const frontBrow = makeMesh('front_sensor_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.88, 0.28 * S, 0.22 * S, 0.03 * S, 2, 2.4)), matFrame);
    frontBrow.position.set(0, L.hullBotY + L.hullH * 0.56, L.hullLen * 0.5 + 0.06 * S);
    const rearBulkhead = makeMesh('rear_rtg_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, 0.34 * S, 0.18 * S, 0.028 * S, 2, 2.4)), matFrame);
    rearBulkhead.position.set(0, L.hullBotY + L.hullH * 0.52, -L.hullLen * 0.5 - 0.04 * S);
    chassisPivot.add(frontBrow, rearBulkhead);

    // Side recessed thermal radiator bays & livery decals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBay = makeMesh(`side_louver_bay_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, L.hullLen * 0.42, 0.024 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideBay.position.set(sgn * (L.hullW * 0.5 + 0.006 * S), L.hullBotY + L.hullH * 0.64, -0.06 * S);
        chassisPivot.add(sideBay);

        const railFront = [sgn * (L.hullW * 0.44), L.deckY + 0.08 * S, L.hullLen * 0.36];
        const railRear = [sgn * (L.hullW * 0.44), L.deckY + 0.08 * S, -L.hullLen * 0.36];
        makeStrutBetween(`deck_rail_${tag}`, railFront, railRear, 0.016 * S, matRim, { parent: chassisPivot, embed: 0.01 * S });
        makeStrutBetween(`deck_rail_post_f_${tag}`, [railFront[0], L.deckY - 0.02 * S, railFront[2]], railFront, 0.015 * S, matRim, { parent: chassisPivot });
        makeStrutBetween(`deck_rail_post_r_${tag}`, [railRear[0], L.deckY - 0.02 * S, railRear[2]], railRear, 0.015 * S, matRim, { parent: chassisPivot });

        mountSurfaceDecal(`livery_decal_${tag}`, mainHull, liveryDecalMat, [0.54 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0.12 * S * sgn, 0.06 * S], conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // Calibration target plinth on top deck
    const calPlinthGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.06 * S], [0, 0.06 * S]], 14);
    const calPlinth = makeMesh('cal_target_plinth', calPlinthGeo, matFrame);
    calPlinth.position.set(-0.42 * S, L.deckY - 0.01 * S, 0.48 * S);
    chassisPivot.add(calPlinth);
    calPlinthGeo.dispose();
    mountSurfaceDecal('cal_target_decal', calPlinth, calTargetDecalMat, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // Recessed Science Sample Bay + Openable Hatch + Telescoping Piston
    const bayRecess = makeMesh('sample_bay_recess', makeRecessedPanel(0.58 * S, 0.18 * S, 0.56 * S, 0.042 * S, 0.13 * S, 0.01 * S, { upAxis: '+y' }), matDark);
    bayRecess.position.set(0, L.deckY - 0.045 * S, 0.06 * S);
    chassisPivot.add(bayRecess);

    const vialGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.14 * S], [0.024 * S, 0.16 * S], [0, 0.16 * S]], 10);
    const vialCoreGeo = makeLatheProfile([[0, 0.02 * S], [0.022 * S, 0.02 * S], [0.022 * S, 0.12 * S], [0, 0.12 * S]], 8);
    for (let i = -1; i <= 1; i++) {
        const vial = makeMesh(`sample_vial_${i + 2}`, vialGeo, matGlass, false);
        vial.position.set(i * 0.12 * S, L.deckY - 0.09 * S, 0.06 * S);
        const vCore = makeMesh(`sample_vial_core_${i + 2}`, vialCoreGeo, matLight, false);
        vCore.position.copy(vial.position);
        chassisPivot.add(vial, vCore);
    }
    vialGeo.dispose();
    vialCoreGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('sample_bay_lid_pivot', chassisPivot, [0, L.deckY + 0.048 * S, -0.21 * S], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-90, 0] }, defaultOpenRatio: openAmount
    }));
    const lidHost = makeOffsetGroup(lidPivot, 'sample_bay_lid_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const lidPanel = makeMesh('sample_bay_lid_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.048 * S, 0.54 * S, 0.012 * S, 2, 2.5)), matHull);
    lidPanel.position.set(0, 0.018 * S, 0.27 * S);
    const lidHandle = makeMesh('sample_bay_lid_handle', makeRoundedBox(0.20 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.6), matFoil);
    lidHandle.position.set(0, 0.052 * S, 0.46 * S);
    lidHost.add(lidPanel, lidHandle);

    buildTelescopingPiston(
        'sample_lid_piston',
        chassisPivot, [0.24 * S, L.deckY - 0.02 * S, 0.02 * S],
        lidHost, [0.24 * S, 0.0, 0.24 * S],
        [0.016 * S, 0.010 * S],
        { cylinder: matFrame, rod: matRim },
        { maxStrokeRatio: 2.2 }
    );

    // Deployable Side Solar / Radiator Wings
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`solar_wing_${tag}_pivot`, chassisPivot, [sgn * (L.hullW * 0.48), L.deckY + 0.01 * S, -0.06 * S], {
            role: 'wing_deploy', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-75, 15] : [-15, 75] }, defaultOpenRatio: openAmount
        }));
        const deployAngle = sgn * (-0.34 + openAmount * 0.34);
        const wHost = makeOffsetGroup(wPivot, `solar_wing_${tag}_offset`, { rot: [0, 0, deployAngle] });
        const wFrame = makeMesh(`solar_wing_frame_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.036 * S, L.hullLen * 0.56, 0.010 * S, 2, 2.6)), matFrame);
        wFrame.position.set(sgn * 0.24 * S, 0, 0);
        const wCells = makeMesh(`solar_wing_cells_${tag}`, makeRoundedBox(0.40 * S, 0.018 * S, L.hullLen * 0.50, 0.004 * S, 1, 2.6), matSolar);
        wCells.position.set(sgn * 0.24 * S, 0.016 * S, 0);
        wHost.add(wFrame, wCells);
    }

    // Front-Left Asymmetric Sensor Mast (mast_yaw_pivot -> mast_pitch_pivot)
    const mastBaseGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const mastBase = makeMesh('mast_deck_plinth', mastBaseGeo, matFrame);
    mastBase.position.set(0.38 * S, L.deckY - 0.015 * S, L.hullLen * 0.32);
    chassisPivot.add(mastBase);
    mastBaseGeo.dispose();

    const mastYaw = markNamedPart(mountPivotAtLocal('mast_yaw_pivot', chassisPivot, [0.38 * S, L.deckY + 0.06 * S, L.hullLen * 0.32], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-170, 170] }
    }));
    const mastColGeo = makeLatheProfile([[0, -0.02 * S], [L.rMast, -0.02 * S], [L.rMast * 0.86, L.mastH * 0.55], [L.rMast * 0.78, L.mastH], [0, L.mastH]], 12);
    mastYaw.add(makeMesh('mast_column', mastColGeo, matHull));
    mastColGeo.dispose();

    const mastCollarGeo = makeLatheProfile([[0, 0], [L.rMast * 1.35, 0], [L.rMast * 1.35, 0.06 * S], [0, 0.06 * S]], 12);
    const mastCollar = makeMesh('mast_mid_collar', mastCollarGeo, matFoil);
    mastCollar.position.set(0, L.mastH * 0.48, 0);
    mastYaw.add(mastCollar);
    mastCollarGeo.dispose();

    for (const wx of [-1, 1]) {
        makeStrutBetween(`weather_boom_${wx > 0 ? 'l' : 'r'}`, [0, L.mastH * 0.62, 0], [wx * 0.16 * S, L.mastH * 0.66, 0.04 * S], 0.012 * S, matRim, { parent: mastYaw });
    }

    const mastPitch = markNamedPart(mountPivotAtLocal('mast_pitch_pivot', mastYaw, [0, L.mastH + 0.04 * S, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
    }));
    const headBox = makeMesh('mast_sensor_head', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.24 * S, 0.028 * S, 2, 2.4)), matHull);
    headBox.position.set(0, 0.05 * S, 0.02 * S);
    const headTopCap = makeMesh('mast_head_cap', makeRoundedBox(0.30 * S, 0.036 * S, 0.20 * S, 0.01 * S, 1, 2.6), matFoil);
    headTopCap.position.set(0, 0.145 * S, 0.02 * S);
    mastPitch.add(headBox, headTopCap);

    const camBarrelGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.09 * S], [0.040 * S, 0.09 * S], [0, 0.075 * S]], 14);
    camBarrelGeo.rotateX(Math.PI * 0.5);
    const camBarrel = makeMesh('chemcam_barrel', camBarrelGeo, matDark);
    camBarrel.position.set(0.06 * S, 0.055 * S, 0.13 * S);
    const camLens = makeMesh('chemcam_lens', makeRoundedBox(0.062 * S, 0.062 * S, 0.018 * S, 0.026 * S, 2, 2.2), matGlass, false);
    camLens.position.set(0.06 * S, 0.055 * S, 0.215 * S);
    const camRing = makeMesh('chemcam_laser_core', makeRoundedBox(0.036 * S, 0.036 * S, 0.014 * S, 0.014 * S, 1, 2.2), matLight, false);
    camRing.position.set(0.06 * S, 0.055 * S, 0.205 * S);
    const navEye = makeMesh('navcam_stereo_pod', makeRoundedBox(0.11 * S, 0.06 * S, 0.05 * S, 0.012 * S, 1, 2.4), matDark);
    navEye.position.set(-0.09 * S, 0.06 * S, 0.135 * S);
    const navLens = makeMesh('navcam_lens', makeRoundedBox(0.08 * S, 0.036 * S, 0.016 * S, 0.008 * S, 1, 2.4), matGlass, false);
    navLens.position.set(-0.09 * S, 0.06 * S, 0.162 * S);
    const mastBeacon = makeMesh('mast_top_beacon', makeRoundedBox(0.044 * S, 0.055 * S, 0.044 * S, 0.018 * S, 1, 2.2), matBeacon, false);
    mastBeacon.position.set(-0.11 * S, 0.18 * S, -0.02 * S);
    mastPitch.add(camBarrel, camLens, camRing, navEye, navLens, mastBeacon);
    camBarrelGeo.dispose();

    // Rear-Right Asymmetric High-Gain Parabolic Dish Antenna (dish_pivot)
    const dishPedGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.055 * S, 0.22 * S], [0, 0.22 * S]], 10);
    const dishPed = makeMesh('hga_dish_pedestal', dishPedGeo, matFrame);
    dishPed.position.set(-0.42 * S, L.deckY - 0.015 * S, -L.hullLen * 0.28);
    chassisPivot.add(dishPed);
    dishPedGeo.dispose();

    const dishPivot = markNamedPart(mountPivotAtLocal('dish_pivot', chassisPivot, [-0.42 * S, L.deckY + 0.22 * S, -L.hullLen * 0.28], {
        role: 'antenna_dish', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-180, 180] }
    }));
    const dishHost = makeOffsetGroup(dishPivot, 'dish_tilt_offset', { rot: [-0.52, -0.35, 0] });
    const dishGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rDish * 0.35, -0.02 * S], [L.rDish * 0.72, 0.025 * S], [L.rDish, 0.09 * S],
        [L.rDish * 0.96, 0.11 * S], [L.rDish * 0.66, 0.048 * S], [L.rDish * 0.30, 0.012 * S], [0, 0.005 * S]
    ], 18);
    dishHost.add(makeMesh('hga_parabolic_dish', dishGeo, matHull));
    dishGeo.dispose();

    const feedGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.028 * S, 0.07 * S], [0, 0.07 * S]], 10);
    const feedHorn = makeMesh('hga_feedhorn', feedGeo, matFoil);
    feedHorn.position.set(0, 0.22 * S, 0);
    dishHost.add(feedHorn);
    feedGeo.dispose();

    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        makeStrutBetween(
            `hga_strut_${k + 1}`,
            [Math.cos(ang) * L.rDish * 0.76, 0.055 * S, Math.sin(ang) * L.rDish * 0.76],
            [0, 0.23 * S, 0],
            0.009 * S, matRim, { parent: dishHost }
        );
    }

    // Rear Tilted RTG Nuclear Power Core (Back-3/4 Focal Detail)
    const rtgHost = makeOffsetGroup(chassisPivot, 'rtg_core_offset', {
        pos: [0.10 * S, L.deckY - 0.14 * S, -L.hullLen * 0.5 - 0.14 * S],
        rot: [0.46, 0, 0]
    });
    const rtgBodyGeo = makeLatheProfile([[0, -0.26 * S], [L.rRtg, -0.24 * S], [L.rRtg, 0.24 * S], [L.rRtg * 0.72, 0.30 * S], [0, 0.30 * S]], 14);
    rtgBodyGeo.rotateX(Math.PI * 0.5);
    rtgHost.add(makeMesh('rtg_power_cylinder', rtgBodyGeo, matDark));
    rtgBodyGeo.dispose();

    const finGeo = makeRoundedBox(0.018 * S, 0.10 * S, 0.42 * S, 0.004 * S, 1, 2.4);
    for (let f = 0; f < 8; f++) {
        const ang = (f / 8) * Math.PI * 2;
        const fin = makeMesh(`rtg_cooling_fin_${f + 1}`, finGeo, matFoil);
        fin.position.set(Math.cos(ang) * (L.rRtg + 0.032 * S), Math.sin(ang) * (L.rRtg + 0.032 * S), 0);
        fin.rotation.z = ang + Math.PI * 0.5;
        rtgHost.add(fin);
    }
    finGeo.dispose();

    const rtgGlow = makeMesh('rtg_vent_glow', makeRoundedBox(0.11 * S, 0.11 * S, 0.025 * S, 0.03 * S, 1, 2.2), matBeacon, false);
    rtgGlow.position.set(0, 0, -0.265 * S);
    rtgHost.add(rtgGlow);
    makeStrutBetween('rtg_mount_l', [0.22 * S, L.deckY - 0.18 * S, -L.hullLen * 0.46], [0.22 * S, L.deckY - 0.10 * S, -L.hullLen * 0.5 - 0.24 * S], 0.024 * S, matFrame, { parent: chassisPivot });
    makeStrutBetween('rtg_mount_r', [-0.02 * S, L.deckY - 0.18 * S, -L.hullLen * 0.46], [-0.02 * S, L.deckY - 0.10 * S, -L.hullLen * 0.5 - 0.24 * S], 0.024 * S, matFrame, { parent: chassisPivot });

    // Front-Right Robotic Sample Arm (arm_yaw_pivot -> arm_pitch_pivot)
    const armYaw = markNamedPart(mountPivotAtLocal('arm_yaw_pivot', chassisPivot, [-0.36 * S, L.hullBotY + 0.28 * S, L.hullLen * 0.5 + 0.12 * S], {
        role: 'arm_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-75, 75] }
    }));
    const armShoulder = makeMesh('arm_shoulder_drum', makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.032 * S, 2, 2.4), matFoil);
    armYaw.add(armShoulder);
    makeStrutBetween('arm_upper_link', [0, 0, 0], [0, 0.06 * S, 0.42 * S], 0.032 * S, matRim, { parent: armYaw, embed: 0.015 * S });

    const armPitch = markNamedPart(mountPivotAtLocal('arm_pitch_pivot', armYaw, [0, 0.06 * S, 0.42 * S], {
        role: 'arm_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 55] }, defaultOpenRatio: openAmount
    }));
    const armHost = makeOffsetGroup(armPitch, 'arm_forearm_offset', { rot: [0.58 - openAmount * 0.72, 0, 0] });
    const elbowDrum = makeMesh('arm_elbow_drum', makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.028 * S, 1, 2.4), matFrame);
    armHost.add(elbowDrum);
    makeStrutBetween('arm_forearm_link', [0, 0, 0], [0, -0.08 * S, 0.36 * S], 0.026 * S, matHull, { parent: armHost, embed: 0.015 * S });

    const turretHead = makeMesh('arm_drill_turret', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.16 * S, 0.026 * S, 2, 2.4)), matFrame);
    turretHead.position.set(0, -0.08 * S, 0.39 * S);
    const drillGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.026 * S, 0.10 * S], [0.008 * S, 0.18 * S], [0, 0.19 * S]], 10);
    drillGeo.rotateX(Math.PI * 0.5);
    const drillBit = makeMesh('arm_core_drill', drillGeo, matFoil);
    drillBit.position.set(0, -0.08 * S, 0.46 * S);
    armHost.add(turretHead, drillBit);
    drillGeo.dispose();

    // Front Floodlights & Rear Telemetry Beacons
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`floodlight_pod_${tag}`, makeRecessedPanel(0.22 * S, 0.11 * S, 0.08 * S, 0.018 * S, 0.032 * S, 0.006 * S), matDark);
        hlPod.position.set(sgn * 0.42 * S, L.hullBotY + L.hullH * 0.56, L.hullLen * 0.5 + 0.16 * S);
        const hlLens = makeMesh(`floodlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.062 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.42 * S, L.hullBotY + L.hullH * 0.56, L.hullLen * 0.5 + 0.195 * S);
        const tlLens = makeMesh(`rear_beacon_${tag}`, makeRoundedBox(0.14 * S, 0.056 * S, 0.028 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.44 * S, L.hullBotY + L.hullH * 0.58, -L.hullLen * 0.5 - 0.13 * S);
        chassisPivot.add(hlPod, hlLens, tlLens);
    }

    // Rocker-Bogie Suspension & Articulated Wheels (6x6 or 4x4)
    const axleRows = L.is6x6
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    // Differential balance bar across upper hull
    makeStrutBetween('diff_balance_bar', [-L.hullW * 0.54, L.deckY + 0.04 * S, 0.22 * S], [L.hullW * 0.54, L.deckY + 0.04 * S, 0.22 * S], 0.022 * S, matRim, { parent: chassisPivot });

    const bossGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.10 * S], [0, 0.10 * S]], 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bossPos = [sgn * (L.hullW * 0.5 + 0.04 * S), L.hullBotY + 0.22 * S, 0.22 * S];
        const boss = makeMesh(`rocker_boss_${side}`, bossGeo, matFoil);
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        boss.position.set(sgn * (L.hullW * 0.5 - 0.02 * S), bossPos[1], bossPos[2]);
        chassisPivot.add(boss);

        const frontKnuckleTop = [sgn * (L.trackHalfW - 0.10 * S), L.rWheel + 0.26 * S, L.frontAxleZ];
        const frontHub = [sgn * L.trackHalfW, L.rWheel, L.frontAxleZ];
        makeStrutBetween(`rocker_front_arm_${side}`, bossPos, frontKnuckleTop, 0.032 * S, matRim, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`front_steer_fork_${side}`, frontKnuckleTop, frontHub, 0.028 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });

        if (L.is6x6) {
            const bogiePivotPos = [sgn * (L.trackHalfW - 0.14 * S), L.rWheel + 0.28 * S, (L.midAxleZ + L.rearAxleZ) * 0.5];
            makeStrutBetween(`rocker_rear_arm_${side}`, bossPos, bogiePivotPos, 0.032 * S, matRim, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`bogie_mid_arm_${side}`, bogiePivotPos, [sgn * L.trackHalfW, L.rWheel, L.midAxleZ], 0.028 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`bogie_rear_arm_${side}`, bogiePivotPos, [sgn * L.trackHalfW, L.rWheel, L.rearAxleZ], 0.028 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        } else {
            const rearKnuckleTop = [sgn * (L.trackHalfW - 0.10 * S), L.rWheel + 0.26 * S, L.rearAxleZ];
            makeStrutBetween(`rocker_rear_arm_${side}`, bossPos, rearKnuckleTop, 0.032 * S, matRim, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`rear_drop_fork_${side}`, rearKnuckleTop, [sgn * L.trackHalfW, L.rWheel, L.rearAxleZ], 0.028 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`rear_coil_damper_${side}`, [sgn * (L.hullW * 0.48), L.hullBotY + 0.36 * S, L.rearAxleZ + 0.18 * S], rearKnuckleTop, 0.024 * S, matFoil, { parent: chassisPivot, embed: 0.02 * S });
        }

        for (const [axleTag, zPos, canSteer] of axleRows) {
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    bossGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.06 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', mastPitch, [0.06 * S, 0.055 * S, 0.23 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('claw_tip', armHost, [0, -0.08 * S, 0.65 * S], [0, 0, 0], { accepts: ['pickup', 'tool'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.05 * S, -0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_rover_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_rover_mast', type: 'capsule', parentNode: mastYaw,
        center: [0, L.mastH * 0.55, 0], radius: 0.16 * S, height: L.mastH + 0.18 * S, axis: 'y', layer: 'vehicle'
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
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}