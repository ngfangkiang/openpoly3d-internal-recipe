// Asset: prototype_mega_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Heavy Autonomous VTOL Quad-Rotor Drone
export const meta = {
    id: 'prototype_mega_drone',
    name: 'Prototype Mega Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hover_drone', 'turret_aim'],
    sceneTags: ['drone', 'mega_drone', 'uav', 'vtol', 'prototype', 'scifi', 'space', 'rotor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'prototype_ivory', options: ['prototype_ivory', 'stealth_obsidian', 'orbital_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCargoPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prototype Testbed IV', values: { colorway: 'prototype_ivory', accentColor: '', bladeCount: 4, armSpan: 1.0, hasCargoPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Frame', values: { colorway: 'stealth_obsidian', accentColor: '', bladeCount: 3, armSpan: 0.85, hasCargoPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy-Lift Hex-Blade', values: { colorway: 'orbital_amber', accentColor: '', bladeCount: 6, armSpan: 1.18, hasCargoPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Telemetry', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', bladeCount: 4, armSpan: 1.05, hasCargoPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped High-Speed', values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', bladeCount: 5, armSpan: 1.1, hasCargoPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_cargo_shuttle', 'orbital_repair_arm', 'hover_recon_pod', 'docking_charging_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['prototype_ivory', 'stealth_obsidian', 'orbital_amber'], 'prototype_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const armSpan = clamp(options.armSpan, 0.85, 1.2, 1.0);
    const hasCargoPod = options.hasCargoPod !== undefined ? Boolean(options.hasCargoPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, armSpan, hasCargoPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        prototype_ivory: { hull: '#DCE4EC', frame: '#323842', metal: '#B8C4D0', trim: '#E86A2C', rubber: '#22262E', glow: '#00E5FF' },
        stealth_obsidian: { hull: '#383F4B', frame: '#232730', metal: '#8F9AA8', trim: '#C93B4B', rubber: '#1B1E24', glow: '#00E5FF' },
        orbital_amber: { hull: '#D4943A', frame: '#2E343E', metal: '#C6CFD8', trim: '#2F6FD6', rubber: '#20242B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.prototype_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armSpan,
        bladeCount,
        hasCargoPod,
        skidHalfX: 0.62 * S,
        skidY: 0.055 * S,
        skidLen: 1.62 * S,
        hullBotY: 0.44 * S,
        hullCenterY: 0.68 * S,
        hullTopY: 0.92 * S,
        hullHalfW: 0.46 * S,
        hullHalfL: 1.04 * S,
        armX: 0.96 * S * armSpan,
        armZFront: 0.82 * S * armSpan,
        armZRear: -0.80 * S * armSpan,
        rotorY: 0.78 * S,
        rShroud: 0.42 * S,
        rShroudIn: 0.355 * S,
        shroudH: 0.145 * S,
        rMotor: 0.095 * S,
        rCore: 0.165 * S,
        turretY: 0.43 * S,
        turretZ: 0.74 * S,
        cargoY: 0.27 * S
    });

    const hullOct = [
        [-0.78, -1.0], [0.78, -1.0],
        [1.0, -0.45], [1.0, 0.42],
        [0.68, 1.0], [-0.68, 1.0],
        [-1.0, 0.42], [-1.0, -0.45]
    ];

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
        clearcoat: 0.22, clearcoatRoughness: 0.28, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.62, metalness: 0.32, hdrMetalness: 0.56,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.20, hdrMetalness: 0.42
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTopLivery = makeCanvasDecal('mat_drone_livery_top', (ctx, w, h) => {
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, 46);
        ctx.fillRect(0, h - 38, w, 38);
        ctx.fillStyle = '#181C24';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h - 38);
            ctx.lineTo(i * 64 + 32, h - 38);
            ctx.lineTo(i * 64 + 12, h);
            ctx.lineTo(i * 64 - 20, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 66, w - 36, h - 122);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('X-09 PROTO', w * 0.5, 168, w - 64);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px monospace';
        ctx.fillText('HEAVY VTOL // MK-IV', w * 0.5, 224, w - 64);
        ctx.fillStyle = '#8FA0B5';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('AUTONOMOUS LIFT UNIT', w * 0.5, 276, w - 64);
        for (let b = 0; b < 5; b++) {
            ctx.fillStyle = b < 4 ? glowHex : '#3A4454';
            ctx.fillRect(72 + b * 74, 318, 56, 26);
        }
    }, {
        width: 512, height: 512, roughness: 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    const matSideStencil = makeCanvasDecal('mat_drone_stencil_side', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, 28, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('MEGA-09', 46, 94, w - 64);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SYS: ONLINE | 98%', 46, 150, w - 64);
        ctx.fillStyle = '#8C9AA8';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('KEEP CLEAR OF ROTORS', 46, 206, w - 64);
    }, {
        width: 512, height: 256, roughness: 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.prototype_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.frame);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.35);
            setNightEmissive(matByName.mat_drone_glow, g, 1.55);
        }
        if (matByName.mat_drone_livery_top) {
            setDayEmissive(matByName.mat_drone_livery_top, g, 0.16);
            setNightEmissive(matByName.mat_drone_livery_top, g, 0.72);
        }
        if (matByName.mat_drone_stencil_side) {
            setDayEmissive(matByName.mat_drone_stencil_side, g, 0.14);
            setNightEmissive(matByName.mat_drone_stencil_side, g, 0.65);
        }
    });

    // Single primary structural root under animGroup
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-10, 10], z: [-10, 10] }
    }));

    // 1. Primary Sculpted Fuselage Core
    const hullPath = [
        [0, L.hullCenterY + 0.03 * S, -L.hullHalfL],
        [0, L.hullCenterY + 0.02 * S, -0.76 * S],
        [0, L.hullCenterY, -0.32 * S],
        [0, L.hullCenterY, 0.38 * S],
        [0, L.hullCenterY - 0.01 * S, 0.78 * S],
        [0, L.hullCenterY - 0.03 * S, L.hullHalfL]
    ];
    const hullStations = [
        { t: 0.0, profile: hullOct, scaleX: 0.24 * S, scaleY: 0.12 * S },
        { t: 0.14, profile: hullOct, scaleX: 0.40 * S, scaleY: 0.20 * S },
        { t: 0.36, profile: hullOct, scaleX: L.hullHalfW, scaleY: 0.24 * S },
        { t: 0.70, profile: hullOct, scaleX: L.hullHalfW * 0.96, scaleY: 0.23 * S },
        { t: 0.88, profile: hullOct, scaleX: 0.36 * S, scaleY: 0.18 * S },
        { t: 1.0, profile: hullOct, scaleX: 0.20 * S, scaleY: 0.10 * S }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 18, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const mainHull = markNamedPart(makeMesh('drone_main_hull', hullGeo, matHull));
    chassisPivot.add(mainHull);

    // Lower armored keel spine
    const keelMesh = markNamedPart(makeMesh('drone_belly_keel', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.11 * S, 1.48 * S, 0.025 * S, 2, 2.5)), matFrame));
    keelMesh.position.set(0, L.hullBotY + 0.04 * S, -0.02 * S);
    chassisPivot.add(keelMesh);

    // Forward dorsal avionics hood (hosts top livery decal cleanly)
    const frontHood = markNamedPart(makeMesh('drone_dorsal_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.10 * S, 0.68 * S, 0.026 * S, 2, 2.45)), matHull));
    frontHood.position.set(0, L.hullTopY + 0.02 * S, 0.32 * S);
    chassisPivot.add(frontHood);
    mountSurfaceDecal('drone_top_livery_decal', frontHood, matTopLivery, [0.42 * S, 0.46 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Nose sensor brow & forward accent visor strip
    const noseBrow = makeMesh('drone_nose_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.075 * S, 0.22 * S, 0.02 * S, 2, 2.5)), matTrim);
    noseBrow.position.set(0, L.hullCenterY + 0.12 * S, 0.88 * S);
    chassisPivot.add(noseBrow);

    const noseStrip = makeMesh('drone_nose_light_strip', makeRoundedBox(0.32 * S, 0.032 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    noseStrip.position.set(0, L.hullCenterY + 0.02 * S, 1.02 * S);
    chassisPivot.add(noseStrip);

    // Side recessed cooling intake bays (upAxis: '+x' / '-x' directly, zero manual Y rotation)
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const intakeGeo = makeRecessedPanel(0.065 * S, 0.22 * S, 0.56 * S, 0.032 * S, 0.036 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const intake = makeMesh(`drone_side_intake_${sideTag}`, intakeGeo, matFrame);
        intake.position.set(sgn * (L.hullHalfW - 0.01 * S), L.hullCenterY + 0.01 * S, 0.04 * S);
        chassisPivot.add(intake);

        const trimPlate = makeMesh(`drone_side_plate_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.18 * S, 0.44 * S, 0.01 * S, 1, 2.5)), matHull);
        trimPlate.position.set(sgn * (L.hullHalfW - 0.005 * S), L.hullCenterY + 0.02 * S, -0.44 * S);
        chassisPivot.add(trimPlate);
        mountSurfaceDecal(`drone_side_decal_${sideTag}`, trimPlate, matSideStencil, [0.36 * S, 0.15 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: chassisPivot
        });
    }

    // Rear avionics heat-sink deck & twin exhaust thruster nozzles (back_34 detail)
    const rearDeck = markNamedPart(makeMesh('drone_rear_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.12 * S, 0.42 * S, 0.024 * S, 2, 2.5)), matFrame));
    rearDeck.position.set(0, L.hullCenterY + 0.14 * S, -0.74 * S);
    chassisPivot.add(rearDeck);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.095 * S, 0.05 * S], [0.072 * S, 0.14 * S],
        [0.052 * S, 0.14 * S], [0.052 * S, 0.04 * S], [0, 0.04 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const nozzleGlowGeo = new THREE.CylinderGeometry(0.046 * S, 0.046 * S, 0.025 * S, 12);
    nozzleGlowGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nozzle = makeMesh(`drone_rear_nozzle_${tag}`, nozzleGeo, matMetal);
        nozzle.position.set(sgn * 0.14 * S, L.hullCenterY + 0.03 * S, -0.96 * S);
        const nGlow = makeMesh(`drone_rear_nozzle_glow_${tag}`, nozzleGlowGeo, matGlow, false);
        nGlow.position.set(sgn * 0.14 * S, L.hullCenterY + 0.03 * S, -1.04 * S);
        chassisPivot.add(nozzle, nGlow);
    }
    nozzleGeo.dispose();
    nozzleGlowGeo.dispose();

    const heatFinGeo = makeRoundedBox(0.42 * S, 0.022 * S, 0.06 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drone_rear_fin_${f + 1}`, heatFinGeo, matMetal);
        fin.position.set(0, L.hullCenterY + 0.11 * S + f * 0.034 * S, -0.95 * S);
        chassisPivot.add(fin);
    }
    heatFinGeo.dispose();

    // 2. Dorsal Energy Core Reactor Bay (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.hullTopY + 0.015 * S, -0.26 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreHousingGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rCore * 1.24, -0.02 * S], [L.rCore * 1.18, 0.055 * S],
        [L.rCore * 0.92, 0.07 * S], [L.rCore * 0.85, 0.02 * S], [0, 0.02 * S]
    ], 18);
    const coreHousing = makeMesh('drone_core_bezel', coreHousingGeo, matFrame);
    coreHousing.position.set(0, L.hullTopY + 0.01 * S, -0.26 * S);
    chassisPivot.add(coreHousing);
    coreHousingGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 0.62, 0.024 * S, 10, 20);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('drone_core_energy_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    const coreCellGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.055 * S, 0.075 * S], [0.025 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    corePivot.add(makeMesh('drone_core_cell', coreCellGeo, matMetal));
    coreCellGeo.dispose();

    const coreDomeGeo = new THREE.SphereGeometry(L.rCore * 0.92, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const coreDome = makeMesh('drone_core_dome', coreDomeGeo, matGlass, false);
    coreDome.position.set(0, L.hullTopY + 0.045 * S, -0.26 * S);
    chassisPivot.add(coreDome);
    coreDomeGeo.dispose();

    const clampGeo = makeRoundedBox(0.048 * S, 0.052 * S, 0.09 * S, 0.01 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
        const cl = makeMesh(`drone_core_clamp_${c + 1}`, clampGeo, matTrim);
        cl.position.set(Math.cos(ang) * L.rCore * 1.05, L.hullTopY + 0.06 * S, -0.26 * S + Math.sin(ang) * L.rCore * 1.05);
        cl.rotation.y = -ang + Math.PI * 0.5;
        chassisPivot.add(cl);
    }
    clampGeo.dispose();

    // 3. Hero Asymmetry: Port-Side Dorsal Satcom Array & Starboard Umbilical Pod
    const satBase = makeMesh('drone_satcom_base', makeRoundedBox(0.14 * S, 0.07 * S, 0.16 * S, 0.016 * S, 1, 2.5), matFrame);
    satBase.position.set(0.27 * S, L.hullTopY + 0.04 * S, -0.58 * S);
    chassisPivot.add(satBase);
    makeStrutBetween('drone_satcom_mast', [0.27 * S, L.hullTopY + 0.05 * S, -0.58 * S], [0.30 * S, L.hullTopY + 0.25 * S, -0.62 * S], [0.022 * S, 0.018 * S], matMetal, { embed: 0.02 * S, parent: chassisPivot });
    const dishGeo = makeLatheProfile([
        [0, 0], [0.04 * S, 0], [0.135 * S, 0.045 * S], [0.145 * S, 0.06 * S],
        [0.125 * S, 0.062 * S], [0.025 * S, 0.02 * S], [0, 0.02 * S]
    ], 16);
    const satDish = markNamedPart(makeMesh('drone_satcom_dish', dishGeo, matHull));
    satDish.position.set(0.30 * S, L.hullTopY + 0.24 * S, -0.62 * S);
    satDish.rotation.set(0.58, 0.32, -0.18);
    chassisPivot.add(satDish);
    dishGeo.dispose();

    makeStrutBetween('drone_whip_antenna', [0.24 * S, L.hullTopY + 0.05 * S, -0.64 * S], [0.26 * S, L.hullTopY + 0.44 * S, -0.72 * S], [0.011 * S, 0.005 * S], matMetal, { embed: 0.02 * S, parent: chassisPivot });

    const diagBox = makeMesh('drone_umbilical_box', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.26 * S, 0.018 * S, 1, 2.5)), matTrim);
    diagBox.position.set(-0.46 * S, L.hullCenterY + 0.10 * S, 0.36 * S);
    chassisPivot.add(diagBox);
    const cableGeo = makeTaperedTube([
        [-0.45 * S, L.hullCenterY + 0.10 * S, 0.25 * S],
        [-0.51 * S, L.hullCenterY + 0.04 * S, 0.02 * S],
        [-0.48 * S, L.hullCenterY + 0.08 * S, -0.24 * S],
        [-0.36 * S, L.hullCenterY + 0.12 * S, -0.44 * S]
    ], 0.018 * S, 12, 8);
    chassisPivot.add(makeMesh('drone_umbilical_cable', cableGeo, matRubber));
    cableGeo.dispose();

    // 4. Twin Heavy Landing Skids & Angled Hydraulic Struts
    const padGeo = makeRoundedBox(0.11 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.skidHalfX;
        const skidPts = [
            [sx, L.skidY + 0.11 * S, 0.84 * S],
            [sx, L.skidY, 0.64 * S],
            [sx, L.skidY, 0.0],
            [sx, L.skidY, -0.66 * S],
            [sx, L.skidY + 0.08 * S, -0.84 * S]
        ];
        const skidGeo = makeTaperedTube(skidPts, 0.038 * S, 16, 10, { capEnds: true });
        chassisPivot.add(markNamedPart(makeMesh(`drone_landing_skid_${tag}`, skidGeo, matFrame)));
        skidGeo.dispose();

        for (const zPad of [-0.52 * S, 0.50 * S]) {
            const pad = makeMesh(`drone_skid_pad_${tag}_${zPad > 0 ? 'f' : 'r'}`, padGeo, matRubber);
            pad.position.set(sx, 0.0225 * S, zPad);
            chassisPivot.add(pad);

            makeStrutBetween(
                `drone_skid_strut_${tag}_${zPad > 0 ? 'f' : 'r'}`,
                [sx, L.skidY + 0.01 * S, zPad],
                [sgn * 0.30 * S, L.hullBotY + 0.08 * S, zPad * 0.86],
                [0.028 * S, 0.032 * S],
                matMetal,
                { embed: 0.025 * S, parent: chassisPivot }
            );
        }
    }
    padGeo.dispose();

    // Skid cross-brace spreaders (keep clear of cargo pod zone)
    makeStrutBetween('drone_skid_cross_f', [-L.skidHalfX * 0.82, 0.26 * S, 0.46 * S], [L.skidHalfX * 0.82, 0.26 * S, 0.46 * S], 0.022 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('drone_skid_cross_r', [-L.skidHalfX * 0.82, 0.26 * S, -0.48 * S], [L.skidHalfX * 0.82, 0.26 * S, -0.48 * S], 0.022 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });

    // 5. Four Heavy Cantilevered Booms, Ducted Shrouds & Counter-Rotating Rotors
    const shroudProfile = [
        [L.rShroudIn, -L.shroudH * 0.5],
        [L.rShroud, -L.shroudH * 0.42],
        [L.rShroud * 1.03, 0],
        [L.rShroud, L.shroudH * 0.44],
        [L.rShroudIn * 1.03, L.shroudH * 0.5],
        [L.rShroudIn, L.shroudH * 0.34],
        [L.rShroudIn * 0.98, -L.shroudH * 0.34],
        [L.rShroudIn, -L.shroudH * 0.5]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile(shroudProfile, 22));
    const motorGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rMotor * 0.85, -0.095 * S], [L.rMotor, -0.04 * S],
        [L.rMotor, 0.045 * S], [L.rMotor * 0.72, 0.08 * S], [0, 0.08 * S]
    ], 14);
    const hubCapGeo = makeLatheProfile([
        [0, -0.02 * S], [0.068 * S, -0.02 * S], [0.062 * S, 0.032 * S], [0.022 * S, 0.068 * S], [0, 0.072 * S]
    ], 12);
    const blade2D = [
        [0.04 * S, -0.024 * S],
        [L.rShroudIn * 0.52, -0.042 * S],
        [L.rShroudIn * 0.91, -0.030 * S],
        [L.rShroudIn * 0.94, 0.008 * S],
        [L.rShroudIn * 0.86, 0.034 * S],
        [L.rShroudIn * 0.42, 0.032 * S],
        [0.04 * S, 0.018 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(blade2D, 0.014 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.22 * S, 0.025 * S, 1, 2.5));
    const navGeo = makeRoundedBox(0.09 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.5);

    const ROTOR_CORNERS = [
        { key: 'fl', pivotName: 'rotor_pivot', sx: 1, sz: 1, zPos: L.armZFront, rpm: 420 },
        { key: 'fr', pivotName: 'rotor_fr_pivot', sx: -1, sz: 1, zPos: L.armZFront, rpm: -420 },
        { key: 'rl', pivotName: 'rotor_rl_pivot', sx: 1, sz: -1, zPos: L.armZRear, rpm: -420 },
        { key: 'rr', pivotName: 'rotor_rr_pivot', sx: -1, sz: -1, zPos: L.armZRear, rpm: 420 }
    ];

    ROTOR_CORNERS.forEach((rc, idx) => {
        const cx = rc.sx * L.armX;
        const cz = rc.zPos;
        const rootX = rc.sx * (L.hullHalfW * 0.78);
        const rootZ = rc.sz * 0.42 * S;

        // Shoulder root collar on hull
        const collar = makeMesh(`drone_arm_collar_${rc.key}`, collarGeo, matTrim);
        collar.position.set(rootX, L.hullCenterY + 0.05 * S, rootZ);
        collar.rotation.y = Math.atan2(cx - rootX, cz - rootZ);
        chassisPivot.add(collar);

        // Upper primary boom + lower diagonal truss
        const dirLen = Math.hypot(cx - rootX, cz - rootZ) || 1;
        const shroudEdgeX = cx - ((cx - rootX) / dirLen) * (L.rShroud * 0.94);
        const shroudEdgeZ = cz - ((cz - rootZ) / dirLen) * (L.rShroud * 0.94);

        makeStrutBetween(
            `drone_arm_boom_${rc.key}`,
            [rootX, L.hullCenterY + 0.08 * S, rootZ],
            [shroudEdgeX, L.rotorY + 0.01 * S, shroudEdgeZ],
            [0.054 * S, 0.044 * S],
            matFrame,
            { embed: 0.035 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `drone_arm_truss_${rc.key}`,
            [rootX, L.hullBotY + 0.08 * S, rootZ],
            [shroudEdgeX, L.rotorY - 0.045 * S, shroudEdgeZ],
            [0.026 * S, 0.022 * S],
            matMetal,
            { embed: 0.03 * S, parent: chassisPivot }
        );

        // Ducted shroud ring & central motor housing
        const shroud = markNamedPart(makeMesh(`drone_shroud_${rc.key}`, shroudGeo, matHull));
        shroud.position.set(cx, L.rotorY, cz);
        chassisPivot.add(shroud);

        const motor = makeMesh(`drone_motor_${rc.key}`, motorGeo, matMetal);
        motor.position.set(cx, L.rotorY - 0.02 * S, cz);
        chassisPivot.add(motor);

        // 4 Stator vanes bridging motor to shroud inner wall
        for (let v = 0; v < 4; v++) {
            const vang = v * Math.PI * 0.5 + Math.PI * 0.25;
            makeStrutBetween(
                `drone_stator_${rc.key}_${v + 1}`,
                [cx + Math.cos(vang) * (L.rMotor * 0.8), L.rotorY - 0.045 * S, cz + Math.sin(vang) * (L.rMotor * 0.8)],
                [cx + Math.cos(vang) * (L.rShroudIn * 1.02), L.rotorY - 0.045 * S, cz + Math.sin(vang) * (L.rShroudIn * 1.02)],
                0.014 * S,
                matFrame,
                { embed: 0.015 * S, parent: chassisPivot }
            );
        }

        // Outboard navigation strobe on shroud rim
        const navAng = Math.atan2(cz, cx);
        const nav = makeMesh(`drone_nav_light_${rc.key}`, navGeo, matGlow, false);
        nav.position.set(cx + Math.cos(navAng) * (L.rShroud * 1.02), L.rotorY + 0.01 * S, cz + Math.sin(navAng) * (L.rShroud * 1.02));
        nav.rotation.y = -navAng + Math.PI * 0.5;
        chassisPivot.add(nav);

        // Continuous spinning rotor pivot (strictly centered at local [0, 0, 0])
        const rPivot = markNamedPart(mountPivotAtLocal(rc.pivotName, chassisPivot, [cx, L.rotorY + 0.025 * S, cz], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: rc.rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rPivot.add(makeMesh(`drone_rotor_hub_${rc.key}`, hubCapGeo, matRotor));
        for (let b = 0; b < bladeCount; b++) {
            const bWrap = makeOffsetGroup(rPivot, `blade_wrap_${rc.key}_${b + 1}`, [0, (b / bladeCount) * Math.PI * 2, 0]);
            const blade = makeMesh(`drone_blade_${rc.key}_${b + 1}`, bladeGeo, matRotor);
            blade.rotation.x = rc.rpm > 0 ? 0.22 : -0.22;
            bWrap.add(blade);
        }

        // Downward thruster VFX socket beneath each ducted shroud
        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [cx, L.rotorY - L.shroudH * 0.55, cz], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    });

    shroudGeo.dispose();
    motorGeo.dispose();
    hubCapGeo.dispose();
    bladeGeo.dispose();
    collarGeo.dispose();
    navGeo.dispose();

    // 6. Articulated Chin Electro-Optical Sensor Gimbal Turret
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-150, 150] }
    }));
    const yokeBase = makeMesh('drone_gimbal_base', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.05 * S], [0, 0.05 * S]], 12), matFrame);
    yokeBase.position.set(0, -0.03 * S, 0);
    turretYaw.add(yokeBase);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`drone_gimbal_yoke_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.15 * S, 0.06 * S, 0.008 * S, 1, 2.5), matMetal);
        arm.position.set(sgn * 0.095 * S, -0.09 * S, 0);
        turretYaw.add(arm);
    }

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, -0.145 * S, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 20] }
    }));
    const sensorPod = markNamedPart(makeMesh('drone_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.13 * S, 0.18 * S, 0.026 * S, 2, 2.4)), matFrame));
    barrelPitch.add(sensorPod);

    const lensRingGeo = makeLatheProfile([[0.038 * S, 0], [0.052 * S, 0], [0.052 * S, 0.045 * S], [0.038 * S, 0.045 * S]], 14);
    lensRingGeo.rotateX(Math.PI * 0.5);
    const lensRing = makeMesh('drone_sensor_lens_ring', lensRingGeo, matMetal);
    lensRing.position.set(0, 0, 0.08 * S);
    const lensGlass = makeMesh('drone_sensor_lens_glass', new THREE.SphereGeometry(0.040 * S, 12, 8), matGlass, false);
    lensGlass.scale.set(1, 1, 0.55);
    lensGlass.position.set(0, 0, 0.105 * S);
    const lensCore = makeMesh('drone_sensor_lens_glow', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    lensCore.position.set(0, 0, 0.088 * S);
    barrelPitch.add(lensRing, lensGlass, lensCore);
    lensRingGeo.dispose();

    const laserBarrelGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.10 * S], [0, 0.10 * S]], 10);
    laserBarrelGeo.rotateX(Math.PI * 0.5);
    const laserBarrel = makeMesh('drone_laser_rangefinder', laserBarrelGeo, matMetal);
    laserBarrel.position.set(0.048 * S, -0.032 * S, 0.075 * S);
    barrelPitch.add(laserBarrel);
    laserBarrelGeo.dispose();

    addSocket('turret_muzzle', barrelPitch, [0.048 * S, -0.032 * S, 0.185 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    // 7. Structure Knob: Underslung Modular Heavy Cargo / Telemetry Pod
    if (hasCargoPod) {
        const cargoBody = markNamedPart(makeMesh('drone_cargo_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.25 * S, 0.84 * S, 0.032 * S, 2, 2.5)), matHull));
        cargoBody.position.set(0, L.cargoY, -0.06 * S);
        chassisPivot.add(cargoBody);

        const cargoStripe = makeMesh('drone_cargo_band', makeRoundedBox(0.70 * S, 0.058 * S, 0.26 * S, 0.014 * S, 1, 2.5), matTrim);
        cargoStripe.position.set(0, L.cargoY + 0.01 * S, -0.06 * S);
        chassisPivot.add(cargoStripe);

        const bumperGeo = makeRoundedBox(0.72 * S, 0.055 * S, 0.075 * S, 0.014 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const bump = makeMesh(`drone_cargo_bumper_${sz > 0 ? 'f' : 'r'}`, bumperGeo, matRubber);
            bump.position.set(0, L.cargoY - 0.095 * S, -0.06 * S + sz * 0.39 * S);
            chassisPivot.add(bump);
        }
        bumperGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `drone_cargo_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`,
                    [sx * 0.26 * S, L.cargoY + 0.10 * S, -0.06 * S + sz * 0.30 * S],
                    [sx * 0.22 * S, L.hullBotY + 0.04 * S, -0.06 * S + sz * 0.28 * S],
                    0.024 * S,
                    matMetal,
                    { embed: 0.02 * S, parent: chassisPivot }
                );
            }
        }
    } else {
        // Clean recessed magnetic docking winch plate when cargo pod is detached
        const dockPlate = markNamedPart(makeMesh('drone_belly_dock_plate', makeLatheProfile([
            [0, -0.025 * S], [0.22 * S, -0.025 * S], [0.20 * S, 0.02 * S], [0, 0.02 * S]
        ], 16), matMetal));
        dockPlate.position.set(0, L.hullBotY - 0.015 * S, -0.04 * S);
        chassisPivot.add(dockPlate);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('port_a', chassisPivot, [0, L.hullCenterY + 0.03 * S, -1.06 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [-0.52 * S, L.hullCenterY + 0.10 * S, 0.36 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', chassisPivot, [0, hasCargoPod ? L.cargoY - 0.13 * S : L.hullBotY - 0.04 * S, -0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(mainHull, { name: 'col_drone_hull', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addCollider({
        name: 'col_drone_rotor_deck_f', type: 'box', parentNode: chassisPivot,
        center: [0, L.rotorY, L.armZFront],
        halfExtents: [L.armX + L.rShroud, L.shroudH * 0.6, L.rShroud],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_drone_rotor_deck_r', type: 'box', parentNode: chassisPivot,
        center: [0, L.rotorY, L.armZRear],
        halfExtents: [L.armX + L.rShroud, L.shroudH * 0.6, L.rShroud],
        layer: 'mechanism'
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
        rigMetrics: {}
    });
}