// Asset: gothic_ore_grinder | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Gothic twin-arch ore crusher with counter-spiked drum, bull gear, ore hopper, and furnace flue.

export const meta = {
    id: 'gothic_ore_grinder',
    name: 'Gothic Ore Grinder',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ore_processing'],
    sceneTags: ['gothic', 'ore', 'grinder', 'crusher', 'steampunk', 'machinery', 'foundry', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'cathedral_iron', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasChimneyStack: { type: 'boolean', group: 'structure', default: true },
        hasGothicCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Foundry Grinder', values: { colorway: 'obsidian_brass', accentColor: '', teethCount: 12, hasChimneyStack: true, hasGothicCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pit Crusher', values: { colorway: 'cathedral_iron', accentColor: '', teethCount: 8, hasChimneyStack: false, hasGothicCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cathedral Mill', values: { colorway: 'verdigris_bronze', accentColor: '', teethCount: 16, hasChimneyStack: true, hasGothicCrown: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ember Forge', values: { colorway: 'obsidian_brass', accentColor: '#FF6B2B', teethCount: 14, hasChimneyStack: true, hasGothicCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Flue Grinder', values: { colorway: 'cathedral_iron', accentColor: '#00E5FF', teethCount: 10, hasChimneyStack: true, hasGothicCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gothic_smelting_furnace', 'gothic_ore_cart_hoist', 'gothic_steam_bellows', 'gothic_foundry_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'cathedral_iron', 'verdigris_bronze'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasChimneyStack = options.hasChimneyStack !== undefined ? Boolean(options.hasChimneyStack) : true;
    const hasGothicCrown = options.hasGothicCrown !== undefined ? Boolean(options.hasGothicCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasChimneyStack, hasGothicCrown, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_brass: { stone: '#363A44', iron: '#2C313A', brass: '#D4A24C', ore: '#555C68', glow: '#FF8C2B' },
        cathedral_iron: { stone: '#4A505C', iron: '#3A424E', brass: '#B8C4D0', ore: '#626874', glow: '#FF4B3E' },
        verdigris_bronze: { stone: '#384442', iron: '#2E4A46', brass: '#C89B54', ore: '#4D5B58', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        hasChimneyStack,
        hasGothicCrown,
        baseW: 1.56 * S,
        baseH: 0.20 * S,
        baseD: 1.28 * S,
        tierH: 0.10 * S,
        deckY: 0.30 * S,
        stanchionX: 0.48 * S,
        stanchionThick: 0.14 * S,
        stanchionH: 1.08 * S,
        stanchionD: 0.86 * S,
        axleY: 0.78 * S,
        rDrum: 0.24 * S,
        drumLen: 0.82 * S,
        rGear: 0.44 * S,
        gearX: 0.64 * S,
        hopperBotY: 1.06 * S,
        hopperTopY: 1.50 * S,
        hopperW: 0.96 * S,
        hopperD: 0.82 * S,
        rGauge: 0.115 * S,
        flueX: -0.64 * S,
        flueZ: -0.26 * S,
        rFlue: 0.13 * S,
        portX: 0.76 * S,
        portY: 0.62 * S,
        portZ: -0.20 * S
    });

    const matStone = makeMat('mat_grinder_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_grinder_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matDrum = makeMat('mat_grinder_drum', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_grinder_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_grinder_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matOre = makeMat('mat_grinder_ore', 'stone_mineral', {
        color: pal.ore, roughness: 0.84, metalness: 0.10
    });
    const matGlass = makeMat('mat_grinder_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_grinder_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grinder_stone) matByName.mat_grinder_stone.color.set(p.stone);
        if (matByName.mat_grinder_iron) matByName.mat_grinder_iron.color.set(p.iron);
        if (matByName.mat_grinder_drum) matByName.mat_grinder_drum.color.set(p.iron);
        if (matByName.mat_grinder_brass) matByName.mat_grinder_brass.color.set(p.brass);
        if (matByName.mat_grinder_gear) matByName.mat_grinder_gear.color.set(p.brass);
        if (matByName.mat_grinder_ore) matByName.mat_grinder_ore.color.set(p.ore);
        if (matByName.mat_grinder_ember) {
            matByName.mat_grinder_ember.color.set(g);
            setDayEmissive(matByName.mat_grinder_ember, g, 0.32);
            setNightEmissive(matByName.mat_grinder_ember, g, 1.60);
        }
    });

    // 1. Stepped Gothic Stone Plinth & Corner Bolts
    const plinthBase = markNamedPart(makeMesh(
        'grinder_stone_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.4)),
        matStone
    ));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'grinder_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.16 * S, L.tierH, L.baseD - 0.14 * S, 0.024 * S, 2, 2.5)),
        matIron
    ));
    plinthDeck.position.set(0, L.baseH + L.tierH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthDeck);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.028 * S, 0.048 * S], [0, 0.056 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`grinder_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.006 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Foundry nameplate decal on front plinth face
    const matPlaque = makeCanvasDecal('mat_grinder_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOUNDRY MK-IV', w * 0.5, h * 0.38, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ORE MILL · SECTOR 7', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.42 });
    mountSurfaceDecal('grinder_foundry_plaque', plinthBase, matPlaque, [0.46 * S, 0.13 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Twin Gothic Pointed-Arch A-Frame Stanchions (Left +X / Right -X)
    const archOuter = [
        [-0.43 * S, 0],
        [0.43 * S, 0],
        [0.40 * S, 0.46 * S],
        [0.32 * S, 0.78 * S],
        [0.14 * S, 0.98 * S],
        [0, L.stanchionH],
        [-0.14 * S, 0.98 * S],
        [-0.32 * S, 0.78 * S],
        [-0.40 * S, 0.46 * S]
    ];
    const archHole = [
        [-0.18 * S, 0.12 * S],
        [0.18 * S, 0.12 * S],
        [0.16 * S, 0.36 * S],
        [0, 0.50 * S],
        [-0.16 * S, 0.36 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuter, L.stanchionThick, 0.016 * S, {
        axis: 'x', bevelSegments: 2, holes: [archHole]
    }));
    for (const sgn of [-1, 1]) {
        const stanchion = markNamedPart(makeMesh(`grinder_arch_stanchion_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matIron));
        stanchion.position.set(sgn * L.stanchionX, L.deckY - 0.02 * S, 0);
        animGroup.add(stanchion);

        const bearingCap = makeMesh(
            `grinder_bearing_housing_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.025 * S, 2, 2.4),
            matBrass
        );
        bearingCap.position.set(sgn * L.stanchionX, L.axleY, 0);
        animGroup.add(bearingCap);

        const sideRelief = makeMesh(
            `grinder_side_relief_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.04 * S, 0.24 * S, 0.36 * S, 0.03 * S, 0.018 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBrass
        );
        sideRelief.position.set(sgn * (L.stanchionX + L.stanchionThick * 0.5 + 0.018 * S), L.deckY + 0.18 * S, 0);
        animGroup.add(sideRelief);
    }
    stanchionGeo.dispose();

    // 3. Rear Counterweight Bulkhead & Cooling Ribs (Back-3/4 Polish)
    const rearBulkhead = markNamedPart(makeMesh(
        'grinder_rear_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.78 * S, 0.26 * S, 0.028 * S, 2, 2.4)),
        matIron
    ));
    rearBulkhead.position.set(0, L.deckY + 0.38 * S, -0.36 * S);
    animGroup.add(rearBulkhead);

    const rearPanel = makeMesh(
        'grinder_rear_access_hatch',
        makeRecessedPanel(0.56 * S, 0.44 * S, 0.06 * S, 0.045 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' }),
        matBrass
    );
    rearPanel.position.set(0, L.deckY + 0.40 * S, -0.50 * S);
    animGroup.add(rearPanel);

    const ribGeo = makeRoundedBox(0.036 * S, 0.34 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const rib = makeMesh(`grinder_rear_fin_${i + 3}`, ribGeo, matIron);
        rib.position.set(i * 0.095 * S, L.deckY + 0.40 * S, -0.515 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Central Rotating Spiked Crushing Drum (rotor_pivot, X-axis spin, radial_x AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'crusher_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumHalf = L.drumLen * 0.5;
    const drumGeo = makeLatheProfile([
        [0, -drumHalf],
        [L.rDrum * 0.92, -drumHalf],
        [L.rDrum, -drumHalf + 0.05 * S],
        [L.rDrum * 0.94, -drumHalf + 0.10 * S],
        [L.rDrum * 0.94, drumHalf - 0.10 * S],
        [L.rDrum, drumHalf - 0.05 * S],
        [L.rDrum * 0.92, drumHalf],
        [0, drumHalf]
    ], 18);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('grinder_crushing_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.74 * S], [0.068 * S, -0.74 * S], [0.068 * S, 0.74 * S], [0, 0.74 * S]
    ], 12);
    shaftGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('grinder_main_axle', shaftGeo, matGear));
    shaftGeo.dispose();

    // Symmetrical rings of crushing teeth around local [0, 0, 0] (zero eccentricity)
    const toothGeo = makeFaceted(makeRoundedBox(0.065 * S, 0.085 * S, 0.058 * S, 0.012 * S, 1, 2.2, 0.58));
    const ringCount = 3;
    const studsPerRing = Math.max(6, Math.round(L.teethCount * 0.75));
    for (let r = 0; r < ringCount; r++) {
        const rx = (r - 1) * 0.24 * S;
        const phase = (r % 2) * (Math.PI / studsPerRing);
        for (let k = 0; k < studsPerRing; k++) {
            const ang = phase + (k / studsPerRing) * Math.PI * 2;
            const stud = makeMesh(`grinder_drum_tooth_${r + 1}_${k + 1}`, toothGeo, matGear);
            stud.position.set(rx, Math.cos(ang) * (L.rDrum - 0.012 * S), Math.sin(ang) * (L.rDrum - 0.012 * S));
            stud.rotation.x = ang;
            rotorPivot.add(stud);
        }
    }
    toothGeo.dispose();

    // 5. External Gothic Bull Gear (gear_pivot on +X side, coaxial X-axis spin, radial_x AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.axleY, 0], {
        role: 'drive_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.45),
        0.10 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('grinder_bull_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.145 * S, -0.075 * S], [0.145 * S, 0.055 * S], [0.095 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('grinder_gear_hub', gearHubGeo, matDrum));
    gearHubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.05 * S, L.rGear * 1.48, 0.058 * S, 0.010 * S, 1, 2.5);
    for (let s = 0; s < 3; s++) {
        const spoke = makeMesh(`grinder_gear_spoke_${s + 1}`, spokeGeo, matDrum);
        spoke.rotation.x = (s * Math.PI) / 3;
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    // 6. Flared Gothic Ore Hopper + Raw Ore Bed (Top-Down Hero Polish)
    const hopMidY = (L.hopperBotY + L.hopperTopY) * 0.5;
    const hopH = L.hopperTopY - L.hopperBotY;
    const wallThick = 0.055 * S;

    const hopFront = makeMesh('grinder_hopper_front', makeRoundedBox(L.hopperW, hopH, wallThick, 0.012 * S, 1, 2.5), matIron);
    hopFront.position.set(0, hopMidY, L.hopperD * 0.40);
    hopFront.rotation.x = 0.28;
    const hopBack = makeMesh('grinder_hopper_back', makeRoundedBox(L.hopperW, hopH, wallThick, 0.012 * S, 1, 2.5), matIron);
    hopBack.position.set(0, hopMidY, -L.hopperD * 0.40);
    hopBack.rotation.x = -0.28;
    const hopLeft = makeMesh('grinder_hopper_left', makeRoundedBox(wallThick, hopH, L.hopperD, 0.012 * S, 1, 2.5), matIron);
    hopLeft.position.set(L.hopperW * 0.45, hopMidY, 0);
    hopLeft.rotation.z = -0.24;
    const hopRight = makeMesh('grinder_hopper_right', makeRoundedBox(wallThick, hopH, L.hopperD, 0.012 * S, 1, 2.5), matIron);
    hopRight.position.set(-L.hopperW * 0.45, hopMidY, 0);
    hopRight.rotation.z = 0.24;
    animGroup.add(hopFront, hopBack, hopLeft, hopRight);

    // Brass Gothic rim rails & 4 corner spire finials
    const rimFBGeo = makeRoundedBox(L.hopperW + 0.08 * S, 0.05 * S, 0.075 * S, 0.012 * S, 1, 2.4);
    const rimLRGeo = makeRoundedBox(0.075 * S, 0.05 * S, L.hopperD + 0.08 * S, 0.012 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const rimFB = makeMesh(`grinder_hopper_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matBrass);
        rimFB.position.set(0, L.hopperTopY, sz * (L.hopperD * 0.47));
        animGroup.add(rimFB);
    }
    for (const sx of [-1, 1]) {
        const rimLR = makeMesh(`grinder_hopper_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matBrass);
        rimLR.position.set(sx * (L.hopperW * 0.50), L.hopperTopY + 0.008 * S, 0);
        animGroup.add(rimLR);
    }
    rimFBGeo.dispose();
    rimLRGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.044 * S, 0.05 * S], [0.056 * S, 0.08 * S], [0.022 * S, 0.16 * S], [0, 0.22 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const finial = makeMesh(`grinder_hopper_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
            finial.position.set(sx * (L.hopperW * 0.50), L.hopperTopY + 0.01 * S, sz * (L.hopperD * 0.47));
            animGroup.add(finial);
            makeStrutBetween(
                `grinder_hopper_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.stanchionX, L.deckY + 0.66 * S, sz * 0.28 * S],
                [sx * (L.hopperW * 0.46), L.hopperTopY - 0.04 * S, sz * (L.hopperD * 0.42)],
                0.024 * S, matIron, { embed: 0.025 * S, parent: animGroup }
            );
        }
    }
    finialGeo.dispose();

    // Faceted raw ore chunks + subtle glowing mineral veins inside hopper
    const orePositions = [
        [-0.22, 1.24, 0.12, 0.13], [0.18, 1.26, -0.10, 0.14], [0.02, 1.30, 0.04, 0.15],
        [-0.14, 1.22, -0.16, 0.12], [0.24, 1.22, 0.14, 0.11], [-0.04, 1.25, 0.20, 0.10]
    ];
    for (let i = 0; i < orePositions.length; i++) {
        const [ox, oy, oz, rChunk] = orePositions[i];
        const oreGeo = makeFaceted(makeSmoothBlob(rChunk * S, { wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.8, seed: 31 + i * 7 }));
        const oreChunk = makeMesh(`grinder_raw_ore_${i + 1}`, oreGeo, matOre);
        oreChunk.position.set(ox * S, oy * S, oz * S);
        oreChunk.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
        animGroup.add(oreChunk);
        oreGeo.dispose();
    }
    const veinGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 5, hSeg: 4, amp: 0.25, freq: 3.1, seed: 99 }));
    const oreVein1 = makeMesh('grinder_ore_crystal_1', veinGeo, matGlow, false);
    oreVein1.position.set(0.04 * S, 1.36 * S, 0.05 * S);
    const oreVein2 = makeMesh('grinder_ore_crystal_2', veinGeo, matGlow, false);
    oreVein2.position.set(-0.18 * S, 1.31 * S, 0.12 * S);
    oreVein2.scale.setScalar(0.75);
    animGroup.add(oreVein1, oreVein2);
    veinGeo.dispose();

    // 7. Front Angled Ore Discharge Chute & Crushed Nuggets
    const chuteBed = markNamedPart(makeMesh(
        'grinder_discharge_chute',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.05 * S, 0.52 * S, 0.012 * S, 1, 2.5)),
        matIron
    ));
    chuteBed.position.set(0, L.deckY + 0.19 * S, 0.38 * S);
    chuteBed.rotation.x = 0.34;
    animGroup.add(chuteBed);

    const cheekGeo = makeRoundedBox(0.045 * S, 0.14 * S, 0.52 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`grinder_chute_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(sx * 0.26 * S, L.deckY + 0.24 * S, 0.38 * S);
        cheek.rotation.x = 0.34;
        animGroup.add(cheek);
        makeStrutBetween(
            `grinder_chute_leg_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.24 * S, L.deckY - 0.01 * S, 0.52 * S],
            [sx * 0.24 * S, L.deckY + 0.15 * S, 0.52 * S],
            0.026 * S, matIron, { embed: 0.02 * S, parent: animGroup }
        );
    }
    cheekGeo.dispose();

    const nuggetGeo = makeFaceted(makeSmoothBlob(0.052 * S, { wSeg: 5, hSeg: 4, amp: 0.26, freq: 3.0, seed: 47 }));
    for (let n = 0; n < 3; n++) {
        const nug = makeMesh(`grinder_crushed_ore_${n + 1}`, nuggetGeo, matOre);
        nug.position.set((n - 1) * 0.12 * S, L.deckY + 0.17 * S - n * 0.012 * S, 0.48 * S + (n % 2) * 0.05 * S);
        animGroup.add(nug);
    }
    nuggetGeo.dispose();

    // 8. Asymmetric Right-Side (-X) Steam Manifold, Circular Pressure Gauge & Valve
    const manifoldTank = markNamedPart(makeMesh(
        'grinder_pressure_manifold',
        makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.145 * S, 0.04 * S], [0.145 * S, 0.56 * S], [0.12 * S, 0.62 * S], [0, 0.64 * S]
        ], 14),
        matIron
    ));
    manifoldTank.position.set(L.flueX, L.deckY - 0.02 * S, 0.16 * S);
    animGroup.add(manifoldTank);

    makeStrutBetween('grinder_manifold_pipe', [L.flueX, L.deckY + 0.36 * S, 0.16 * S], [-L.stanchionX, L.deckY + 0.36 * S, 0.08 * S], 0.042 * S, matBrass, { embed: 0.03 * S, parent: animGroup });

    // Circular Pressure Gauge Dial facing +Z
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.04 * S], [0, 0.04 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('grinder_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.flueX, L.deckY + 0.44 * S, 0.30 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_grinder_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        for (let t = 0; t < 8; t++) {
            const a = -Math.PI * 0.8 + (t / 7) * Math.PI * 1.6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('grinder_pressure_gauge', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeBezel = makeMesh('grinder_gauge_bezel', new THREE.TorusGeometry(L.rGauge, 0.015 * S, 8, 18), matBrass);
    gaugeBezel.position.set(L.flueX, L.deckY + 0.44 * S, 0.342 * S);
    animGroup.add(gaugeBezel);

    // 9. Optional Structure Knob A: Asymmetric Rear-Right Gothic Furnace Chimney Stack
    if (L.hasChimneyStack) {
        const flueStack = markNamedPart(makeMesh(
            'grinder_furnace_chimney',
            makeLatheProfile([
                [0, 0], [L.rFlue * 1.18, 0], [L.rFlue * 1.12, 0.14 * S],
                [L.rFlue, 0.20 * S], [L.rFlue * 0.92, 1.16 * S],
                [L.rFlue * 1.22, 1.22 * S], [L.rFlue * 1.22, 1.30 * S],
                [L.rFlue * 0.96, 1.34 * S], [0, 1.34 * S]
            ], 12),
            matIron
        ));
        flueStack.position.set(L.flueX, L.deckY - 0.02 * S, L.flueZ);
        animGroup.add(flueStack);

        const collarGeo = makeLatheProfile([
            [L.rFlue * 0.90, 0], [L.rFlue * 1.16, 0], [L.rFlue * 1.16, 0.055 * S], [L.rFlue * 0.90, 0.055 * S]
        ], 12);
        for (const cy of [0.56, 0.94]) {
            const collar = makeMesh(`grinder_flue_collar_${cy > 0.7 ? 'top' : 'mid'}`, collarGeo, matBrass);
            collar.position.set(L.flueX, L.deckY + cy * S, L.flueZ);
            animGroup.add(collar);
        }
        collarGeo.dispose();

        // Localized furnace ember sight-glass on chimney base
        const sightFrame = makeMesh('grinder_furnace_sight_frame', makeRoundedBox(0.11 * S, 0.18 * S, 0.05 * S, 0.012 * S, 1, 2.5), matBrass);
        sightFrame.position.set(L.flueX, L.deckY + 0.30 * S, L.flueZ + L.rFlue * 0.95);
        const sightGlow = makeMesh('grinder_furnace_ember_core', makeRoundedBox(0.065 * S, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
        sightGlow.position.set(L.flueX, L.deckY + 0.30 * S, L.flueZ + L.rFlue * 1.04);
        animGroup.add(sightFrame, sightGlow);

        makeStrutBetween('grinder_flue_brace', [L.flueX, L.deckY + 0.86 * S, L.flueZ], [-L.stanchionX, L.deckY + 0.86 * S, -0.22 * S], 0.026 * S, matBrass, { embed: 0.03 * S, parent: animGroup });
    }

    // 10. Optional Structure Knob B: Gothic Crown Arch & Hanging Forge Lantern
    if (L.hasGothicCrown) {
        const crownArchPts = [
            [-L.hopperW * 0.50, 0],
            [-L.hopperW * 0.44, 0.30 * S],
            [-L.hopperW * 0.22, 0.52 * S],
            [0, 0.64 * S],
            [L.hopperW * 0.22, 0.52 * S],
            [L.hopperW * 0.44, 0.30 * S],
            [L.hopperW * 0.50, 0],
            [L.hopperW * 0.41, 0],
            [L.hopperW * 0.35, 0.26 * S],
            [L.hopperW * 0.16, 0.44 * S],
            [0, 0.53 * S],
            [-L.hopperW * 0.16, 0.44 * S],
            [-L.hopperW * 0.35, 0.26 * S],
            [-L.hopperW * 0.41, 0]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownArchPts, 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
        const crownArch = markNamedPart(makeMesh('grinder_gothic_crown_arch', crownGeo, matIron));
        crownArch.position.set(0, L.hopperTopY - 0.01 * S, 0);
        animGroup.add(crownArch);
        crownGeo.dispose();

        const crownSpire = makeMesh(
            'grinder_crown_spire',
            makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.08 * S], [0.018 * S, 0.22 * S], [0, 0.28 * S]], 8),
            matBrass
        );
        crownSpire.position.set(0, L.hopperTopY + 0.62 * S, 0);
        animGroup.add(crownSpire);

        const lanternCap = makeMesh('grinder_lantern_cap', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.05 * S, 0.06 * S], [0, 0.08 * S]], 6), matBrass);
        lanternCap.position.set(0, L.hopperTopY + 0.44 * S, 0);
        const lanternGlass = makeMesh('grinder_lantern_glass', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.064 * S, 0.10 * S], [0, 0.10 * S]], 6), matGlass, false);
        lanternGlass.position.set(0, L.hopperTopY + 0.34 * S, 0);
        const lanternCore = makeMesh('grinder_lantern_flame', new THREE.OctahedronGeometry(0.036 * S, 0), matGlow, false);
        lanternCore.position.set(0, L.hopperTopY + 0.39 * S, 0);
        animGroup.add(lanternCap, lanternGlass, lanternCore);
    }

    // 11. Standard Bolted Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.04 * S], [0.105 * S, 0.04 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`grinder_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.portX - 0.16 * S), L.portY, L.portZ);
        animGroup.add(portMesh);
        makeStrutBetween(
            `grinder_port_duct_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.portX - 0.14 * S), L.portY, L.portZ],
            [sgn * L.stanchionX, L.portY, L.portZ],
            0.065 * S, matIron, { embed: 0.03 * S, parent: animGroup }
        );
    }
    flangeGeo.dispose();

    // 12. Standard Pipe Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthDeck, rearBulkhead], { name: 'col_grinder_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([hopFront, hopBack, hopLeft, hopRight], { name: 'col_grinder_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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