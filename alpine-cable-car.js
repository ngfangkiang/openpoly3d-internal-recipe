// Asset: alpine_cable_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Bi-Cable Alpine Gondola
// Features: 4 grooved pulley sheaves, pendulum sway hanger + hydraulic damper, bi-parting sliding doors, interior benches & optional ski rack.

export const meta = {
    id: 'alpine_cable_car',
    name: 'Alpine Aerial Cable Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['transit_vehicle', 'openable_doors', 'suspended_gondola'],
    sceneTags: ['vehicle', 'cable_car', 'gondola', 'alpine', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_red', options: ['alpine_red', 'glacier_blue', 'heritage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinLength: { type: 'number', group: 'proportion', default: 2.56, min: 2.20, max: 2.96, step: 0.19 },
        hasSkiRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Red Express', values: { colorway: 'alpine_red', accentColor: '', cabinLength: 2.56, hasSkiRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Glacier Pod', values: { colorway: 'glacier_blue', accentColor: '', cabinLength: 2.20, hasSkiRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Peak Boarding', values: { colorway: 'alpine_red', accentColor: '', cabinLength: 2.96, hasSkiRack: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Summit Run', values: { colorway: 'glacier_blue', accentColor: '#00E5FF', cabinLength: 2.75, hasSkiRack: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heritage Brass Open', values: { colorway: 'heritage_brass', accentColor: '#FF9E2C', cabinLength: 2.38, hasSkiRack: false, openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alpine_gondola_pylon', 'mountain_station_platform', 'snow_groomer_cat', 'alpine_ski_patrol_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_red', 'glacier_blue', 'heritage_brass'], 'alpine_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinLength = clamp(options.cabinLength, 2.20, 2.96, 2.56);
    const hasSkiRack = options.hasSkiRack !== undefined ? Boolean(options.hasSkiRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinLength, hasSkiRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_red: { body: '#C93B4B', secondary: '#EEF5FB', steel: '#3A414A', brass: '#D4A24C', wood: '#9C6B3F', light: '#FF9E2C', skiA: '#2F6FD6', skiB: '#FF9E2C' },
        glacier_blue: { body: '#2F6FD6', secondary: '#E8F2FC', steel: '#343D48', brass: '#B8C4D0', wood: '#8B623D', light: '#00E5FF', skiA: '#C93B4B', skiB: '#56A846' },
        heritage_brass: { body: '#2E6F40', secondary: '#FFF6E5', steel: '#2D3138', brass: '#D4A24C', wood: '#6E4726', light: '#FF9E2C', skiA: '#C93B4B', skiB: '#E2C285' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_red;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        cabinL: cabinLength * S,
        cabinW: 1.76 * S,
        cabinHalfL: cabinLength * 0.5 * S,
        cabinHalfW: 0.88 * S,
        skidH: 0.08 * S,
        floorY: 0.16 * S,
        beltlineY: 0.90 * S,
        roofY: 2.02 * S,
        roofCapTopY: 2.16 * S,
        roofHalfW: 0.78 * S,
        roofHalfL: (cabinLength * 0.5 - 0.10) * S,
        wallT: 0.075 * S,
        doorOpeningHalfZ: 0.44 * S,
        doorLeafW: 0.45 * S,
        doorSlideMax: 0.41 * S,
        swayPivotY: 3.32 * S,
        trolleyY: 3.52 * S,
        rWheel: 0.175 * S,
        wheelW: 0.095 * S,
        frontAxleZ: 0.54 * S,
        rearAxleZ: -0.54 * S,
        trackHalfW: 0.22 * S,
        rCable: 0.024 * S,
        cableLen: 2.55 * S,
        hasSkiRack
    });

    const matBody = makeMat('mat_gondola_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.78 });
    const matRoof = makeMat('mat_gondola_roof', 'secondary_trim', { color: pal.secondary, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.45 });
    const matSteel = makeMat('mat_trolley_steel', 'metal_hardware', { color: pal.steel, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matAlloy = makeMat('mat_alloy_hardware', 'metal_hardware', { color: '#C2CDD8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', { color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matFloor = makeMat('mat_cabin_floor', 'secondary_trim', { color: '#39404A', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matSheaveRim = makeMat('mat_sheave_rim', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matSheaveTire = makeMat('mat_sheave_liner', 'secondary_trim', { color: '#1E2229', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matSheaveHub = makeMat('mat_sheave_hub', 'primary_surface', { color: pal.body, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matSkiA = makeMat('mat_ski_a', 'cloth_accent', { color: pal.skiA, roughness: 0.26, metalness: 0.10 });
    const matSkiB = makeMat('mat_ski_b', 'cloth_accent', { color: pal.skiB, roughness: 0.26, metalness: 0.10 });
    const matLight = makeMat('mat_head_marker', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tail_marker', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.24, nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLamp = makeMat('mat_interior_lamp', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.16, metalness: 0.02,
        emissive: '#FFD27D', emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: '#FFD27D', dayEmissiveIntensity: 0.18, nightEmissive: '#FFD27D', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const badgeDecalMat = makeCanvasDecal('decal_route_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(64, 168);
        ctx.lineTo(132, 68);
        ctx.lineTo(176, 128);
        ctx.lineTo(220, 56);
        ctx.lineTo(292, 168);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w - 42, 114, 150);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PEAK EXPRESS', w * 0.5, h - 46, w - 72);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

    const flankDecalMat = makeCanvasDecal('decal_flank_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, h * 0.18, w, h * 0.16);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, h * 0.38, w, h * 0.08);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SKYLINE · 2480M', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.10 });

    const consoleDecalMat = makeCanvasDecal('decal_operator_hud', (ctx, w, h) => {
        ctx.fillStyle = '#121821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('LINE OK', 26, 66, w - 52);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(26, 94, 148, 22);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('6.5 M/S', 26, 158, w - 52);
    }, { width: 256, height: 192, transparent: false, roughness: 0.22, metalness: 0.08, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_red;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_gondola_body) matByName.mat_gondola_body.color.set(p.body);
        if (matByName.mat_gondola_roof) matByName.mat_gondola_roof.color.set(p.secondary);
        if (matByName.mat_trolley_steel) matByName.mat_trolley_steel.color.set(p.steel);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_sheave_hub) matByName.mat_sheave_hub.color.set(p.body);
        if (matByName.mat_ski_a) matByName.mat_ski_a.color.set(p.skiA);
        if (matByName.mat_ski_b) matByName.mat_ski_b.color.set(p.skiB);
        if (matByName.mat_head_marker) {
            matByName.mat_head_marker.color.set(lx);
            setDayEmissive(matByName.mat_head_marker, lx, 0.28);
            setNightEmissive(matByName.mat_head_marker, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Vehicle Chassis (Overhead Bi-Cable Trolley Carriage) ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const bogieBeam = markNamedPart(makeMesh('trolley_bogie_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 1.62 * S, 0.024 * S, 2, 2.4)), matSteel));
    bogieBeam.position.set(0, L.trolleyY - 0.12 * S, 0);
    chassisPivot.add(bogieBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`trolley_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.22 * S, 1.48 * S, 0.014 * S, 2, 2.5)), matSteel);
        cheek.position.set(sgn * (L.trackHalfW + 0.08 * S), L.trolleyY - 0.06 * S, 0);
        const cableGeo = new THREE.CylinderGeometry(L.rCable, L.rCable, L.cableLen, 10);
        cableGeo.rotateX(Math.PI * 0.5);
        const cable = makeMesh(`haul_cable_${tag}`, cableGeo, matAlloy);
        cable.position.set(sgn * L.trackHalfW, L.trolleyY + L.rWheel - 0.026 * S, 0);
        cableGeo.dispose();
        chassisPivot.add(cheek, cable);
    }

    const clampBlock = makeMesh('cable_grip_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.14 * S, 0.34 * S, 0.020 * S, 2, 2.5)), matBrass);
    clampBlock.position.set(0, L.trolleyY - 0.03 * S, 0);
    chassisPivot.add(clampBlock);

    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'r';
        const horn = makeMesh(`derail_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.09 * S, 0.12 * S, 0.014 * S, 2, 2.4)), matRubber);
        horn.position.set(0, L.trolleyY + 0.02 * S, zSgn * 0.80 * S);
        const springCanGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.03 * S], [0.052 * S, 0.16 * S], [0, 0.16 * S]], 10);
        const springCan = makeMesh(`grip_spring_${tag}`, springCanGeo, matAlloy);
        springCan.position.set(0, L.trolleyY - 0.04 * S, zSgn * 0.26 * S);
        springCanGeo.dispose();
        chassisPivot.add(horn, springCan);
    }

    // ---- 2. Four Grooved Pulley Sheaves (wheel_fl/fr/rl/rr_pivot) ----
    const halfW = L.wheelW * 0.5;
    const sheaveRimGeo = makeLatheProfile([
        [0, -halfW], [L.rWheel, -halfW], [L.rWheel, -halfW * 0.58],
        [L.rWheel * 0.80, -halfW * 0.30], [L.rWheel * 0.80, halfW * 0.30],
        [L.rWheel, halfW * 0.58], [L.rWheel, halfW], [0, halfW]
    ], 18);
    sheaveRimGeo.rotateZ(Math.PI * 0.5);

    const sheaveLinerGeo = makeLatheProfile([
        [0, -halfW * 0.42], [L.rWheel * 0.84, -halfW * 0.42], [L.rWheel * 0.81, 0],
        [L.rWheel * 0.84, halfW * 0.42], [0, halfW * 0.42]
    ], 16);
    sheaveLinerGeo.rotateZ(Math.PI * 0.5);

    const sheaveHubGeo = makeLatheProfile([
        [0, -halfW * 1.18], [L.rWheel * 0.38, -halfW * 1.18], [L.rWheel * 0.44, -halfW * 0.9],
        [L.rWheel * 0.44, halfW * 0.9], [L.rWheel * 0.38, halfW * 1.18], [0, halfW * 1.18]
    ], 12);
    sheaveHubGeo.rotateZ(Math.PI * 0.5);

    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`trolley_axle_${axleTag}`, [-(L.trackHalfW + 0.09 * S), L.trolleyY, zPos], [L.trackHalfW + 0.09 * S, L.trolleyY, zPos], 0.030 * S, matAlloy, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.trolleyY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(
                makeMesh(`sheave_rim_${axleTag}${side}`, sheaveRimGeo, matSheaveRim),
                makeMesh(`sheave_liner_${axleTag}${side}`, sheaveLinerGeo, matSheaveTire),
                makeMesh(`sheave_hub_${axleTag}${side}`, sheaveHubGeo, matSheaveHub)
            );
        }
    }
    sheaveRimGeo.dispose();
    sheaveLinerGeo.dispose();
    sheaveHubGeo.dispose();

    // ---- 3. Pendulum Sway Pivot, Gooseneck Hanger Arm & Hydraulic Sway Damper ----
    const cabinSwayPivot = markNamedPart(mountPivotAtLocal('cabin_sway_pivot', chassisPivot, [0, L.swayPivotY, 0], {
        role: 'cabin_pendulum', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-14, 14] },
        idleMotion: { swayAmpDeg: 2.6, swayHz: 0.35 }
    }));

    const toSwayY = (worldY) => worldY - L.swayPivotY;

    const yoke = makeMesh('hanger_sway_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.20 * S, 0.34 * S, 0.022 * S, 2, 2.5)), matSteel);
    yoke.position.set(0, 0.02 * S, 0);
    cabinSwayPivot.add(yoke);

    const armPts = [
        [0, 0.0, 0],
        [-0.24 * S, -0.22 * S, 0],
        [-0.36 * S, -0.58 * S, 0],
        [-0.22 * S, -0.96 * S, 0],
        [0, toSwayY(L.roofCapTopY - 0.04 * S), 0]
    ];
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'r';
        const pts = armPts.map(([x, y, z]) => [x, y, z + zSgn * 0.14 * S]);
        const armGeo = makeTaperedTube(pts, [0.052 * S, 0.056 * S, 0.058 * S, 0.060 * S, 0.066 * S], 18, 10, { profile: 'rect', squareness: 0.72 });
        cabinSwayPivot.add(markNamedPart(makeMesh(`hanger_arm_${tag}`, armGeo, matSteel)));
        armGeo.dispose();
    }

    makeStrutBetween('hanger_brace_upper', [-0.30 * S, -0.44 * S, -0.14 * S], [-0.30 * S, -0.44 * S, 0.14 * S], 0.032 * S, matBrass, { parent: cabinSwayPivot });
    makeStrutBetween('hanger_brace_lower', [-0.24 * S, -0.84 * S, -0.14 * S], [-0.24 * S, -0.84 * S, 0.14 * S], 0.036 * S, matBrass, { parent: cabinSwayPivot });

    const roofCollar = makeMesh('roof_hanger_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.62 * S, 0.024 * S, 2, 2.5)), matSteel);
    roofCollar.position.set(0, toSwayY(L.roofCapTopY + 0.03 * S), 0);
    const damperBlock = makeMesh('roof_rubber_damper', makeRoundedBox(0.48 * S, 0.06 * S, 0.54 * S, 0.012 * S, 1, 2.6), matRubber);
    damperBlock.position.set(0, toSwayY(L.roofCapTopY - 0.03 * S), 0);
    cabinSwayPivot.add(roofCollar, damperBlock);

    buildTelescopingPiston(
        'sway_damper_piston',
        chassisPivot, [0.16 * S, L.trolleyY - 0.16 * S, 0.34 * S],
        cabinSwayPivot, [0.08 * S, -0.26 * S, 0.14 * S],
        [0.026 * S, 0.016 * S],
        { cylinder: matBrass, rod: matAlloy },
        { maxStrokeRatio: 1.6 }
    );

    // ---- 4. Cabin Lower Hull, Floor & Bumper Skids ----
    for (const sgn of [-1, 1]) {
        const skid = makeMesh(`bottom_skid_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.skidH, L.cabinL * 0.86, 0.018 * S, 2, 2.5)), matRubber);
        skid.position.set(sgn * (L.cabinHalfW - 0.24 * S), toSwayY(L.skidH * 0.5), 0);
        cabinSwayPivot.add(skid);
    }

    const floorDeck = markNamedPart(makeMesh('cabin_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, 0.10 * S, L.cabinL, 0.022 * S, 2, 2.5)), matFloor));
    floorDeck.position.set(0, toSwayY(L.floorY - 0.04 * S), 0);
    cabinSwayPivot.add(floorDeck);

    const lowerWallH = L.beltlineY - L.floorY;
    const lowerWallMidY = toSwayY(L.floorY + lowerWallH * 0.5);

    const frontLowerWall = markNamedPart(makeMesh('cabin_lower_front', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, lowerWallH, L.wallT, 0.020 * S, 2, 2.4)), matBody));
    frontLowerWall.position.set(0, lowerWallMidY, L.cabinHalfL - L.wallT * 0.5);

    const rearLowerWall = markNamedPart(makeMesh('cabin_lower_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, lowerWallH, L.wallT, 0.020 * S, 2, 2.4)), matBody));
    rearLowerWall.position.set(0, lowerWallMidY, -(L.cabinHalfL - L.wallT * 0.5));

    const leftLowerWall = markNamedPart(makeMesh('cabin_lower_left', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerWallH, L.cabinL - L.wallT * 1.6, 0.018 * S, 2, 2.4)), matBody));
    leftLowerWall.position.set(-(L.cabinHalfW - L.wallT * 0.5), lowerWallMidY, 0);

    cabinSwayPivot.add(frontLowerWall, rearLowerWall, leftLowerWall);

    // Right (+X) boarding side lower walls with central doorway aperture
    const sideSegL = (L.cabinHalfL - L.doorOpeningHalfZ) - L.wallT * 0.5;
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'front' : 'rear';
        const seg = makeMesh(`cabin_lower_right_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, lowerWallH, sideSegL, 0.016 * S, 2, 2.4)), matBody);
        seg.position.set(L.cabinHalfW - L.wallT * 0.5, lowerWallMidY, zSgn * (L.doorOpeningHalfZ + sideSegL * 0.5));
        cabinSwayPivot.add(seg);
    }

    // Wrap-around lower rub-rail bumpers
    for (const zSgn of [-1, 1]) {
        const bumper = makeMesh(`bumper_rail_${zSgn > 0 ? 'front' : 'rear'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.04 * S, 0.08 * S, 0.07 * S, 0.016 * S, 2, 2.6)), matRubber);
        bumper.position.set(0, toSwayY(L.floorY + 0.04 * S), zSgn * (L.cabinHalfL + 0.016 * S));
        cabinSwayPivot.add(bumper);
    }

    const beltTrimLeft = makeMesh('beltline_trim_left', makeRoundedBox(0.024 * S, 0.055 * S, L.cabinL - 0.06 * S, 0.008 * S, 1, 2.5), matBrass);
    beltTrimLeft.position.set(-(L.cabinHalfW + 0.008 * S), toSwayY(L.beltlineY - 0.02 * S), 0);
    cabinSwayPivot.add(beltTrimLeft);

    // ---- 5. Panoramic Upper Cabin, Pillars, Glass & Roof Fairing ----
    const pillarCorners = [
        [1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'rl'], [-1, -1, 'rr']
    ];
    for (const [xSgn, zSgn, tag] of pillarCorners) {
        makeStrutBetween(
            `cabin_pillar_${tag}`,
            [xSgn * (L.cabinHalfW - 0.045 * S), toSwayY(L.beltlineY - 0.04 * S), zSgn * (L.cabinHalfL - 0.045 * S)],
            [xSgn * (L.roofHalfW - 0.035 * S), toSwayY(L.roofY + 0.03 * S), zSgn * (L.roofHalfL - 0.035 * S)],
            0.046 * S, matSteel, { parent: cabinSwayPivot }
        );
    }

    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'r';
        makeStrutBetween(
            `door_jamb_pillar_${tag}`,
            [L.cabinHalfW - 0.042 * S, toSwayY(L.beltlineY - 0.04 * S), zSgn * L.doorOpeningHalfZ],
            [L.roofHalfW - 0.032 * S, toSwayY(L.roofY + 0.02 * S), zSgn * L.doorOpeningHalfZ],
            0.036 * S, matSteel, { parent: cabinSwayPivot }
        );
        makeStrutBetween(
            `left_mullion_${tag}`,
            [-(L.cabinHalfW - 0.042 * S), toSwayY(L.beltlineY - 0.04 * S), zSgn * (L.cabinHalfL * 0.36)],
            [-(L.roofHalfW - 0.032 * S), toSwayY(L.roofY + 0.02 * S), zSgn * (L.roofHalfL * 0.36)],
            0.030 * S, matSteel, { parent: cabinSwayPivot }
        );
    }

    const glassH = L.roofY - L.beltlineY;
    const glassMidY = toSwayY(L.beltlineY + glassH * 0.5);
    const glassTiltX = Math.atan2(L.cabinHalfW - L.roofHalfW, glassH);
    const glassTiltZ = Math.atan2(L.cabinHalfL - L.roofHalfL, glassH);

    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'front' : 'rear';
        const gMesh = makeMesh(`glass_${tag}`, makeRoundedBox(L.cabinW - 0.24 * S, glassH - 0.04 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlass, false);
        gMesh.userData.aoOccluder = false;
        gMesh.position.set(0, glassMidY, zSgn * ((L.cabinHalfL + L.roofHalfL) * 0.5 - 0.035 * S));
        gMesh.rotation.x = -zSgn * glassTiltZ;
        cabinSwayPivot.add(gMesh);
    }

    const leftGlass = makeMesh('glass_left', makeRoundedBox(0.022 * S, glassH - 0.04 * S, L.cabinL - 0.24 * S, 0.006 * S, 1, 2.4), matGlass, false);
    leftGlass.userData.aoOccluder = false;
    leftGlass.position.set(-((L.cabinHalfW + L.roofHalfW) * 0.5 - 0.035 * S), glassMidY, 0);
    leftGlass.rotation.z = -glassTiltX;
    cabinSwayPivot.add(leftGlass);

    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'front' : 'rear';
        const gSide = makeMesh(`glass_right_${tag}`, makeRoundedBox(0.022 * S, glassH - 0.04 * S, Math.max(0.24 * S, sideSegL - 0.06 * S), 0.006 * S, 1, 2.4), matGlass, false);
        gSide.userData.aoOccluder = false;
        gSide.position.set((L.cabinHalfW + L.roofHalfW) * 0.5 - 0.035 * S, glassMidY, zSgn * (L.doorOpeningHalfZ + sideSegL * 0.5));
        gSide.rotation.z = glassTiltX;
        cabinSwayPivot.add(gSide);
    }

    const roofFairing = markNamedPart(makeMesh('cabin_roof_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2.08, 0.16 * S, L.roofHalfL * 2.08, 0.042 * S, 2, 2.3)), matRoof));
    roofFairing.position.set(0, toSwayY(L.roofY + 0.065 * S), 0);
    cabinSwayPivot.add(roofFairing);

    const ventPanel = makeMesh('roof_vent_bay', makeRecessedPanel(0.68 * S, 0.06 * S, 0.44 * S, 0.04 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matSteel);
    ventPanel.position.set(0, toSwayY(L.roofCapTopY - 0.01 * S), -L.roofHalfL * 0.58);
    cabinSwayPivot.add(ventPanel);

    // Asymmetric rooftop anemometer / beacon mast (-X rear corner)
    const mastX = -(L.roofHalfW - 0.16 * S);
    const mastZ = -(L.roofHalfL - 0.18 * S);
    makeStrutBetween('roof_beacon_mast', [mastX, toSwayY(L.roofCapTopY - 0.04 * S), mastZ], [mastX, toSwayY(L.roofCapTopY + 0.42 * S), mastZ], 0.016 * S, matAlloy, { parent: cabinSwayPivot });
    const beaconBulb = makeMesh('roof_beacon_bulb', makeRoundedBox(0.075 * S, 0.085 * S, 0.075 * S, 0.024 * S, 1, 2.4), matLight, false);
    beaconBulb.position.set(mastX, toSwayY(L.roofCapTopY + 0.44 * S), mastZ);
    cabinSwayPivot.add(beaconBulb);

    // Front & rear LED marker lights
    for (const xSgn of [-1, 1]) {
        const tag = xSgn > 0 ? 'l' : 'r';
        const hlPod = makeMesh(`headlight_pod_${tag}`, makeRoundedBox(0.22 * S, 0.085 * S, 0.06 * S, 0.018 * S, 1, 2.5), matSteel);
        hlPod.position.set(xSgn * 0.48 * S, toSwayY(L.roofY + 0.055 * S), L.roofHalfL * 1.03);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(xSgn * 0.48 * S, toSwayY(L.roofY + 0.055 * S), L.roofHalfL * 1.03 + 0.026 * S);

        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRoundedBox(0.22 * S, 0.085 * S, 0.06 * S, 0.018 * S, 1, 2.5), matSteel);
        tlPod.position.set(xSgn * 0.48 * S, toSwayY(L.roofY + 0.055 * S), -L.roofHalfL * 1.03);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(xSgn * 0.48 * S, toSwayY(L.roofY + 0.055 * S), -(L.roofHalfL * 1.03 + 0.026 * S));

        cabinSwayPivot.add(hlPod, hlLens, tlPod, tlLens);
    }

    // ---- 6. Interior Benches, Grab Pole, Straps, Dome Lamp & Operator Console ----
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'front' : 'rear';
        const benchZ = zSgn * (L.cabinHalfL - 0.30 * S);
        const bench = markNamedPart(makeMesh(`interior_bench_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.28 * S, 0.065 * S, 0.38 * S, 0.014 * S, 2, 2.5)), matWood));
        bench.position.set(0, toSwayY(L.floorY + 0.40 * S), benchZ);
        cabinSwayPivot.add(bench);
        for (const xSgn of [-1, 1]) {
            makeStrutBetween(`bench_leg_${tag}_${xSgn > 0 ? 'l' : 'r'}`, [xSgn * 0.56 * S, toSwayY(L.floorY - 0.01 * S), benchZ], [xSgn * 0.56 * S, toSwayY(L.floorY + 0.40 * S), benchZ], 0.022 * S, matSteel, { parent: cabinSwayPivot });
        }
    }

    makeStrutBetween('center_grab_pole', [-0.14 * S, toSwayY(L.floorY - 0.01 * S), 0], [-0.14 * S, toSwayY(L.roofY + 0.02 * S), 0], 0.024 * S, matBrass, { parent: cabinSwayPivot });
    for (const [idx, zOff] of [-0.46 * S, 0.46 * S].entries()) {
        const strap = makeMesh(`grab_strap_${idx + 1}`, makeRoundedBox(0.03 * S, 0.16 * S, 0.07 * S, 0.010 * S, 1, 2.5), matRubber);
        strap.position.set(-0.14 * S, toSwayY(L.roofY - 0.14 * S), zOff);
        cabinSwayPivot.add(strap);
    }

    const domeLamp = makeMesh('interior_dome_lamp', makeRoundedBox(0.28 * S, 0.045 * S, 0.92 * S, 0.014 * S, 1, 2.5), matCabinLamp, false);
    domeLamp.position.set(0, toSwayY(L.roofY - 0.022 * S), 0);
    cabinSwayPivot.add(domeLamp);

    const opConsole = makeMesh('operator_console', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, 0.14 * S, 0.016 * S, 2, 2.5)), matSteel);
    opConsole.position.set(-(L.cabinHalfW - 0.22 * S), toSwayY(L.beltlineY - 0.06 * S), L.cabinHalfL - 0.18 * S);
    cabinSwayPivot.add(opConsole);
    mountSurfaceDecal('operator_console_hud', opConsole, consoleDecalMat, [0.16 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045, parent: cabinSwayPivot });

    // ---- 7. Bi-Parting Sliding Boarding Doors (prismatic_slide along Z) ----
    const trackUpper = makeMesh('door_track_upper', makeRoundedBox(0.06 * S, 0.055 * S, L.cabinL * 0.84, 0.010 * S, 1, 2.5), matSteel);
    trackUpper.position.set(L.roofHalfW + 0.02 * S, toSwayY(L.roofY + 0.015 * S), 0);
    const trackLower = makeMesh('door_track_lower', makeRoundedBox(0.05 * S, 0.045 * S, L.cabinL * 0.84, 0.008 * S, 1, 2.5), matSteel);
    trackLower.position.set(L.cabinHalfW + 0.02 * S, toSwayY(L.floorY + 0.02 * S), 0);
    cabinSwayPivot.add(trackUpper, trackLower);

    const doorH = L.roofY - L.floorY - 0.06 * S;
    const doorMidY = toSwayY(L.floorY + 0.03 * S + doorH * 0.5);
    const doorX = L.cabinHalfW + 0.028 * S;

    for (const [sideTag, zSgn] of [['l', 1], ['r', -1]]) {
        const slideOffset = zSgn * openAmount * L.doorSlideMax;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, cabinSwayPivot, [doorX, doorMidY, zSgn * (L.doorLeafW * 0.5 + 0.004 * S)], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: zSgn > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_offset`, { pos: [0, 0, slideOffset] });

        const lowerLeafH = lowerWallH - 0.04 * S;
        const lowerLeaf = makeMesh(`door_${sideTag}_lower`, bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, lowerLeafH, L.doorLeafW, 0.012 * S, 2, 2.4)), matBody);
        lowerLeaf.position.set(0, -doorH * 0.5 + lowerLeafH * 0.5, 0);

        const upperLeafH = doorH - lowerLeafH;
        const upperFrame = makeMesh(`door_${sideTag}_frame`, makeRecessedPanel(0.044 * S, upperLeafH, L.doorLeafW, 0.048 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' }), matSteel);
        upperFrame.position.set(0, doorH * 0.5 - upperLeafH * 0.5, 0);

        const doorGlass = makeMesh(`door_${sideTag}_glass`, makeRoundedBox(0.018 * S, upperLeafH - 0.10 * S, L.doorLeafW - 0.10 * S, 0.005 * S, 1, 2.4), matGlass, false);
        doorGlass.userData.aoOccluder = false;
        doorGlass.position.set(0, doorH * 0.5 - upperLeafH * 0.5, 0);

        const handle = makeMesh(`door_${sideTag}_handle`, makeRoundedBox(0.026 * S, 0.20 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        handle.position.set(0.032 * S, -0.06 * S, -zSgn * (L.doorLeafW * 0.5 - 0.055 * S));

        doorOffset.add(lowerLeaf, upperFrame, doorGlass, handle);
    }

    // ---- 8. Optional Exterior Ski & Snowboard Rack (-X Asymmetry) ----
    if (L.hasSkiRack) {
        const rackGroup = markNamedPart(makeGroup('exterior_ski_rack'));
        const rackX = -(L.cabinHalfW + 0.11 * S);
        const rackBaseY = toSwayY(L.floorY + 0.14 * S);
        const rackTopY = toSwayY(L.beltlineY + 0.16 * S);

        const basket = makeMesh('ski_rack_basket', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.78 * S, 0.016 * S, 2, 2.5)), matSteel);
        basket.position.set(rackX, rackBaseY, -0.18 * S);
        const topRail = makeMesh('ski_rack_rail', makeRoundedBox(0.16 * S, 0.045 * S, 0.78 * S, 0.010 * S, 1, 2.5), matSteel);
        topRail.position.set(rackX, rackTopY, -0.18 * S);
        rackGroup.add(basket, topRail);

        for (const zOff of [-0.50 * S, 0.14 * S]) {
            makeStrutBetween(`ski_rack_post_${zOff > 0 ? 'f' : 'r'}`, [rackX - 0.06 * S, rackBaseY, zOff], [rackX - 0.06 * S, rackTopY, zOff], 0.016 * S, matAlloy, { parent: rackGroup });
            makeStrutBetween(`ski_rack_mount_${zOff > 0 ? 'f' : 'r'}`, [-(L.cabinHalfW - 0.02 * S), rackTopY, zOff], [rackX, rackTopY, zOff], 0.018 * S, matSteel, { parent: rackGroup });
        }

        const skiOffsets = [-0.42 * S, -0.28 * S, -0.08 * S, 0.06 * S];
        for (const [idx, zOff] of skiOffsets.entries()) {
            const skiMat = idx < 2 ? matSkiA : matSkiB;
            const ski = makeMesh(`alpine_ski_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 1.48 * S, 0.085 * S, 0.008 * S, 2, 2.4)), skiMat);
            ski.position.set(rackX + (idx % 2 === 0 ? -0.02 * S : 0.02 * S), rackBaseY + 0.76 * S, zOff);
            ski.rotation.z = 0.04;
            rackGroup.add(ski);
        }
        cabinSwayPivot.add(rackGroup);
    }

    // ---- 9. 512px Route & Altitude Decals ----
    mountSurfaceDecal('badge_front', frontLowerWall, badgeDecalMat, [0.76 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.0045, parent: cabinSwayPivot });
    mountSurfaceDecal('badge_rear', rearLowerWall, badgeDecalMat, [0.76 * S, 0.38 * S], { face: '-z', surfaceOffset: 0.0045, parent: cabinSwayPivot });
    mountSurfaceDecal('livery_left', leftLowerWall, flankDecalMat, [1.22 * S, 0.42 * S], { face: '-x', offsetUV: [0.36 * S, 0.02 * S], surfaceOffset: 0.0045, parent: cabinSwayPivot });

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', cabinSwayPivot, [-0.42 * S, toSwayY(L.floorY + 0.44 * S), L.cabinHalfL - 0.30 * S], [0, Math.PI, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', cabinSwayPivot, [0.36 * S, toSwayY(L.floorY + 0.44 * S), L.cabinHalfL - 0.30 * S], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', cabinSwayPivot, [-0.36 * S, toSwayY(L.floorY + 0.44 * S), -(L.cabinHalfL - 0.30 * S)], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', cabinSwayPivot, [0.36 * S, toSwayY(L.floorY + 0.44 * S), -(L.cabinHalfL - 0.30 * S)], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cable_anchor_front', chassisPivot, [0, L.trolleyY + L.rWheel - 0.026 * S, L.cableLen * 0.5], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('cable_anchor_rear', chassisPivot, [0, L.trolleyY + L.rWheel - 0.026 * S, -L.cableLen * 0.5], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(cabinSwayPivot, { name: 'col_cabin_body', type: 'box', parentNode: cabinSwayPivot, layer: 'vehicle' });
    addAutoCollider(bogieBeam, { name: 'col_trolley_bogie', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}