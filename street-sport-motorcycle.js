// Asset: street_sport_motorcycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hero-stylized sportbike / naked streetfighter with steerable USD forks, swingarm monoshock & retractable kickstand.
// Rig: wheeled_vehicle (chassis_pivot -> steer_front_pivot -> wheel_front_pivot, swingarm_pivot -> wheel_rear_pivot, kickstand_pivot).

export const meta = {
    id: 'street_sport_motorcycle',
    name: 'Street Sport Motorcycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_fork', 'retractable_kickstand'],
    sceneTags: ['vehicle', 'motorcycle', 'sportbike', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_apex', options: ['crimson_apex', 'cobalt_street', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.46, min: 1.34, max: 1.58, step: 0.06 },
        hasFullFairing: { type: 'boolean', group: 'structure', default: true },
        kickstandDeploy: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Superbike', values: { colorway: 'crimson_apex', accentColor: '', wheelbase: 1.46, hasFullFairing: true, kickstandDeploy: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Streetfighter', values: { colorway: 'cobalt_street', accentColor: '', wheelbase: 1.34, hasFullFairing: false, kickstandDeploy: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tourer Parked', values: { colorway: 'crimson_apex', accentColor: '', wheelbase: 1.58, hasFullFairing: true, kickstandDeploy: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Naked', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', wheelbase: 1.46, hasFullFairing: false, kickstandDeploy: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Track Edition', values: { colorway: 'cobalt_street', accentColor: '#FF9E2C', wheelbase: 1.52, hasFullFairing: true, kickstandDeploy: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['racing_helmet_prop', 'city_asphalt_road', 'motorcycle_garage_rack', 'street_racer_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_apex', 'cobalt_street', 'obsidian_stealth'], 'crimson_apex');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.34, 1.58, 1.46);
    const hasFullFairing = options.hasFullFairing !== undefined ? Boolean(options.hasFullFairing) : true;
    const kickstandDeploy = clamp(options.kickstandDeploy, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasFullFairing, kickstandDeploy, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_apex: { body: '#C93B4B', trim: '#252A34', frame: '#3A414A', rim: '#D4A24C', caliper: '#FFBE0B', fork: '#D4A24C', light: '#EEF5FB', accent: '#FF9E2C' },
        cobalt_street: { body: '#2F6FD6', trim: '#20242C', frame: '#454E5A', rim: '#C2CDD8', caliper: '#E63946', fork: '#C9973E', light: '#EEF5FB', accent: '#00E5FF' },
        obsidian_stealth: { body: '#2B303A', trim: '#171A21', frame: '#323842', rim: '#6E7682', caliper: '#00E5FF', fork: '#525964', light: '#00E5FF', accent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_apex;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const halfWB = wheelbase * 0.5 * S;
    const L = strictLayout({
        S,
        rWheelF: 0.31 * S,
        rWheelR: 0.32 * S,
        tireWF: 0.14 * S,
        tireWR: 0.20 * S,
        frontAxleZ: halfWB,
        rearAxleZ: -halfWB,
        groundClearance: 0.17 * S,
        headstockY: 0.89 * S,
        headstockZ: halfWB - 0.29 * S,
        forkHalfW: 0.115 * S,
        frameHalfW: 0.135 * S,
        swingPivotY: 0.36 * S,
        swingPivotZ: -0.22 * S,
        swingRearX: 0.135 * S,
        seatY: 0.80 * S,
        seatZ: -0.26 * S,
        tankTopY: 1.03 * S,
        barHalfW: 0.37 * S,
        rForkUpper: 0.028 * S,
        rForkLower: 0.021 * S,
        rExhaust: 0.052 * S
    });

    const matBody = makeMat('mat_moto_body', 'primary_surface', { color: pal.body, roughness: 0.20, metalness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12 });
    const matTrim = makeMat('mat_moto_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.06, microKind: 'carbon_weave' });
    const matFrame = makeMat('mat_moto_frame', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78 });
    const matEngine = makeMat('mat_moto_engine', 'metal_hardware', { color: '#4E5560', roughness: 0.46, metalness: 0.50, hdrMetalness: 0.80 });
    const matChrome = makeMat('mat_moto_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matForkGold = makeMat('mat_moto_fork_gold', 'metal_hardware', { color: pal.fork, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88 });
    const matSeat = makeMat('mat_moto_seat', 'cloth_accent', { color: '#26282E', roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matGrip = makeMat('mat_moto_grip', 'secondary_trim', { color: '#1E2127', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_moto_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_moto_rim', 'metal_hardware', { color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_moto_rotor', 'metal_hardware', { color: '#78808C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_moto_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_moto_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_moto_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_moto_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matAmber = makeMat('mat_moto_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const dashDecalMat = makeCanvasDecal('mat_moto_tft_dash', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#24344D';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.62, h * 0.44, Math.PI * 1.1, Math.PI * 1.9);
        ctx.strokeStyle = '#1E2D42';
        ctx.lineWidth = 22;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.62, h * 0.44, Math.PI * 1.1, Math.PI * 1.72);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 22;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('188', w * 0.46, h * 0.68, w * 0.52);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('KM/H', w * 0.46, h * 0.84, w * 0.35);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 72px sans-serif';
        ctx.fillText('4', w * 0.82, h * 0.72, w * 0.16);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(36, h * 0.82, w * 0.22, 16);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const liveryDecalMat = makeCanvasDecal('mat_moto_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(24, h * 0.28);
        ctx.lineTo(w * 0.92, h * 0.16);
        ctx.lineTo(w * 0.86, h * 0.36);
        ctx.lineTo(18, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(32, h * 0.52);
        ctx.lineTo(w * 0.82, h * 0.42);
        ctx.lineTo(w * 0.78, h * 0.56);
        ctx.lineTo(28, h * 0.64);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#171A21';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('R-01', w * 0.52, h * 0.86, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.25, metalness: 0.10 });

    const plateDecalMat = makeCanvasDecal('mat_moto_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F4F8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.strokeStyle = '#1E232B';
        ctx.lineWidth = 10;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#1A1E26';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OP-3D', w * 0.5, h * 0.74, w * 0.84);
    }, { width: 256, height: 160, transparent: false, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_apex;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_moto_body) matByName.mat_moto_body.color.set(p.body);
        if (matByName.mat_moto_trim) matByName.mat_moto_trim.color.set(p.trim);
        if (matByName.mat_moto_frame) matByName.mat_moto_frame.color.set(p.frame);
        if (matByName.mat_moto_rim) matByName.mat_moto_rim.color.set(p.rim);
        if (matByName.mat_moto_caliper) matByName.mat_moto_caliper.color.set(p.caliper);
        if (matByName.mat_moto_fork_gold) matByName.mat_moto_fork_gold.color.set(p.fork);
        if (matByName.mat_moto_headlight) {
            matByName.mat_moto_headlight.color.set(lx);
            setDayEmissive(matByName.mat_moto_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_moto_headlight, lx, 1.65);
        }
    });

    // ---- 1. Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-20, 20] }
    }));

    // ---- 2. Engine Block, Crankcase, Covers & Radiator ----
    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.42 * S, 0.032 * S, 2, 2.4)), matEngine));
    crankcase.position.set(0, L.groundClearance + 0.18 * S, 0.04 * S);
    const cylinderBlock = makeMesh('engine_cylinder_block', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.3)), matEngine);
    cylinderBlock.position.set(0, L.groundClearance + 0.38 * S, 0.14 * S);
    cylinderBlock.rotation.x = 0.38;
    const valveCover = makeMesh('engine_valve_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.27 * S, 0.075 * S, 0.21 * S, 0.018 * S, 2, 2.4)), matTrim);
    valveCover.position.set(0, L.groundClearance + 0.50 * S, 0.19 * S);
    valveCover.rotation.x = 0.38;
    const oilPan = makeMesh('engine_oil_pan', makeRoundedBox(0.22 * S, 0.08 * S, 0.34 * S, 0.016 * S, 2, 2.4), matTrim);
    oilPan.position.set(0, L.groundClearance + 0.04 * S, 0.04 * S);
    chassisPivot.add(crankcase, cylinderBlock, valveCover, oilPan);

    const coverGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.024 * S], [0.078 * S, 0.044 * S], [0, 0.044 * S]], 12);
    const clutchCover = makeMesh('engine_clutch_cover', coverGeo, matTrim);
    clutchCover.rotation.z = Math.PI * 0.5;
    clutchCover.position.set(-0.135 * S, L.groundClearance + 0.17 * S, 0.02 * S);
    const statorCover = makeMesh('engine_stator_cover', coverGeo, matTrim);
    statorCover.rotation.z = -Math.PI * 0.5;
    statorCover.position.set(0.135 * S, L.groundClearance + 0.17 * S, 0.08 * S);
    chassisPivot.add(clutchCover, statorCover);
    coverGeo.dispose();

    const radiator = makeMesh('front_radiator', makeRecessedPanel(0.30 * S, 0.26 * S, 0.065 * S, 0.022 * S, 0.030 * S, 0.008 * S), matTrim);
    radiator.position.set(0, L.groundClearance + 0.38 * S, L.headstockZ - 0.06 * S);
    radiator.rotation.x = 0.32;
    chassisPivot.add(radiator);

    // ---- 3. Sculpted Trellis Frame & Subframe ----
    const headstockBarrelGeo = makeLatheProfile([[0, -0.09 * S], [0.042 * S, -0.09 * S], [0.042 * S, 0.09 * S], [0, 0.09 * S]], 12);
    const headstockBarrel = makeMesh('frame_headstock', headstockBarrelGeo, matFrame);
    headstockBarrel.position.set(0, L.headstockY, L.headstockZ);
    headstockBarrel.rotation.x = -0.40;
    chassisPivot.add(headstockBarrel);
    headstockBarrelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mainRailGeo = makeTaperedTube([
            [sgn * 0.045 * S, L.headstockY + 0.02 * S, L.headstockZ - 0.02 * S],
            [sgn * 0.145 * S, 0.72 * S, 0.16 * S],
            [sgn * L.frameHalfW, L.swingPivotY + 0.16 * S, L.swingPivotZ + 0.04 * S],
            [sgn * L.frameHalfW, L.swingPivotY, L.swingPivotZ]
        ], [0.024 * S, 0.026 * S, 0.028 * S, 0.026 * S], 14, 8);
        chassisPivot.add(makeMesh(`frame_trellis_rail_${tag}`, mainRailGeo, matFrame));
        mainRailGeo.dispose();

        makeStrutBetween(`frame_truss_fwd_${tag}`, [sgn * 0.05 * S, L.headstockY - 0.08 * S, L.headstockZ - 0.04 * S], [sgn * 0.135 * S, 0.56 * S, 0.12 * S], 0.015 * S, matFrame, { parent: chassisPivot, embed: 0.018 * S });
        makeStrutBetween(`frame_truss_mid_${tag}`, [sgn * 0.135 * S, 0.56 * S, 0.12 * S], [sgn * L.frameHalfW, L.swingPivotY + 0.12 * S, L.swingPivotZ + 0.02 * S], 0.015 * S, matFrame, { parent: chassisPivot, embed: 0.018 * S });
        makeStrutBetween(`subframe_upper_${tag}`, [sgn * 0.12 * S, L.swingPivotY + 0.24 * S, L.swingPivotZ + 0.02 * S], [sgn * 0.085 * S, L.seatY + 0.08 * S, L.rearAxleZ - 0.14 * S], 0.016 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`subframe_lower_${tag}`, [sgn * L.frameHalfW, L.swingPivotY + 0.06 * S, L.swingPivotZ], [sgn * 0.095 * S, L.seatY - 0.02 * S, L.rearAxleZ + 0.06 * S], 0.014 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });

        // Rider footpeg rearsets
        const pegBracket = makeMesh(`footpeg_bracket_${tag}`, makeRoundedBox(0.028 * S, 0.08 * S, 0.12 * S, 0.008 * S, 2, 2.4), matChrome);
        pegBracket.position.set(sgn * (L.frameHalfW + 0.025 * S), L.swingPivotY - 0.04 * S, L.swingPivotZ - 0.06 * S);
        chassisPivot.add(pegBracket);
        makeStrutBetween(`footpeg_pin_${tag}`, [sgn * (L.frameHalfW + 0.03 * S), L.swingPivotY - 0.05 * S, L.swingPivotZ - 0.08 * S], [sgn * (L.frameHalfW + 0.12 * S), L.swingPivotY - 0.04 * S, L.swingPivotZ - 0.08 * S], 0.013 * S, matGrip, { parent: chassisPivot, embed: 0.012 * S });
    }
    makeStrutBetween('gear_shifter_lever', [L.frameHalfW + 0.04 * S, L.swingPivotY - 0.06 * S, L.swingPivotZ - 0.04 * S], [L.frameHalfW + 0.08 * S, L.swingPivotY - 0.08 * S, L.swingPivotZ + 0.08 * S], 0.008 * S, matChrome, { parent: chassisPivot, embed: 0.01 * S });
    makeStrutBetween('rear_brake_pedal', [-L.frameHalfW - 0.04 * S, L.swingPivotY - 0.06 * S, L.swingPivotZ - 0.04 * S], [-L.frameHalfW - 0.08 * S, L.swingPivotY - 0.07 * S, L.swingPivotZ + 0.09 * S], 0.009 * S, matChrome, { parent: chassisPivot, embed: 0.01 * S });

    // ---- 4. Sculpted Fuel Tank, Cap, Seat & Tail Cowl ----
    const tankGeo = makeLoftSurface([
        [0, 0.78 * S, -0.10 * S],
        [0, 0.87 * S, 0.06 * S],
        [0, 0.91 * S, 0.24 * S],
        [0, 0.88 * S, 0.40 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.09 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.19 * S, scaleY: 0.15 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.13 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.08 * S }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const fuelTank = markNamedPart(makeMesh('fuel_tank', tankGeo, matBody));
    chassisPivot.add(fuelTank);
    tankGeo.dispose();

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.014 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const fuelCap = makeMesh('fuel_cap', fuelCapGeo, matChrome);
    fuelCap.position.set(0, L.tankTopY - 0.015 * S, 0.18 * S);
    fuelCap.rotation.x = 0.08;
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const riderSeat = markNamedPart(makeMesh('rider_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.075 * S, 0.38 * S, 0.028 * S, 2, 2.3, 0.86)), matSeat));
    riderSeat.position.set(0, L.seatY - 0.01 * S, L.seatZ);
    riderSeat.rotation.x = -0.09;
    chassisPivot.add(riderSeat);

    const tailCowlGeo = makeLoftSurface([
        [0, L.seatY + 0.01 * S, L.seatZ - 0.16 * S],
        [0, L.seatY + 0.09 * S, L.rearAxleZ + 0.06 * S],
        [0, L.seatY + 0.13 * S, L.rearAxleZ - 0.18 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.13 * S, scaleY: 0.08 * S },
        { t: 0.55, profile: 'd_trim', scaleX: 0.115 * S, scaleY: 0.075 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.055 * S, scaleY: 0.04 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const tailCowl = markNamedPart(makeMesh('tail_cowl', tailCowlGeo, matBody));
    chassisPivot.add(tailCowl);
    tailCowlGeo.dispose();

    const pillionPad = makeMesh('pillion_seat_pad', makeRoundedBox(0.18 * S, 0.045 * S, 0.22 * S, 0.018 * S, 2, 2.4), matSeat);
    pillionPad.position.set(0, L.seatY + 0.125 * S, L.rearAxleZ + 0.06 * S);
    pillionPad.rotation.x = -0.18;
    chassisPivot.add(pillionPad);

    const tlBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.16 * S, 0.055 * S, 0.045 * S, 0.012 * S, 0.020 * S, 0.005 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.seatY + 0.12 * S, L.rearAxleZ - 0.18 * S);
    const tlLens = makeMesh('taillight_lens', makeRoundedBox(0.13 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    tlLens.position.set(0, L.seatY + 0.12 * S, L.rearAxleZ - 0.198 * S);
    chassisPivot.add(tlBezel, tlLens);

    // Rear license plate hanger + decal + twin blinkers
    makeStrutBetween('plate_hanger_arm', [0, L.seatY + 0.06 * S, L.rearAxleZ - 0.08 * S], [0, L.seatY - 0.12 * S, L.rearAxleZ - 0.26 * S], 0.014 * S, matTrim, { parent: chassisPivot, embed: 0.015 * S });
    const plateBacking = makeMesh('license_plate_backing', makeRoundedBox(0.16 * S, 0.105 * S, 0.014 * S, 0.005 * S, 1, 2.6), matTrim);
    plateBacking.position.set(0, L.seatY - 0.14 * S, L.rearAxleZ - 0.275 * S);
    plateBacking.rotation.x = -0.42;
    chassisPivot.add(plateBacking);
    mountSurfaceDecal('license_plate_decal', plateBacking, plateDecalMat, [0.145 * S, 0.092 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const blinker = makeMesh(`rear_blinker_${tag}`, makeRoundedBox(0.045 * S, 0.022 * S, 0.028 * S, 0.007 * S, 1, 2.5), matAmber, false);
        blinker.position.set(sgn * 0.115 * S, L.seatY - 0.085 * S, L.rearAxleZ - 0.24 * S);
        chassisPivot.add(blinker);
    }

    // ---- 5. Right-Side (-X) Swept Exhaust System (Hero Asymmetry) ----
    const headerGeo = makeTaperedTube([
        [-0.06 * S, L.groundClearance + 0.34 * S, 0.24 * S],
        [-0.12 * S, L.groundClearance + 0.12 * S, 0.22 * S],
        [-0.14 * S, L.groundClearance + 0.06 * S, -0.10 * S],
        [-0.19 * S, L.groundClearance + 0.18 * S, -0.36 * S]
    ], [0.024 * S, 0.025 * S, 0.028 * S, 0.032 * S], 14, 8);
    chassisPivot.add(makeMesh('exhaust_header_pipe', headerGeo, matChrome));
    headerGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [L.rExhaust, 0.05 * S], [L.rExhaust * 1.08, 0.38 * S],
        [L.rExhaust * 0.85, 0.44 * S], [0.028 * S, 0.44 * S], [0, 0.41 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler', mufflerGeo, matChrome));
    muffler.position.set(-0.20 * S, L.groundClearance + 0.20 * S, -0.38 * S);
    muffler.rotation.set(0.42, -0.09, 0);
    chassisPivot.add(muffler);
    mufflerGeo.dispose();

    const mufflerCap = makeMesh('exhaust_carbon_tip', makeRoundedBox(0.088 * S, 0.088 * S, 0.075 * S, 0.024 * S, 2, 2.4), matTrim);
    mufflerCap.position.set(-0.235 * S, L.groundClearance + 0.36 * S, -0.76 * S);
    mufflerCap.rotation.set(0.42, -0.09, 0);
    chassisPivot.add(mufflerCap);

    // ---- 6. Conditional Structure: Full Sport Fairing vs. Naked Streetfighter ----
    if (hasFullFairing) {
        const noseCowl = markNamedPart(makeMesh('aero_nose_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.30 * S, 0.34 * S, 0.065 * S, 2, 2.2, 0.84)), matBody));
        noseCowl.position.set(0, L.headstockY - 0.02 * S, L.headstockZ + 0.21 * S);
        noseCowl.rotation.x = 0.26;
        chassisPivot.add(noseCowl);

        const screenGeo = makeCurvedPatch(0.32 * S, 0.32 * S, 0.012 * S, 0.14 * S, 0.06 * S, { segX: 8, segY: 8, oval: 0.72 });
        const windscreen = markNamedPart(makeMesh('aero_windscreen', screenGeo, matGlass, false));
        windscreen.position.set(0, L.headstockY + 0.19 * S, L.headstockZ + 0.16 * S);
        windscreen.rotation.x = -0.82;
        chassisPivot.add(windscreen);
        screenGeo.dispose();

        const bellyPan = makeMesh('aero_belly_pan', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.12 * S, 0.56 * S, 0.028 * S, 2, 2.4)), matTrim);
        bellyPan.position.set(0, L.groundClearance + 0.05 * S, 0.08 * S);
        chassisPivot.add(bellyPan);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideFairing = makeMesh(`side_fairing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.42 * S, 0.54 * S, 0.022 * S, 2, 2.3)), matBody);
            sideFairing.position.set(sgn * 0.185 * S, L.groundClearance + 0.41 * S, 0.25 * S);
            sideFairing.rotation.y = sgn * 0.08;
            chassisPivot.add(sideFairing);

            const sideVent = makeMesh(`side_intake_vent_${tag}`, makeRecessedPanel(0.042 * S, 0.16 * S, 0.24 * S, 0.016 * S, 0.022 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
            sideVent.position.set(sgn * 0.205 * S, L.groundClearance + 0.44 * S, 0.28 * S);
            sideVent.rotation.y = sgn * 0.08;
            chassisPivot.add(sideVent);

            const winglet = makeMesh(`aero_winglet_${tag}`, makeRoundedBox(0.11 * S, 0.022 * S, 0.14 * S, 0.007 * S, 1, 2.6), matTrim);
            winglet.position.set(sgn * 0.23 * S, L.groundClearance + 0.56 * S, L.headstockZ + 0.14 * S);
            winglet.rotation.z = -sgn * 0.18;
            chassisPivot.add(winglet);

            const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.13 * S, 0.068 * S, 0.05 * S, 0.012 * S, 0.022 * S, 0.005 * S), matTrim);
            hlBezel.position.set(sgn * 0.105 * S, L.headstockY - 0.04 * S, L.headstockZ + 0.36 * S);
            hlBezel.rotation.set(0.18, sgn * 0.24, -sgn * 0.16);
            const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.105 * S, 0.042 * S, 0.022 * S, 0.007 * S, 1, 2.6), matLight, false);
            hlLens.position.set(sgn * 0.108 * S, L.headstockY - 0.04 * S, L.headstockZ + 0.376 * S);
            hlLens.rotation.set(0.18, sgn * 0.24, -sgn * 0.16);
            chassisPivot.add(hlBezel, hlLens);

            mountSurfaceDecal(`fairing_livery_${tag}`, sideFairing, liveryDecalMat, [0.36 * S, 0.18 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 });
        }
    } else {
        // Naked streetfighter radiator shrouds + tank livery
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shroud = makeMesh(`radiator_shroud_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.26 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matBody);
            shroud.position.set(sgn * 0.175 * S, L.groundClearance + 0.44 * S, L.headstockZ - 0.08 * S);
            shroud.rotation.y = sgn * 0.20;
            chassisPivot.add(shroud);
            mountSurfaceDecal(`shroud_livery_${tag}`, shroud, liveryDecalMat, [0.16 * S, 0.08 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 });
        }
    }

    // ---- 7. Front Steering Assembly (Steer Pivot -> USD Forks, Handlebars, TFT Dash & Front Wheel) ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headstockY, L.headstockZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
    }));

    const fWheelRelY = L.rWheelF - L.headstockY;
    const fWheelRelZ = L.frontAxleZ - L.headstockZ;

    const topClamp = makeMesh('triple_clamp_top', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.45, 0.036 * S, 0.11 * S, 0.012 * S, 2, 2.4)), matTrim);
    topClamp.position.set(0, 0.04 * S, 0.02 * S);
    const botClamp = makeMesh('triple_clamp_bottom', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.45, 0.042 * S, 0.11 * S, 0.012 * S, 2, 2.4)), matTrim);
    botClamp.position.set(0, -0.14 * S, 0.09 * S);
    steerFrontPivot.add(topClamp, botClamp);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const forkTop = [sgn * L.forkHalfW, 0.07 * S, 0.01 * S];
        const forkMid = [sgn * L.forkHalfW, fWheelRelY * 0.62, fWheelRelZ * 0.62];
        const forkAxle = [sgn * L.forkHalfW, fWheelRelY, fWheelRelZ];
        makeStrutBetween(`fork_upper_${tag}`, forkTop, forkMid, L.rForkUpper, matForkGold, { parent: steerFrontPivot, embed: 0.015 * S });
        makeStrutBetween(`fork_lower_${tag}`, forkMid, forkAxle, L.rForkLower, matChrome, { parent: steerFrontPivot, embed: 0.02 * S });

        const axleFoot = makeMesh(`fork_axle_foot_${tag}`, makeRoundedBox(0.042 * S, 0.075 * S, 0.068 * S, 0.012 * S, 2, 2.4), matTrim);
        axleFoot.position.set(sgn * L.forkHalfW, fWheelRelY + 0.015 * S, fWheelRelZ);
        steerFrontPivot.add(axleFoot);

        // Clip-on handlebars, grips, levers & mirrors
        const barStart = [sgn * (L.forkHalfW - 0.01 * S), 0.055 * S, 0.01 * S];
        const barEnd = [sgn * L.barHalfW, 0.015 * S, -0.095 * S];
        makeStrutBetween(`handlebar_${tag}`, barStart, barEnd, 0.014 * S, matTrim, { parent: steerFrontPivot, embed: 0.012 * S });
        makeStrutBetween(`hand_grip_${tag}`, [sgn * (L.barHalfW - 0.12 * S), 0.032 * S, -0.052 * S], barEnd, 0.019 * S, matGrip, { parent: steerFrontPivot, embed: 0.008 * S });
        makeStrutBetween(`brake_lever_${tag}`, [sgn * (L.barHalfW - 0.12 * S), 0.030 * S, -0.010 * S], [sgn * (L.barHalfW - 0.02 * S), 0.018 * S, -0.038 * S], 0.006 * S, matChrome, { parent: steerFrontPivot, embed: 0.008 * S });

        const mirrorTip = [sgn * (L.barHalfW + 0.03 * S), 0.165 * S, -0.02 * S];
        makeStrutBetween(`mirror_stem_${tag}`, [sgn * (L.barHalfW - 0.13 * S), 0.045 * S, -0.03 * S], mirrorTip, 0.007 * S, matTrim, { parent: steerFrontPivot, embed: 0.01 * S });
        const mirrorHead = makeMesh(`mirror_head_${tag}`, makeRoundedBox(0.115 * S, 0.065 * S, 0.028 * S, 0.014 * S, 2, 2.4), matTrim);
        mirrorHead.position.set(mirrorTip[0], mirrorTip[1], mirrorTip[2]);
        mirrorHead.rotation.y = -sgn * 0.25;
        const mirrorFace = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.096 * S, 0.048 * S, 0.008 * S, 0.006 * S, 1, 2.6), matGlass, false);
        mirrorFace.position.set(mirrorTip[0], mirrorTip[1], mirrorTip[2] - 0.014 * S);
        mirrorFace.rotation.y = -sgn * 0.25;
        steerFrontPivot.add(mirrorHead, mirrorFace);
    }

    // Front axle bridge & sculpted mudguard fender (strictly clear of front tire)
    makeStrutBetween('front_axle_shaft', [-L.forkHalfW, fWheelRelY, fWheelRelZ], [L.forkHalfW, fWheelRelY, fWheelRelZ], 0.020 * S, matChrome, { parent: steerFrontPivot });
    const fFenderGeo = new THREE.TorusGeometry(L.rWheelF + 0.038 * S, 0.032 * S, 6, 14, Math.PI * 0.44);
    fFenderGeo.rotateY(Math.PI * 0.5);
    const fFender = makeMesh('front_mudguard_fender', fFenderGeo, matBody);
    fFender.scale.set(2.4, 1.0, 1.0);
    fFender.rotation.x = -0.35;
    fFender.position.set(0, fWheelRelY, fWheelRelZ);
    steerFrontPivot.add(fFender);
    fFenderGeo.dispose();

    // Naked Streetfighter fork-mounted headlight pod when full fairing is off
    if (!hasFullFairing) {
        const podHousing = markNamedPart(makeMesh('naked_headlight_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.17 * S, 0.14 * S, 0.038 * S, 2, 2.3)), matTrim));
        podHousing.position.set(0, -0.06 * S, 0.16 * S);
        const podLens = makeMesh('naked_headlight_lens', makeRoundedBox(0.17 * S, 0.11 * S, 0.028 * S, 0.018 * S, 2, 2.5), matLight, false);
        podLens.position.set(0, -0.06 * S, 0.225 * S);
        const flyscreen = makeMesh('naked_flyscreen', makeRoundedBox(0.20 * S, 0.13 * S, 0.018 * S, 0.008 * S, 2, 2.4), matGlass, false);
        flyscreen.position.set(0, 0.095 * S, 0.13 * S);
        flyscreen.rotation.x = -0.52;
        steerFrontPivot.add(podHousing, podLens, flyscreen);
    }

    // 512px TFT Instrument Cluster
    const tftHousing = markNamedPart(makeMesh('tft_dash_housing', makeRecessedPanel(0.17 * S, 0.095 * S, 0.032 * S, 0.012 * S, 0.010 * S, 0.005 * S), matTrim));
    tftHousing.position.set(0, 0.105 * S, 0.065 * S);
    tftHousing.rotation.set(-0.55, Math.PI, 0);
    steerFrontPivot.add(tftHousing);
    mountSurfaceDecal('tft_dash_screen', tftHousing, dashDecalMat, [0.142 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.004 });

    // Front Wheel Pivot
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, fWheelRelY, fWheelRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheelF, tireW: L.tireWF, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 8. Rear Swingarm, Drive Chain, Monoshock Piston & Rear Wheel ----
    const swingarmPivot = markNamedPart(mountPivotAtLocal('swingarm_pivot', chassisPivot, [0, L.swingPivotY, L.swingPivotZ], {
        role: 'suspension_arm', axes: ['x'], limitsDeg: { x: [-10, 12] }
    }));
    const rWheelRelY = L.rWheelR - L.swingPivotY;
    const rWheelRelZ = L.rearAxleZ - L.swingPivotZ;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`swingarm_beam_${tag}`, [sgn * L.frameHalfW, 0, 0], [sgn * L.swingRearX, rWheelRelY, rWheelRelZ], [0.026 * S, 0.022 * S], matFrame, { parent: swingarmPivot, embed: 0.018 * S });
    }
    makeStrutBetween('rear_axle_shaft', [-L.swingRearX, rWheelRelY, rWheelRelZ], [L.swingRearX, rWheelRelY, rWheelRelZ], 0.022 * S, matChrome, { parent: swingarmPivot });

    const rHuggerGeo = new THREE.TorusGeometry(L.rWheelR + 0.036 * S, 0.034 * S, 6, 12, Math.PI * 0.36);
    rHuggerGeo.rotateY(Math.PI * 0.5);
    const rHugger = makeMesh('rear_tire_hugger', rHuggerGeo, matTrim);
    rHugger.scale.set(2.9, 1.0, 1.0);
    rHugger.rotation.x = 0.25;
    rHugger.position.set(0, rWheelRelY, rWheelRelZ);
    swingarmPivot.add(rHugger);
    rHuggerGeo.dispose();

    // Left-side (+X) drive chain & sprocket (mechanical asymmetry)
    makeStrutBetween('drive_chain_upper', [L.frameHalfW - 0.01 * S, 0.04 * S, 0.04 * S], [L.swingRearX - 0.01 * S, rWheelRelY + 0.08 * S, rWheelRelZ], 0.011 * S, matChrome, { parent: swingarmPivot, embed: 0.01 * S });
    makeStrutBetween('drive_chain_lower', [L.frameHalfW - 0.01 * S, -0.05 * S, 0.04 * S], [L.swingRearX - 0.01 * S, rWheelRelY - 0.08 * S, rWheelRelZ], 0.011 * S, matChrome, { parent: swingarmPivot, embed: 0.01 * S });
    const sprocketGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.014 * S], [0, 0.014 * S]], 14);
    const rearSprocket = makeMesh('rear_drive_sprocket', sprocketGeo, matChrome);
    rearSprocket.rotation.z = -Math.PI * 0.5;
    rearSprocket.position.set(L.swingRearX - 0.025 * S, rWheelRelY, rWheelRelZ);
    swingarmPivot.add(rearSprocket);
    sprocketGeo.dispose();

    // Coupled telescoping monoshock absorber bridging chassisPivot -> swingarmPivot
    buildTelescopingPiston(
        'rear_monoshock',
        chassisPivot, [0, L.swingPivotY + 0.28 * S, L.swingPivotZ + 0.02 * S],
        swingarmPivot, [0, 0.06 * S, rWheelRelZ * 0.36],
        [0.026 * S, 0.014 * S],
        { cylinder: matCaliper, rod: matChrome },
        { embed: 0.015 * S }
    );

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', swingarmPivot, [0, rWheelRelY, rWheelRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, {
        scale: S, wheelR: L.rWheelR, tireW: L.tireWR, side: 'r', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 9. Retractable Left-Side (+X) Kickstand ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.frameHalfW + 0.01 * S, L.groundClearance + 0.05 * S, -0.14 * S], {
        role: 'kickstand_hinge', axes: ['x', 'z'], limitsDeg: { x: [-70, 0], z: [0, 32] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', {
        rot: [-(1.0 - kickstandDeploy) * 1.18, 0, kickstandDeploy * 0.42]
    });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0, -0.24 * S, 0], 0.012 * S, matTrim, { parent: kickstandOffset, embed: 0.012 * S });
    const kickstandFoot = makeMesh('kickstand_foot_pad', makeRoundedBox(0.052 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.6), matTrim);
    kickstandFoot.position.set(0, -0.245 * S, 0);
    kickstandOffset.add(kickstandFoot);

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.03 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [-0.24 * S, L.groundClearance + 0.37 * S, -0.80 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('saddlebag_l', chassisPivot, [0.16 * S, L.seatY + 0.04 * S, L.rearAxleZ + 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_moto_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerFrontPivot, { name: 'col_moto_front_fork', type: 'box', parentNode: steerFrontPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheelF.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}