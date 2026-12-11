// Asset: military_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified tactical concrete casemate with 360-deg rotary twin-autocannon cupola,
// recessed firing embrasure, rear blast door, and modular sandbag/comms fortification kit.

export const meta = {
    id: 'military_bunker',
    name: 'Military Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_turret', 'night_windows', 'equippable_sockets'],
    sceneTags: ['military', 'bunker', 'fortification', 'pillbox', 'rts', 'defense', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_concrete', options: ['olive_concrete', 'desert_sandstorm', 'arctic_garrison'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        fortificationTier: { type: 'select', group: 'structure', default: 'command', options: ['outpost', 'command', 'citadel'] },
        hasSandbagsAndComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Command Bunker', values: { colorway: 'olive_concrete', accentColor: '', footprintWidth: 4.8, fortificationTier: 'command', hasSandbagsAndComms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Pillbox', values: { colorway: 'olive_concrete', accentColor: '', footprintWidth: 4.0, fortificationTier: 'outpost', hasSandbagsAndComms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Bastion', values: { colorway: 'desert_sandstorm', accentColor: '', footprintWidth: 5.6, fortificationTier: 'citadel', hasSandbagsAndComms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Post', values: { colorway: 'arctic_garrison', accentColor: '#FF9E2C', footprintWidth: 4.8, fortificationTier: 'citadel', hasSandbagsAndComms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Field Outpost', values: { colorway: 'desert_sandstorm', accentColor: '#00E5FF', footprintWidth: 5.2, fortificationTier: 'outpost', hasSandbagsAndComms: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_watchtower', 'barbed_wire_barricade', 'radar_comms_array', 'armored_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_concrete', 'desert_sandstorm', 'arctic_garrison'], 'olive_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const fortificationTier = pick(options.fortificationTier, ['outpost', 'command', 'citadel'], 'command');
    const hasSandbagsAndComms = options.hasSandbagsAndComms !== undefined ? Boolean(options.hasSandbagsAndComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, fortificationTier, hasSandbagsAndComms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_concrete: { concrete: '#838A8F', concreteDark: '#5D646B', armor: '#4E5D46', sandbag: '#C4AF86', brass: '#D4A24C', glow: '#FF9E2C', soil: '#5A554A' },
        desert_sandstorm: { concrete: '#C4B399', concreteDark: '#94836B', armor: '#8A7352', sandbag: '#D9C6A0', brass: '#D4A24C', glow: '#FF9E2C', soil: '#9E8560' },
        arctic_garrison: { concrete: '#C8D2DC', concreteDark: '#8E9AA8', armor: '#4B5B6B', sandbag: '#B8C0C8', brass: '#C9A255', glow: '#00E5FF', soil: '#7D8B99' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = 2.05 * S;
    const wallD = 3.55 * S;
    const plinthH = 0.24 * S;
    const apronH = 0.14 * S;
    const wallBaseY = plinthH + apronH - 0.03 * S;
    const roofBaseY = wallBaseY + wallH - 0.04 * S;
    const roofH = 0.36 * S;
    const parapetH = 0.22 * S;
    const barbetteH = 0.26 * S;
    const yawPivotY = roofBaseY + roofH + barbetteH - 0.02 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH,
        plinthD: 5.05 * S,
        apronW: (footprintWidth + 0.56) * S,
        apronH,
        apronD: 4.18 * S,
        wallW,
        wallH,
        wallD,
        wallTaper: 0.88,
        wallBaseY,
        roofW: wallW * 0.96,
        roofH,
        roofD: wallD * 0.96,
        roofBaseY,
        parapetH,
        barbetteH,
        rBarbette: 0.92 * S,
        turretZ: 0.08 * S,
        yawPivotY,
        cupolaH: 0.62 * S,
        recoilStroke: 0.22 * S,
        rBarrel: 0.068 * S,
        barrelLen: 1.28 * S,
        rDrum: 0.23 * S,
        drumH: 0.68 * S
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_bunker_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matSoil = makeMat('mat_bunker_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matGunmetal = makeMat('mat_bunker_gunmetal', 'metal_hardware', {
        color: '#343B44', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: '#7E8A96', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_bunker_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_concrete_dark) matByName.mat_bunker_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_bunker_soil) matByName.mat_bunker_soil.color.set(p.soil);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.26);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
    });

    // 1. Foundation Plinth & Stepped Concrete Apron
    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = markNamedPart(makeMesh('bunker_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.05 * S, 2, 2.45, 0.96), matConcreteDark));
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.015 * S, 0);
    animGroup.add(apron);

    // 2. Primary Tapered Concrete Casemate & Overhanging Blast Roof
    const casemate = markNamedPart(makeMesh('bunker_casemate', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.38, L.wallTaper)), matConcrete));
    casemate.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(casemate);

    const roofSlab = markNamedPart(makeMesh('bunker_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.09 * S, 2, 2.42, 0.94)), matConcreteDark));
    roofSlab.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofSlab);

    const parapet = makeMesh('bunker_roof_parapet', makeRoundedBox(L.roofW - 0.34 * S, L.parapetH, L.roofD - 0.34 * S, 0.06 * S, 2, 2.45, 0.95), matConcrete);
    parapet.position.set(0, L.roofBaseY + L.roofH + L.parapetH * 0.5 - 0.02 * S, 0);
    animGroup.add(parapet);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`roof_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matGunmetal);
            lug.position.set(sx * (L.roofW * 0.42), L.roofBaseY + L.roofH + 0.03 * S, sz * (L.roofD * 0.40));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // 3. Front Recessed Firing Slit Embrasure (+Z, proud of tapered wall face)
    const slitW = L.wallW * 0.62;
    const slitH = 0.64 * S;
    const slitD = 0.28 * S;
    const slitY = L.wallBaseY + L.wallH * 0.62;
    const slitBotFrac = (slitY - slitH * 0.5 - L.wallBaseY) / L.wallH;
    const zWallAtSlit = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * slitBotFrac);
    const slitCenterZ = zWallAtSlit + slitD * 0.5 - 0.025 * S;

    const embrasure = markNamedPart(makeMesh('bunker_front_embrasure', makeRecessedPanel(slitW, slitH, slitD, 0.11 * S, 0.16 * S, 0.022 * S), matArmor));
    embrasure.position.set(0, slitY, slitCenterZ);
    animGroup.add(embrasure);

    const slitBrow = makeMesh('bunker_embrasure_brow', bakeConvexEdgeHighlight(makeRoundedBox(slitW + 0.26 * S, 0.20 * S, 0.36 * S, 0.04 * S, 2, 2.45)), matConcreteDark);
    slitBrow.position.set(0, slitY + slitH * 0.5 + 0.08 * S, slitCenterZ + 0.03 * S);
    animGroup.add(slitBrow);

    const slitGlow = makeMesh('bunker_slit_glow', makeRoundedBox(slitW - 0.26 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    slitGlow.position.set(0, slitY, slitCenterZ + slitD * 0.5 - 0.12 * S);
    animGroup.add(slitGlow);

    const mullionGeo = makeRoundedBox(0.11 * S, slitH - 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const mullion = makeMesh(`slit_mullion_${sgn > 0 ? 'l' : 'r'}`, mullionGeo, matGunmetal);
        mullion.position.set(sgn * (slitW * 0.22), slitY, slitCenterZ + 0.04 * S);
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    // 4. Rear Armored Blast Door (-Z) & Entry Steps
    const doorW = 1.18 * S;
    const doorH = 1.54 * S;
    const doorD = 0.28 * S;
    const doorY = L.wallBaseY + doorH * 0.5;
    const zBackWall = L.wallD * 0.5;
    const doorCenterZ = -(zBackWall + doorD * 0.5 - 0.03 * S);

    const blastDoor = markNamedPart(makeMesh('bunker_blast_door', makeRecessedPanel(doorW, doorH, doorD, 0.12 * S, 0.18 * S, 0.02 * S, { face: '-z' }), matSteel));
    blastDoor.position.set(0, doorY, doorCenterZ);
    animGroup.add(blastDoor);

    const doorPanel = makeMesh('bunker_door_leaf', makeRoundedBox(doorW - 0.28 * S, doorH - 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5), matArmor);
    doorPanel.position.set(0, doorY, doorCenterZ - doorD * 0.5 + 0.14 * S);
    animGroup.add(doorPanel);

    const rWheel = 0.18 * S;
    const wheelGeo = makeLatheProfile([[0, -0.025 * S], [rWheel, -0.025 * S], [rWheel, 0.025 * S], [0, 0.025 * S]], 14);
    wheelGeo.rotateX(Math.PI * 0.5);
    const doorWheel = makeMesh('bunker_door_wheel', wheelGeo, matBrass);
    doorWheel.position.set(0.16 * S, doorY + 0.02 * S, doorCenterZ - doorD * 0.5 + 0.06 * S);
    animGroup.add(doorWheel);

    for (const ang of [0, Math.PI * 0.5]) {
        const spoke = makeMesh(`door_wheel_spoke_${ang === 0 ? 'h' : 'v'}`, makeRoundedBox(rWheel * 1.85, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5), matGunmetal);
        spoke.position.copy(doorWheel.position);
        spoke.position.z -= 0.022 * S;
        spoke.rotation.z = ang;
        animGroup.add(spoke);
    }

    const rearStep1 = makeMesh('bunker_rear_step_1', makeRoundedBox(doorW + 0.22 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5), matConcreteDark);
    rearStep1.position.set(0, L.plinthH + 0.06 * S, -(L.apronD * 0.5 + 0.14 * S));
    animGroup.add(rearStep1);

    // 5. Side Armored Louvered Vents (+X / -X) & Rear-Left Exhaust Pipes
    const ventY = L.wallBaseY + L.wallH * 0.56;
    const ventBotFrac = (ventY - 0.28 * S - L.wallBaseY) / L.wallH;
    const xWallAtVent = L.wallW * 0.5 * (1 - (1 - L.wallTaper) * ventBotFrac);
    for (const sgn of [-1, 1]) {
        const face = sgn > 0 ? '+x' : '-x';
        const vent = makeMesh(`bunker_side_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.22 * S, 0.56 * S, 1.12 * S, 0.08 * S, 0.12 * S, 0.018 * S, { upAxis: face }), matGunmetal);
        vent.position.set(sgn * (xWallAtVent + 0.08 * S), ventY, -0.15 * S);
        animGroup.add(vent);
    }

    for (const [ei, ex] of [[-1.12 * S], [-1.42 * S]].map((v, i) => [i + 1, v[0]])) {
        const pipePts = [
            [ex, L.wallBaseY + 0.42 * S, -(L.wallD * 0.48)],
            [ex, L.wallBaseY + 0.42 * S, -(L.wallD * 0.5 + 0.24 * S)],
            [ex, L.wallBaseY + L.wallH * 0.88, -(L.wallD * 0.5 + 0.24 * S)]
        ];
        const pipe = makeMesh(`bunker_exhaust_pipe_${ei}`, makeTaperedTube(pipePts, 0.072 * S, 10, 8), matGunmetal);
        animGroup.add(pipe);
        const cap = makeMesh(`bunker_exhaust_cap_${ei}`, makeRoundedBox(0.20 * S, 0.045 * S, 0.20 * S, 0.012 * S, 1, 2.5), matSteel);
        cap.position.set(ex, L.wallBaseY + L.wallH * 0.88 + 0.05 * S, -(L.wallD * 0.5 + 0.24 * S));
        animGroup.add(cap);
    }

    // 6. Tier-Driven Structural Fortifications (command / citadel)
    if (fortificationTier !== 'outpost') {
        const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.wallH * 0.82, 0.46 * S, 0.06 * S, 2, 2.4, 0.72));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const butt = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttGeo, matConcreteDark);
                butt.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.41, sz * (L.wallD * 0.47));
                animGroup.add(butt);
            }
        }
        buttGeo.dispose();
    }

    if (fortificationTier === 'citadel') {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.34 * S, 0.14 * S, 0.03 * S, 2, 2.5));
        for (const [si, sx, sz, ry] of [
            [1, L.roofW * 0.30, L.roofD * 0.42, 0],
            [2, -L.roofW * 0.30, L.roofD * 0.42, 0],
            [3, L.roofW * 0.30, -L.roofD * 0.42, Math.PI],
            [4, -L.roofW * 0.30, -L.roofD * 0.42, Math.PI]
        ]) {
            const shield = makeMesh(`citadel_blast_shield_${si}`, shieldGeo, matArmor);
            shield.position.set(sx, L.roofBaseY + L.roofH + 0.24 * S, sz);
            shield.rotation.y = ry;
            animGroup.add(shield);
        }
        shieldGeo.dispose();
    }

    // 7. Roof Armored Barbette & 360-Deg Rotary Twin-Autocannon Turret
    const barbetteGeo = makeLatheProfile([
        [0, 0],
        [L.rBarbette * 1.08, 0],
        [L.rBarbette * 1.04, L.barbetteH * 0.55],
        [L.rBarbette * 0.94, L.barbetteH],
        [0, L.barbetteH]
    ], 20);
    const barbette = markNamedPart(makeMesh('bunker_turret_barbette', barbetteGeo, matConcreteDark));
    barbette.position.set(0, L.roofBaseY + L.roofH - 0.03 * S, L.turretZ);
    animGroup.add(barbette);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, L.turretZ], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const cupola = markNamedPart(makeMesh('turret_cupola', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, L.cupolaH, 1.48 * S, 0.14 * S, 2, 2.35, 0.84)), matArmor));
    cupola.position.set(0, L.cupolaH * 0.5, -0.04 * S);
    turretYaw.add(cupola);

    const bustle = makeMesh('turret_ammo_bustle', makeRoundedBox(0.96 * S, 0.42 * S, 0.48 * S, 0.06 * S, 2, 2.45), matGunmetal);
    bustle.position.set(0, L.cupolaH * 0.56, -0.86 * S);
    turretYaw.add(bustle);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.96 * S, 0.03 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        cheek.position.set(sgn * 0.68 * S, L.cupolaH * 0.48, 0.02 * S);
        cheek.rotation.z = -sgn * 0.16;
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const rHatch = 0.36 * S;
    const hatchGeo = makeLatheProfile([
        [0, 0], [rHatch, 0], [rHatch * 0.96, 0.09 * S], [rHatch * 0.84, 0.12 * S], [0, 0.12 * S]
    ], 18);
    const turretHatch = markNamedPart(makeMesh('turret_top_hatch', hatchGeo, matGunmetal));
    turretHatch.position.set(-0.14 * S, L.cupolaH - 0.02 * S, -0.10 * S);
    turretYaw.add(turretHatch);

    const opticHousing = makeMesh('turret_optic_housing', makeRoundedBox(0.32 * S, 0.24 * S, 0.34 * S, 0.04 * S, 1, 2.5), matGunmetal);
    opticHousing.position.set(0.34 * S, L.cupolaH + 0.08 * S, 0.16 * S);
    turretYaw.add(opticHousing);

    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.20 * S, 0.12 * S, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false);
    opticLens.position.set(0.34 * S, L.cupolaH + 0.08 * S, 0.33 * S);
    turretYaw.add(opticLens);

    const trunnionGeo = makeRoundedBox(0.14 * S, 0.28 * S, 0.34 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const trun = makeMesh(`turret_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matGunmetal);
        trun.position.set(sgn * 0.38 * S, L.cupolaH * 0.52, 0.68 * S);
        turretYaw.add(trun);
    }
    trunnionGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.cupolaH * 0.52, 0.72 * S], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    }));

    const mantlet = makeMesh('turret_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.32 * S, 0.30 * S, 0.06 * S, 2, 2.4)), matSteel);
    mantlet.position.set(0, 0, 0.02 * S);
    barrelPitch.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.14 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelProfileGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.38, 0],
        [L.rBarrel * 1.32, L.barrelLen * 0.28],
        [L.rBarrel * 1.05, L.barrelLen * 0.32],
        [L.rBarrel * 0.88, L.barrelLen * 0.88],
        [L.rBarrel * 1.24, L.barrelLen * 0.90],
        [L.rBarrel * 1.24, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelProfileGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const barrel = makeMesh(`turret_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelProfileGeo, matGunmetal);
        barrel.position.set(sgn * 0.16 * S, 0, 0);
        recoilPivot.add(barrel);
    }
    barrelProfileGeo.dispose();

    const barrelClamp = makeMesh('turret_barrel_clamp', makeRoundedBox(0.46 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBrass);
    barrelClamp.position.set(0, 0, L.barrelLen * 0.58);
    recoilPivot.add(barrelClamp);

    // 8. Hero Asymmetric Fortification Kit (Sandbag Parapet, Supply Crate/Drum, Low-Profile Comms)
    if (hasSandbagsAndComms) {
        const bagGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.30 * S, 0.08 * S, 2, 2.25);
        const frontZ = L.plinthD * 0.5 - 0.34 * S;
        const bagPositions = [
            [-L.wallW * 0.36, 0, frontZ, 0.04],
            [-L.wallW * 0.36 + 0.56 * S, 0, frontZ, -0.05],
            [-L.wallW * 0.36 + 1.12 * S, 0, frontZ, 0.08],
            [-L.wallW * 0.36 + 0.28 * S, 0.20 * S, frontZ, -0.04],
            [-L.wallW * 0.36 + 0.84 * S, 0.20 * S, frontZ, 0.05]
        ];
        bagPositions.forEach(([bx, by, bz, rotY], idx) => {
            const bag = makeMesh(`bunker_sandbag_${idx + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, L.plinthH + 0.10 * S + by, bz);
            bag.rotation.set((rand() - 0.5) * 0.05, rotY, (rand() - 0.5) * 0.05);
            animGroup.add(bag);
        });
        bagGeo.dispose();

        // Front-Right Ammo Crate & Fuel Drum (strictly inside plinth bounds)
        const supplyX = L.wallW * 0.34;
        const supplyZ = L.plinthD * 0.5 - 0.42 * S;
        const crate = markNamedPart(makeMesh('bunker_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.38 * S, 0.44 * S, 0.03 * S, 1, 2.5)), matArmor));
        crate.position.set(supplyX, L.plinthH + 0.18 * S, supplyZ);
        crate.rotation.y = -0.18;
        animGroup.add(crate);

        const crateLatch = makeMesh('ammo_crate_latch', makeRoundedBox(0.16 * S, 0.10 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
        crateLatch.position.set(supplyX - 0.04 * S, L.plinthH + 0.24 * S, supplyZ + 0.23 * S);
        crateLatch.rotation.y = -0.18;
        animGroup.add(crateLatch);

        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum, 0], [L.rDrum * 1.05, 0.08 * S], [L.rDrum, 0.12 * S],
            [L.rDrum, L.drumH * 0.45], [L.rDrum * 1.05, L.drumH * 0.5], [L.rDrum, L.drumH * 0.55],
            [L.rDrum, L.drumH - 0.08 * S], [L.rDrum * 1.05, L.drumH], [0, L.drumH]
        ], 14);
        const drum = makeMesh('bunker_fuel_drum', drumGeo, matGunmetal);
        drum.position.set(supplyX + 0.58 * S, L.plinthH - 0.015 * S, supplyZ - 0.08 * S);
        animGroup.add(drum);

        // Rear-Right Low-Profile Comms & Power Box (strictly below yawPivotY - 0.12*S for 360-deg turret sweep)
        const commsX = -(L.wallW * 0.5 + 0.26 * S);
        const commsZ = -(L.wallD * 0.26);
        const commsBox = markNamedPart(makeMesh('bunker_comms_box', makeRoundedBox(0.46 * S, 0.84 * S, 0.64 * S, 0.04 * S, 2, 2.45), matSteel));
        commsBox.position.set(commsX, L.plinthH + 0.41 * S, commsZ);
        animGroup.add(commsBox);

        const mastTopY = L.yawPivotY - 0.18 * S;
        makeStrutBetween('comms_antenna_mast', [commsX, L.plinthH + 0.80 * S, commsZ], [commsX, mastTopY, commsZ], [0.032 * S, 0.018 * S], matGunmetal, { parent: animGroup, embed: 0.03 * S });
        const beaconTip = makeMesh('comms_beacon_tip', makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.03 * S, 1, 2.4), matGlow, false);
        beaconTip.position.set(commsX, mastTopY + 0.03 * S, commsZ);
        animGroup.add(beaconTip);
    }

    // 9. 512px Procedural Tactical Stencils & Emblem Decals
    const stencilMat = makeCanvasDecal('mat_bunker_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillRect(16, 16, w - 32, 22);
        ctx2d.fillRect(16, h - 38, w - 32, 22);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 118px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR B-04', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('bunker_brow_stencil', slitBrow, stencilMat, [0.96 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const hazardMat = makeCanvasDecal('mat_bunker_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - h + 32, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(42, 34, w - 84, h - 68);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLAST DOOR', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.12 });
    mountSurfaceDecal('bunker_door_hazard', doorPanel, hazardMat, [0.76 * S, 0.24 * S], { face: '-z', offsetUV: [0, 0.42 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    const emblemMat = makeCanvasDecal('mat_turret_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B333C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 24;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F4EFE6';
        ctx2d.beginPath();
        for (let i = 0; i < 5; i++) {
            const a1 = -Math.PI * 0.5 + i * (Math.PI * 2 / 5);
            const a2 = a1 + Math.PI / 5;
            const x1 = w * 0.5 + Math.cos(a1) * w * 0.26;
            const y1 = h * 0.5 + Math.sin(a1) * h * 0.26;
            const x2 = w * 0.5 + Math.cos(a2) * w * 0.11;
            const y2 = h * 0.5 + Math.sin(a2) * h * 0.11;
            if (i === 0) ctx2d.moveTo(x1, y1); else ctx2d.lineTo(x1, y1);
            ctx2d.lineTo(x2, y2);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('turret_hatch_emblem', turretHatch, emblemMat, [rHatch * 1.48, rHatch * 1.48], { face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw });

    // 10. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [-0.14 * S, L.cupolaH + 0.12 * S, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('mount_point_1', animGroup, [-L.wallW * 0.24, L.plinthH, L.plinthD * 0.5 - 0.62 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, casemate, roofSlab], { name: 'col_bunker_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYaw, { name: 'col_bunker_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}