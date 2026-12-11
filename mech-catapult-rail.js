// Asset: mech_catapult_rail | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Linear electromagnetic mecha launch catapult with sliding shuttle sled, hydraulic blast deflector, rotary drive gear & asymmetric signal gantry.

export const meta = {
    id: 'mech_catapult_rail',
    name: 'Mech Catapult Rail',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'mech_launch_track'],
    sceneTags: ['mech', 'catapult', 'rail', 'hangar', 'launch', 'machinery', 'scifi', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hangar_slate', options: ['hangar_slate', 'gundam_white', 'hazard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasLaunchGantry: { type: 'boolean', group: 'structure', default: true },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hangar Slate Catapult',
            values: { colorway: 'hangar_slate', accentColor: '', coilCount: 6, hasLaunchGantry: true, hasSideCapacitors: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Short-Track Rail',
            values: { colorway: 'hazard_olive', accentColor: '', coilCount: 4, hasLaunchGantry: false, hasSideCapacitors: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Heavy 8-Coil Titan Track',
            values: { colorway: 'gundam_white', accentColor: '', coilCount: 8, hasLaunchGantry: true, hasSideCapacitors: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Launch Sequence',
            values: { colorway: 'hangar_slate', accentColor: '#00E5FF', coilCount: 6, hasLaunchGantry: true, hasSideCapacitors: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'White Deck Capacitor Rig',
            values: { colorway: 'gundam_white', accentColor: '#FF9E2C', coilCount: 6, hasLaunchGantry: false, hasSideCapacitors: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_hangar_gantry_crane', 'mech_power_capacitor_bank', 'mech_maintenance_scaffold', 'mech_docking_clamp_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_slate', 'gundam_white', 'hazard_olive'], 'hangar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasLaunchGantry = options.hasLaunchGantry !== undefined ? Boolean(options.hasLaunchGantry) : true;
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasLaunchGantry, hasSideCapacitors, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hangar_slate: { armor: '#525C6B', frame: '#323842', base: '#252932', rail: '#B8C4D0', brass: '#D4A24C', hazard: '#E5A823', glow: '#00E5FF' },
        gundam_white: { armor: '#DCE4EC', frame: '#3A424E', base: '#282E38', rail: '#C6D2DE', brass: '#D4A24C', hazard: '#D94148', glow: '#00E5FF' },
        hazard_olive: { armor: '#4E5B48', frame: '#2F3530', base: '#232724', rail: '#AEBAC4', brass: '#C8923E', hazard: '#E89B24', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const coilStepZ = 0.54 * S;
    const trackLen = (coilCount * 0.54 + 1.56) * S;
    const L = strictLayout({
        S,
        coilCount,
        hasLaunchGantry,
        hasSideCapacitors,
        baseW: 2.36 * S,
        baseH: 0.16 * S,
        trackLen,
        halfLen: trackLen * 0.5,
        shoulderW: 0.52 * S,
        shoulderH: 0.14 * S,
        shoulderX: 0.84 * S,
        troughW: 1.12 * S,
        railX: 0.48 * S,
        railW: 0.11 * S,
        railH: 0.13 * S,
        railBaseY: 0.16 * S,
        railTopY: 0.29 * S,
        coilStepZ,
        coilStartZ: -((coilCount - 1) * 0.5) * coilStepZ + 0.18 * S,
        slideHalf: Math.max(0.75 * S, trackLen * 0.5 - 1.18 * S),
        shuttleW: 1.18 * S,
        shuttleH: 0.14 * S,
        shuttleD: 0.96 * S,
        shuttleDeckTopY: 0.16 * S,
        deflectorW: 1.52 * S,
        deflectorH: 1.06 * S,
        deflectorThick: 0.11 * S,
        deflectorHingeY: 0.30 * S,
        deflectorHingeZ: -(trackLen * 0.5) + 0.72 * S,
        pistonX: 0.48 * S,
        rPiston: 0.042 * S,
        driveX: -0.96 * S,
        driveY: 0.44 * S,
        driveZ: -(trackLen * 0.5) + 0.48 * S,
        rGear: 0.24 * S,
        pedestalX: 0.92 * S,
        pedestalZ: -(trackLen * 0.5) + 0.52 * S,
        pedestalH: 0.74 * S,
        rGauge: 0.105 * S,
        rBeacon: 0.072 * S,
        portX: 1.24 * S,
        portY: 0.38 * S,
        gantryH: 1.92 * S
    });

    const matBase = makeMat('mat_catapult_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_catapult_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_catapult_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matRail = makeMat('mat_catapult_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGearSpin = makeMat('mat_catapult_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotorSpin = makeMat('mat_catapult_rotor', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matHazard = makeMat('mat_catapult_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.54, metalness: 0.08
    });
    const matGlass = makeMat('mat_catapult_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_catapult_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRunwayDecal = makeCanvasDecal('mat_catapult_runway_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.hazard;
        for (let i = 0; i < 3; i++) {
            const cy = 62 + i * 54;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, cy - 18);
            ctx2d.lineTo(w * 0.72, cy + 12);
            ctx2d.lineTo(w * 0.64, cy + 12);
            ctx2d.lineTo(w * 0.5, cy - 6);
            ctx2d.lineTo(w * 0.36, cy + 12);
            ctx2d.lineTo(w * 0.28, cy + 12);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CATAPULT 01', w * 0.5, h - 30, w - 48);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

    const matBlastDecal = makeCanvasDecal('mat_catapult_blast_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 32, 0);
            ctx2d.lineTo(x - 18, 48);
            ctx2d.lineTo(x - 50, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(28, 68, w - 56, h - 96);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(28, 68, w - 56, h - 96);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BLAST DEFLECTOR', w * 0.5, 146, w - 84);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CAUTION // HIGH THRUST', w * 0.5, 198, w - 84);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_catapult_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5544';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAG-kV', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });

    const matConsoleDecal = makeCanvasDecal('mat_catapult_console_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 32px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RAIL CHARGE: 98%', 32, 68, w - 64);
        ctx2d.fillStyle = '#7CE8A8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('LOCK: ENGAGED', 32, 118, w - 64);
        ctx2d.fillText('BLAST SHIELD: UP', 32, 158, w - 64);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(32 + i * 74, 188, 56, 36);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catapult_armor) matByName.mat_catapult_armor.color.set(p.armor);
        if (matByName.mat_catapult_frame) matByName.mat_catapult_frame.color.set(p.frame);
        if (matByName.mat_catapult_base) matByName.mat_catapult_base.color.set(p.base);
        if (matByName.mat_catapult_rail) matByName.mat_catapult_rail.color.set(p.rail);
        if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
        if (matByName.mat_catapult_gear) matByName.mat_catapult_gear.color.set(p.brass);
        if (matByName.mat_catapult_hazard) matByName.mat_catapult_hazard.color.set(p.hazard);
        if (matByName.mat_catapult_glow) {
            matByName.mat_catapult_glow.color.set(g);
            setDayEmissive(matByName.mat_catapult_glow, g, 0.30);
            setNightEmissive(matByName.mat_catapult_glow, g, 1.55);
        }
    });

    // ---- 1. Deck Plinth, Twin Shoulders & Linear Induction Bed ----
    const deckGroup = makeGroup('catapult_deck_group');
    animGroup.add(deckGroup);

    const baseSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.trackLen, 0.03 * S, 2, 2.5));
    const baseSlab = markNamedPart(makeMesh('catapult_deck_plinth', baseSlabGeo, matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    deckGroup.add(baseSlab);
    baseSlabGeo.dispose();

    const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderW, L.shoulderH, L.trackLen - 0.14 * S, 0.024 * S, 2, 2.5));
    const hazardStripGeo = makeRoundedBox(0.05 * S, 0.022 * S, L.trackLen - 0.34 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulder = markNamedPart(makeMesh(`catapult_shoulder_${tag}`, shoulderGeo, matArmor));
        shoulder.position.set(sgn * L.shoulderX, L.baseH + L.shoulderH * 0.5 - 0.01 * S, 0);
        deckGroup.add(shoulder);

        const strip = makeMesh(`catapult_hazard_strip_${tag}`, hazardStripGeo, matHazard);
        strip.position.set(sgn * (L.shoulderX + L.shoulderW * 0.34), L.baseH + L.shoulderH + 0.002 * S, 0);
        deckGroup.add(strip);
    }
    shoulderGeo.dispose();
    hazardStripGeo.dispose();

    // Recessed central induction trench
    const trenchGeo = makeRecessedPanel(L.troughW, 0.09 * S, L.trackLen - 0.36 * S, 0.07 * S, 0.045 * S, 0.012 * S, { upAxis: '+y' });
    const trench = markNamedPart(makeMesh('catapult_induction_trough', trenchGeo, matFrame));
    trench.position.set(0, L.baseH + 0.035 * S, 0.04 * S);
    deckGroup.add(trench);
    trenchGeo.dispose();

    // Front launch apron with runway decal
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.07 * S, 0.56 * S, 0.018 * S, 2, 2.5));
    const apron = markNamedPart(makeMesh('catapult_front_apron', apronGeo, matArmor));
    apron.position.set(0, L.baseH + 0.025 * S, L.halfLen - 0.32 * S);
    deckGroup.add(apron);
    apronGeo.dispose();
    mountSurfaceDecal('catapult_runway_stencil', apron, matRunwayDecal, [0.84 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: deckGroup
    });

    // Twin machined steel guideway rails + end stop bumpers
    const railProfile = [
        [-L.railW * 0.5, 0],
        [L.railW * 0.5, 0],
        [L.railW * 0.5, L.railH * 0.28],
        [L.railW * 0.28, L.railH * 0.38],
        [L.railW * 0.28, L.railH * 0.72],
        [L.railW * 0.52, L.railH * 0.80],
        [L.railW * 0.52, L.railH],
        [-L.railW * 0.52, L.railH],
        [-L.railW * 0.52, L.railH * 0.80],
        [-L.railW * 0.28, L.railH * 0.72],
        [-L.railW * 0.28, L.railH * 0.38],
        [-L.railW * 0.5, L.railH * 0.28]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.trackLen - 0.42 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const bumperGeo = makeRoundedBox(0.18 * S, 0.20 * S, 0.14 * S, 0.02 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`catapult_guide_rail_${tag}`, railGeo, matRail));
        rail.position.set(sgn * L.railX, L.railBaseY - 0.008 * S, 0.04 * S);
        deckGroup.add(rail);

        const frontBump = makeMesh(`catapult_front_bumper_${tag}`, bumperGeo, matHazard);
        frontBump.position.set(sgn * L.railX, L.railBaseY + 0.09 * S, L.halfLen - 0.16 * S);
        deckGroup.add(frontBump);
    }
    railGeo.dispose();
    bumperGeo.dispose();

    // Linear induction accelerator coils, tie-down clamps & runway chase beacons
    const coilCoreGeo = makeRoundedBox(0.76 * S, 0.068 * S, 0.20 * S, 0.016 * S, 1, 2.5);
    const coilGlowGeo = makeRoundedBox(0.58 * S, 0.024 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    const clampGeo = makeRoundedBox(0.16 * S, 0.055 * S, 0.12 * S, 0.01 * S, 1, 2.5);
    const lightBaseGeo = makeRoundedBox(0.10 * S, 0.045 * S, 0.14 * S, 0.01 * S, 1, 2.5);
    const lightLensGeo = makeRoundedBox(0.06 * S, 0.026 * S, 0.09 * S, 0.006 * S, 1, 2.5);

    for (let i = 0; i < L.coilCount; i++) {
        const zPos = L.coilStartZ + i * L.coilStepZ;
        const coilCore = makeMesh(`catapult_em_coil_${i + 1}`, coilCoreGeo, matBrass);
        coilCore.position.set(0, L.baseH + 0.052 * S, zPos);
        deckGroup.add(coilCore);

        const coilGlow = makeMesh(`catapult_em_strip_${i + 1}`, coilGlowGeo, matGlow, false);
        coilGlow.position.set(0, L.baseH + 0.084 * S, zPos);
        deckGroup.add(coilGlow);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(`catapult_rail_clamp_${i + 1}_${tag}`, clampGeo, matFrame);
            clampMesh.position.set(sgn * (L.railX + 0.08 * S), L.railBaseY + 0.026 * S, zPos);
            deckGroup.add(clampMesh);

            if (i % 2 === 0 || i === L.coilCount - 1) {
                const lBase = makeMesh(`catapult_runway_light_base_${i + 1}_${tag}`, lightBaseGeo, matFrame);
                lBase.position.set(sgn * (L.shoulderX + 0.04 * S), L.baseH + L.shoulderH + 0.012 * S, zPos);
                const lLens = makeMesh(`catapult_runway_light_${i + 1}_${tag}`, lightLensGeo, matGlow, false);
                lLens.position.set(sgn * (L.shoulderX + 0.04 * S), L.baseH + L.shoulderH + 0.036 * S, zPos);
                deckGroup.add(lBase, lLens);
            }
        }
    }
    coilCoreGeo.dispose();
    coilGlowGeo.dispose();
    clampGeo.dispose();
    lightBaseGeo.dispose();
    lightLensGeo.dispose();

    // Corner deck anchor bolts
    const boltGeo = makeRoundedBox(0.09 * S, 0.045 * S, 0.09 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`catapult_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.45), L.baseH + 0.018 * S, sz * (L.halfLen - 0.14 * S));
            deckGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Prismatic Sliding Launch Shuttle Sled ----
    const shuttlePivot = markNamedPart(mountPivotAtLocal('shuttle_pivot', animGroup, [0, L.railTopY, 0], {
        role: 'catapult_shuttle',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.slideHalf, L.slideHalf] },
        defaultOpenRatio: 0.25
    }));
    const shuttleOffset = makeOffsetGroup(shuttlePivot, 'shuttle_offset', [0, 0, 0], [0, 0, -L.slideHalf * 0.35]);

    const sledPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shuttleW, L.shuttleH, L.shuttleD, 0.026 * S, 2, 2.5));
    const sledPlate = markNamedPart(makeMesh('catapult_shuttle_deck', sledPlateGeo, matArmor));
    sledPlate.position.set(0, L.shuttleH * 0.5 + 0.01 * S, 0);
    shuttleOffset.add(sledPlate);
    sledPlateGeo.dispose();

    const bogieGeo = makeRoundedBox(0.18 * S, 0.12 * S, L.shuttleD * 0.88, 0.018 * S, 1, 2.5);
    const footClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bogie = makeMesh(`catapult_shuttle_bogie_${tag}`, bogieGeo, matFrame);
        bogie.position.set(sgn * L.railX, -0.02 * S, 0);
        shuttleOffset.add(bogie);

        const footClamp = makeMesh(`catapult_foot_clamp_${tag}`, footClampGeo, matHazard);
        footClamp.position.set(sgn * 0.34 * S, L.shuttleH + 0.065 * S, 0.16 * S);
        shuttleOffset.add(footClamp);
    }
    bogieGeo.dispose();
    footClampGeo.dispose();

    const heelBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.26 * S, 0.22 * S, 0.026 * S, 2, 2.5));
    const heelBlock = markNamedPart(makeMesh('catapult_heel_thrust_block', heelBlockGeo, matFrame));
    heelBlock.position.set(0, L.shuttleH + 0.11 * S, -L.shuttleD * 0.34);
    shuttleOffset.add(heelBlock);
    heelBlockGeo.dispose();

    const lockCoreGeo = makeRoundedBox(0.22 * S, 0.04 * S, 0.36 * S, 0.01 * S, 1, 2.5);
    const lockCore = makeMesh('catapult_shuttle_maglock', lockCoreGeo, matGlow, false);
    lockCore.position.set(0, L.shuttleH + 0.022 * S, 0.06 * S);
    shuttleOffset.add(lockCore);
    lockCoreGeo.dispose();

    // ---- 3. Articulated Hydraulic Blast Deflector Shield ----
    const deflectorPivot = markNamedPart(mountPivotAtLocal('deflector_pivot', animGroup, [0, L.deflectorHingeY, L.deflectorHingeZ], {
        role: 'blast_deflector',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-55, 0] },
        defaultOpenRatio: 0.65
    }));
    const deflectorOffset = makeOffsetGroup(deflectorPivot, 'deflector_offset', [-0.46, 0, 0]);

    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deflectorW, L.deflectorH, L.deflectorThick, 0.028 * S, 2, 2.5, 0.88));
    const shieldMesh = markNamedPart(makeMesh('catapult_blast_shield', shieldGeo, matArmor));
    shieldMesh.position.set(0, L.deflectorH * 0.5, 0);
    deflectorOffset.add(shieldMesh);
    shieldGeo.dispose();

    mountSurfaceDecal('catapult_blast_stencil', shieldMesh, matBlastDecal, [L.deflectorW * 0.78, L.deflectorH * 0.52], {
        face: '+z', surfaceOffset: 0.005 * S, parent: deflectorOffset
    });

    // Rear stiffener ribs on deflector (back_34 detail)
    const ribGeo = makeRoundedBox(0.09 * S, L.deflectorH * 0.82, 0.10 * S, 0.014 * S, 1, 2.5);
    for (const rx of [-0.48 * S, 0, 0.48 * S]) {
        const rib = makeMesh(`catapult_deflector_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, ribGeo, matFrame);
        rib.position.set(rx, L.deflectorH * 0.48, -L.deflectorThick * 0.5 - 0.03 * S);
        deflectorOffset.add(rib);
    }
    ribGeo.dispose();

    // Deck hinge knuckles
    const knuckleGeo = makeLatheProfile([[0, -0.09 * S], [0.08 * S, -0.09 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]], 12);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`catapult_deflector_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matFrame);
        knuckle.position.set(sgn * 0.56 * S, L.deflectorHingeY, L.deflectorHingeZ);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    // Coupled hydraulic telescoping pistons behind blast deflector
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `deflector_piston_${tag}`,
            animGroup,
            [sgn * L.pistonX, L.baseH + 0.06 * S, L.deflectorHingeZ - 0.54 * S],
            deflectorOffset,
            [sgn * L.pistonX, L.deflectorH * 0.62, -L.deflectorThick * 0.5 - 0.04 * S],
            [L.rPiston, L.rPiston * 0.60],
            { cylinder: matFrame, rod: matRail },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }

    // ---- 4. Rear-Right Rotary Winch & Electromagnetic Drive Gear ----
    const driveHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.52 * S, 0.62 * S, 0.03 * S, 2, 2.5));
    const driveHouse = markNamedPart(makeMesh('catapult_drive_housing', driveHouseGeo, matFrame));
    driveHouse.position.set(L.driveX + 0.14 * S, L.baseH + 0.24 * S, L.driveZ);
    animGroup.add(driveHouse);
    driveHouseGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.driveX - 0.14 * S, L.driveY, L.driveZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.10 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('catapult_drive_gear', cogGeo, matGearSpin)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.075 * S], [0.095 * S, -0.075 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('catapult_drive_hub', hubGeo, matFrame));
    hubGeo.dispose();

    // Standard side pipe port flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([[0.065 * S, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S], [0.095 * S, 0.15 * S], [0.065 * S, 0.15 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flange = makeMesh(`catapult_pipe_flange_${tag}`, flangeGeo, matFrame);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.baseW * 0.46), L.portY, L.driveZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // ---- 5. Rear-Left Asymmetric Control Pedestal, Round Gauge & Rotary Beacon ----
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.pedestalH, 0.46 * S, 0.028 * S, 2, 2.5));
    const pedestal = markNamedPart(makeMesh('catapult_control_pedestal', pedGeo, matArmor));
    pedestal.position.set(L.pedestalX, L.baseH + L.pedestalH * 0.5 - 0.01 * S, L.pedestalZ);
    animGroup.add(pedestal);
    pedGeo.dispose();

    // Round lathe gauge housing on front of pedestal
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S], [L.rGauge, 0.065 * S], [0, 0.065 * S]], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('catapult_gauge_housing', gaugeBodyGeo, matBrass);
    gaugeHousing.position.set(L.pedestalX, L.baseH + L.pedestalH * 0.66, L.pedestalZ + 0.21 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('catapult_pressure_gauge', gaugeHousing, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rotary warning beacon on top of pedestal (rotor_pivot)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.045 * S], [L.rBeacon * 0.92, 0.065 * S], [0, 0.065 * S]], 12);
    const beaconBase = makeMesh('catapult_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(L.pedestalX, L.baseH + L.pedestalH - 0.01 * S, L.pedestalZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pedestalX, L.baseH + L.pedestalH + 0.08 * S, L.pedestalZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reflectorGeo = makeRoundedBox(L.rBeacon * 0.95, 0.065 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    rotorPivot.add(makeMesh('catapult_beacon_reflector', reflectorGeo, matRotorSpin));
    reflectorGeo.dispose();

    const beaconLampGeo = new THREE.SphereGeometry(L.rBeacon * 0.46, 10, 8);
    const beaconLamp = makeMesh('catapult_beacon_lamp', beaconLampGeo, matGlow, false);
    beaconLamp.position.set(0, 0, 0.018 * S);
    rotorPivot.add(beaconLamp);
    beaconLampGeo.dispose();

    const domeGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.96, 0], [L.rBeacon * 0.96, 0.075 * S], [L.rBeacon * 0.65, 0.13 * S], [0, 0.145 * S]], 14);
    const beaconDome = makeMesh('catapult_beacon_dome', domeGeo, matGlass, false);
    beaconDome.position.set(L.pedestalX, L.baseH + L.pedestalH + 0.045 * S, L.pedestalZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    // ---- 6. Optional Asymmetric Launch Signal Gantry (hasLaunchGantry) ----
    let gantryGroup = null;
    if (L.hasLaunchGantry) {
        gantryGroup = makeGroup('catapult_signal_gantry');
        animGroup.add(gantryGroup);

        const gZ = L.halfLen * 0.22;
        const gX = L.baseW * 0.45;
        const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.gantryH, 0.28 * S, 0.024 * S, 2, 2.5));
        const mast = markNamedPart(makeMesh('catapult_gantry_mast', mastGeo, matArmor));
        mast.position.set(gX, L.baseH + L.gantryH * 0.5 - 0.02 * S, gZ);
        gantryGroup.add(mast);
        mastGeo.dispose();

        const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.18 * S, 0.24 * S, 0.022 * S, 2, 2.5));
        const boom = markNamedPart(makeMesh('catapult_gantry_boom', boomGeo, matFrame));
        boom.position.set(gX - 0.56 * S, L.baseH + L.gantryH - 0.12 * S, gZ);
        gantryGroup.add(boom);
        boomGeo.dispose();

        // Diagonal truss brace supporting the cantilevered boom
        makeStrutBetween(
            'catapult_gantry_brace',
            [gX - 0.06 * S, L.baseH + L.gantryH * 0.66, gZ],
            [gX - 0.64 * S, L.baseH + L.gantryH - 0.16 * S, gZ],
            0.036 * S,
            matHazard,
            { embed: 0.025 * S, parent: gantryGroup }
        );

        // Overhead launch signal light pods (3 sequenced lights)
        const podGeo = makeRoundedBox(0.16 * S, 0.11 * S, 0.14 * S, 0.016 * S, 1, 2.5);
        const podLensGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.03 * S, 0.006 * S, 1, 2.5);
        for (let k = 0; k < 3; k++) {
            const px = gX - 0.36 * S - k * 0.28 * S;
            const pod = makeMesh(`catapult_signal_pod_${k + 1}`, podGeo, matFrame);
            pod.position.set(px, L.baseH + L.gantryH - 0.24 * S, gZ + 0.02 * S);
            const lens = makeMesh(`catapult_signal_lens_${k + 1}`, podLensGeo, matGlow, false);
            lens.position.set(px, L.baseH + L.gantryH - 0.24 * S, gZ + 0.095 * S);
            gantryGroup.add(pod, lens);
        }
        podGeo.dispose();
        podLensGeo.dispose();

        // Recessed telemetry console box on mast facing +Z
        const consoleGeo = makeRecessedPanel(0.46 * S, 0.28 * S, 0.12 * S, 0.032 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' });
        const consoleMesh = markNamedPart(makeMesh('catapult_telemetry_console', consoleGeo, matFrame));
        consoleMesh.position.set(gX - 0.02 * S, L.baseH + 1.04 * S, gZ + 0.18 * S);
        gantryGroup.add(consoleMesh);
        consoleGeo.dispose();

        mountSurfaceDecal('catapult_telemetry_screen', consoleMesh, matConsoleDecal, [0.36 * S, 0.18 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: gantryGroup
        });
    }

    // ---- 7. Optional Side Electromagnetic Capacitor Bank (hasSideCapacitors) ----
    if (L.hasSideCapacitors) {
        const capX = -L.baseW * 0.45;
        const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.18 * S, 1.32 * S, 0.02 * S, 2, 2.5));
        const capRack = markNamedPart(makeMesh('catapult_capacitor_rack', rackGeo, matFrame));
        capRack.position.set(capX, L.baseH + 0.20 * S, 0.22 * S);
        animGroup.add(capRack);
        rackGeo.dispose();

        const cellGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.10 * S, 0.34 * S], [0.08 * S, 0.38 * S], [0.08 * S, 0.42 * S], [0, 0.42 * S]
        ], 12);
        const capRingGeo = makeLatheProfile([[0.095 * S, 0], [0.112 * S, 0], [0.112 * S, 0.04 * S], [0.095 * S, 0.04 * S]], 12);
        for (let c = 0; c < 3; c++) {
            const cz = -0.18 * S + c * 0.40 * S;
            const cell = makeMesh(`catapult_capacitor_cell_${c + 1}`, cellGeo, matArmor);
            cell.position.set(capX, L.baseH + 0.28 * S, cz);
            const ring = makeMesh(`catapult_capacitor_ring_${c + 1}`, capRingGeo, matBrass);
            ring.position.set(capX, L.baseH + 0.46 * S, cz);
            animGroup.add(cell, ring);
        }
        cellGeo.dispose();
        capRingGeo.dispose();

        // Power busbar linking capacitor bank to drive housing
        makeStrutBetween(
            'catapult_power_busbar',
            [capX, L.baseH + 0.42 * S, -0.18 * S],
            [L.driveX + 0.08 * S, L.baseH + 0.36 * S, L.driveZ + 0.24 * S],
            0.032 * S,
            matBrass,
            { embed: 0.025 * S, parent: animGroup }
        );
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.driveZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.driveZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('mech_dock', shuttleOffset, [0, L.shuttleDeckTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('vfx_exhaust', deflectorOffset, [0, L.deflectorH * 0.48, L.deflectorThick * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });

    addAutoCollider(deckGroup, { name: 'col_catapult_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(shuttleOffset, { name: 'col_catapult_shuttle', type: 'box', parentNode: shuttleOffset, layer: 'mechanism' });
    addAutoCollider(deflectorOffset, { name: 'col_blast_deflector', type: 'box', parentNode: deflectorOffset, layer: 'mechanism' });
    if (gantryGroup) {
        addAutoCollider(gantryGroup, { name: 'col_signal_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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