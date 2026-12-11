// Asset: tank_defense_bunker | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Reinforced miniature armored bunker with 360-degree rotating tank turret, recoil cannon, and tactical diorama perimeter.

export const meta = {
    id: 'tank_defense_bunker',
    name: 'Tank Defense Bunker',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_aim', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['bunker', 'tank', 'turret', 'defense', 'fortification', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_fortress', options: ['olive_fortress', 'desert_bastion', 'arctic_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        barrelStyle: { type: 'select', group: 'structure', default: 'twin_cannon', options: ['heavy_single', 'twin_cannon'] },
        hasRadarAndSandbags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Twin-Cannon Bunker', values: { colorway: 'olive_fortress', accentColor: '', bunkerWidth: 4.4, barrelStyle: 'twin_cannon', hasRadarAndSandbags: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Pillbox', values: { colorway: 'olive_fortress', accentColor: '', bunkerWidth: 3.8, barrelStyle: 'heavy_single', hasRadarAndSandbags: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Desert Bastion', values: { colorway: 'desert_bastion', accentColor: '', bunkerWidth: 5.0, barrelStyle: 'twin_cannon', hasRadarAndSandbags: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Watch', values: { colorway: 'arctic_citadel', accentColor: '#00E5FF', bunkerWidth: 4.4, barrelStyle: 'heavy_single', hasRadarAndSandbags: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Heavy Emplacement', values: { colorway: 'desert_bastion', accentColor: '#FF9E2C', bunkerWidth: 4.7, barrelStyle: 'twin_cannon', hasRadarAndSandbags: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['radar_command_tower', 'anti_air_missile_battery', 'barbed_wire_barricade', 'armored_ammo_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_fortress', 'desert_bastion', 'arctic_citadel'], 'olive_fortress');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 3.8, 5.0, 4.4);
    const barrelStyle = pick(options.barrelStyle, ['heavy_single', 'twin_cannon'], 'twin_cannon');
    const hasRadarAndSandbags = options.hasRadarAndSandbags !== undefined ? Boolean(options.hasRadarAndSandbags) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, barrelStyle, hasRadarAndSandbags, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_fortress: {
            concrete: '#7D848C',
            plinth: '#5B6258',
            armor: '#4E6346',
            trim: '#353D36',
            sandbag: '#B9A37C',
            glow: '#FF9E2C',
            emblem: '#E8C55A'
        },
        desert_bastion: {
            concrete: '#A69882',
            plinth: '#8A7659',
            armor: '#C29B63',
            trim: '#524436',
            sandbag: '#D4BE92',
            glow: '#FF7B29',
            emblem: '#3A3229'
        },
        arctic_citadel: {
            concrete: '#9AA8B5',
            plinth: '#6E7D8C',
            armor: '#D7E2EB',
            trim: '#3B4A59',
            sandbag: '#B5C0C8',
            glow: '#00E5FF',
            emblem: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_fortress;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (bunkerWidth + 1.15) * S,
        plinthH: 0.24 * S,
        plinthD: (bunkerWidth * 0.94 + 1.05) * S,
        bunkerW: bunkerWidth * S,
        bunkerH: 1.58 * S,
        bunkerD: (bunkerWidth * 0.86) * S,
        bunkerTaper: 0.86,
        roofH: 0.22 * S,
        slewH: 0.20 * S,
        rSlew: 1.04 * S,
        turretW: 2.18 * S,
        turretH: 0.88 * S,
        turretD: 2.48 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 1.06 * S,
        barrelLen: (barrelStyle === 'heavy_single' ? 2.55 : 2.30) * S,
        rBarrel: (barrelStyle === 'heavy_single' ? 0.145 : 0.098) * S,
        rCupola: 0.34 * S,
        rDrum: 0.22 * S,
        recoilStroke: 0.28 * S,
        wallBaseY: 0.22 * S,
        roofBaseY: 1.76 * S,
        yawPivotY: 2.14 * S
    });

    const matPlinth = makeMat('mat_bunker_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.10
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: '#464F59', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#7CC6E8', roughness: 0.12, metalness: 0.24
    });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_fortress;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_plinth) matByName.mat_bunker_plinth.color.set(p.plinth);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.25);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
    });

    // ---- 1. Grounded Diorama Plinth & Reinforced Bunker Casemate ----
    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundation = makeMesh('bunker_foundation', makeRoundedBox(L.bunkerW + 0.18 * S, 0.28 * S, L.bunkerD + 0.18 * S, 0.05 * S, 2, 2.45), matTrim);
    foundation.position.set(0, L.wallBaseY + 0.14 * S, 0);
    animGroup.add(foundation);

    const casemate = markNamedPart(makeMesh('bunker_casemate', makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.10 * S, 2, 2.35, L.bunkerTaper), matConcrete));
    casemate.position.set(0, L.wallBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(casemate);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.bunkerH * 0.88, 0.56 * S, 0.06 * S, 2, 2.4, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            b.position.set(sx * (L.bunkerW * 0.45), L.wallBaseY + L.bunkerH * 0.44, sz * (L.bunkerD * 0.45));
            b.rotation.y = Math.PI * 0.25;
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const roofW = L.bunkerW * L.bunkerTaper + 0.16 * S;
    const roofD = L.bunkerD * L.bunkerTaper + 0.16 * S;
    const roofDeck = markNamedPart(makeMesh('bunker_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(roofW, L.roofH, roofD, 0.06 * S, 2, 2.45)), matArmor));
    roofDeck.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofDeck);

    const slewProfile = [
        [0, 0],
        [L.rSlew + 0.14 * S, 0],
        [L.rSlew + 0.14 * S, 0.06 * S],
        [L.rSlew + 0.05 * S, 0.09 * S],
        [L.rSlew + 0.05 * S, L.slewH],
        [0, L.slewH]
    ];
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', bakeConvexEdgeHighlight(makeLatheProfile(slewProfile, 24)), matSteel));
    slewRing.position.set(0, L.roofBaseY + L.roofH - 0.03 * S, 0);
    animGroup.add(slewRing);

    // Front Armored Viewing Slit (placed proud of tapered +Z wall)
    const slitY = L.wallBaseY + L.bunkerH * 0.62;
    const slitFrac = (slitY - 0.24 * S - L.wallBaseY) / L.bunkerH;
    const zFrontWall = L.bunkerD * 0.5 * (1 - (1 - L.bunkerTaper) * slitFrac);
    const frontSlit = markNamedPart(makeMesh('bunker_front_slit', makeRecessedPanel(1.90 * S, 0.48 * S, 0.24 * S, 0.09 * S, 0.12 * S, 0.02 * S), matTrim));
    frontSlit.position.set(0, slitY, zFrontWall + 0.08 * S);
    animGroup.add(frontSlit);

    const slitGlow = makeMesh('bunker_slit_optic', makeRoundedBox(1.56 * S, 0.16 * S, 0.05 * S, 0.015 * S, 1, 2.6), matGlow, false);
    slitGlow.position.set(0, slitY, zFrontWall + 0.11 * S);
    animGroup.add(slitGlow);

    const slitVisor = makeMesh('bunker_slit_hood', bakeConvexEdgeHighlight(makeRoundedBox(2.06 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matArmor);
    slitVisor.position.set(0, slitY + 0.26 * S, zFrontWall + 0.14 * S);
    slitVisor.rotation.x = 0.18;
    animGroup.add(slitVisor);

    // Rear Armored Blast Hatch (Back-3/4 focal detail)
    const hatchH = 1.16 * S;
    const hatchY = L.wallBaseY + hatchH * 0.5 + 0.04 * S;
    const zRearWall = L.bunkerD * 0.5;
    const rearHatch = markNamedPart(makeMesh('bunker_rear_hatch', makeRecessedPanel(1.06 * S, hatchH, 0.24 * S, 0.10 * S, 0.12 * S, 0.02 * S, { face: '-z' }), matTrim));
    rearHatch.position.set(0, hatchY, -(zRearWall + 0.06 * S));
    animGroup.add(rearHatch);

    const wheelGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.06 * S, 0.08 * S], [0, 0.08 * S]], 14);
    const hatchWheel = makeMesh('bunker_hatch_wheel', wheelGeo, matBrass);
    hatchWheel.rotation.x = -Math.PI * 0.5;
    hatchWheel.position.set(0.18 * S, hatchY, -(zRearWall + 0.12 * S));
    animGroup.add(hatchWheel);

    // Side Ventilation Louvers (+X / -X)
    const ventY = L.wallBaseY + L.bunkerH * 0.55;
    const ventFrac = (ventY - 0.22 * S - L.wallBaseY) / L.bunkerH;
    const xSideWall = L.bunkerW * 0.5 * (1 - (1 - L.bunkerTaper) * ventFrac);
    const ventL = makeMesh('bunker_vent_l', makeRecessedPanel(0.22 * S, 0.52 * S, 1.18 * S, 0.08 * S, 0.10 * S, 0.02 * S, { face: '+x' }), matTrim);
    ventL.position.set(xSideWall + 0.06 * S, ventY, -0.10 * S);
    const ventR = makeMesh('bunker_vent_r', makeRecessedPanel(0.22 * S, 0.52 * S, 1.18 * S, 0.08 * S, 0.10 * S, 0.02 * S, { face: '-x' }), matTrim);
    ventR.position.set(-(xSideWall + 0.06 * S), ventY, 0.15 * S);
    animGroup.add(ventL, ventR);

    // Asymmetric Side Access Ladder (-X rear flank, strictly below roof deck)
    const ladX = -(L.bunkerW * 0.5 + 0.06 * S);
    const ladTopX = -(L.bunkerW * 0.5 * L.bunkerTaper + 0.10 * S);
    for (const dz of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(`bunker_ladder_rail_${dz > 0 ? 'f' : 'b'}`, [ladX, L.plinthH, -0.78 * S + dz], [ladTopX, L.roofBaseY + 0.04 * S, -0.78 * S + dz], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    for (let i = 0; i < 4; i++) {
        const t = (i + 0.6) / 4.2;
        const rx = ladX + (ladTopX - ladX) * t;
        const ry = L.plinthH + (L.roofBaseY - L.plinthH) * t;
        makeStrutBetween(`bunker_ladder_rung_${i + 1}`, [rx, ry, -0.98 * S], [rx, ry, -0.58 * S], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // Asymmetric Exhaust Pipe & Rear-Left Fuel Drum (clamped inside plinth)
    const exhaustPts = [
        [L.bunkerW * 0.36, L.wallBaseY + 0.42 * S, -L.bunkerD * 0.46],
        [L.bunkerW * 0.38, L.wallBaseY + 0.42 * S, -(L.bunkerD * 0.5 + 0.22 * S)],
        [L.bunkerW * 0.38, L.roofBaseY - 0.12 * S, -(L.bunkerD * 0.5 + 0.22 * S)],
        [L.bunkerW * 0.38, L.roofBaseY + 0.04 * S, -(L.bunkerD * 0.5 + 0.32 * S)]
    ];
    const exhaustPipe = makeMesh('bunker_exhaust_pipe', makeTaperedTube(exhaustPts, 0.075 * S, 16, 10), matSteel);
    animGroup.add(exhaustPipe);

    const drumProfile = [
        [0, 0], [L.rDrum, 0], [L.rDrum, 0.16 * S], [L.rDrum + 0.02 * S, 0.19 * S],
        [L.rDrum, 0.22 * S], [L.rDrum, 0.44 * S], [L.rDrum + 0.02 * S, 0.47 * S],
        [L.rDrum, 0.50 * S], [L.rDrum, 0.66 * S], [0, 0.66 * S]
    ];
    const drumX = Math.min(L.plinthW * 0.5 - L.rDrum - 0.08 * S, L.bunkerW * 0.48 + 0.18 * S);
    const drumZ = -Math.min(L.plinthD * 0.5 - L.rDrum - 0.08 * S, L.bunkerD * 0.36);
    const fuelDrum = markNamedPart(makeMesh('bunker_fuel_drum', makeLatheProfile(drumProfile, 16), matArmor));
    fuelDrum.position.set(drumX, L.plinthH - 0.02 * S, drumZ);
    animGroup.add(fuelDrum);

    // ---- 2. Optional Tactical Perimeter: Low-Profile Comms Box, Sandbags, Ammo Crate & Dragon's Teeth ----
    if (hasRadarAndSandbags) {
        const commsX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.bunkerW * 0.46 + 0.18 * S);
        const commsZ = Math.min(L.plinthD * 0.5 - 0.34 * S, 0.35 * S);
        const commsBox = markNamedPart(makeMesh('bunker_comms_box', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.84 * S, 0.52 * S, 0.04 * S, 2, 2.5)), matTrim));
        commsBox.position.set(commsX, L.plinthH + 0.40 * S, commsZ);
        animGroup.add(commsBox);

        const sensorDome = makeMesh('bunker_sensor_dome', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.18 * S, 0.14 * S], [0.11 * S, 0.26 * S], [0, 0.28 * S]], 14), matArmor);
        sensorDome.position.set(commsX, L.plinthH + 0.80 * S, commsZ);
        animGroup.add(sensorDome);

        const commsLed = makeMesh('bunker_comms_beacon', makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.6), matGlow, false);
        commsLed.position.set(commsX, L.plinthH + 1.09 * S, commsZ);
        animGroup.add(commsLed);

        // Sandbag barricade strictly clamped inside front plinth edge
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.92, seed: 19 });
        const maxBagX = L.plinthW * 0.5 - 0.42 * S;
        const bagZ = L.plinthD * 0.5 - 0.30 * S;
        const bagSlots = [
            [-0.86, 0], [-0.46, 0], [0.46, 0], [0.86, 0],
            [-0.66, 1], [0.66, 1]
        ];
        for (const [idx, [xf, row]] of bagSlots.entries()) {
            const bx = clamp(xf * maxBagX, -maxBagX, maxBagX, 0);
            const bag = makeMesh(`bunker_sandbag_${idx + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, L.plinthH + 0.11 * S + row * 0.20 * S, bagZ - row * 0.04 * S);
            bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        // Armored Ammo Crate on front-left plinth corner (clamped)
        const crateW = 0.68 * S, crateH = 0.42 * S, crateD = 0.44 * S;
        const crateX = -(L.plinthW * 0.5 - crateW * 0.5 - 0.10 * S);
        const crateZ = L.bunkerD * 0.28;
        const ammoCrate = markNamedPart(makeMesh('bunker_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.04 * S, 2, 2.5)), matArmor));
        ammoCrate.position.set(crateX, L.plinthH + crateH * 0.5 - 0.02 * S, crateZ);
        animGroup.add(ammoCrate);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            const clasp = makeMesh(`ammo_clasp_${dx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.14 * S, 0.05 * S, 0.01 * S, 1, 2.6), matBrass);
            clasp.position.set(crateX + dx, L.plinthH + crateH * 0.62, crateZ + crateD * 0.5 + 0.01 * S);
            animGroup.add(clasp);
        }

        // Front Anti-Tank Dragon's Teeth bollards (clamped)
        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.48 * S, 0.36 * S, 0.04 * S, 2, 2.4, 0.38));
        for (const sx of [-1, 1]) {
            const tooth = makeMesh(`bunker_dragon_tooth_${sx > 0 ? 'l' : 'r'}`, toothGeo, matConcrete);
            tooth.position.set(sx * 0.36 * S, L.plinthH + 0.22 * S, L.plinthD * 0.5 - 0.26 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    // ---- 3. 360-Degree Rotating Tank Turret (`rotary_mechanism` Rig) ----
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const turretPts = [
        [-L.turretW * 0.40, L.turretD * 0.48],
        [L.turretW * 0.40, L.turretD * 0.48],
        [L.turretW * 0.52, L.turretD * 0.08],
        [L.turretW * 0.44, -L.turretD * 0.48],
        [-L.turretW * 0.44, -L.turretD * 0.48],
        [-L.turretW * 0.52, L.turretD * 0.08]
    ];
    const turretHull = markNamedPart(makeMesh('turret_hull', bakeConvexEdgeHighlight(makeBeveledExtrude(turretPts, L.turretH, 0.08 * S, { axis: 'y', cornerRadius: 0.14 * S, bevelSegments: 2 })), matArmor));
    turretHull.position.set(0, L.turretH * 0.5 - 0.02 * S, -0.06 * S);
    turretYawPivot.add(turretHull);

    const turretTopCap = makeMesh('turret_top_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.74, 0.14 * S, L.turretD * 0.72, 0.04 * S, 2, 2.45)), matTrim);
    turretTopCap.position.set(0, L.turretH + 0.02 * S, -0.10 * S);
    turretYawPivot.add(turretTopCap);

    // Rear Turret Bustle & Stowage Rails (Back-3/4 silhouette detail)
    const turretBustle = markNamedPart(makeMesh('turret_bustle', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.72, 0.56 * S, 0.54 * S, 0.05 * S, 2, 2.45)), matTrim));
    turretBustle.position.set(0, 0.44 * S, -(L.turretD * 0.5 + 0.20 * S));
    turretYawPivot.add(turretBustle);

    for (const sx of [-1, 1]) {
        const bx = sx * L.turretW * 0.34;
        const bz = -(L.turretD * 0.5 + 0.46 * S);
        makeStrutBetween(`turret_bustle_rail_${sx > 0 ? 'l' : 'r'}`, [bx, 0.24 * S, bz], [bx, 0.68 * S, bz], 0.024 * S, matSteel, { parent: turretYawPivot, embed: 0.02 * S });
    }
    makeStrutBetween('turret_bustle_crossbar', [-L.turretW * 0.34, 0.66 * S, -(L.turretD * 0.5 + 0.46 * S)], [L.turretW * 0.34, 0.66 * S, -(L.turretD * 0.5 + 0.46 * S)], 0.024 * S, matSteel, { parent: turretYawPivot, embed: 0.02 * S });

    // Commander's Cupola Hatch & Night Beacon (Asymmetric +X top detail)
    const cupolaX = 0.38 * S, cupolaZ = -0.22 * S;
    const cupolaProfile = [
        [0, 0], [L.rCupola, 0], [L.rCupola, 0.18 * S],
        [L.rCupola * 0.86, 0.24 * S], [0, 0.24 * S]
    ];
    const cupola = markNamedPart(makeMesh('turret_cupola', bakeConvexEdgeHighlight(makeLatheProfile(cupolaProfile, 18)), matArmor));
    cupola.position.set(cupolaX, L.turretH + 0.04 * S, cupolaZ);
    turretYawPivot.add(cupola);

    const cupolaOptic = makeMesh('turret_cupola_optic', makeRoundedBox(0.24 * S, 0.12 * S, 0.18 * S, 0.02 * S, 1, 2.6), matGlass);
    cupolaOptic.position.set(cupolaX, L.turretH + 0.20 * S, cupolaZ + L.rCupola * 0.72);
    turretYawPivot.add(cupolaOptic);

    const turretBeacon = makeMesh('turret_night_beacon', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.03 * S, 2, 2.5), matGlow, false);
    turretBeacon.position.set(-0.42 * S, L.turretH + 0.13 * S, -0.44 * S);
    turretYawPivot.add(turretBeacon);

    // Turret-Mounted Whip Antenna (parented on turretYawPivot -> rotates cleanly with turret)
    const antBase = makeMesh('turret_antenna_base', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.05 * S, 0.14 * S], [0, 0.14 * S]], 10), matSteel);
    antBase.position.set(-0.62 * S, L.turretH + 0.02 * S, -0.78 * S);
    turretYawPivot.add(antBase);
    const antMast = makeMesh('turret_antenna_mast', makeTaperedTube([
        [-0.62 * S, L.turretH + 0.12 * S, -0.78 * S],
        [-0.64 * S, L.turretH + 0.78 * S, -0.84 * S],
        [-0.68 * S, L.turretH + 1.38 * S, -0.94 * S]
    ], [0.026 * S, 0.016 * S, 0.008 * S], 10, 8), matSteel);
    turretYawPivot.add(antMast);

    // Side Smoke Grenade Launchers & Mantlet Cheeks
    const smokeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.24 * S], [0.042 * S, 0.26 * S], [0, 0.26 * S]], 10);
    for (const sx of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
            const pod = makeMesh(`turret_smoke_pod_${sx > 0 ? 'l' : 'r'}_${k + 1}`, smokeGeo, matSteel);
            pod.position.set(sx * (L.turretW * 0.48), 0.56 * S + k * 0.12 * S, 0.42 * S - k * 0.14 * S);
            pod.rotation.set(0.55, sx * 0.35, -sx * 0.28);
            turretYawPivot.add(pod);
        }
        const cheek = makeMesh(`turret_mantlet_cheek_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.58 * S, 0.46 * S, 0.04 * S, 2, 2.4)), matTrim);
        cheek.position.set(sx * 0.54 * S, L.trunnionLocalY, L.trunnionLocalZ - 0.08 * S);
        turretYawPivot.add(cheek);
    }
    smokeGeo.dispose();

    // ---- 4. Barrel Pitch & Recoil Mechanism ----
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-30, 8] }
    });

    const mantletShield = markNamedPart(makeMesh('gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.52 * S, 0.44 * S, 0.08 * S, 2, 2.35)), matArmor));
    mantletShield.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(mantletShield);

    const coaxOptic = makeMesh('gun_coax_optic', makeRoundedBox(0.16 * S, 0.16 * S, 0.24 * S, 0.02 * S, 1, 2.6), matGlass);
    coaxOptic.position.set(0.28 * S, 0.12 * S, 0.24 * S);
    barrelPitchPivot.add(coaxOptic);

    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        slideAxis: [0, 0, 1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    const barrelProfile = [
        [0, 0],
        [L.rBarrel * 1.38, 0],
        [L.rBarrel * 1.38, 0.38 * S],
        [L.rBarrel * 1.12, 0.44 * S],
        [L.rBarrel * 1.05, L.barrelLen * 0.44],
        [L.rBarrel * 1.42, L.barrelLen * 0.48],
        [L.rBarrel * 1.42, L.barrelLen * 0.62],
        [L.rBarrel * 0.96, L.barrelLen * 0.66],
        [L.rBarrel * 0.88, L.barrelLen - 0.30 * S],
        [L.rBarrel * 1.36, L.barrelLen - 0.26 * S],
        [L.rBarrel * 1.36, L.barrelLen],
        [0, L.barrelLen]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 18));
    const barrelMeshes = [];

    if (barrelStyle === 'twin_cannon') {
        for (const sx of [-1, 1]) {
            const bMesh = markNamedPart(makeMesh(`cannon_barrel_${sx > 0 ? 'l' : 'r'}`, barrelGeo, matSteel));
            bMesh.rotation.x = Math.PI * 0.5;
            bMesh.position.set(sx * 0.22 * S, 0, 0.06 * S);
            recoilPivot.add(bMesh);
            barrelMeshes.push(bMesh);
        }
        const barrelClamp = makeMesh('cannon_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.24 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
        barrelClamp.position.set(0, 0, L.barrelLen * 0.55);
        recoilPivot.add(barrelClamp);
    } else {
        const mainBarrel = markNamedPart(makeMesh('cannon_barrel_main', barrelGeo, matSteel));
        mainBarrel.rotation.x = Math.PI * 0.5;
        mainBarrel.position.set(0, 0, 0.06 * S);
        recoilPivot.add(mainBarrel);
        barrelMeshes.push(mainBarrel);

        const muzzleRing = makeMesh('cannon_muzzle_glow', makeLatheProfile([[0, 0], [L.rBarrel * 1.05, 0], [L.rBarrel * 1.05, 0.06 * S], [0, 0.06 * S]], 16), matGlow, false);
        muzzleRing.rotation.x = Math.PI * 0.5;
        muzzleRing.position.set(0, 0, L.barrelLen + 0.02 * S);
        recoilPivot.add(muzzleRing);
    }
    barrelGeo.dispose();

    // ---- 5. High-Contrast Tactical Decals (512px) ----
    const emblemMat = makeCanvasDecal('mat_bunker_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.emblem;
        ctx2d.strokeStyle = '#1E2328';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.84, h * 0.44);
        ctx2d.lineTo(w * 0.72, h * 0.58);
        ctx2d.lineTo(w * 0.5, h * 0.36);
        ctx2d.lineTo(w * 0.28, h * 0.58);
        ctx2d.lineTo(w * 0.16, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.stroke();
        ctx2d.font = 'bold 148px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillStyle = pal.emblem;
        ctx2d.fillText('04', w * 0.5, h * 0.78, w * 0.8);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('turret_emblem_l', turretHull, emblemMat, [0.56 * S, 0.56 * S], {
        face: '+x', offsetUV: [0.06 * S, 0.02 * S], surfaceOffset: 0.008 * S, parent: turretYawPivot
    });
    mountSurfaceDecal('turret_emblem_r', turretHull, emblemMat, [0.56 * S, 0.56 * S], {
        face: '-x', offsetUV: [-0.06 * S, 0.02 * S], surfaceOffset: 0.008 * S, parent: turretYawPivot
    });

    const hazardMat = makeCanvasDecal('mat_bunker_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3036';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - 48, h);
            ctx2d.lineTo(i - 80, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1C2024';
        ctx2d.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.52);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLAST DOOR', w * 0.5, h * 0.5, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });

    mountSurfaceDecal('bunker_hatch_hazard', rearHatch, hazardMat, [0.76 * S, 0.34 * S], {
        face: '-z', insideRecess: true, offsetUV: [0, 0.24 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, -(L.bunkerD * 0.5 + 0.32 * S)], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYawPivot, [cupolaX, L.turretH + 0.28 * S, cupolaZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYawPivot, [-0.36 * S, L.turretH + 0.10 * S, 0.22 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider([plinth, casemate, roofDeck], { name: 'col_bunker_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretHull, turretBustle], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelMeshes, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}