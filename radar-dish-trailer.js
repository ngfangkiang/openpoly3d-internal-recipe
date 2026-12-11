// Asset: radar_dish_trailer | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical Mobile Radar Dish Trailer: tandem-axle chassis, A-frame tow hitch, generator & PPI console, 360° slewing radar dish with hydraulic elevation piston.

export const meta = {
    id: 'radar_dish_trailer',
    name: 'Tactical Radar Dish Trailer',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotary_machinery'],
    sceneTags: ['radar', 'trailer', 'military', 'dish', 'comms', 'tactical', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'arctic_radar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.08 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        dishElevation: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Field Array', values: { colorway: 'olive_tactical', accentColor: '', dishRadius: 0.88, hasOutriggers: true, dishElevation: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Tow Transit', values: { colorway: 'desert_sand', accentColor: '', dishRadius: 0.72, hasOutriggers: false, dishElevation: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Arctic Long-Range', values: { colorway: 'arctic_radar', accentColor: '', dishRadius: 1.04, hasOutriggers: true, dishElevation: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Active Sweep', values: { colorway: 'olive_tactical', accentColor: '#00E5FF', dishRadius: 0.96, hasOutriggers: true, dishElevation: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Angle Mobile', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', dishRadius: 0.88, hasOutriggers: false, dishElevation: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mobile_command_truck', 'field_comms_tower', 'portable_generator_trailer', 'anti_air_missile_battery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_radar'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.72, 1.04, 0.88);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const dishElevation = clamp(options.dishElevation, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, hasOutriggers, dishElevation, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { body: '#4A5743', dish: '#D8DFD4', frame: '#2E343B', trim: '#22262C', rim: '#5A6652', glow: '#00E5FF', stripe: '#D4A24C' },
        desert_sand: { body: '#C4A77D', dish: '#EDE5D5', frame: '#3C3630', trim: '#2A2520', rim: '#9C8360', glow: '#FF9E2C', stripe: '#C94A2A' },
        arctic_radar: { body: '#D9E4EC', dish: '#F2F6FA', frame: '#384350', trim: '#222933', rim: '#8FA0B0', glow: '#00E5FF', stripe: '#E66A2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const elevRad = THREE.MathUtils.degToRad(16 + dishElevation * 38);

    const L = strictLayout({
        S,
        length: 3.16 * S,
        width: 1.72 * S,
        groundClearance: 0.28 * S,
        deckY: 0.76 * S,
        rWheel: 0.36 * S,
        tireW: 0.24 * S,
        trackHalfW: 0.76 * S,
        frontAxleZ: 0.32 * S,
        rearAxleZ: -0.60 * S,
        genZ: 1.08 * S,
        genW: 1.38 * S,
        genH: 0.62 * S,
        genD: 0.78 * S,
        turretZ: -0.46 * S,
        turretY: 1.56 * S,
        trunnionLocalY: 0.42 * S,
        rDish: dishRadius * S,
        dishDepth: dishRadius * 0.26 * S,
        elevRad,
        hasOutriggers
    });

    const matBody = makeMat('mat_radar_body', 'primary_surface', { color: pal.body, roughness: 0.50, metalness: 0.14, microKind: 'panel_lines' });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', { color: pal.dish, roughness: 0.34, metalness: 0.18, hdrClearcoat: 0.32 });
    const matFrame = makeMat('mat_radar_frame', 'metal_hardware', { color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal' });
    const matChrome = makeMat('mat_radar_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matStripe = makeMat('mat_radar_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.44, metalness: 0.18 });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matTire = makeMat('mat_radar_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_radar_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_radar_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_radar_caliper', 'secondary_trim', { color: pal.stripe, roughness: 0.32, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_radar_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matRadarScope = makeCanvasDecal('mat_radar_scope', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D171C';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.52;
        const rad = w * 0.36;
        ctx2d.strokeStyle = '#1E4A52';
        ctx2d.lineWidth = 4;
        for (const f of [0.33, 0.66, 1.0]) {
            ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * f, 0, Math.PI * 2); ctx2d.stroke();
        }
        ctx2d.beginPath(); ctx2d.moveTo(cx - rad, cy); ctx2d.lineTo(cx + rad, cy); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy - rad); ctx2d.lineTo(cx, cy + rad); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.72, cy - rad * 0.64); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (const [bx, by] of [[0.32, -0.28], [-0.42, 0.22], [0.18, 0.45]]) {
            ctx2d.beginPath(); ctx2d.arc(cx + bx * rad, cy + by * rad, 8, 0, Math.PI * 2); ctx2d.fill();
        }
        ctx2d.fillStyle = '#B8E8F0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('X-BAND TRACKING', 28, 42, w - 56);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('AZ 360  EL LIVE', 28, h - 22, w - 56);
    }, { width: 512, height: 512, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });

    const matUnitStencil = makeCanvasDecal('mat_radar_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(36, h - 66, w - 72, 26);
        ctx2d.fillStyle = '#EEF4F8';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.fillText('RAD-09', 48, 102, w - 96);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RF HAZARD ZONE', 48, 148, w - 96);
    }, { width: 512, height: 256, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_body) matByName.mat_radar_body.color.set(p.body);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_rim) matByName.mat_radar_rim.color.set(p.rim);
        if (matByName.mat_radar_stripe) matByName.mat_radar_stripe.color.set(p.stripe);
        if (matByName.mat_radar_caliper) matByName.mat_radar_caliper.color.set(p.stripe);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.32);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
        if (matByName.mat_radar_scope) {
            setDayEmissive(matByName.mat_radar_scope, g, 0.28);
            setNightEmissive(matByName.mat_radar_scope, g, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Primary flatbed trailer chassis with recessed tandem wheel arches
    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.deckY,
        hoodSlopeDrop: 0.0, trunkSlopeDrop: 0.0,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('trailer_chassis_hull', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Raised perimeter deck trim & ribbed top walkway
    const deckCap = makeMesh('trailer_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.055 * S, L.length * 0.97, 0.014 * S, 2, 2.5)), matFrame);
    deckCap.position.set(0, L.deckY + 0.022 * S, 0);
    chassisPivot.add(deckCap);

    // Front A-Frame tow drawbar & forged lunette hitch (+Z)
    const hitchZ = L.length * 0.5 + 0.86 * S;
    const hitchY = L.groundClearance + 0.16 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`tow_drawbar_${tag}`, [sgn * 0.44 * S, hitchY, L.length * 0.5 - 0.06 * S], [sgn * 0.05 * S, hitchY, hitchZ - 0.08 * S], [0.048 * S, 0.040 * S], matFrame, { parent: chassisPivot });
    }
    const drawbarCross = makeMesh('tow_drawbar_cross', makeRoundedBox(0.54 * S, 0.07 * S, 0.10 * S, 0.014 * S, 1, 2.5), matFrame);
    drawbarCross.position.set(0, hitchY, L.length * 0.5 + 0.34 * S);
    const hitchCoupler = makeMesh('tow_hitch_coupler', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.22 * S, 0.02 * S, 2, 2.5)), matFrame);
    hitchCoupler.position.set(0, hitchY, hitchZ - 0.04 * S);
    const lunetteGeo = new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 16);
    lunetteGeo.rotateX(Math.PI * 0.5);
    const lunetteRing = markNamedPart(makeMesh('tow_lunette_ring', lunetteGeo, matChrome));
    lunetteRing.position.set(0, hitchY, hitchZ + 0.12 * S);
    lunetteGeo.dispose();
    chassisPivot.add(drawbarCross, hitchCoupler, lunetteRing);

    // Front jockey jack post & crank handle on drawbar
    const jockeyPost = makeMesh('tow_jockey_post', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.42 * S], [0.046 * S, 0.44 * S], [0.046 * S, 0.54 * S], [0, 0.54 * S]], 10), matFrame);
    jockeyPost.position.set(0, 0.06 * S, L.length * 0.5 + 0.34 * S);
    const jockeyFoot = makeMesh('tow_jockey_foot', makeRoundedBox(0.14 * S, 0.035 * S, 0.14 * S, 0.008 * S, 1, 2.5), matTrim);
    jockeyFoot.position.set(0, 0.06 * S, L.length * 0.5 + 0.34 * S);
    const jockeyCrank = makeMesh('tow_jockey_crank', makeRoundedBox(0.16 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5), matChrome);
    jockeyCrank.position.set(0.06 * S, 0.61 * S, L.length * 0.5 + 0.34 * S);
    chassisPivot.add(jockeyPost, jockeyFoot, jockeyCrank);

    // Rear bumper, taillights & tow shackles (-Z)
    const rearBumper = makeMesh('trailer_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.16 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matFrame);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.04 * S);
    const hazardBar = makeMesh('trailer_rear_hazard_bar', makeRoundedBox(0.92 * S, 0.09 * S, 0.04 * S, 0.008 * S, 1, 2.5), matStripe);
    hazardBar.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.105 * S);
    chassisPivot.add(rearBumper, hazardBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.11 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.deckY - 0.14 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.062 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.64 * S, L.deckY - 0.14 * S, -L.length * 0.5 - 0.016 * S);
        const shackle = makeMesh(`rear_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.09 * S, 0.012 * S, 1, 2.5), matChrome);
        shackle.position.set(sgn * 0.52 * S, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.12 * S);
        chassisPivot.add(tlBezel, tlLens, shackle);
    }

    // Front-deck Generator & Tactical Comms Cabinet (strictly outside radar 360° yaw sweep)
    const genHousing = markNamedPart(makeMesh('generator_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.genW, L.genH, L.genD, 0.04 * S, 2, 2.5)), matBody));
    genHousing.position.set(0, L.deckY + L.genH * 0.5 + 0.03 * S, L.genZ);
    const genRoof = makeMesh('generator_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.genW * 1.03, 0.06 * S, L.genD * 1.03, 0.016 * S, 2, 2.5)), matFrame);
    genRoof.position.set(0, L.deckY + L.genH + 0.055 * S, L.genZ);
    const genExhaust = makeMesh('generator_exhaust_stack', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.24 * S], [0.056 * S, 0.28 * S], [0.034 * S, 0.30 * S], [0, 0.30 * S]], 10), matFrame);
    genExhaust.position.set(-0.46 * S, L.deckY + L.genH + 0.07 * S, L.genZ + 0.18 * S);
    chassisPivot.add(genHousing, genRoof, genExhaust);

    // Front louvered intake grille on generator (+Z)
    const genLouver = makeMesh('generator_front_intake', makeRecessedPanel(0.86 * S, 0.36 * S, 0.07 * S, 0.025 * S, 0.04 * S, 0.008 * S), matTrim);
    genLouver.position.set(0, L.deckY + L.genH * 0.52 + 0.03 * S, L.genZ + L.genD * 0.5 - 0.01 * S);
    chassisPivot.add(genLouver);

    // Left (+X) recessed Tactical Operator PPI Console + protective glass + 512px radar scope decal
    const consoleBezel = markNamedPart(makeMesh('operator_console_bezel', makeRecessedPanel(0.08 * S, 0.44 * S, 0.52 * S, 0.028 * S, 0.042 * S, 0.008 * S, { upAxis: '+x' }), matFrame));
    consoleBezel.position.set(L.genW * 0.5 + 0.01 * S, L.deckY + L.genH * 0.56 + 0.03 * S, L.genZ);
    const consoleGlass = makeMesh('operator_console_glass', makeRoundedBox(0.014 * S, 0.36 * S, 0.44 * S, 0.004 * S, 1, 2.5), matGlass, false);
    consoleGlass.position.set(L.genW * 0.5 + 0.046 * S, L.deckY + L.genH * 0.56 + 0.03 * S, L.genZ);
    chassisPivot.add(consoleBezel, consoleGlass);

    mountSurfaceDecal('operator_radar_scope', consoleBezel, matRadarScope, [0.40 * S, 0.34 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.005 * S, parent: chassisPivot
    });
    mountSurfaceDecal('generator_unit_stencil', genHousing, matUnitStencil, [0.56 * S, 0.28 * S], {
        face: '-x', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Asymmetric Comms Mast + Warning Beacon on front-right corner (-X, +Z) — strictly outside dish sweep
    const mastBase = makeMesh('comms_mast_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.06 * S], [0.042 * S, 0.09 * S], [0, 0.09 * S]], 10), matFrame);
    mastBase.position.set(-0.56 * S, L.deckY + L.genH + 0.07 * S, L.genZ + 0.24 * S);
    const mastPole = makeMesh('comms_whip_mast', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, 0.96 * S], [0.026 * S, 0.98 * S], [0, 1.02 * S]], 8), matChrome);
    mastPole.position.set(-0.56 * S, L.deckY + L.genH + 0.14 * S, L.genZ + 0.24 * S);
    const beaconDome = makeMesh('warning_beacon_dome', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.52 * S, L.deckY + L.genH + 0.13 * S, L.genZ + 0.22 * S);
    const beaconCollar = makeMesh('warning_beacon_collar', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 10), matFrame);
    beaconCollar.position.set(0.52 * S, L.deckY + L.genH + 0.075 * S, L.genZ + 0.22 * S);
    chassisPivot.add(mastBase, mastPole, beaconCollar, beaconDome);

    // Optional 4 Corner Stabilizer Outrigger Jacks (structure knob)
    if (hasOutriggers) {
        const jackSleeveGeo = makeRoundedBox(0.14 * S, 0.30 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        const jackRodGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, L.deckY - 0.24 * S], [0, L.deckY - 0.24 * S]], 10);
        const jackPadGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5);
        for (const [sx, sz, tag] of [
            [1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'rl'], [-1, -1, 'rr']
        ]) {
            const ox = sx * (L.width * 0.5 + 0.09 * S);
            const oz = sz > 0 ? L.length * 0.5 - 0.22 * S : -L.length * 0.5 + 0.22 * S;
            const arm = makeMesh(`outrigger_arm_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.12 * S, 0.016 * S, 1, 2.5), matFrame);
            arm.position.set(sx * (L.width * 0.5 + 0.01 * S), L.deckY - 0.10 * S, oz);
            const sleeve = makeMesh(`outrigger_sleeve_${tag}`, jackSleeveGeo, matStripe);
            sleeve.position.set(ox, L.deckY - 0.14 * S, oz);
            const rod = makeMesh(`outrigger_rod_${tag}`, jackRodGeo, matChrome);
            rod.position.set(ox, 0.03 * S, oz);
            const pad = makeMesh(`outrigger_pad_${tag}`, jackPadGeo, matFrame);
            pad.position.set(ox, 0.0225 * S, oz);
            chassisPivot.add(arm, sleeve, rod, pad);
        }
        jackSleeveGeo.dispose();
        jackRodGeo.dispose();
        jackPadGeo.dispose();
    }

    // Tandem Axles, Fender Flares & Articulated Wheels (Radial X AO)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-18, 18] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    // Heavy Slewing Pedestal Base on Rear Deck
    const pedH = L.turretY - L.deckY + 0.02 * S;
    const pedBaseGeo = makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.54 * S, 0.08 * S], [0.42 * S, 0.14 * S],
        [0.34 * S, pedH - 0.14 * S], [0.40 * S, pedH - 0.08 * S], [0.40 * S, pedH], [0, pedH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('radar_slew_pedestal', pedBaseGeo, matFrame));
    pedestal.position.set(0, L.deckY - 0.02 * S, L.turretZ);
    pedBaseGeo.dispose();
    const slewRing = makeMesh('radar_slew_ring_collar', makeLatheProfile([[0, 0], [0.43 * S, 0], [0.43 * S, 0.065 * S], [0, 0.065 * S]], 16), matStripe);
    slewRing.position.set(0, L.turretY - 0.05 * S, L.turretZ);
    chassisPivot.add(pedestal, slewRing);

    // 4 Pedestal Gusset Buttresses
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        makeStrutBetween(
            `pedestal_gusset_${i + 1}`,
            [Math.cos(ang) * 0.48 * S, L.deckY + 0.04 * S, L.turretZ + Math.sin(ang) * 0.48 * S],
            [Math.cos(ang) * 0.30 * S, L.turretY - 0.16 * S, L.turretZ + Math.sin(ang) * 0.30 * S],
            [0.042 * S, 0.034 * S], matFrame, { parent: chassisPivot }
        );
    }

    // Power conduit bridge from generator cabinet to pedestal
    makeStrutBetween('generator_power_conduit', [0, L.deckY + 0.14 * S, L.genZ - L.genD * 0.44], [0, L.deckY + 0.14 * S, L.turretZ + 0.36 * S], 0.042 * S, matTrim, { parent: chassisPivot });

    // 360° Rotating Azimuth Turret Pivot (Y-Yaw continuous radar sweep)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yokeBase = markNamedPart(makeMesh('radar_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.16 * S, 0.68 * S, 0.03 * S, 2, 2.5)), matBody));
    yokeBase.position.set(0, 0.08 * S, 0);
    turretPivot.add(yokeBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`radar_trunnion_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, 0.36 * S, 0.024 * S, 2, 2.5)), matFrame);
        cheek.position.set(sgn * 0.32 * S, 0.28 * S, 0);
        const cap = makeMesh(`radar_trunnion_cap_${tag}`, makeLatheProfile([[0, -0.04 * S], [0.085 * S, -0.04 * S], [0.085 * S, 0.04 * S], [0, 0.04 * S]], 12), matChrome);
        cap.rotation.z = Math.PI * 0.5;
        cap.position.set(sgn * 0.38 * S, L.trunnionLocalY, 0);
        turretPivot.add(cheek, cap);
    }

    // Dish Elevation Pitch Pivot (zeroed rest pose; preview elevation sunk into dishElevOffset)
    const dishPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.trunnionLocalY, 0], {
        role: 'dish_elevation', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const dishElevOffset = makeOffsetGroup(dishPitchPivot, 'dish_elev_offset', { rot: [-L.elevRad, 0, 0] });

    // Dish Elevation Cradle & Rear Transmitter Counterweight Box
    const cradleHub = markNamedPart(makeMesh('radar_dish_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.26 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matFrame));
    cradleHub.position.set(0, 0.12 * S, -0.04 * S);
    const txBox = makeMesh('radar_transmitter_box', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.32 * S, 0.28 * S, 0.028 * S, 2, 2.5)), matBody);
    txBox.position.set(0, 0.34 * S, -0.22 * S);
    dishElevOffset.add(cradleHub, txBox);

    // Rear cooling fins on transmitter housing for back_34 richness
    const txFinGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`radar_tx_fin_${f + 1}`, txFinGeo, matFrame);
        fin.position.set(0, 0.24 * S + f * 0.068 * S, -0.37 * S);
        dishElevOffset.add(fin);
    }
    txFinGeo.dispose();

    // Watertight Double-Walled Parabolic Radar Dish (concave face pointing +Z)
    const dishCenterY = 0.38 * S;
    const dishCenterZ = 0.06 * S;
    const dishPts = [];
    const dishSteps = 8;
    const wallT = 0.038 * S;
    // Inner concave parabola from center (r=0) to outer rim (r=rDish)
    for (let i = 0; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const y = u * u * L.dishDepth;
        dishPts.push([r, y]);
    }
    // Rolled lip & outer convex backing shell back to center (r=0)
    dishPts.push([L.rDish + 0.022 * S, L.dishDepth + 0.012 * S]);
    dishPts.push([L.rDish + 0.022 * S, L.dishDepth - wallT]);
    for (let i = dishSteps; i >= 0; i--) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const y = u * u * L.dishDepth - wallT * (1.0 + 0.45 * (1 - u));
        dishPts.push([r, y]);
    }
    const dishGeo = makeLatheProfile(dishPts, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, dishCenterY, dishCenterZ);
    dishGeo.dispose();
    dishElevOffset.add(dishMesh);

    // Outer perimeter reinforcement ring on dish rim
    const rimRingGeo = new THREE.TorusGeometry(L.rDish + 0.012 * S, 0.024 * S, 8, 24);
    const rimRing = makeMesh('radar_dish_rim_ring', rimRingGeo, matFrame);
    rimRing.position.set(0, dishCenterY, dishCenterZ + L.dishDepth - 0.008 * S);
    rimRingGeo.dispose();
    dishElevOffset.add(rimRing);

    // 6 Radial Structural Backing Ribs behind the dish (back_34 detail)
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const rEnd = L.rDish * 0.92;
        makeStrutBetween(
            `radar_back_rib_${i + 1}`,
            [Math.cos(ang) * 0.16 * S, dishCenterY + Math.sin(ang) * 0.16 * S, dishCenterZ - 0.06 * S],
            [Math.cos(ang) * rEnd, dishCenterY + Math.sin(ang) * rEnd, dishCenterZ + L.dishDepth * 0.78 - 0.05 * S],
            [0.028 * S, 0.020 * S], matFrame, { parent: dishElevOffset }
        );
    }

    // Focal Feed Horn & 4 Quadripod Support Struts (+Z)
    const feedZ = dishCenterZ + L.dishDepth + L.rDish * 0.56;
    const feedHornGeo = makeLatheProfile([
        [0, -0.09 * S], [0.065 * S, -0.09 * S], [0.092 * S, -0.02 * S],
        [0.072 * S, 0.08 * S], [0.048 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    feedHornGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feed_horn', feedHornGeo, matFrame));
    feedHorn.position.set(0, dishCenterY, feedZ);
    feedHornGeo.dispose();

    const feedEmitter = makeMesh('radar_feed_emitter', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    feedEmitter.position.set(0, dishCenterY, feedZ - 0.095 * S);
    dishElevOffset.add(feedHorn, feedEmitter);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rMount = L.rDish * 0.74;
        const zMount = dishCenterZ + (0.74 * 0.74) * L.dishDepth;
        makeStrutBetween(
            `feed_quadripod_${i + 1}`,
            [Math.cos(ang) * rMount, dishCenterY + Math.sin(ang) * rMount, zMount],
            [Math.cos(ang) * 0.045 * S, dishCenterY + Math.sin(ang) * 0.045 * S, feedZ + 0.01 * S],
            [0.018 * S, 0.014 * S], matChrome, { parent: dishElevOffset }
        );
    }

    // Secondary IFF Dipole Bar Array perched on top edge of parabolic dish
    const iffY = dishCenterY + L.rDish + 0.14 * S;
    const iffZ = dishCenterZ + L.dishDepth + 0.02 * S;
    const iffBar = markNamedPart(makeMesh('radar_iff_dipole_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rDish * 1.15, 0.075 * S, 0.085 * S, 0.016 * S, 2, 2.5)), matStripe));
    iffBar.position.set(0, iffY, iffZ);
    dishElevOffset.add(iffBar);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `iff_mount_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.24 * S, dishCenterY + L.rDish * 0.92, dishCenterZ + L.dishDepth * 0.85],
            [sgn * 0.24 * S, iffY - 0.02 * S, iffZ],
            0.018 * S, matFrame, { parent: dishElevOffset }
        );
    }

    // Coupled Hydraulic Elevation Piston (look_at_pair across turretPivot -> dishElevOffset)
    buildTelescopingPiston(
        'dish_elev_piston',
        turretPivot, [0, 0.14 * S, 0.28 * S],
        dishElevOffset, [0, -0.02 * S, 0.14 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 2.0 }
    );

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [L.width * 0.5 + 0.42 * S, L.groundClearance + 0.36 * S, L.genZ], [0, -Math.PI * 0.5, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', dishElevOffset, [0, dishCenterY, feedZ + 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisPivot, [0, L.deckY + 0.22 * S, L.genZ + L.genD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_trailer_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_radar_turret', type: 'box', parentNode: turretPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}