// Asset: spice_drill | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (dual-axis Y auger + Z drive gear)
// Vinyl-industrial desert spice extraction drill rig with cyclone hopper, telemetry console, and stabilizer outriggers.

export const meta = {
    id: 'spice_drill',
    name: 'Spice Extraction Drill',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'resource_extractor'],
    sceneTags: ['drill', 'spice', 'mining', 'extractor', 'scifi', 'desert', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arrakis_ochre', options: ['arrakis_ochre', 'orbital_slate', 'industrial_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasSpiceHopper: { type: 'boolean', group: 'structure', default: true },
        hasGuardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arrakis Ochre Rig',
            values: { colorway: 'arrakis_ochre', accentColor: '', fluteCount: 6, hasSpiceHopper: true, hasGuardCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Auger',
            values: { colorway: 'orbital_slate', accentColor: '', fluteCount: 4, hasSpiceHopper: false, hasGuardCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Sand Drill',
            values: { colorway: 'industrial_brass', accentColor: '', fluteCount: 8, hasSpiceHopper: true, hasGuardCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Extraction Mode',
            values: { colorway: 'arrakis_ochre', accentColor: '#FF9E2C', fluteCount: 6, hasSpiceHopper: true, hasGuardCage: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Caged Orbital Core',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', fluteCount: 8, hasSpiceHopper: false, hasGuardCage: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['spice_harvester_crawler', 'desert_silo_tank', 'seismic_thumper_beacon', 'sand_filter_pump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arrakis_ochre', 'orbital_slate', 'industrial_brass'], 'arrakis_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteCount = clampInt(options.fluteCount, 4, 8, 6);
    const hasSpiceHopper = options.hasSpiceHopper !== undefined ? Boolean(options.hasSpiceHopper) : true;
    const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fluteCount, hasSpiceHopper, hasGuardCage, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        arrakis_ochre: { armor: '#C98A3A', frame: '#3B4048', auger: '#D4A24C', gear: '#B8C4D0', base: '#2A2D34', spice: '#FF7B29', glow: '#FF9E2C' },
        orbital_slate: { armor: '#4E5D70', frame: '#2E343E', auger: '#C8D4E0', gear: '#D4A24C', base: '#22262E', spice: '#00D4FF', glow: '#00E5FF' },
        industrial_brass: { armor: '#8C6239', frame: '#34383F', auger: '#E0B25B', gear: '#A8B5C2', base: '#24272C', spice: '#FF9234', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.arrakis_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fluteCount,
        hasSpiceHopper,
        hasGuardCage,
        rBoreIn: 0.28 * S,
        rBoreOut: 0.44 * S,
        boreH: 0.16 * S,
        footSpan: 0.66 * S,
        footH: 0.08 * S,
        mastX: 0.48 * S,
        mastH: 1.48 * S,
        headW: 1.12 * S,
        headH: 0.44 * S,
        headD: 0.62 * S,
        headY: 1.56 * S,
        drillCenterY: 0.72 * S,
        drillLen: 1.34 * S,
        rShaft: 0.105 * S,
        rConeTop: 0.175 * S,
        rGear: 0.18 * S,
        hopperX: 0.72 * S,
        hopperY: 0.94 * S,
        rHopper: 0.21 * S,
        consoleX: -0.66 * S,
        consoleY: 0.92 * S
    });

    const matArmor = makeMat('mat_drill_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_drill_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matAuger = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.auger, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGearZ = makeMat('mat_drill_gear_z', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_drill_hardware', 'metal_hardware', {
        color: pal.gear, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBase = makeMat('mat_drill_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matSpice = makeMat('mat_drill_spice', 'emissive_core', {
        color: pal.spice, roughness: 0.20, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_drill_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arrakis_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_armor) matByName.mat_drill_armor.color.set(p.armor);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.auger);
        if (matByName.mat_drill_gear_z) matByName.mat_drill_gear_z.color.set(p.gear);
        if (matByName.mat_drill_hardware) matByName.mat_drill_hardware.color.set(p.gear);
        if (matByName.mat_drill_spice) {
            matByName.mat_drill_spice.color.set(p.spice);
            setDayEmissive(matByName.mat_drill_spice, g, 0.32);
            setNightEmissive(matByName.mat_drill_spice, g, 1.35);
        }
        if (matByName.mat_drill_beacon) {
            matByName.mat_drill_beacon.color.set(g);
            setDayEmissive(matByName.mat_drill_beacon, g, 0.35);
            setNightEmissive(matByName.mat_drill_beacon, g, 1.65);
        }
    });

    // 1. Anchored Bore Collar & 4 Stabilizer Outrigger Legs
    const boreRingGeo = makeLatheProfile([
        [L.rBoreIn, 0.01 * S],
        [L.rBoreOut, 0.01 * S],
        [L.rBoreOut, L.boreH * 0.65],
        [L.rBoreOut - 0.05 * S, L.boreH],
        [L.rBoreIn + 0.02 * S, L.boreH],
        [L.rBoreIn, L.boreH * 0.72],
        [L.rBoreIn, 0.01 * S]
    ], 16);
    const boreRing = markNamedPart(makeMesh('drill_bore_collar', boreRingGeo, matBase));
    animGroup.add(boreRing);
    boreRingGeo.dispose();

    const footPadGeo = makeRoundedBox(0.26 * S, L.footH, 0.26 * S, 0.02 * S, 2, 2.5);
    const footBoltGeo = makeRoundedBox(0.05 * S, 0.032 * S, 0.05 * S, 0.008 * S, 1, 2.6);
    const legAnchorY = 0.54 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.footSpan;
            const fz = sz * L.footSpan * 0.82;
            const pad = makeMesh(`drill_footpad_${tag}`, footPadGeo, matBase);
            pad.position.set(fx, L.footH * 0.5, fz);
            animGroup.add(pad);

            const bolt = makeMesh(`drill_foot_bolt_${tag}`, footBoltGeo, matHardware);
            bolt.position.set(fx + sx * 0.05 * S, L.footH + 0.012 * S, fz + sz * 0.05 * S);
            animGroup.add(bolt);

            makeStrutBetween(
                `drill_outrigger_strut_${tag}`,
                [sx * L.mastX, legAnchorY, sz * 0.14 * S],
                [fx, L.footH * 0.75, fz],
                [0.052 * S, 0.068 * S],
                matFrame,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `drill_base_tie_${tag}`,
                [sx * (L.rBoreOut - 0.03 * S), L.boreH * 0.55, sz * (L.rBoreOut * 0.45)],
                [fx, L.footH * 0.65, fz],
                [0.036 * S, 0.042 * S],
                matArmor,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    footPadGeo.dispose();
    footBoltGeo.dispose();

    // 2. Twin Vertical Derrick Masts & Upper Drive Head Housing
    const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.mastH, 0.22 * S, 0.022 * S, 2, 2.5));
    const gussetGeo = makeRoundedBox(0.18 * S, 0.16 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mast = markNamedPart(makeMesh(`drill_derrick_mast_${tag}`, mastGeo, matFrame));
        mast.position.set(sgn * L.mastX, 0.08 * S + L.mastH * 0.5, 0);
        animGroup.add(mast);

        const gusset = makeMesh(`drill_mast_gusset_${tag}`, gussetGeo, matArmor);
        gusset.position.set(sgn * L.mastX, 0.14 * S, 0);
        animGroup.add(gusset);
    }
    mastGeo.dispose();
    gussetGeo.dispose();

    const driveHead = markNamedPart(makeMesh(
        'drill_drive_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.045 * S, 2, 2.55)),
        matArmor
    ));
    driveHead.position.set(0, L.headY, 0);
    animGroup.add(driveHead);

    const headCap = makeMesh('drill_head_cap', makeRoundedBox(L.headW * 0.84, 0.08 * S, L.headD * 0.80, 0.02 * S, 2, 2.5), matFrame);
    headCap.position.set(0, L.headY + L.headH * 0.5 + 0.03 * S, 0);
    animGroup.add(headCap);

    // 3. Rotary Auger & Drill Bit Assembly (rotor_pivot, Y-axis continuous spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillCenterY, 0], {
        role: 'drill_auger',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yTip = -L.drillLen * 0.5;
    const yConeTop = yTip + 0.54 * S;
    const yShaftTop = L.drillLen * 0.5;

    const drillBodyGeo = makeLatheProfile([
        [0, yTip],
        [0.035 * S, yTip + 0.06 * S],
        [L.rConeTop, yConeTop],
        [L.rShaft, yConeTop + 0.08 * S],
        [L.rShaft, yShaftTop],
        [0, yShaftTop]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_core', drillBodyGeo, matAuger)));
    drillBodyGeo.dispose();

    const evalDrillRadius = (y) => {
        if (y <= yConeTop) {
            const t = Math.max(0, Math.min(1, (y - yTip) / Math.max(0.01, yConeTop - yTip)));
            return 0.035 * S + t * (L.rConeTop - 0.035 * S);
        }
        return L.rShaft;
    };

    for (let f = 0; f < 2; f++) {
        const helixGeo = wrapRibbonOnSurface(evalDrillRadius, yTip + 0.08 * S, yShaftTop - 0.14 * S, {
            turns: 2.35,
            samples: 36,
            thickness: 0.022 * S,
            width: 0.056 * S,
            embed: 0.014 * S,
            startDeg: f * 180,
            profile: 'strap'
        });
        rotorPivot.add(makeMesh(`drill_auger_helix_${f + 1}`, helixGeo, matAuger));
        helixGeo.dispose();
    }

    const cutterCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.fluteCount * 2, L.rConeTop + 0.055 * S, L.rConeTop - 0.005 * S, 0.45),
        0.06 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const cutterRing = markNamedPart(makeMesh('drill_cutter_crown', cutterCogGeo, matAuger));
    cutterRing.position.set(0, yConeTop - 0.02 * S, 0);
    rotorPivot.add(cutterRing);
    cutterCogGeo.dispose();

    const chuckCollarGeo = makeLatheProfile([
        [0, yShaftTop - 0.12 * S],
        [0.16 * S, yShaftTop - 0.12 * S],
        [0.18 * S, yShaftTop - 0.04 * S],
        [0.16 * S, yShaftTop + 0.06 * S],
        [0, yShaftTop + 0.06 * S]
    ], 14);
    rotorPivot.add(makeMesh('drill_drive_chuck', chuckCollarGeo, matAuger));
    chuckCollarGeo.dispose();

    // 4. Front Transfer Drive Gear (gear_pivot, Z-axis continuous spin)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.headY, L.headD * 0.5 + 0.055 * S], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.fluteCount + 4, L.rGear, L.rGear * 0.78, 0.46),
        0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('drill_front_drive_gear', driveCogGeo, matGearZ)));
    driveCogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drill_front_gear_hub', gearHubGeo, matGearZ));
    gearHubGeo.dispose();

    // 5. Right Telemetry Control Console (-X asymmetric accent)
    const consoleBox = markNamedPart(makeMesh(
        'drill_telemetry_console',
        makeRecessedPanel(0.32 * S, 0.42 * S, 0.24 * S, 0.036 * S, 0.025 * S, 0.014 * S, { upAxis: '+z' }),
        matFrame
    ));
    consoleBox.position.set(L.consoleX, L.consoleY, 0.04 * S);
    animGroup.add(consoleBox);

    makeStrutBetween(
        'drill_console_bracket',
        [-L.mastX, L.consoleY, 0.02 * S],
        [L.consoleX + 0.10 * S, L.consoleY, 0.04 * S],
        [0.038 * S, 0.038 * S],
        matArmor,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const matScreen = makeCanvasDecal('mat_drill_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E151D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SPICE DEPTH', 28, 62, w - 56);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('42.8 M', 28, 122, w - 56);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#324254';
            ctx2d.fillRect(28 + b * 40, 158, 28, 62);
        }
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('drill_telemetry_screen', consoleBox, matScreen, [0.23 * S, 0.32 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.025 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Optional Pressurized Cyclone Spice Hopper (+X asymmetric focal accent)
    if (L.hasSpiceHopper) {
        const hopperBodyGeo = makeLatheProfile([
            [0, -0.34 * S],
            [0.09 * S, -0.24 * S],
            [L.rHopper, -0.10 * S],
            [L.rHopper, 0.24 * S],
            [L.rHopper * 0.72, 0.34 * S],
            [0, 0.36 * S]
        ], 16);
        const hopper = markNamedPart(makeMesh('drill_spice_hopper', hopperBodyGeo, matArmor));
        hopper.position.set(L.hopperX, L.hopperY, 0);
        animGroup.add(hopper);
        hopperBodyGeo.dispose();

        const sightCoreGeo = makeLatheProfile([
            [0, -0.11 * S],
            [L.rHopper * 0.62, -0.11 * S],
            [L.rHopper * 0.62, 0.11 * S],
            [0, 0.11 * S]
        ], 12);
        const sightCore = makeMesh('drill_spice_core', sightCoreGeo, matSpice, false);
        sightCore.position.set(L.hopperX, L.hopperY + 0.05 * S, 0.11 * S);
        animGroup.add(sightCore);
        sightCoreGeo.dispose();

        const sightGlassGeo = makeRoundedBox(0.16 * S, 0.24 * S, 0.05 * S, 0.016 * S, 2, 2.5);
        const sightGlass = makeMesh('drill_hopper_sight_glass', sightGlassGeo, matGlass, false);
        sightGlass.position.set(L.hopperX, L.hopperY + 0.05 * S, L.rHopper + 0.004 * S);
        animGroup.add(sightGlass);
        sightGlassGeo.dispose();

        makeStrutBetween(
            'drill_hopper_strut_top',
            [L.mastX, L.hopperY + 0.16 * S, 0],
            [L.hopperX - 0.12 * S, L.hopperY + 0.16 * S, 0],
            [0.036 * S, 0.036 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'drill_hopper_suction_pipe',
            [L.rBoreOut - 0.03 * S, L.boreH * 0.75, 0.08 * S],
            [L.hopperX, L.hopperY - 0.26 * S, 0.04 * S],
            [0.042 * S, 0.046 * S],
            matHardware,
            { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );

        const dialCapGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.095 * S, -0.02 * S],
            [0.095 * S, 0.025 * S],
            [0, 0.025 * S]
        ], 14);
        dialCapGeo.rotateX(Math.PI * 0.5);
        const dialBody = makeMesh('drill_pressure_dial_housing', dialCapGeo, matFrame);
        dialBody.position.set(L.hopperX, L.hopperY + 0.26 * S, L.rHopper * 0.72);
        animGroup.add(dialBody);
        dialCapGeo.dispose();

        const matGauge = makeCanvasDecal('mat_drill_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181D26';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.76, h * 0.28);
            ctx2d.stroke();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('drill_pressure_gauge', dialBody, matGauge, [0.165 * S, 0.165 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 7. Rear Exhaust Stacks, Power Conduit & Hazard Stencil (back_34 & top_down polish)
    const stackGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.062 * S, 0.68 * S],
        [0.078 * S, 0.74 * S],
        [0.078 * S, 0.80 * S],
        [0.048 * S, 0.80 * S],
        [0, 0.72 * S]
    ], 12);
    const collarRingGeo = new THREE.TorusGeometry(0.076 * S, 0.016 * S, 8, 14);
    collarRingGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stack = makeMesh(`drill_exhaust_stack_${tag}`, stackGeo, matFrame);
        stack.position.set(sx * 0.26 * S, L.headY - 0.16 * S, -L.headD * 0.5 - 0.04 * S);
        animGroup.add(stack);

        const collar = makeMesh(`drill_exhaust_collar_${tag}`, collarRingGeo, matHardware);
        collar.position.set(sx * 0.26 * S, L.headY + 0.18 * S, -L.headD * 0.5 - 0.04 * S);
        animGroup.add(collar);
    }
    stackGeo.dispose();
    collarRingGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-L.mastX + 0.02 * S, L.headY - 0.06 * S, -0.18 * S],
        [-L.mastX - 0.08 * S, L.consoleY + 0.22 * S, -0.22 * S],
        [L.consoleX + 0.04 * S, L.consoleY + 0.08 * S, -0.06 * S]
    ], [0.028 * S, 0.028 * S, 0.026 * S], 14, 8);
    animGroup.add(makeMesh('drill_rear_power_conduit', conduitGeo, matBase));
    conduitGeo.dispose();

    const matStencil = makeCanvasDecal('mat_drill_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 16, 44);
            ctx2d.lineTo(i * 48 - 40, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SPICE RIG 04', 24, 112, w - 48);
    }, { width: 256, height: 144, transparent: false });
    mountSurfaceDecal('drill_rear_hazard_plate', driveHead, matStencil, [0.42 * S, 0.22 * S], {
        face: '-z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Optional Protective Gantry Guard Cage & Top Beacon
    if (L.hasGuardCage) {
        const cageRingGeo = new THREE.TorusGeometry(0.36 * S, 0.022 * S, 8, 20);
        cageRingGeo.rotateX(Math.PI * 0.5);
        for (let r = 0; r < 2; r++) {
            const ring = makeMesh(`drill_guard_ring_${r + 1}`, cageRingGeo, matArmor);
            ring.position.set(0, 0.44 * S + r * 0.46 * S, 0);
            animGroup.add(ring);
        }
        cageRingGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `drill_guard_tie_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.35 * S, 0.90 * S, 0],
                [sgn * L.mastX, 0.90 * S, 0],
                [0.022 * S, 0.022 * S],
                matFrame,
                { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
            );
        }

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.068 * S, 0.055 * S], [0, 0.055 * S]], 10);
        const beaconBase = makeMesh('drill_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(0.30 * S, L.headY + L.headH * 0.5 + 0.06 * S, 0.10 * S);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDome = makeMesh('drill_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matBeacon, false);
        beaconDome.position.set(0.30 * S, L.headY + L.headH * 0.5 + 0.135 * S, 0.10 * S);
        animGroup.add(beaconDome);
    }

    // 9. Standard Flanged Pipe Ports (port_a, port_b) & Colliders
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.036 * S],
        [0.105 * S, 0.036 * S],
        [0.105 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 14);
    const portAX = -L.headW * 0.5;
    const portA = makeMesh('drill_pipe_flange_a', flangeGeo, matHardware);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(portAX, L.headY, 0);
    animGroup.add(portA);

    const portBX = L.hasSpiceHopper ? L.hopperX + L.rHopper - 0.02 * S : L.headW * 0.5;
    const portBY = L.hasSpiceHopper ? L.hopperY - 0.04 * S : L.headY;
    const portB = makeMesh('drill_pipe_flange_b', flangeGeo, matHardware);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(portBX, portBY, 0);
    animGroup.add(portB);
    flangeGeo.dispose();

    addSocket('port_a', animGroup, [portAX - 0.14 * S, L.headY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [portBX + 0.14 * S, portBY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_spice_drill_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_spice_drill_auger', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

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