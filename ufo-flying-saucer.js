// Asset: ufo_flying_saucer | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Counter-rotating rim & core, glass cockpit interior, 3-leg landing gear, tractor beam emitter

export const meta = {
    id: 'ufo_flying_saucer',
    name: 'UFO Flying Saucer',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'flying_craft', 'tractor_beam'],
    sceneTags: ['ufo', 'saucer', 'spacecraft', 'alien', 'space', 'scifi', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_silver', options: ['classic_silver', 'area51_chrome', 'nebula_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        saucerRadius: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.15 },
        hasLandingGear: { type: 'boolean', group: 'structure', default: true },
        hasTractorBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Silver Scout', values: { colorway: 'classic_silver', accentColor: '', saucerRadius: 1.75, hasLandingGear: true, hasTractorBeam: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Disc', values: { colorway: 'area51_chrome', accentColor: '', saucerRadius: 1.45, hasLandingGear: true, hasTractorBeam: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mothership Cruiser', values: { colorway: 'nebula_obsidian', accentColor: '#FF3B6B', saucerRadius: 2.05, hasLandingGear: true, hasTractorBeam: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Abduction Hover', values: { colorway: 'classic_silver', accentColor: '#00E5FF', saucerRadius: 1.75, hasLandingGear: false, hasTractorBeam: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Flight Mode', values: { colorway: 'area51_chrome', accentColor: '#FF9E2C', saucerRadius: 1.90, hasLandingGear: false, hasTractorBeam: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_shuttle_lander', 'alien_scout_drone', 'orbital_comms_relay', 'lunar_rover_buggy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_silver', 'area51_chrome', 'nebula_obsidian'], 'classic_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const saucerRadius = clamp(options.saucerRadius, 1.45, 2.05, 1.75);
    const hasLandingGear = options.hasLandingGear !== undefined ? Boolean(options.hasLandingGear) : true;
    const hasTractorBeam = options.hasTractorBeam !== undefined ? Boolean(options.hasTractorBeam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, saucerRadius, hasLandingGear, hasTractorBeam, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_silver: { hull: '#B8C4D0', hullSec: '#7E8A98', trim: '#2E3440', hardware: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF', beacon: '#FF9E2C' },
        area51_chrome: { hull: '#DCE4EC', hullSec: '#9AA8B8', trim: '#252A34', hardware: '#B8C4D0', glass: '#7CE8C8', glow: '#39FF88', beacon: '#FF3B6B' },
        nebula_obsidian: { hull: '#3A414A', hullSec: '#525964', trim: '#1E222A', hardware: '#D4A24C', glass: '#9BA8FF', glow: '#FF3B6B', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rSaucer: saucerRadius * S,
        rInnerDeck: saucerRadius * 0.68 * S,
        rDome: 0.72 * S,
        domeH: 0.62 * S,
        hullUpperH: 0.34 * S,
        hullLowerH: 0.30 * S,
        hullY: hasLandingGear ? 0.88 * S : 0.44 * S,
        rBellyCollar: 0.54 * S,
        rCore: 0.24 * S,
        rGearFoot: 0.19 * S,
        gearFootH: 0.08 * S,
        gearSpreadR: saucerRadius * 0.62 * S,
        hasLandingGear: hasLandingGear ? 1 : 0,
        hasTractorBeam: hasTractorBeam ? 1 : 0
    });

    const matHull = makeMat('mat_ufo_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88,
        hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.18, microKind: 'panel_lines'
    });
    const matHullSpin = makeMat('mat_ufo_hull_spin', 'primary_surface', {
        color: pal.hullSec, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        hdrClearcoat: 0.40, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ufo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTrimSpin = makeMat('mat_ufo_trim_spin', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, aoAxis: 'radial_y', microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_ufo_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matPadRubber = makeMat('mat_ufo_pad', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ufo_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_ufo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_ufo_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matScreen = makeCanvasDecal('mat_ufo_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.52, h * 0.14, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SECTOR 51', w * 0.56, h * 0.36, w * 0.38);
        ctx2d.fillStyle = pal.beacon;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('GRAV LOCK', w * 0.56, h * 0.58, w * 0.38);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : pal.beacon;
            ctx2d.fillRect(w * 0.56 + b * 28, h * 0.68, 20, 26);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_ufo_hull_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('U-09', w * 0.5, h * 0.56, w * 0.52);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ufo_hull) matByName.mat_ufo_hull.color.set(p.hull);
        if (matByName.mat_ufo_hull_spin) matByName.mat_ufo_hull_spin.color.set(p.hullSec);
        if (matByName.mat_ufo_trim) matByName.mat_ufo_trim.color.set(p.trim);
        if (matByName.mat_ufo_trim_spin) matByName.mat_ufo_trim_spin.color.set(p.trim);
        if (matByName.mat_ufo_hardware) matByName.mat_ufo_hardware.color.set(p.hardware);
        if (matByName.mat_ufo_glass) matByName.mat_ufo_glass.color.set(p.glass);
        if (matByName.mat_ufo_glow) {
            matByName.mat_ufo_glow.color.set(g);
            setDayEmissive(matByName.mat_ufo_glow, g, 0.35);
            setNightEmissive(matByName.mat_ufo_glow, g, 1.65);
        }
        if (matByName.mat_ufo_beacon) {
            matByName.mat_ufo_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_ufo_beacon, p.beacon, 0.30);
            setNightEmissive(matByName.mat_ufo_beacon, p.beacon, 1.50);
        }
    });

    const hullPivot = markNamedPart(mountPivotAtLocal('hull_pivot', animGroup, [0, L.hullY, 0], {
        role: 'hover_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 10], y: [-360, 360], z: [-10, 10] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: hasLandingGear ? 0 : 0.05, bobHz: hasLandingGear ? 0 : 0.65 }
    }));

    const segSaucer = lodSeg(32, 20);
    const upperHullGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rInnerDeck * 1.12, 0.04 * S],
        [L.rInnerDeck * 1.15, 0.09 * S],
        [L.rInnerDeck * 0.96, 0.21 * S],
        [L.rDome * 1.16, L.hullUpperH],
        [L.rDome * 0.98, L.hullUpperH],
        [L.rDome * 0.94, 0.14 * S],
        [0, 0.14 * S]
    ], segSaucer, null, 34);
    const upperHull = markNamedPart(makeMesh('ufo_upper_hull', upperHullGeo, matHull));
    hullPivot.add(upperHull);
    upperHullGeo.dispose();

    const lowerHullGeo = makeLatheProfile([
        [0, -L.hullLowerH * 0.92],
        [L.rBellyCollar * 0.86, -L.hullLowerH * 0.92],
        [L.rBellyCollar, -L.hullLowerH * 1.04],
        [L.rBellyCollar * 1.16, -L.hullLowerH * 0.96],
        [L.rInnerDeck * 0.96, -0.18 * S],
        [L.rInnerDeck * 1.14, -0.05 * S],
        [L.rInnerDeck * 1.10, 0.05 * S],
        [0, 0.05 * S]
    ], segSaucer, null, 34);
    const lowerHull = markNamedPart(makeMesh('ufo_lower_hull', lowerHullGeo, matHull));
    hullPivot.add(lowerHull);
    lowerHullGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rDome * 0.95, L.hullUpperH - 0.02 * S],
        [L.rDome * 1.14, L.hullUpperH - 0.02 * S],
        [L.rDome * 1.12, L.hullUpperH + 0.06 * S],
        [L.rDome * 1.01, L.hullUpperH + 0.075 * S],
        [L.rDome * 0.95, L.hullUpperH + 0.05 * S],
        [L.rDome * 0.95, L.hullUpperH - 0.02 * S]
    ], segSaucer, null, 32);
    hullPivot.add(markNamedPart(makeMesh('ufo_cockpit_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const domePts = [[L.rDome * 1.01, L.hullUpperH + 0.04 * S]];
    const domeSteps = 10;
    for (let i = 1; i <= domeSteps; i++) {
        const a = (i / domeSteps) * Math.PI * 0.5;
        domePts.push([Math.cos(a) * L.rDome * 1.01, L.hullUpperH + 0.04 * S + Math.sin(a) * L.domeH]);
    }
    const domeGeo = makeLatheProfile(domePts, segSaucer, null, 65);
    const domeMesh = markNamedPart(makeMesh('ufo_glass_dome', domeGeo, matGlass, false));
    domeMesh.userData.aoOccluder = false;
    hullPivot.add(domeMesh);
    domeGeo.dispose();

    const cockpitFloor = makeMesh('ufo_cockpit_floor', makeLatheProfile([
        [0, 0.13 * S], [L.rDome * 0.92, 0.13 * S], [L.rDome * 0.92, 0.18 * S], [0, 0.18 * S]
    ], 18), matTrim);
    const seatBase = makeMesh('ufo_pilot_seat_base', makeRoundedBox(0.38 * S, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.4), matPadRubber);
    seatBase.position.set(0, 0.24 * S, -0.14 * S);
    const seatBack = makeMesh('ufo_pilot_seat_back', makeRoundedBox(0.36 * S, 0.42 * S, 0.10 * S, 0.03 * S, 2, 2.4), matPadRubber);
    seatBack.position.set(0, 0.46 * S, -0.30 * S);
    seatBack.rotation.x = -0.18;
    const seatHeadrest = makeMesh('ufo_pilot_headrest', makeRoundedBox(0.22 * S, 0.14 * S, 0.09 * S, 0.03 * S, 2, 2.3), matHardware);
    seatHeadrest.position.set(0, 0.70 * S, -0.34 * S);
    const consoleDesk = makeMesh('ufo_cockpit_console', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.24 * S, 0.035 * S, 2, 2.5)), matTrim);
    consoleDesk.position.set(0, 0.29 * S, 0.28 * S);
    consoleDesk.rotation.x = 0.22;
    const holoOrb = makeMesh('ufo_console_holo', new THREE.SphereGeometry(0.065 * S, 12, 10), matGlow, false);
    holoOrb.position.set(0, 0.46 * S, 0.24 * S);
    hullPivot.add(cockpitFloor, seatBase, seatBack, seatHeadrest, consoleDesk, holoOrb);

    mountSurfaceDecal('ufo_console_hud', consoleDesk, matScreen, [0.46 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: hullPivot
    });

    for (const sgn of [-1, 1]) {
        const stickGeo = makeTaperedTube([[0, 0, 0], [0, 0.13 * S, -0.02 * S]], [0.018 * S, 0.013 * S], 6, 8);
        const stick = makeMesh(`ufo_joystick_${sgn > 0 ? 'l' : 'r'}`, stickGeo, matHardware);
        stick.position.set(sgn * 0.24 * S, 0.34 * S, 0.16 * S);
        hullPivot.add(stick);
        stickGeo.dispose();
    }

    const deckRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.055 * S, (L.rInnerDeck - L.rDome) * 0.85, 0.014 * S, 1, 2.6));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rMid = (L.rDome * 1.12 + L.rInnerDeck * 0.98) * 0.5;
        const rib = makeMesh(`ufo_deck_rib_${i + 1}`, deckRibGeo, matTrim);
        rib.position.set(Math.sin(ang) * rMid, 0.25 * S, Math.cos(ang) * rMid);
        rib.rotation.y = ang;
        rib.rotation.x = 0.26;
        hullPivot.add(rib);
    }
    deckRibGeo.dispose();

    const hatchPanel = makeMesh('ufo_dorsal_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.06 * S, 0.32 * S, 0.016 * S, 2, 2.5)), matTrim);
    hatchPanel.position.set(-0.56 * S, 0.25 * S, 0.44 * S);
    hatchPanel.rotation.set(0.18, -0.68, 0.16);
    hullPivot.add(hatchPanel);
    mountSurfaceDecal('ufo_hull_insignia', hatchPanel, matBadge, [0.24 * S, 0.24 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: hullPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`ufo_rear_thruster_${tag}`, makeRecessedPanel(0.34 * S, 0.13 * S, 0.12 * S, 0.024 * S, 0.05 * S, 0.008 * S), matTrim);
        vent.rotation.y = Math.PI + sgn * 0.24;
        vent.position.set(sgn * 0.42 * S, 0.19 * S, -L.rInnerDeck * 0.82);
        const slat = makeMesh(`ufo_rear_glow_${tag}`, makeRoundedBox(0.24 * S, 0.055 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false);
        slat.rotation.y = Math.PI + sgn * 0.24;
        slat.position.set(sgn * 0.43 * S, 0.19 * S, -L.rInnerDeck * 0.845);
        hullPivot.add(vent, slat);
    }

    const mastBaseX = 0.56 * S;
    const mastBaseZ = -0.46 * S;
    const mastBase = makeMesh('ufo_sensor_mast_base', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.095 * S, 0.07 * S], [0.06 * S, 0.12 * S], [0, 0.12 * S]
    ], 12), matTrim);
    mastBase.position.set(mastBaseX, 0.23 * S, mastBaseZ);
    const mastStem = makeMesh('ufo_sensor_mast_stem', makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.026 * S, 0.34 * S], [0, 0.34 * S]
    ], 10), matHardware);
    mastStem.position.set(mastBaseX, 0.31 * S, mastBaseZ);
    hullPivot.add(mastBase, mastStem);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', hullPivot, [mastBaseX, 0.64 * S, mastBaseZ], {
        role: 'sensor_dish', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dishOffset = makeOffsetGroup(radarPivot, 'radar_dish_offset', { rot: [0.42, 0, 0] });
    const dishGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.008 * S], [0.15 * S, 0.045 * S], [0.17 * S, 0.075 * S], [0.155 * S, 0.08 * S], [0.05 * S, 0.025 * S], [0, 0.018 * S]
    ], 14);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = makeMesh('ufo_sensor_dish', dishGeo, matHull);
    const dishNeedle = makeMesh('ufo_sensor_feed', new THREE.SphereGeometry(0.032 * S, 10, 8), matBeacon, false);
    dishNeedle.position.set(0, 0, 0.085 * S);
    dishOffset.add(dishMesh, dishNeedle);
    dishGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [mastBaseX - 0.04 * S, 0.26 * S, mastBaseZ + 0.05 * S],
        [mastBaseX - 0.16 * S, 0.29 * S, mastBaseZ + 0.16 * S],
        [L.rDome * 0.98 * 0.65, 0.31 * S, -L.rDome * 0.98 * 0.55]
    ], [0.022 * S, 0.020 * S, 0.022 * S], 10, 8);
    hullPivot.add(makeMesh('ufo_mast_conduit', conduitGeo, matTrim));
    conduitGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.085 * S, 0.04 * S], [0.085 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`ufo_dock_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matTrim);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rInnerDeck * 0.96), 0.15 * S, 0);
        hullPivot.add(portMesh);
    }
    portFlangeGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', hullPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimGeo = makeLatheProfile([
        [L.rInnerDeck * 1.06, -0.075 * S],
        [L.rSaucer * 0.92, -0.095 * S],
        [L.rSaucer, -0.032 * S],
        [L.rSaucer, 0.036 * S],
        [L.rSaucer * 0.92, 0.105 * S],
        [L.rInnerDeck * 1.06, 0.085 * S],
        [L.rInnerDeck * 1.06, -0.075 * S]
    ], segSaucer, null, 34);
    rotorPivot.add(markNamedPart(makeMesh('ufo_outer_rim', rimGeo, matHullSpin)));
    rimGeo.dispose();

    const rimBandGeo = new THREE.TorusGeometry(L.rSaucer * 0.995, 0.028 * S, 8, segSaucer);
    rimBandGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('ufo_rim_bumper_band', rimBandGeo, matTrimSpin));
    rimBandGeo.dispose();

    const portCount = 12;
    const portBezelGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.095 * S, 0.03 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]
    ], 10);
    const portLensGeo = new THREE.SphereGeometry(0.062 * S, 10, 8);
    const bumperRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.165 * S, 0.14 * S, 0.014 * S, 1, 2.6));
    for (let i = 0; i < portCount; i++) {
        const ang = (i / portCount) * Math.PI * 2;
        const rLight = L.rSaucer * 0.88;
        const bezel = makeMesh(`ufo_rim_bezel_${i + 1}`, portBezelGeo, matTrimSpin);
        bezel.position.set(Math.sin(ang) * rLight, 0.088 * S, Math.cos(ang) * rLight);
        const lens = makeMesh(`ufo_rim_light_${i + 1}`, portLensGeo, i % 3 === 0 ? matBeacon : matGlow, false);
        lens.scale.set(1.0, 0.62, 1.0);
        lens.position.set(Math.sin(ang) * rLight, 0.132 * S, Math.cos(ang) * rLight);
        rotorPivot.add(bezel, lens);

        const ribAng = ang + Math.PI / portCount;
        const rib = makeMesh(`ufo_rim_rib_${i + 1}`, bumperRibGeo, matHardware);
        rib.position.set(Math.sin(ribAng) * (L.rSaucer * 0.94), 0.005 * S, Math.cos(ribAng) * (L.rSaucer * 0.94));
        rib.rotation.y = ribAng;
        rotorPivot.add(rib);
    }
    portBezelGeo.dispose();
    portLensGeo.dispose();
    bumperRibGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', hullPivot, [0, -L.hullLowerH * 0.92, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const turbineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rBellyCollar * 0.96, L.rBellyCollar * 0.78, 0.44),
        0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    turbineGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('ufo_belly_turbine', turbineGeo, matHardware)));
    turbineGeo.dispose();

    const coilGeo = makeRoundedBox(0.09 * S, 0.075 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (let c = 0; c < 6; c++) {
        const ang = (c / 6) * Math.PI * 2;
        const coil = makeMesh(`ufo_induction_coil_${c + 1}`, coilGeo, matTrimSpin);
        coil.position.set(Math.sin(ang) * (L.rBellyCollar * 0.66), -0.032 * S, Math.cos(ang) * (L.rBellyCollar * 0.66));
        coil.rotation.y = ang;
        ringInnerPivot.add(coil);
    }
    coilGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hullPivot, [0, -L.hullLowerH * 1.02, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreOrb = markNamedPart(makeMesh('ufo_reactor_core', new THREE.SphereGeometry(L.rCore * 0.78, 14, 12), matGlow, false));
    coreOrb.scale.set(1.0, 0.58, 1.0);
    corePivot.add(coreOrb);

    if (hasTractorBeam) {
        const emitterShroudGeo = makeLatheProfile([
            [L.rCore * 0.72, 0.02 * S],
            [L.rCore * 1.24, 0.02 * S],
            [L.rCore * 1.38, -0.07 * S],
            [L.rCore * 1.18, -0.14 * S],
            [L.rCore * 0.92, -0.14 * S],
            [L.rCore * 0.88, -0.06 * S],
            [L.rCore * 0.72, 0.02 * S]
        ], 18, null, 34);
        corePivot.add(markNamedPart(makeMesh('ufo_tractor_shroud', emitterShroudGeo, matTrimSpin)));
        emitterShroudGeo.dispose();

        const emitterRingGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.026 * S, 8, 20);
        emitterRingGeo.rotateX(Math.PI * 0.5);
        const emitterRing = makeMesh('ufo_tractor_focus_ring', emitterRingGeo, matGlow, false);
        emitterRing.position.set(0, -0.13 * S, 0);
        corePivot.add(emitterRing);
        emitterRingGeo.dispose();

        const finGeo = makeRoundedBox(0.04 * S, 0.14 * S, 0.12 * S, 0.008 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const fin = makeMesh(`ufo_tractor_fin_${k + 1}`, finGeo, matHardware);
            fin.position.set(Math.sin(ang) * (L.rCore * 1.26), -0.07 * S, Math.cos(ang) * (L.rCore * 1.26));
            fin.rotation.y = ang;
            corePivot.add(fin);
        }
        finGeo.dispose();
    }

    if (hasLandingGear) {
        const padGeo = makeLatheProfile([
            [0, 0],
            [L.rGearFoot, 0],
            [L.rGearFoot * 0.94, L.gearFootH * 0.55],
            [L.rGearFoot * 0.56, L.gearFootH],
            [0, L.gearFootH]
        ], 6, null, 35);
        const housingGeo = makeRoundedBox(0.20 * S, 0.12 * S, 0.24 * S, 0.022 * S, 1, 2.5);
        const collarGeo = makeLatheProfile([
            [0, -0.04 * S], [0.068 * S, -0.04 * S], [0.068 * S, 0.04 * S], [0, 0.04 * S]
        ], 10);

        for (let g = 0; g < 3; g++) {
            const ang = (g * 120 + 60) * Math.PI / 180;
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const topPos = [sx * (L.rInnerDeck * 0.72), -0.16 * S, sz * (L.rInnerDeck * 0.72)];
            const footPos = [sx * L.gearSpreadR, -L.hullY + L.gearFootH * 0.72, sz * L.gearSpreadR];
            const midPos = [
                (topPos[0] + footPos[0]) * 0.5,
                (topPos[1] + footPos[1]) * 0.5,
                (topPos[2] + footPos[2]) * 0.5
            ];
            const braceAnchor = [sx * (L.rBellyCollar * 0.92), -L.hullLowerH * 0.88, sz * (L.rBellyCollar * 0.92)];

            const bay = makeMesh(`ufo_gear_bay_${g + 1}`, housingGeo, matTrim);
            bay.position.set(topPos[0], topPos[1] + 0.02 * S, topPos[2]);
            bay.rotation.y = ang;
            hullPivot.add(bay);

            const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${g + 1}_pivot`, hullPivot, topPos, {
                role: 'landing_gear', order: 'YXZ', axes: ['x'], limitsDeg: { x: [-45, 10] }
            }));
            const localFoot = [footPos[0] - topPos[0], footPos[1] - topPos[1], footPos[2] - topPos[2]];
            const localMid = [midPos[0] - topPos[0], midPos[1] - topPos[1], midPos[2] - topPos[2]];

            makeStrutBetween(`ufo_gear_upper_${g + 1}`, [0, 0, 0], localMid, [0.052 * S, 0.044 * S], matHull, { embed: 0.025 * S, parent: gearPivot });
            makeStrutBetween(`ufo_gear_lower_${g + 1}`, localMid, localFoot, [0.036 * S, 0.032 * S], matHardware, { embed: 0.025 * S, parent: gearPivot });
            makeStrutBetween(`ufo_gear_brace_${g + 1}`, braceAnchor, midPos, [0.026 * S, 0.024 * S], matTrim, { embed: 0.025 * S, parent: hullPivot });

            const shockCollar = makeMesh(`ufo_gear_collar_${g + 1}`, collarGeo, matTrim);
            shockCollar.position.set(localMid[0], localMid[1], localMid[2]);
            gearPivot.add(shockCollar);

            const pad = markNamedPart(makeMesh(`ufo_gear_pad_${g + 1}`, padGeo, matPadRubber));
            pad.position.set(localFoot[0], -L.hullY - topPos[1], localFoot[2]);
            pad.rotation.y = ang;
            gearPivot.add(pad);
        }
        padGeo.dispose();
        housingGeo.dispose();
        collarGeo.dispose();
    }

    addSocket('driver_seat', hullPivot, [0, 0.30 * S, -0.10 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('port_a', hullPivot, [-L.rInnerDeck * 1.06, 0.15 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', hullPivot, [L.rInnerDeck * 1.06, 0.15 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx_1', corePivot, [0, hasTractorBeam ? -0.15 * S : -0.08 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullPivot, { name: 'col_ufo_saucer', type: 'box', parentNode: hullPivot, layer: 'mechanism' });
    addCollider({
        name: 'col_ufo_dome', type: 'sphere', parentNode: hullPivot,
        center: [0, L.hullUpperH + L.domeH * 0.45, 0], radius: L.rDome * 0.98, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {}
    });
}