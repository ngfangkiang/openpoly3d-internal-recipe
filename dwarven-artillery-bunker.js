// Asset: dwarven_artillery_bunker | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Fortified dwarven granite casemate with 360-degree armored artillery turret, pitch trunnion, and prismatic recoil slide.

export const meta = {
    id: 'dwarven_artillery_bunker',
    name: 'Dwarven Artillery Bunker',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotating_turret', 'recoil_barrel', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['dwarven', 'artillery', 'bunker', 'turret', 'fortification', 'tower_defense', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhold_brass', options: ['ironhold_brass', 'obsidian_ember', 'frostpeak_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        barrelMode: { type: 'select', group: 'structure', default: 'twin_siege', options: ['twin_siege', 'single_mortar'] },
        hasAmmoRackAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironhold Twin-Siege', values: { colorway: 'ironhold_brass', accentColor: '', bunkerWidth: 4.2, barrelMode: 'twin_siege', hasAmmoRackAndChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mortar', values: { colorway: 'ironhold_brass', accentColor: '', bunkerWidth: 3.6, barrelMode: 'single_mortar', hasAmmoRackAndChimney: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Bastion', values: { colorway: 'obsidian_ember', accentColor: '', bunkerWidth: 4.8, barrelMode: 'twin_siege', hasAmmoRackAndChimney: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Forge Siege', values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', bunkerWidth: 4.2, barrelMode: 'single_mortar', hasAmmoRackAndChimney: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frostpeak Redoubt', values: { colorway: 'frostpeak_steel', accentColor: '#00E5FF', bunkerWidth: 4.5, barrelMode: 'twin_siege', hasAmmoRackAndChimney: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_ammo_cart', 'dwarven_shield_barricade', 'dwarven_rune_watchtower', 'dwarven_steam_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhold_brass', 'obsidian_ember', 'frostpeak_steel'], 'ironhold_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 3.6, 4.8, 4.2);
    const barrelMode = pick(options.barrelMode, ['twin_siege', 'single_mortar'], 'twin_siege');
    const hasAmmoRackAndChimney = options.hasAmmoRackAndChimney !== undefined ? Boolean(options.hasAmmoRackAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, barrelMode, hasAmmoRackAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironhold_brass: { stone: '#78808C', stoneDark: '#4D5460', iron: '#3E4652', brass: '#D4A24C', timber: '#7A512E', glow: '#FF9E2C' },
        obsidian_ember: { stone: '#585D68', stoneDark: '#3A3E48', iron: '#30353E', brass: '#C98A3A', timber: '#5C3A20', glow: '#FF6B2B' },
        frostpeak_steel: { stone: '#8B96A4', stoneDark: '#596472', iron: '#4B596A', brass: '#C2B078', timber: '#6E4E34', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironhold_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bunkerW = bunkerWidth * S;
    const bunkerD = 3.55 * S;
    const plinthH = 0.28 * S;
    const subPlinthH = 0.18 * S;
    const wallBaseY = plinthH + subPlinthH - 0.03 * S;
    const bunkerH = 1.98 * S;
    const roofDeckY = wallBaseY + bunkerH;
    const barbetteH = 0.42 * S;
    const yawPivotY = roofDeckY + barbetteH - 0.02 * S;
    const turretH = 1.02 * S;
    const trunnionLocalY = 0.48 * S;
    const trunnionLocalZ = 0.68 * S;
    const recoilStroke = 0.30 * S;
    const muzzleLocalZ = (barrelMode === 'twin_siege' ? 2.18 : 1.72) * S;

    const L = strictLayout({
        S,
        plinthW: (bunkerWidth + 1.05) * S,
        plinthH,
        plinthD: 4.65 * S,
        subPlinthW: bunkerW + 0.34 * S,
        subPlinthH,
        subPlinthD: bunkerD + 0.34 * S,
        bunkerW,
        bunkerH,
        bunkerD,
        wallTaper: 0.86,
        wallBaseY,
        roofDeckY,
        barbetteH,
        rBarbette: 1.18 * S,
        yawPivotY,
        turretW: 1.88 * S,
        turretH,
        turretD: 2.02 * S,
        trunnionLocalY,
        trunnionLocalZ,
        recoilStroke,
        muzzleLocalZ,
        turretTopLocalY: turretH + 0.24 * S
    });

    const matStone = makeMat('mat_bunker_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_bunker_stone_dark', 'secondary_trim', { color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone' });
    const matIron = makeMat('mat_bunker_iron', 'primary_surface', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matTimber = makeMat('mat_bunker_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.82, depthWrite: false });
    const matRuneGlow = makeMat('mat_bunker_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhold_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_stone) matByName.mat_bunker_stone.color.set(p.stone);
        if (matByName.mat_bunker_stone_dark) matByName.mat_bunker_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_timber) matByName.mat_bunker_timber.color.set(p.timber);
        if (matByName.mat_bunker_rune_glow) {
            matByName.mat_bunker_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_rune_glow, g, 0.24);
            setNightEmissive(matByName.mat_bunker_rune_glow, g, 1.55);
        }
    });

    const evalWallHalfZ = (yVal) => {
        const frac = clamp((yVal - L.wallBaseY) / L.bunkerH, 0, 1, 0);
        return L.bunkerD * 0.5 * (1 - (1 - L.wallTaper) * frac);
    };
    const evalWallHalfX = (yVal) => {
        const frac = clamp((yVal - L.wallBaseY) / L.bunkerH, 0, 1, 0);
        return L.bunkerW * 0.5 * (1 - (1 - L.wallTaper) * frac);
    };

    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const subPlinth = makeMesh('bunker_sub_plinth', makeRoundedBox(L.subPlinthW, L.subPlinthH, L.subPlinthD, 0.06 * S, 2, 2.4, 0.96), matStone);
    subPlinth.position.set(0, L.plinthH + L.subPlinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(subPlinth);

    const casemate = markNamedPart(makeMesh('bunker_casemate', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.14 * S, 2, 2.35, L.wallTaper)), matStone));
    casemate.position.set(0, L.wallBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(casemate);

    const roofCrown = markNamedPart(makeMesh('bunker_roof_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.90, 0.22 * S, L.bunkerD * 0.90, 0.07 * S, 2, 2.4, 0.94)), matStoneDark));
    roofCrown.position.set(0, L.roofDeckY + 0.05 * S, 0);
    animGroup.add(roofCrown);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.bunkerH * 0.94, 0.56 * S, 0.06 * S, 2, 2.4, 0.78));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.12 * S, 0.48 * S, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.bunkerW * 0.44);
            const bz = sz * (L.bunkerD * 0.44);
            const bMesh = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            bMesh.position.set(bx, L.wallBaseY + L.bunkerH * 0.47, bz);
            const cMesh = makeMesh(`bunker_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
            cMesh.position.set(bx * 0.96, L.wallBaseY + L.bunkerH * 0.95, bz * 0.96);
            animGroup.add(bMesh, cMesh);
        }
    }
    buttressGeo.dispose();
    capGeo.dispose();

    const armorBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.94, 0.22 * S, L.bunkerD * 0.94, 0.04 * S, 2, 2.5));
    const armorBand = makeMesh('bunker_iron_belt', armorBandGeo, matIron);
    armorBand.position.set(0, L.wallBaseY + L.bunkerH * 0.78, 0);
    animGroup.add(armorBand);

    const doorH = 1.38 * S;
    const doorW = 1.18 * S;
    const doorD = 0.28 * S;
    const doorRecess = 0.18 * S;
    const doorBotY = L.wallBaseY + 0.02 * S;
    const frontWallZAtDoorBot = evalWallHalfZ(doorBotY);
    const doorCenterZ = frontWallZAtDoorBot + doorD * 0.5 - (doorD - doorRecess) + 0.04 * S;
    const blastDoorFrame = markNamedPart(makeMesh('bunker_blast_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.14 * S, doorRecess, 0.025 * S), matIron));
    blastDoorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(blastDoorFrame);

    const blastDoorLeaf = makeMesh('bunker_blast_door_leaf', makeRoundedBox(doorW - 0.30 * S, doorH - 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5), matStoneDark);
    blastDoorLeaf.position.set(0, doorBotY + doorH * 0.5, doorCenterZ - 0.01 * S);
    animGroup.add(blastDoorLeaf);

    const lockWheel = makeMesh('bunker_door_lock_wheel', makeLatheProfile([[0, -0.04 * S], [0.16 * S, -0.04 * S], [0.18 * S, 0], [0.16 * S, 0.04 * S], [0, 0.04 * S]], 12), matBrass);
    lockWheel.position.set(0, doorBotY + doorH * 0.48, doorCenterZ + 0.05 * S);
    lockWheel.rotation.x = Math.PI * 0.5;
    animGroup.add(lockWheel);

    const doorLintel = makeMesh('bunker_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.28 * S, 0.30 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matBrass);
    doorLintel.position.set(0, doorBotY + doorH + 0.13 * S, doorCenterZ + 0.02 * S);
    animGroup.add(doorLintel);

    const entryStep = makeMesh('bunker_entry_step', makeRoundedBox(doorW + 0.18 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.5), matStoneDark);
    entryStep.position.set(0, L.plinthH + 0.06 * S, Math.min(doorCenterZ + 0.20 * S, L.plinthD * 0.5 - 0.26 * S));
    animGroup.add(entryStep);

    const crestMat = makeCanvasDecal('mat_dwarven_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B313B', primaryColor: '#E5B454', accentColor: glowHex });
        ctx2d.strokeStyle = '#FFF0C2';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.26, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.80);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#E5B454';
        ctx2d.fillRect(w * 0.34, h * 0.46, w * 0.32, h * 0.10);
        ctx2d.fillRect(w * 0.45, h * 0.34, w * 0.10, h * 0.34);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('bunker_lintel_crest', doorLintel, crestMat, [0.24 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const slitY = L.wallBaseY + L.bunkerH * 0.58;
    const slitHalfX = evalWallHalfX(slitY - 0.20 * S);
    const slitHalfZ = evalWallHalfZ(slitY - 0.20 * S);
    const sideSlitGeo = makeRecessedPanel(0.22 * S, 0.42 * S, 0.96 * S, 0.09 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' });
    const sideSlitGlowGeo = makeRoundedBox(0.05 * S, 0.16 * S, 0.72 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const slitFrame = makeMesh(`bunker_embrasure_${sx > 0 ? 'l' : 'r'}`, sideSlitGeo, matIron);
        slitFrame.position.set(sx * (slitHalfX + 0.04 * S), slitY, 0.05 * S);
        if (sx < 0) slitFrame.rotation.y = Math.PI;
        const slitGlow = makeMesh(`bunker_embrasure_glow_${sx > 0 ? 'l' : 'r'}`, sideSlitGlowGeo, matRuneGlow, false);
        slitGlow.position.set(sx * (slitHalfX + 0.06 * S), slitY, 0.05 * S);
        animGroup.add(slitFrame, slitGlow);
    }
    sideSlitGeo.dispose();
    sideSlitGlowGeo.dispose();

    const rearHatch = markNamedPart(makeMesh('bunker_rear_hatch', makeRecessedPanel(1.02 * S, 1.08 * S, 0.24 * S, 0.11 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matIron));
    rearHatch.position.set(0, L.wallBaseY + 0.64 * S, -(evalWallHalfZ(L.wallBaseY + 0.10 * S) + 0.04 * S));
    animGroup.add(rearHatch);

    const ventPipeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.72 * S], [0.14 * S, 0.76 * S], [0.14 * S, 0.86 * S], [0, 0.86 * S]], 10);
    for (const vx of [-0.72 * S, 0.72 * S]) {
        const vp = makeMesh(`bunker_rear_vent_${vx > 0 ? 'l' : 'r'}`, ventPipeGeo, matBrass);
        vp.position.set(vx, L.wallBaseY + 0.42 * S, -(slitHalfZ + 0.14 * S));
        animGroup.add(vp);
        makeStrutBetween(`bunker_vent_brace_${vx > 0 ? 'l' : 'r'}`, [vx, L.wallBaseY + 0.76 * S, -(slitHalfZ - 0.05 * S)], [vx, L.wallBaseY + 0.76 * S, -(slitHalfZ + 0.14 * S)], 0.04 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    ventPipeGeo.dispose();

    if (hasAmmoRackAndChimney) {
        const chimX = Math.min(slitHalfX + 0.28 * S, L.plinthW * 0.5 - 0.34 * S);
        const chimZ = -0.82 * S;
        const chimH = Math.min(L.yawPivotY - L.plinthH - 0.16 * S, 2.02 * S);
        const chimney = markNamedPart(makeMesh('bunker_forge_chimney', makeRoundedBox(0.50 * S, chimH, 0.50 * S, 0.05 * S, 2, 2.4, 0.84), matStoneDark));
        chimney.position.set(chimX, L.plinthH + chimH * 0.5 - 0.02 * S, chimZ);
        const chimCap = makeMesh('bunker_forge_chimney_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.14 * S, 0.60 * S, 0.03 * S, 2, 2.5)), matBrass);
        chimCap.position.set(chimX, L.plinthH + chimH + 0.02 * S, chimZ);
        const chimEmber = makeMesh('bunker_forge_ember', makeRoundedBox(0.32 * S, 0.06 * S, 0.32 * S, 0.01 * S, 1, 2.5), matRuneGlow, false);
        chimEmber.position.set(chimX, L.plinthH + chimH + 0.08 * S, chimZ);
        animGroup.add(chimney, chimCap, chimEmber);
        makeStrutBetween('bunker_chimney_tie', [slitHalfX - 0.08 * S, L.wallBaseY + 1.15 * S, chimZ], [chimX, L.wallBaseY + 1.15 * S, chimZ], 0.06 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const rackHalfW = 0.26 * S;
        const rackHalfD = 0.52 * S;
        const rackX = -Math.min(L.bunkerW * 0.5 + 0.24 * S, L.plinthW * 0.5 - rackHalfW - 0.08 * S);
        const rackZ = Math.min(0.84 * S, L.plinthD * 0.5 - rackHalfD - 0.08 * S);
        const rackBase = markNamedPart(makeMesh('bunker_ammo_rack', makeRoundedBox(rackHalfW * 2, 0.26 * S, rackHalfD * 2, 0.03 * S, 2, 2.5), matTimber));
        rackBase.position.set(rackX, L.plinthH + 0.12 * S, rackZ);
        animGroup.add(rackBase);

        const shellGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S], [0.095 * S, 0.34 * S],
            [0.065 * S, 0.46 * S], [0.02 * S, 0.54 * S], [0, 0.56 * S]
        ], 10);
        for (const [si, dz] of [-0.30 * S, 0, 0.30 * S].entries()) {
            const shell = makeMesh(`bunker_ammo_shell_${si + 1}`, shellGeo, matBrass);
            shell.position.set(rackX, L.plinthH + 0.22 * S, rackZ + dz);
            animGroup.add(shell);
        }
        shellGeo.dispose();
    }

    const barbette = markNamedPart(makeMesh('bunker_barbette_ring', makeLatheProfile([
        [0, 0], [L.rBarbette * 1.12, 0], [L.rBarbette * 1.08, 0.12 * S],
        [L.rBarbette, 0.28 * S], [L.rBarbette * 0.94, L.barbetteH], [0, L.barbetteH]
    ], 16), matStoneDark));
    barbette.position.set(0, L.roofDeckY - 0.02 * S, 0);
    animGroup.add(barbette);

    const slewGear = makeMesh('bunker_slew_gear', makeBeveledExtrude(makeCogPoints(20, L.rBarbette * 0.98, L.rBarbette * 0.88, 0.48), 0.12 * S, 0.018 * S, { axis: 'y' }), matBrass);
    slewGear.position.set(0, L.yawPivotY - 0.06 * S, 0);
    animGroup.add(slewGear);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = makeMesh('turret_base_plate', makeLatheProfile([
        [0, 0], [L.rBarbette * 0.92, 0], [L.rBarbette * 0.94, 0.14 * S], [L.rBarbette * 0.86, 0.18 * S], [0, 0.18 * S]
    ], 16), matIron);
    turretYaw.add(turretDeck);

    const turretCupola = markNamedPart(makeMesh('turret_cupola', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.16 * S, 2, 2.3, 0.84)), matIron));
    turretCupola.position.set(0, 0.14 * S + L.turretH * 0.5, -0.06 * S);
    turretYaw.add(turretCupola);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.72 * S, 1.48 * S, 0.05 * S, 2, 2.4, 0.88));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`turret_side_shield_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheek.position.set(sx * (L.turretW * 0.50), 0.52 * S, -0.04 * S);
        cheek.rotation.z = -sx * 0.12;
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const bustle = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.64 * S, 0.62 * S, 0.08 * S, 2, 2.4)), matStoneDark));
    bustle.position.set(0, 0.56 * S, -L.turretD * 0.56);
    turretYaw.add(bustle);

    mountSurfaceDecal('turret_bustle_crest', bustle, crestMat, [0.42 * S, 0.42 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: turretYaw });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.62 * S, -L.turretD * 0.72], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], idleMotion: { bobAmpMeters: 0.015 * S, bobHz: 1.2 }
    }));
    const coreCage = makeMesh('turret_rune_core_cage', makeRoundedBox(0.46 * S, 0.44 * S, 0.24 * S, 0.04 * S, 2, 2.5), matBrass);
    const coreCrystal = makeMesh('turret_rune_core', makeLatheProfile([
        [0, -0.16 * S], [0.11 * S, -0.08 * S], [0.13 * S, 0], [0.11 * S, 0.08 * S], [0, 0.16 * S]
    ], 8), matRuneGlow, false);
    coreCrystal.position.set(0, 0, -0.05 * S);
    corePivot.add(coreCage, coreCrystal);

    const hatchRim = makeMesh('turret_commander_hatch', makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.09 * S], [0.38 * S, 0.16 * S], [0, 0.16 * S]
    ], 14), matBrass);
    hatchRim.position.set(0.28 * S, L.turretH + 0.08 * S, -0.18 * S);
    turretYaw.add(hatchRim);

    const periscopeHood = makeMesh('turret_periscope_hood', makeRoundedBox(0.32 * S, 0.24 * S, 0.34 * S, 0.04 * S, 2, 2.4), matIron);
    periscopeHood.position.set(-0.34 * S, L.turretH + 0.14 * S, 0.18 * S);
    const periscopeLens = makeMesh('turret_periscope_lens', makeRoundedBox(0.22 * S, 0.11 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlass, false);
    periscopeLens.position.set(-0.34 * S, L.turretH + 0.16 * S, 0.34 * S);
    turretYaw.add(periscopeHood, periscopeLens);

    const trunnionCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.52 * S, 0.56 * S, 0.04 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const tc = makeMesh(`turret_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, trunnionCheekGeo, matIron);
        tc.position.set(sx * 0.58 * S, L.trunnionLocalY, L.trunnionLocalZ - 0.06 * S);
        turretYaw.add(tc);
    }
    trunnionCheekGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const mantlet = markNamedPart(makeMesh('turret_gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.62 * S, 0.44 * S, 0.09 * S, 2, 2.35)), matBrass));
    mantlet.position.set(0, 0, 0.12 * S);
    barrelPitch.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    if (barrelMode === 'twin_siege') {
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.19 * S, 0.48 * S], [0.15 * S, 0.56 * S],
            [0.14 * S, 1.56 * S], [0.19 * S, 1.64 * S], [0.21 * S, 2.08 * S],
            [0.16 * S, 2.16 * S], [0, 2.16 * S]
        ], 14);
        const bandGeo = makeLatheProfile([
            [0, -0.07 * S], [0.18 * S, -0.07 * S], [0.19 * S, 0], [0.18 * S, 0.07 * S], [0, 0.07 * S]
        ], 14);
        const recupGeo = makeLatheProfile([[0, 0], [0.07 * S, 0], [0.07 * S, 1.05 * S], [0, 1.05 * S]], 10);
        for (const sx of [-1, 1]) {
            const bx = sx * 0.24 * S;
            const bMesh = markNamedPart(makeMesh(`artillery_barrel_${sx > 0 ? 'l' : 'r'}`, barrelGeo, matIron));
            bMesh.position.set(bx, 0.04 * S, 0.02 * S);
            bMesh.rotation.x = Math.PI * 0.5;
            const bBand = makeMesh(`artillery_barrel_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matBrass);
            bBand.position.set(bx, 0.04 * S, 1.24 * S);
            bBand.rotation.x = Math.PI * 0.5;
            const recup = makeMesh(`artillery_recuperator_${sx > 0 ? 'l' : 'r'}`, recupGeo, matBrass);
            recup.position.set(bx, -0.17 * S, 0.10 * S);
            recup.rotation.x = Math.PI * 0.5;
            recoilPivot.add(bMesh, bBand, recup);
        }
        barrelGeo.dispose();
        bandGeo.dispose();
        recupGeo.dispose();

        const clampBar = makeMesh('artillery_twin_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matBrass);
        clampBar.position.set(0, 0.04 * S, 1.24 * S);
        recoilPivot.add(clampBar);
    } else {
        const mortarGeo = makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.35 * S, 0.52 * S], [0.29 * S, 0.62 * S],
            [0.28 * S, 1.32 * S], [0.36 * S, 1.44 * S], [0.39 * S, 1.66 * S],
            [0.30 * S, 1.72 * S], [0, 1.72 * S]
        ], 16);
        const mortarMesh = markNamedPart(makeMesh('artillery_mortar_barrel', mortarGeo, matIron));
        mortarMesh.position.set(0, 0.04 * S, 0.02 * S);
        mortarMesh.rotation.x = Math.PI * 0.5;
        recoilPivot.add(mortarMesh);

        const hoopGeo = makeLatheProfile([
            [0, -0.08 * S], [0.34 * S, -0.08 * S], [0.36 * S, 0], [0.34 * S, 0.08 * S], [0, 0.08 * S]
        ], 16);
        for (const [hi, hz] of [0.84 * S, 1.46 * S].entries()) {
            const hoop = makeMesh(`artillery_mortar_hoop_${hi + 1}`, hoopGeo, matBrass);
            hoop.position.set(0, 0.04 * S, hz);
            hoop.rotation.x = Math.PI * 0.5;
            recoilPivot.add(hoop);
        }
        hoopGeo.dispose();

        const sideCylGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 1.02 * S], [0, 1.02 * S]], 10);
        for (const sx of [-1, 1]) {
            const sc = makeMesh(`artillery_mortar_recoil_${sx > 0 ? 'l' : 'r'}`, sideCylGeo, matBrass);
            sc.position.set(sx * 0.36 * S, -0.10 * S, 0.12 * S);
            sc.rotation.x = Math.PI * 0.5;
            recoilPivot.add(sc);
        }
        sideCylGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.bunkerD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYaw, [0, L.turretTopLocalY, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0.04 * S, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, casemate, barbette], { name: 'col_bunker_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretCupola, bustle], { name: 'col_turret_housing', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_artillery_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}