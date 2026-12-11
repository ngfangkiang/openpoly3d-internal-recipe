// Asset: mechanical_stag_beetle_colossus | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: 16B_combat_walker_mech (Hexapod Stag Beetle Colossus) | Rig: rotary_mechanism
// Features: 6-leg articulated hexapod + knee pistons, twin stag mandibles, openable elytra, reactor rotor & dorsal siege turret

export const meta = {
    id: 'mechanical_stag_beetle_colossus',
    name: 'Mechanical Stag Beetle Colossus',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'openable_elytra', 'pincer_mandibles'],
    sceneTags: ['mech', 'beetle', 'stag_beetle', 'colossus', 'hexapod', 'walker', 'kaiju', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'jade_shogun', 'crimson_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Colossus',
            values: { colorway: 'obsidian_brass', accentColor: '', legSpread: 1.0, hasMissilePods: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Carapace',
            values: { colorway: 'jade_shogun', accentColor: '', legSpread: 0.85, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Overdrive',
            values: { colorway: 'crimson_titan', accentColor: '', legSpread: 1.2, hasMissilePods: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Reactor Surge (Night)',
            values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', legSpread: 1.05, hasMissilePods: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shogun Striker',
            values: { colorway: 'jade_shogun', accentColor: '#FF9E2C', legSpread: 1.15, hasMissilePods: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_spider_mech', 'scifi_energy_cell', 'defense_radar_tower', 'cyber_neon_highway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'jade_shogun', 'crimson_titan'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasMissilePods, openAmount, nightMode, scale: S });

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
        obsidian_brass: { armor: '#2E3642', secondary: '#454E5C', frame: '#232830', brass: '#D4A24C', chrome: '#C0CCD8', glow: '#FF9E2C', unitCode: 'STAG-09' },
        jade_shogun: { armor: '#2B5B4E', secondary: '#3E4B47', frame: '#262C34', brass: '#D8B25A', chrome: '#C6D2DC', glow: '#00E5FF', unitCode: 'KBT-04' },
        crimson_titan: { armor: '#9E2A36', secondary: '#3B343A', frame: '#242830', brass: '#D4A24C', chrome: '#C8D4E0', glow: '#FF3B6B', unitCode: 'REX-01' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.96 * S,
        thoraxW: 1.18 * S,
        thoraxH: 0.52 * S,
        thoraxD: 0.94 * S,
        thoraxZ: 0.34 * S,
        abdomenW: 1.26 * S,
        abdomenH: 0.44 * S,
        abdomenD: 1.24 * S,
        abdomenZ: -0.62 * S,
        headW: 0.78 * S,
        headH: 0.36 * S,
        headD: 0.54 * S,
        headZ: 0.96 * S,
        mandibleX: 0.27 * S,
        mandibleY: -0.02 * S,
        mandibleZ: 1.15 * S,
        mandibleLen: 1.08 * S,
        elytraX: 0.24 * S,
        elytraY: 0.22 * S,
        elytraZ: -0.14 * S,
        elytraW: 0.58 * S,
        elytraL: 1.12 * S,
        turretY: 0.46 * S,
        turretZ: 0.24 * S,
        barrelLen: 1.18 * S,
        reactorY: 0.20 * S,
        reactorZ: -0.64 * S,
        rReactor: 0.28 * S,
        rFootPad: 0.14 * S
    });

    const matArmor = makeMat('mat_beetle_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.24,
        metalness: 0.28,
        hdrMetalness: 0.52,
        clearcoat: 0.32,
        clearcoatRoughness: 0.18,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSecondary = makeMat('mat_beetle_secondary', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.56,
        metalness: 0.12,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_beetle_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_beetle_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_beetle_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_beetle_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.03;
        ctx.strokeRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76);

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.26);
        ctx.lineTo(w * 0.44, h * 0.42);
        ctx.lineTo(w * 0.36, h * 0.50);
        ctx.lineTo(w * 0.22, h * 0.34);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(w * 0.70, h * 0.26);
        ctx.lineTo(w * 0.56, h * 0.42);
        ctx.lineTo(w * 0.64, h * 0.50);
        ctx.lineTo(w * 0.78, h * 0.34);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.17)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.72, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_armor) matByName.mat_beetle_armor.color.set(p.armor);
        if (matByName.mat_beetle_secondary) matByName.mat_beetle_secondary.color.set(p.secondary);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.brass);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.42);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Chassis, Thorax Carapace, Abdomen & Head Prow ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 10], y: [-14, 14], z: [-10, 10] }
    }));

    const bellyKeel = makeMesh('belly_keel', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 1.98 * S, 0.04 * S, 2, 2.55)), matSecondary);
    bellyKeel.position.set(0, -0.14 * S, -0.10 * S);
    chassisPivot.add(bellyKeel);

    const thoraxMesh = markNamedPart(makeMesh('thorax_pronotum', bakeConvexEdgeHighlight(makeRoundedBox(L.thoraxW, L.thoraxH, L.thoraxD, 0.075 * S, 2, 2.45, 0.88)), matArmor));
    thoraxMesh.position.set(0, 0.02 * S, L.thoraxZ);
    chassisPivot.add(thoraxMesh);

    const thoraxCollar = makeMesh('thorax_brass_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.thoraxW + 0.05 * S, 0.10 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matBrass);
    thoraxCollar.position.set(0, 0.06 * S, L.thoraxZ + L.thoraxD * 0.44);
    chassisPivot.add(thoraxCollar);

    const abdomenBase = markNamedPart(makeMesh('abdomen_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.abdomenW, L.abdomenH, L.abdomenD, 0.07 * S, 2, 2.5, 0.90)), matSecondary));
    abdomenBase.position.set(0, -0.02 * S, L.abdomenZ);
    chassisPivot.add(abdomenBase);

    const rearBumper = makeMesh('abdomen_tail_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.26 * S, 0.28 * S, 0.045 * S, 2, 2.5)), matArmor);
    rearBumper.position.set(0, -0.04 * S, L.abdomenZ - L.abdomenD * 0.50);
    chassisPivot.add(rearBumper);

    const rearHeatVent = makeMesh('rear_heat_vent', makeRecessedPanel(0.56 * S, 0.16 * S, 0.10 * S, 0.024 * S, 0.045 * S, 0.008 * S), matFrame);
    rearHeatVent.rotation.y = Math.PI;
    rearHeatVent.position.set(0, -0.03 * S, L.abdomenZ - L.abdomenD * 0.50 - 0.12 * S);
    chassisPivot.add(rearHeatVent);

    // Twin Rear Thruster Exhaust Nozzles
    const thrusterGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.13 * S, 0.06 * S], [0.095 * S, 0.18 * S], [0, 0.18 * S]], 12);
    thrusterGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nozzle = makeMesh(`rear_thruster_${tag}`, thrusterGeo, matFrame);
        nozzle.position.set(sgn * 0.34 * S, -0.05 * S, L.abdomenZ - L.abdomenD * 0.50 - 0.06 * S);
        chassisPivot.add(nozzle);

        const nozzleCore = makeMesh(`rear_thruster_glow_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.04 * S, 0.02 * S, 1, 2.4), matGlow, false);
        nozzleCore.position.set(sgn * 0.34 * S, -0.05 * S, L.abdomenZ - L.abdomenD * 0.50 - 0.22 * S);
        chassisPivot.add(nozzleCore);

        addSocket(`thruster_fx_${tag}`, chassisPivot, [sgn * 0.34 * S, -0.05 * S, L.abdomenZ - L.abdomenD * 0.50 - 0.26 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    // Asymmetric Flank Detail: Left Coolant Drum & Armored Conduit (kept below turret sweep height)
    const drumGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S], [0.105 * S, 0.34 * S], [0.095 * S, 0.38 * S], [0, 0.38 * S]], 12);
    drumGeo.rotateX(Math.PI * 0.5);
    const coolantDrum = makeMesh('flank_coolant_drum_l', drumGeo, matBrass);
    coolantDrum.position.set(L.abdomenW * 0.5 + 0.04 * S, 0.04 * S, -0.52 * S);
    chassisPivot.add(coolantDrum);
    makeStrutBetween('coolant_pipe_l', [L.abdomenW * 0.44, 0.06 * S, -0.34 * S], [L.thoraxW * 0.42, 0.08 * S, 0.14 * S], 0.028 * S, matChrome, { parent: chassisPivot });

    // Armored Head / Cephalon & Compound Sensor Eyes
    const headMesh = markNamedPart(makeMesh('beetle_head_prow', bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.06 * S, 2, 2.45, 0.86)), matArmor));
    headMesh.position.set(0, -0.02 * S, L.headZ);
    chassisPivot.add(headMesh);

    const browCrest = makeMesh('head_brow_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.12 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matBrass);
    browCrest.position.set(0, 0.15 * S, L.headZ + 0.04 * S);
    chassisPivot.add(browCrest);

    const noseVisor = makeMesh('head_center_visor', makeRecessedPanel(0.28 * S, 0.11 * S, 0.08 * S, 0.02 * S, 0.04 * S, 0.008 * S), matGlass, false);
    noseVisor.position.set(0, 0.02 * S, L.headZ + L.headD * 0.5 - 0.015 * S);
    chassisPivot.add(noseVisor);

    const noseGlow = makeMesh('head_visor_core', makeRoundedBox(0.20 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlow, false);
    noseGlow.position.set(0, 0.02 * S, L.headZ + L.headD * 0.5 - 0.025 * S);
    chassisPivot.add(noseGlow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyePod = makeMesh(`compound_eye_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.03 * S, 2, 2.4)), matFrame);
        eyePod.position.set(sgn * (L.headW * 0.46), 0.02 * S, L.headZ + 0.08 * S);
        chassisPivot.add(eyePod);

        const eyeLens = makeMesh(`compound_eye_glow_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.025 * S, 1, 2.3), matGlow, false);
        eyeLens.position.set(sgn * (L.headW * 0.51), 0.02 * S, L.headZ + 0.11 * S);
        chassisPivot.add(eyeLens);

        // Segmented Antennae
        const antPts = [
            [sgn * 0.22 * S, 0.10 * S, L.headZ + 0.18 * S],
            [sgn * 0.42 * S, 0.22 * S, L.headZ + 0.34 * S],
            [sgn * 0.56 * S, 0.20 * S, L.headZ + 0.52 * S]
        ];
        const antenna = makeMesh(`antenna_${tag}`, makeTaperedTube(antPts, [0.024 * S, 0.018 * S, 0.010 * S], 10, 6), matBrass);
        chassisPivot.add(antenna);
    }

    // ---- 2. Giant Articulated Mechanical Stag Mandibles ----
    const mandibleOpenRad = openAmount * 0.34;
    const mandibleNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mandPivot = markNamedPart(mountPivotAtLocal(`mandible_${tag}_pivot`, chassisPivot, [sgn * L.mandibleX, L.mandibleY, L.mandibleZ], {
            role: 'pincer_jaw',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [-24, 34] } : { y: [-34, 24] }
        }));
        const mandOffset = makeOffsetGroup(mandPivot, `mandible_${tag}_offset`, { rot: [0, sgn * mandibleOpenRad, 0] });

        const hingeRingGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.12 * S, 0.08 * S], [0.11 * S, 0.16 * S], [0, 0.16 * S]], 12);
        const hingeRing = makeMesh(`mandible_hinge_${tag}`, hingeRingGeo, matBrass);
        hingeRing.position.set(0, -0.08 * S, 0);
        mandOffset.add(hingeRing);

        const jawPts = [
            [0, 0, -0.06 * S],
            [sgn * 0.16 * S, 0.03 * S, 0.26 * S],
            [sgn * 0.26 * S, 0.09 * S, 0.62 * S],
            [sgn * 0.14 * S, 0.16 * S, 0.94 * S],
            [sgn * -0.04 * S, 0.20 * S, L.mandibleLen]
        ];
        const jawMain = makeMesh(`mandible_horn_${tag}`, bakeConvexEdgeHighlight(makeTaperedTube(jawPts, [0.105 * S, 0.095 * S, 0.082 * S, 0.056 * S, 0.022 * S], 16, 8, { profile: 'rect', squareness: 0.65 })), matArmor);
        mandOffset.add(jawMain);

        // Forked upper stag prong
        const prongPts = [
            [sgn * 0.22 * S, 0.09 * S, 0.56 * S],
            [sgn * 0.24 * S, 0.22 * S, 0.78 * S],
            [sgn * 0.12 * S, 0.32 * S, 0.96 * S]
        ];
        const upperProng = makeMesh(`mandible_prong_${tag}`, bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.055 * S, 0.040 * S, 0.016 * S], 10, 6, { profile: 'rect', squareness: 0.6 })), matBrass);
        mandOffset.add(upperProng);

        // Inner serration teeth + glowing plasma cutting edge
        for (const [ti, zTooth] of [0.34, 0.58, 0.78].entries()) {
            const xOff = ti === 1 ? 0.16 : 0.10;
            const tooth = makeMesh(`mandible_tooth_${tag}_${ti}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.06 * S, 0.01 * S, 1, 2.5)), matChrome);
            tooth.position.set(sgn * xOff * S, (0.04 + ti * 0.04) * S, zTooth * S);
            tooth.rotation.y = -sgn * 0.35;
            mandOffset.add(tooth);
        }

        const edgeStrip = makeMesh(`mandible_plasma_edge_${tag}`, makeRoundedBox(0.026 * S, 0.028 * S, 0.44 * S, 0.008 * S, 1, 2.4), matGlow, false);
        edgeStrip.position.set(sgn * 0.14 * S, 0.08 * S, 0.56 * S);
        edgeStrip.rotation.set(-0.14, -sgn * 0.16, 0);
        mandOffset.add(edgeStrip);

        mandibleNodes.push(mandPivot);
    }

    // ---- 3. Recessed Dorsal Reactor Bay, Spinning Turbine Rotor & Core Pivot ----
    const reactorWell = makeMesh('reactor_bay_well', makeRecessedPanel(0.74 * S, 0.14 * S, 0.84 * S, 0.055 * S, 0.08 * S, 0.012 * S, { upAxis: '+y' }), matFrame);
    reactorWell.position.set(0, L.reactorY - 0.04 * S, L.reactorZ);
    chassisPivot.add(reactorWell);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.reactorY + 0.01 * S, L.reactorZ], {
        role: 'rotor_spin',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y' }
    }));
    const rotorHubGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.05 * S], [0.14 * S, 0.10 * S], [0, 0.10 * S]], 12);
    rotorPivot.add(makeMesh('reactor_rotor_hub', rotorHubGeo, matBrass));

    for (let bi = 0; bi < 6; bi++) {
        const ang = (bi * Math.PI * 2) / 6;
        const blade = makeMesh(`reactor_blade_${bi}`, makeRoundedBox(0.055 * S, 0.022 * S, L.rReactor * 0.85, 0.006 * S, 1, 2.4), matChrome);
        blade.position.set(Math.sin(ang) * L.rReactor * 0.65, 0.045 * S, Math.cos(ang) * L.rReactor * 0.65);
        blade.rotation.set(0, ang, 0.32);
        rotorPivot.add(blade);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.reactorY + 0.11 * S, L.reactorZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 1.2 }
    }));
    const coreGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.05 * S], [0.075 * S, 0.12 * S], [0, 0.15 * S]], 10);
    corePivot.add(makeMesh('reactor_plasma_core', coreGeo, matGlow, false));

    // ---- 4. Openable Split Armored Elytra Wing-Casings ----
    const elytraLiftX = openAmount * 0.42;
    const elytraYawY = openAmount * 0.46;
    const elytraRollZ = openAmount * 0.28;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${tag}_pivot`, chassisPivot, [sgn * L.elytraX, L.elytraY, L.elytraZ], {
            role: 'wing_casing',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [0, 35], y: sgn > 0 ? [-35, 0] : [0, 35], z: sgn > 0 ? [0, 25] : [-25, 0] }
        }));
        const elytraOffset = makeOffsetGroup(elytraPivot, `elytra_${tag}_offset`, {
            rot: [elytraLiftX, -sgn * elytraYawY, sgn * elytraRollZ]
        });

        const shellGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.elytraW, L.elytraL, 0.055 * S, 0.26, 0.18, { segX: 8, segY: 10, oval: 0.35 }));
        shellGeo.rotateX(Math.PI * 0.5);
        const shellMesh = makeMesh(`elytra_shell_${tag}`, shellGeo, matArmor);
        shellMesh.position.set(sgn * (L.elytraW * 0.34), 0.08 * S, -L.elytraL * 0.48);
        elytraOffset.add(shellMesh);

        const ridgeTrim = makeMesh(`elytra_ridge_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.055 * S, L.elytraL * 0.84, 0.015 * S, 2, 2.5)), matBrass);
        ridgeTrim.position.set(sgn * (L.elytraW * 0.12), 0.13 * S, -L.elytraL * 0.48);
        elytraOffset.add(ridgeTrim);

        const ventFin = makeMesh(`elytra_vent_${tag}`, makeRecessedPanel(0.22 * S, 0.05 * S, 0.30 * S, 0.02 * S, 0.025 * S, 0.008 * S, { upAxis: '+y' }), matFrame);
        ventFin.position.set(sgn * (L.elytraW * 0.44), 0.095 * S, -L.elytraL * 0.62);
        elytraOffset.add(ventFin);
    }

    // ---- 5. 6 Articulated Mechanical Hexapod Legs + Telescoping Knee Pistons ----
    const legConfigs = [
        ['l', 1, [0.52 * S, -0.06 * S, 0.50 * S], [1.02 * S * legSpread, 0.30 * S, 0.90 * S * legSpread], [1.44 * S * legSpread, -L.hipY + 0.06 * S, 1.18 * S * legSpread]],
        ['r', 1, [-0.52 * S, -0.06 * S, 0.50 * S], [-1.02 * S * legSpread, 0.30 * S, 0.90 * S * legSpread], [-1.44 * S * legSpread, -L.hipY + 0.06 * S, 1.18 * S * legSpread]],
        ['l', 2, [0.58 * S, -0.06 * S, -0.08 * S], [1.18 * S * legSpread, 0.34 * S, -0.08 * S], [1.66 * S * legSpread, -L.hipY + 0.06 * S, -0.10 * S]],
        ['r', 2, [-0.58 * S, -0.06 * S, -0.08 * S], [-1.18 * S * legSpread, 0.34 * S, -0.08 * S], [-1.66 * S * legSpread, -L.hipY + 0.06 * S, -0.10 * S]],
        ['l', 3, [0.54 * S, -0.06 * S, -0.66 * S], [1.04 * S * legSpread, 0.30 * S, -1.06 * S * legSpread], [1.46 * S * legSpread, -L.hipY + 0.06 * S, -1.36 * S * legSpread]],
        ['r', 3, [-0.54 * S, -0.06 * S, -0.66 * S], [-1.04 * S * legSpread, 0.30 * S, -1.06 * S * legSpread], [-1.46 * S * legSpread, -L.hipY + 0.06 * S, -1.36 * S * legSpread]]
    ];

    let sampleLegLen = 1.2;
    for (const [side, idx, coxaPos, kneePos, footPos] of legConfigs) {
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, { coxaPos, kneePos, footPos });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(`coxa_housing_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.55)), matFrame);
        const coxaTrim = makeMesh(`coxa_brass_cap_${side}${idx}`, makeRoundedBox(0.24 * S, 0.07 * S, 0.16 * S, 0.018 * S, 1, 2.5), matBrass);
        coxaTrim.position.set(0, 0.07 * S, 0);
        leg.coxaPivot.add(coxaHousing, coxaTrim);

        makeStrutBetween(`femur_frame_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.082 * S, 0.068 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(`femur_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, leg.femurLength * 0.72, 0.03 * S, 2, 2.5)), matArmor);
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.045 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeArmor = makeMesh(`knee_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matArmor);
        kneeArmor.position.set(0, 0.04 * S, 0.04 * S);
        const kneeDrum = makeMesh(`knee_brass_drum_${side}${idx}`, makeRoundedBox(0.23 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matBrass);
        leg.kneePivot.add(kneeArmor, kneeDrum);

        makeStrutBetween(`tibia_frame_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.070 * S, 0.048 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaArmor = makeMesh(`tibia_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, leg.tibiaLength * 0.56, 0.15 * S, 0.025 * S, 2, 2.5)), matArmor);
        tibiaArmor.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5 + 0.045 * S);
        tibiaArmor.rotation.x = -tibiaTilt;

        const footPad = makeMesh(`foot_pad_${side}${idx}`, makeRoundedBox(0.24 * S, 0.12 * S, 0.30 * S, 0.028 * S, 2, 2.5), matFrame);
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
        const footClaw = makeMesh(`foot_claw_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.15 * S, 0.02 * S, 2, 2.5)), matBrass);
        footClaw.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.015 * S, leg.footEndLocal[2] + 0.15 * S);
        leg.kneePivot.add(tibiaArmor, footPad, footClaw);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.08 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.036 * S, 0.020 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // ---- 6. Dorsal Siege Turret (360° Sweep-Clear on Pronotum Slew Ring) ----
    const slewRingGeo = makeLatheProfile([[0, 0], [0.30 * S, 0], [0.30 * S, 0.06 * S], [0.26 * S, 0.11 * S], [0, 0.11 * S]], 16);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matFrame);
    slewRing.position.set(0, L.thoraxH * 0.5 - 0.01 * S, L.turretZ);
    chassisPivot.add(slewRing);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretHousing = markNamedPart(makeMesh('turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.30 * S, 0.72 * S, 0.048 * S, 2, 2.55)), matArmor));
    turretYaw.add(turretHousing);

    const turretOptic = makeMesh('turret_optic_pod', makeRecessedPanel(0.16 * S, 0.12 * S, 0.18 * S, 0.022 * S, 0.045 * S, 0.01 * S), matGlow, false);
    turretOptic.position.set(0.22 * S, 0.19 * S, 0.14 * S);
    const turretComms = makeMesh('turret_comms_mast', makeRoundedBox(0.028 * S, 0.40 * S, 0.028 * S, 0.006 * S, 1, 2.6), matBrass);
    turretComms.position.set(-0.24 * S, 0.32 * S, -0.22 * S);
    const turretVent = makeMesh('turret_rear_vent', makeRecessedPanel(0.40 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.035 * S, 0.008 * S), matFrame);
    turretVent.rotation.y = Math.PI;
    turretVent.position.set(0, 0.01 * S, -0.36 * S);
    turretYaw.add(turretOptic, turretComms, turretVent);

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.04 * S, 0.32 * S], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 6] }
    }));
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.20 * S, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.078 * S, 0],
        [0.068 * S, 0.32 * S],
        [0.052 * S, L.barrelLen * 0.88],
        [0.072 * S, L.barrelLen],
        [0.072 * S, L.barrelLen + 0.08 * S],
        [0, L.barrelLen + 0.08 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('siege_cannon_barrel', barrelGeo, matFrame));

    const barrelRail = makeMesh('cannon_plasma_rail', makeRoundedBox(0.038 * S, 0.034 * S, L.barrelLen * 0.65, 0.008 * S, 1, 2.5), matGlow, false);
    barrelRail.position.set(0, 0.066 * S, L.barrelLen * 0.42);
    recoilPivot.add(barrelRail);

    if (hasMissilePods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = makeMesh(`missile_pod_${tag}`, makeRecessedPanel(0.22 * S, 0.22 * S, 0.38 * S, 0.028 * S, 0.07 * S, 0.01 * S), matArmor);
            pod.position.set(sgn * 0.45 * S, 0.05 * S, -0.04 * S);
            const podCap = makeMesh(`missile_pod_cap_${tag}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.5), matBrass);
            podCap.position.set(sgn * 0.45 * S, 0.05 * S, 0.13 * S);
            turretYaw.add(pod, podCap);
        }
    }

    // ---- 7. Surface Decals, Sockets & Colliders ----
    mountSurfaceDecal('turret_insignia_top', turretHousing, matDecal, [0.36 * S, 0.18 * S], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.04 * S],
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('thorax_insignia_front', thoraxMesh, matDecal, [0.38 * S, 0.19 * S], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.26 * S],
        conformToSurface: 'auto'
    });

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(chassisPivot, { name: 'col_beetle_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_beetle_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addAutoCollider(mandibleNodes, { name: 'col_beetle_mandibles', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 6
        }
    });
}