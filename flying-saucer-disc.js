// Asset: flying_saucer_disc | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Concentric Y-axis gyro-ring saucer with bubble cockpit, ventral tractor core & tripod gear.

export const meta = {
    id: 'flying_saucer_disc',
    name: 'Flying Saucer Disc',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hover_craft', 'pipe_ports'],
    sceneTags: ['ufo', 'flying_saucer', 'spacecraft', 'disc', 'sci_fi', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_classic', options: ['silver_classic', 'obsidian_stealth', 'retro_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.5, max: 2.25, step: 0.15 },
        portCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasLandingGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Silver Saucer',
            values: { colorway: 'silver_classic', accentColor: '', discRadius: 1.85, portCount: 8, hasLandingGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mint Scout',
            values: { colorway: 'retro_mint', accentColor: '', discRadius: 1.5, portCount: 6, hasLandingGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Mothership Cruiser',
            values: { colorway: 'silver_classic', accentColor: '#FF9E2C', discRadius: 2.25, portCount: 12, hasLandingGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stealth Interceptor',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', discRadius: 1.85, portCount: 10, hasLandingGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hover Stealth Disc',
            values: { colorway: 'obsidian_stealth', accentColor: '#FF3B6B', discRadius: 2.1, portCount: 8, hasLandingGear: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_comms_satellite', 'lunar_rover_buggy', 'alien_landing_pad', 'plasma_tractor_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_classic', 'obsidian_stealth', 'retro_mint'], 'silver_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discRadius = clamp(options.discRadius, 1.5, 2.25, 1.85);
    const portCount = clampInt(options.portCount, 6, 12, 8);
    const hasLandingGear = options.hasLandingGear !== undefined ? Boolean(options.hasLandingGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, discRadius, portCount, hasLandingGear, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silver_classic: { hull: '#B8C4D0', rotor: '#D4A24C', trim: '#2E3440', hardware: '#7E8A98', glass: '#8FD3F4', glow: '#00E5FF', beacon: '#FF9E2C' },
        obsidian_stealth: { hull: '#343B46', rotor: '#6B7686', trim: '#1C2028', hardware: '#8E99A8', glass: '#7BC8E8', glow: '#00E5FF', beacon: '#FF3B6B' },
        retro_mint: { hull: '#9AD4C2', rotor: '#E4C072', trim: '#2D3A3E', hardware: '#B2BEC8', glass: '#AEE4FA', glow: '#FF9E2C', beacon: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rDisc: discRadius * S,
        rInnerHull: discRadius * 0.72 * S,
        rRingInner: discRadius * 0.70 * S,
        rRingOuter: discRadius * 1.0 * S,
        rDome: discRadius * 0.42 * S,
        rCollar: discRadius * 0.46 * S,
        rCore: discRadius * 0.28 * S,
        hullThickness: 0.42 * S,
        domeHeight: 0.56 * S,
        hullY: (hasLandingGear ? 0.82 : 0.44) * S,
        bellyDropY: -0.26 * S,
        deckTopY: 0.24 * S,
        gearDropY: (hasLandingGear ? 0.56 : 0.0) * S,
        portCount,
        hasLandingGear
    });

    const matHull = makeMat('mat_saucer_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.26, metalness: 0.48, hdrMetalness: 0.86,
        hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_saucer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_saucer_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_saucer_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotorTrim = makeMat('mat_saucer_rotor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave', aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_saucer_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_saucer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_saucer_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const matConsoleDecal = makeCanvasDecal('mat_saucer_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14); ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.14, h * 0.5); ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.beacon;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.64, h * 0.36, w * 0.045, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NAV-01', w * 0.5, h * 0.92, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matHullInsignia = makeCanvasDecal('mat_saucer_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.rotor;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#181D26';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('S-7', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saucer_hull) matByName.mat_saucer_hull.color.set(p.hull);
        if (matByName.mat_saucer_rotor) matByName.mat_saucer_rotor.color.set(p.rotor);
        if (matByName.mat_saucer_trim) matByName.mat_saucer_trim.color.set(p.trim);
        if (matByName.mat_saucer_rotor_trim) matByName.mat_saucer_rotor_trim.color.set(p.trim);
        if (matByName.mat_saucer_hardware) matByName.mat_saucer_hardware.color.set(p.hardware);
        if (matByName.mat_saucer_glass) matByName.mat_saucer_glass.color.set(p.glass);
        if (matByName.mat_saucer_glow) {
            matByName.mat_saucer_glow.color.set(g);
            setDayEmissive(matByName.mat_saucer_glow, g, 0.35);
            setNightEmissive(matByName.mat_saucer_glow, g, 1.55);
        }
        if (matByName.mat_saucer_beacon) {
            matByName.mat_saucer_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_saucer_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_saucer_beacon, p.beacon, 1.40);
        }
        if (matByName.mat_saucer_console_ui) {
            setDayEmissive(matByName.mat_saucer_console_ui, g, 0.28);
            setNightEmissive(matByName.mat_saucer_console_ui, g, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hullY, 0], {
        role: 'hover_chassis', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] },
        idleMotion: { bobAmpMeters: 0.05 * S, bobHz: 0.55 }
    }));

    const radialSeg = lodSeg(36, 20);
    const hullProfile = [
        [0, L.bellyDropY - 0.04 * S],
        [L.rCore * 0.92, L.bellyDropY - 0.04 * S],
        [L.rCore * 1.18, L.bellyDropY + 0.04 * S],
        [L.rInnerHull * 0.86, -0.14 * S],
        [L.rInnerHull * 1.04, -0.05 * S],
        [L.rInnerHull * 1.04, 0.06 * S],
        [L.rInnerHull * 0.92, 0.16 * S],
        [L.rCollar * 1.08, L.deckTopY],
        [L.rCollar * 0.96, L.deckTopY + 0.04 * S],
        [0, L.deckTopY + 0.04 * S]
    ];
    const mainHullGeo = bakeConvexEdgeHighlight(makeLatheProfile(hullProfile, radialSeg));
    const mainHull = markNamedPart(makeMesh('saucer_main_hull', mainHullGeo, matHull));
    chassisPivot.add(mainHull);
    mainHullGeo.dispose();

    const collarProfile = [
        [0, L.deckTopY + 0.01 * S],
        [L.rCollar, L.deckTopY + 0.01 * S],
        [L.rCollar * 1.03, L.deckTopY + 0.05 * S],
        [L.rDome * 1.02, L.deckTopY + 0.11 * S],
        [L.rDome * 0.94, L.deckTopY + 0.11 * S],
        [L.rDome * 0.90, L.deckTopY + 0.03 * S],
        [0, L.deckTopY + 0.03 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, radialSeg);
    const domeCollar = markNamedPart(makeMesh('saucer_dome_collar', collarGeo, matTrim));
    chassisPivot.add(domeCollar);
    collarGeo.dispose();

    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    for (let b = 0; b < 8; b++) {
        const ang = (b / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`collar_clamp_${b + 1}`, boltGeo, matHardware);
        bolt.position.set(Math.sin(ang) * L.rCollar * 0.96, L.deckTopY + 0.08 * S, Math.cos(ang) * L.rCollar * 0.96);
        bolt.rotation.y = ang;
        chassisPivot.add(bolt);
    }
    boltGeo.dispose();

    const seatBase = makeMesh('cockpit_seat_base', makeRoundedBox(0.36 * S, 0.10 * S, 0.34 * S, 0.025 * S, 2, 2.5), matTrim);
    seatBase.position.set(0, L.deckTopY + 0.08 * S, -0.06 * S);
    const seatBack = makeMesh('cockpit_seat_back', makeRoundedBox(0.34 * S, 0.32 * S, 0.09 * S, 0.025 * S, 2, 2.5), matTrim);
    seatBack.position.set(0, L.deckTopY + 0.24 * S, -0.20 * S);
    seatBack.rotation.x = -0.16;
    const seatHeadrest = makeMesh('cockpit_headrest', makeRoundedBox(0.22 * S, 0.11 * S, 0.08 * S, 0.02 * S, 2, 2.5), matHardware);
    seatHeadrest.position.set(0, L.deckTopY + 0.42 * S, -0.22 * S);
    const consolePedestal = makeMesh('cockpit_console_pedestal', makeRoundedBox(0.32 * S, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.5), matTrim);
    consolePedestal.position.set(0, L.deckTopY + 0.13 * S, 0.26 * S);
    const consoleDial = makeMesh('cockpit_console_dial', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.03 * S], [0, 0.03 * S]], 16), matHardware);
    consoleDial.position.set(0, L.deckTopY + 0.23 * S, 0.25 * S);
    consoleDial.rotation.x = -0.35;
    chassisPivot.add(seatBase, seatBack, seatHeadrest, consolePedestal, consoleDial);
    mountSurfaceDecal('cockpit_radar_screen', consoleDial, matConsoleDecal, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: consoleDial
    });

    const domePts = [];
    const domeSteps = 10;
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const theta = t * Math.PI * 0.5;
        const r = i === domeSteps ? 0 : Math.cos(theta) * L.rDome;
        const y = L.deckTopY + 0.06 * S + Math.sin(theta) * L.domeHeight;
        domePts.push([r, y]);
    }
    const domeGeo = makeLatheProfile(domePts, radialSeg);
    const glassDome = markNamedPart(makeMesh('saucer_cockpit_dome', domeGeo, matGlass, false));
    chassisPivot.add(glassDome);
    domeGeo.dispose();

    const domeRibGeo = makeRoundedBox(0.045 * S, 0.045 * S, L.rDome * 0.45, 0.012 * S, 1, 2.5);
    const rearArch = makeMesh('dome_rear_spine', domeRibGeo, matHardware);
    rearArch.position.set(0, L.deckTopY + 0.12 * S, -L.rDome * 0.92);
    rearArch.rotation.x = 0.55;
    chassisPivot.add(rearArch);
    domeRibGeo.dispose();

    const fwdHatch = makeMesh('dorsal_fwd_hatch', makeLatheProfile([[0, 0], [0.19 * S, 0], [0.18 * S, 0.035 * S], [0, 0.035 * S]], 16), matHardware);
    fwdHatch.position.set(0, L.deckTopY - 0.015 * S, L.rCollar * 1.24);
    fwdHatch.rotation.x = 0.16;
    chassisPivot.add(fwdHatch);
    mountSurfaceDecal('hull_insignia_decal', fwdHatch, matHullInsignia, [0.30 * S, 0.30 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: fwdHatch
    });

    const mastBaseX = L.rCollar * 1.12;
    const mastBaseZ = -L.rCollar * 0.62;
    const mastBase = makeMesh('sensor_mast_base', makeRoundedBox(0.18 * S, 0.10 * S, 0.22 * S, 0.025 * S, 2, 2.5), matTrim);
    mastBase.position.set(mastBaseX, L.deckTopY + 0.03 * S, mastBaseZ);
    const mastRod = makeStrutBetween('sensor_mast_rod', [mastBaseX, L.deckTopY + 0.04 * S, mastBaseZ], [mastBaseX + 0.04 * S, L.deckTopY + 0.52 * S, mastBaseZ - 0.05 * S], [0.032 * S, 0.020 * S], matHardware, { parent: chassisPivot });
    const dishGeo = makeLatheProfile([[0, 0], [0.14 * S, 0.03 * S], [0.15 * S, 0.045 * S], [0.12 * S, 0.055 * S], [0, 0.02 * S]], 14);
    const sensorDish = markNamedPart(makeMesh('sensor_comms_dish', dishGeo, matHardware));
    sensorDish.position.set(mastBaseX + 0.05 * S, L.deckTopY + 0.44 * S, mastBaseZ - 0.02 * S);
    sensorDish.rotation.set(0.95, 0.45, -0.25);
    const mastBeacon = makeMesh('sensor_nav_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matBeacon, false);
    mastBeacon.position.set(mastBaseX + 0.04 * S, L.deckTopY + 0.55 * S, mastBaseZ - 0.05 * S);
    chassisPivot.add(mastBase, sensorDish, mastBeacon);
    dishGeo.dispose();

    const aftRadiator = makeMesh('aft_radiator_bay', makeRecessedPanel(0.46 * S, 0.13 * S, 0.14 * S, 0.024 * S, 0.045 * S, 0.01 * S), matTrim);
    aftRadiator.position.set(0, L.deckTopY - 0.04 * S, -L.rInnerHull * 0.92);
    aftRadiator.rotation.y = Math.PI;
    chassisPivot.add(aftRadiator);

    const thrusterGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.13 * S, 0.05 * S], [0.11 * S, 0.18 * S], [0.08 * S, 0.18 * S], [0, 0.12 * S]
    ], 14);
    thrusterGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`aft_impulse_pod_${tag}`, thrusterGeo, matHardware);
        pod.position.set(sgn * 0.38 * S, L.deckTopY - 0.06 * S, -L.rInnerHull * 0.88);
        const nozzleGlow = makeMesh(`aft_impulse_glow_${tag}`, new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
        nozzleGlow.position.set(sgn * 0.38 * S, L.deckTopY - 0.06 * S, -L.rInnerHull * 0.88 - 0.16 * S);
        chassisPivot.add(pod, nozzleGlow);
    }
    thrusterGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringProfile = [
        [L.rRingInner, -0.075 * S],
        [L.rRingOuter * 0.93, -0.085 * S],
        [L.rRingOuter, -0.025 * S],
        [L.rRingOuter, 0.030 * S],
        [L.rRingOuter * 0.93, 0.095 * S],
        [L.rRingInner, 0.085 * S],
        [L.rRingInner, -0.075 * S]
    ];
    const outerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, radialSeg));
    const outerRing = markNamedPart(makeMesh('saucer_gyro_ring', outerRingGeo, matRotor));
    rotorPivot.add(outerRing);
    outerRingGeo.dispose();

    const trimBandGeo = new THREE.TorusGeometry(L.rRingOuter * 0.99, 0.028 * S, 8, radialSeg);
    trimBandGeo.rotateX(Math.PI * 0.5);
    const outerBumper = makeMesh('saucer_rim_bumper', trimBandGeo, matRotorTrim);
    rotorPivot.add(outerBumper);
    trimBandGeo.dispose();

    const podHousingGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.20 * S, 0.028 * S, 2, 2.5);
    const podLensGeo = new THREE.SphereGeometry(0.065 * S, 10, 8);
    const ribGeo = makeRoundedBox(0.07 * S, 0.055 * S, (L.rRingOuter - L.rRingInner) * 0.85, 0.014 * S, 1, 2.5);
    const rPodRing = (L.rRingInner + L.rRingOuter) * 0.5 + 0.05 * S;

    for (let i = 0; i < L.portCount; i++) {
        const ang = (i / L.portCount) * Math.PI * 2;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);

        const pod = makeMesh(`rim_port_housing_${i + 1}`, podHousingGeo, matRotorTrim);
        pod.position.set(sinA * rPodRing, 0.025 * S, cosA * rPodRing);
        pod.rotation.y = ang;

        const lens = makeMesh(`rim_port_lamp_${i + 1}`, podLensGeo, matGlow, false);
        lens.scale.set(1.25, 0.65, 1.0);
        lens.position.set(sinA * (rPodRing + 0.07 * S), 0.032 * S, cosA * (rPodRing + 0.07 * S));
        lens.rotation.y = ang;

        const ribAng = ang + Math.PI / L.portCount;
        const rRib = (L.rRingInner + L.rRingOuter) * 0.5;
        const rib = makeMesh(`rim_vane_rib_${i + 1}`, ribGeo, matRotor);
        rib.position.set(Math.sin(ribAng) * rRib, 0.088 * S, Math.cos(ribAng) * rRib);
        rib.rotation.y = ribAng;

        rotorPivot.add(pod, lens, rib);
    }
    podHousingGeo.dispose();
    podLensGeo.dispose();
    ribGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.bellyDropY - 0.04 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterHousingGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rCore * 0.85, -0.06 * S], [L.rCore * 0.96, -0.01 * S],
        [L.rCore * 0.96, 0.05 * S], [0, 0.05 * S]
    ], 18);
    const emitterHousing = markNamedPart(makeMesh('ventral_emitter_ring', emitterHousingGeo, matRotorTrim));
    const emitterCore = markNamedPart(makeMesh('ventral_tractor_core', new THREE.SphereGeometry(L.rCore * 0.62, 16, 12), matGlow, false));
    emitterCore.scale.set(1.0, 0.42, 1.0);
    emitterCore.position.set(0, -0.055 * S, 0);
    corePivot.add(emitterHousing, emitterCore);
    emitterHousingGeo.dispose();

    const baffleGeo = makeRoundedBox(0.08 * S, 0.07 * S, 0.16 * S, 0.016 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        const baffle = makeMesh(`emitter_baffle_${k + 1}`, baffleGeo, matRotor);
        baffle.position.set(Math.sin(ang) * L.rCore * 0.78, -0.04 * S, Math.cos(ang) * L.rCore * 0.78);
        baffle.rotation.y = ang;
        corePivot.add(baffle);
    }
    baffleGeo.dispose();

    if (L.hasLandingGear) {
        const padGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.24 * S, 0.03 * S], [0.18 * S, 0.08 * S], [0.09 * S, 0.10 * S], [0, 0.10 * S]
        ], 14);
        const bayGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.28 * S, 0.025 * S, 2, 2.5);
        const rBay = L.rInnerHull * 0.70;
        const rFoot = L.rInnerHull * 0.96;

        for (let g = 0; g < 3; g++) {
            const ang = (g * 120 + 60) * (Math.PI / 180);
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);
            const bayX = sinA * rBay;
            const bayZ = cosA * rBay;
            const bayY = L.bellyDropY + 0.08 * S;

            const bay = makeMesh(`gear_bay_${g + 1}`, bayGeo, matTrim);
            bay.position.set(bayX, bayY, bayZ);
            bay.rotation.y = ang;
            chassisPivot.add(bay);

            const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${g + 1}_pivot`, chassisPivot, [bayX, bayY, bayZ], {
                role: 'landing_gear', order: 'YXZ', axes: ['x'],
                limitsDeg: { x: [-48, 8] }
            }));
            const gearOff = makeOffsetGroup(gearPivot, `gear_${g + 1}_offset`, { rot: [0, ang, 0] });

            const outDist = rFoot - rBay;
            const dropH = L.hullY + bayY - 0.06 * S;
            makeStrutBetween(`gear_strut_${g + 1}`, [0, 0.04 * S, 0], [0, -dropH, outDist], [0.052 * S, 0.036 * S], matHardware, { embed: 0.02 * S, parent: gearOff });
            makeStrutBetween(`gear_brace_${g + 1}`, [0, 0.02 * S, -0.14 * S], [0, -dropH * 0.55, outDist * 0.55], 0.026 * S, matTrim, { embed: 0.02 * S, parent: gearOff });

            const footPad = makeMesh(`gear_footpad_${g + 1}`, padGeo, matTrim);
            footPad.position.set(0, -dropH - 0.06 * S, outDist);
            gearOff.add(footPad);
        }
        padGeo.dispose();
        bayGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, [0, L.deckTopY + 0.14 * S, -0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('port_a', chassisPivot, [0.38 * S, L.deckTopY - 0.06 * S, -L.rInnerHull * 0.88 - 0.18 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [-0.38 * S, L.deckTopY - 0.06 * S, -L.rInnerHull * 0.88 - 0.18 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_thruster', corePivot, [0, -0.09 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_saucer_hull', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addCollider({
        name: 'col_saucer_dome', type: 'sphere', parentNode: chassisPivot,
        center: [0, L.deckTopY + L.domeHeight * 0.45, 0], radius: L.rDome * 0.98, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}