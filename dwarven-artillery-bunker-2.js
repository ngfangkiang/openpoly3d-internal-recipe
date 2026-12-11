// Asset: dwarven_artillery_bunker | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Fortified dwarven stone-and-bronze bunker with 360-degree rotary artillery turret,
// articulated elevation & recoil rig, recessed blast door, and optional side bastion.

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
    affordances: ['defense_turret', 'rotating_cannon', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['bunker', 'dwarven', 'artillery', 'turret', 'fortress', 'tower_defense', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhills_bronze', options: ['ironhills_bronze', 'runeforge_gold', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        barrelTier: { type: 'select', group: 'structure', default: 'twin_heavy', options: ['single_siege', 'twin_heavy', 'triple_bombard'] },
        hasSideBastion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironhills Twin Bunker',
            values: { colorway: 'ironhills_bronze', accentColor: '', bunkerWidth: 4.2, barrelTier: 'twin_heavy', hasSideBastion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Siege Pillbox',
            values: { colorway: 'ironhills_bronze', accentColor: '', bunkerWidth: 3.6, barrelTier: 'single_siege', hasSideBastion: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Runeforge Triple Citadel',
            values: { colorway: 'runeforge_gold', accentColor: '', bunkerWidth: 4.8, barrelTier: 'triple_bombard', hasSideBastion: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Forge-Lit Night Watch',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF9E2C', bunkerWidth: 4.5, barrelTier: 'twin_heavy', hasSideBastion: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Obsidian Heavy Howitzer',
            values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', bunkerWidth: 4.5, barrelTier: 'single_siege', hasSideBastion: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['dwarven_shield_wall', 'dwarven_steam_mortar', 'dwarven_rune_gate', 'dwarven_ammo_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhills_bronze', 'runeforge_gold', 'obsidian_crimson'], 'ironhills_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 3.6, 4.8, 4.2);
    const barrelTier = pick(options.barrelTier, ['single_siege', 'twin_heavy', 'triple_bombard'], 'twin_heavy');
    const hasSideBastion = options.hasSideBastion !== undefined ? Boolean(options.hasSideBastion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, barrelTier, hasSideBastion, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironhills_bronze: { stone: '#6E7580', stoneDark: '#4D535E', iron: '#3A414A', bronze: '#C89242', wood: '#704929', glow: '#FF9E2C' },
        runeforge_gold: { stone: '#7C7A72', stoneDark: '#57544D', iron: '#343A44', bronze: '#E0B24C', wood: '#6A4424', glow: '#FFBE42' },
        obsidian_crimson: { stone: '#4A4E59', stoneDark: '#333640', iron: '#2A2F38', bronze: '#B8443E', wood: '#5A3622', glow: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironhills_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bunkerW = bunkerWidth * S;
    const bunkerD = (bunkerWidth * 0.90) * S;
    const plinthH = 0.28 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const glacisH = 1.16 * S;
    const casemateBaseY = wallBaseY + glacisH - 0.04 * S;
    const casemateH = 0.84 * S;
    const turretDeckY = casemateBaseY + casemateH;
    const slewRingH = 0.14 * S;
    const yawPivotY = turretDeckY + slewRingH;

    const L = strictLayout({
        S,
        bunkerW, bunkerD,
        plinthW: bunkerW + 1.04 * S,
        plinthH,
        plinthD: bunkerD + 0.96 * S,
        wallBaseY,
        glacisH,
        glacisTaper: 0.88,
        casemateBaseY,
        casemateW: bunkerW * 0.84,
        casemateD: bunkerD * 0.84,
        casemateH,
        casemateTaper: 0.92,
        turretDeckY,
        slewRingH,
        rSlewOuter: 1.12 * S,
        rSlewInner: 0.96 * S,
        yawPivotY,
        rTurretBase: 1.02 * S,
        turretBodyH: 0.88 * S,
        trunnionLocalY: 0.56 * S,
        trunnionLocalZ: 0.30 * S,
        cupolaTopLocalY: 1.16 * S,
        barrelLen: (barrelTier === 'single_siege' ? 2.02 : barrelTier === 'twin_heavy' ? 1.92 : 1.82) * S,
        recoilStroke: 0.28 * S,
        hasSideBastion
    });

    const matStone = makeMat('mat_bunker_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matStoneDark = makeMat('mat_bunker_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle' });
    const matIron = makeMat('mat_bunker_iron', 'secondary_trim', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle' });
    const matBronze = makeMat('mat_bunker_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal' });
    const matWood = makeMat('mat_bunker_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matBoreDark = makeMat('mat_bunker_bore', 'secondary_trim', { color: '#1B1E24', roughness: 0.84, metalness: 0.14 });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhills_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_stone) matByName.mat_bunker_stone.color.set(p.stone);
        if (matByName.mat_bunker_stone_dark) matByName.mat_bunker_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_bunker_bronze) matByName.mat_bunker_bronze.color.set(p.bronze);
        if (matByName.mat_bunker_wood) matByName.mat_bunker_wood.color.set(p.wood);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.24);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.48);
        }
    });

    const baseGroup = makeGroup('bunker_base_static');
    animGroup.add(baseGroup);

    // 1. Stepped Plinth & Fortified Stone Bunker Body
    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4, 0.96), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const lowerGlacis = markNamedPart(makeMesh('bunker_lower_glacis', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.glacisH, L.bunkerD, 0.08 * S, 2, 2.4, L.glacisTaper)), matStone));
    lowerGlacis.position.set(0, L.wallBaseY + L.glacisH * 0.5, 0);
    baseGroup.add(lowerGlacis);

    const beltTrim = makeMesh('bunker_belt_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.91, 0.14 * S, L.bunkerD * 0.91, 0.03 * S, 2, 2.5)), matIron);
    beltTrim.position.set(0, L.casemateBaseY + 0.04 * S, 0);
    baseGroup.add(beltTrim);

    const upperCasemate = markNamedPart(makeMesh('bunker_upper_casemate', bakeConvexEdgeHighlight(makeRoundedBox(L.casemateW, L.casemateH, L.casemateD, 0.07 * S, 2, 2.45, L.casemateTaper)), matStone));
    upperCasemate.position.set(0, L.casemateBaseY + L.casemateH * 0.5, 0);
    baseGroup.add(upperCasemate);

    const corniceSlab = makeMesh('bunker_cornice_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.casemateW * 0.98, 0.16 * S, L.casemateD * 0.98, 0.04 * S, 2, 2.5)), matStoneDark);
    corniceSlab.position.set(0, L.turretDeckY - 0.06 * S, 0);
    baseGroup.add(corniceSlab);

    // 4 Corner Buttresses with Bronze Armor Caps
    const buttressH = L.glacisH + L.casemateH * 0.62;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, buttressH, 0.56 * S, 0.06 * S, 2, 2.4, 0.78));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.12 * S, 0.50 * S, 0.03 * S, 1, 2.5));
    const rivetGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.025 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.bunkerW * 0.44);
            const bz = sz * (L.bunkerD * 0.44);
            const bt = makeMesh(`bunker_buttress_${tag}`, buttressGeo, matStoneDark);
            bt.position.set(bx, L.wallBaseY + buttressH * 0.5, bz);
            const bc = makeMesh(`bunker_buttress_cap_${tag}`, capGeo, matBronze);
            bc.position.set(bx, L.wallBaseY + buttressH + 0.04 * S, bz);
            const rv = makeMesh(`bunker_buttress_rivet_${tag}`, rivetGeo, matBronze);
            rv.position.set(bx + sx * 0.22 * S, L.wallBaseY + buttressH * 0.62, bz + sz * 0.22 * S);
            baseGroup.add(bt, bc, rv);
        }
    }
    buttressGeo.dispose();
    capGeo.dispose();

    // Front Recessed Armored Blast Door (+Z) — strictly proud of tapered lower glacis
    const doorW = 1.18 * S;
    const doorH = 1.24 * S;
    const doorD = 0.28 * S;
    const doorRecess = 0.16 * S;
    const zWallAtDoorBot = L.bunkerD * 0.5;
    const doorCenterZ = zWallAtDoorBot + doorD * 0.5 - (doorD - doorRecess) + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('bunker_blast_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.14 * S, doorRecess, 0.025 * S), matStoneDark));
    doorFrame.position.set(0, L.wallBaseY + doorH * 0.5, doorCenterZ);
    baseGroup.add(doorFrame);

    const doorSlab = makeMesh('bunker_blast_door_slab', bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.28 * S, doorH - 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5)), matIron);
    doorSlab.position.set(0, L.wallBaseY + doorH * 0.5, doorCenterZ + doorD * 0.5 - doorRecess + 0.05 * S);
    baseGroup.add(doorSlab);

    for (const dy of [-0.26 * S, 0.26 * S]) {
        const bar = makeMesh(`bunker_door_bar_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(doorW - 0.30 * S, 0.09 * S, 0.05 * S, 0.015 * S, 1, 2.5), matBronze);
        bar.position.set(0, L.wallBaseY + doorH * 0.5 + dy, doorSlab.position.z + 0.05 * S);
        baseGroup.add(bar);
    }

    const doorLintel = makeMesh('bunker_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.26 * S, 0.26 * S, 0.34 * S, 0.04 * S, 2, 2.5)), matStoneDark);
    doorLintel.position.set(0, L.wallBaseY + doorH + 0.11 * S, doorCenterZ + 0.02 * S);
    baseGroup.add(doorLintel);

    // 512px Dwarven Clan Crest Decal on Front Blast Door
    const clanCrestMat = makeCanvasDecal('mat_dwarven_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B313B', primaryColor: '#E5B44D', accentColor: '#C9483B' });
        ctx2d.strokeStyle = '#F2C96B';
        ctx2d.lineWidth = Math.round(w * 0.028);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.26);
        ctx2d.lineTo(w * 0.72, h * 0.26);
        ctx2d.lineTo(w * 0.62, h * 0.52);
        ctx2d.lineTo(w * 0.50, h * 0.74);
        ctx2d.lineTo(w * 0.38, h * 0.52);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF0C4';
        ctx2d.font = `bold ${Math.round(h * 0.09)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KHAZ-04', w * 0.5, h * 0.88, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('bunker_door_crest', doorSlab, clanCrestMat, [0.44 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: baseGroup });

    // Glowing Armored Viewing Slits on Upper Casemate (Front, Left, Right, Rear)
    const slitFrameGeo = makeRecessedPanel(0.76 * S, 0.30 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.016 * S);
    const slitGlowGeo = makeRoundedBox(0.56 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const slitY = L.casemateBaseY + L.casemateH * 0.54;
    const casemateTaperAtSlit = 1 - (1 - L.casemateTaper) * 0.54;
    const slitConfigs = [
        ['f', 0, L.casemateD * 0.5 * casemateTaperAtSlit + 0.05 * S, 0],
        ['b', 0, -(L.casemateD * 0.5 * casemateTaperAtSlit + 0.05 * S), Math.PI],
        ['l', L.casemateW * 0.5 * casemateTaperAtSlit + 0.05 * S, 0, Math.PI * 0.5],
        ['r', -(L.casemateW * 0.5 * casemateTaperAtSlit + 0.05 * S), 0, -Math.PI * 0.5]
    ];
    for (const [stag, sx, sz, ry] of slitConfigs) {
        const sf = makeMesh(`bunker_slit_frame_${stag}`, slitFrameGeo, matIron);
        sf.position.set(sx, slitY, sz);
        sf.rotation.y = ry;
        const sg = makeMesh(`bunker_slit_glow_${stag}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.018 * S, slitY, sz + Math.cos(ry) * 0.018 * S);
        sg.rotation.y = ry;
        baseGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Rear Armored Exhaust Grille & Steam Pipes (Back-3/4 Polish)
    const rearGrilleZ = -(L.bunkerD * 0.5 + 0.04 * S);
    const rearGrille = markNamedPart(makeMesh('bunker_rear_vent_grille', makeRecessedPanel(1.16 * S, 0.72 * S, 0.20 * S, 0.10 * S, 0.11 * S, 0.02 * S), matIron));
    rearGrille.position.set(0, L.wallBaseY + 0.58 * S, rearGrilleZ);
    rearGrille.rotation.y = Math.PI;
    baseGroup.add(rearGrille);

    for (const li of [-1, 0, 1]) {
        const slat = makeMesh(`bunker_rear_louver_${li + 2}`, makeRoundedBox(0.92 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBronze);
        slat.position.set(0, L.wallBaseY + 0.58 * S + li * 0.16 * S, rearGrilleZ - 0.05 * S);
        slat.rotation.x = 0.35;
        baseGroup.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * 0.82 * S, L.wallBaseY + 0.24 * S, -(L.bunkerD * 0.42)],
            [sgn * 0.86 * S, L.wallBaseY + 0.52 * S, -(L.bunkerD * 0.52)],
            [sgn * 0.78 * S, L.wallBaseY + 0.96 * S, -(L.bunkerD * 0.48)],
            [sgn * 0.68 * S, L.casemateBaseY + 0.18 * S, -(L.casemateD * 0.38)]
        ];
        const pipeMesh = makeMesh(`bunker_rear_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.065 * S, lodSeg(14, 8), lodSeg(8, 6)), matBronze);
        baseGroup.add(pipeMesh);
    }

    // Hero Asymmetric Side Bastion (Strictly below yawPivotY - 0.10 * S and clamped inside plinth!)
    if (L.hasSideBastion) {
        const forgeX = Math.min(L.bunkerW * 0.5 + 0.16 * S, L.plinthW * 0.5 - 0.34 * S);
        const forgeZ = -0.42 * S;
        const forgeBoxH = 0.84 * S;
        const forgeBox = markNamedPart(makeMesh('bunker_side_furnace', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, forgeBoxH, 0.92 * S, 0.05 * S, 2, 2.4)), matIron));
        forgeBox.position.set(forgeX, L.wallBaseY + forgeBoxH * 0.5, forgeZ);
        baseGroup.add(forgeBox);

        const stackH = Math.min(0.82 * S, (L.yawPivotY - 0.16 * S) - (L.wallBaseY + forgeBoxH));
        const rStackBot = 0.15 * S;
        const rStackTop = 0.12 * S;
        const stackGeo = makeLatheProfile([
            [0, 0], [rStackBot, 0], [rStackBot, stackH * 0.18], [rStackTop, stackH * 0.76],
            [rStackBot * 1.16, stackH * 0.84], [rStackBot * 1.16, stackH], [0, stackH]
        ], lodSeg(12, 8));
        const stackMesh = markNamedPart(makeMesh('bunker_exhaust_stack', stackGeo, matBronze));
        stackMesh.position.set(forgeX + 0.04 * S, L.wallBaseY + forgeBoxH - 0.04 * S, forgeZ - 0.14 * S);
        baseGroup.add(stackMesh);

        // Artillery Shell Ammo Crib on Front-Left Plinth Apron (Clamped inside plinth)
        const cribX = Math.min(L.bunkerW * 0.5 + 0.14 * S, L.plinthW * 0.5 - 0.34 * S);
        const cribZ = Math.min(L.bunkerD * 0.24, L.plinthD * 0.5 - 0.42 * S);
        const cribMesh = markNamedPart(makeMesh('bunker_ammo_crib', makeRecessedPanel(0.54 * S, 0.34 * S, 0.74 * S, 0.07 * S, 0.18 * S, 0.02 * S, { upAxis: '+y' }), matWood));
        cribMesh.position.set(cribX, L.plinthH + 0.15 * S, cribZ);
        baseGroup.add(cribMesh);

        const rShell = 0.075 * S;
        const shellH = 0.44 * S;
        const shellGeo = makeLatheProfile([
            [0, 0], [rShell, 0], [rShell, shellH * 0.62], [rShell * 0.72, shellH * 0.86], [rShell * 0.26, shellH * 0.97], [0, shellH]
        ], lodSeg(10, 6));
        for (let si = 0; si < 3; si++) {
            const shell = makeMesh(`bunker_artillery_shell_${si + 1}`, shellGeo, si === 1 ? matBronze : matIron);
            shell.position.set(cribX + (si % 2 === 0 ? -0.08 : 0.09) * S, L.plinthH + 0.14 * S, cribZ + (si - 1) * 0.19 * S);
            baseGroup.add(shell);
        }
        shellGeo.dispose();

        // Asymmetric Signal Brazier Pedestal on Right Flank (-X), strictly below turret sweep
        const brazierX = -Math.min(L.bunkerW * 0.5 + 0.15 * S, L.plinthW * 0.5 - 0.32 * S);
        const brazierZ = 0.36 * S;
        const pedMesh = makeMesh('bunker_brazier_pedestal', makeRoundedBox(0.46 * S, 0.78 * S, 0.46 * S, 0.05 * S, 2, 2.4, 0.86), matStoneDark);
        pedMesh.position.set(brazierX, L.wallBaseY + 0.39 * S, brazierZ);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.24 * S, 0.14 * S], [0.22 * S, 0.22 * S], [0, 0.22 * S]
        ], lodSeg(10, 6));
        const bowlMesh = makeMesh('bunker_brazier_bowl', bowlGeo, matBronze);
        bowlMesh.position.set(brazierX, L.wallBaseY + 0.76 * S, brazierZ);
        const emberCore = makeMesh('bunker_brazier_ember', makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.05 * S, 2, 2.2), matGlow, false);
        emberCore.position.set(brazierX, L.wallBaseY + 0.99 * S, brazierZ);
        baseGroup.add(pedMesh, bowlMesh, emberCore);
    }

    // 2. Static Bronze Slew Gear Ring
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlewOuter, L.rSlewInner, 0.46), L.slewRingH, 0.018 * S, { axis: 'y' }));
    const slewGear = markNamedPart(makeMesh('bunker_slew_gear', slewGearGeo, matBronze));
    slewGear.position.set(0, L.turretDeckY + L.slewRingH * 0.5 - 0.01 * S, 0);
    baseGroup.add(slewGear);

    // 3. Rotary Turret Hierarchy: turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const rTurret = L.rTurretBase;
    const turretDrumGeo = makeLatheProfile([
        [0, 0], [rTurret, 0], [rTurret * 1.02, 0.18 * S], [rTurret * 0.94, 0.54 * S],
        [rTurret * 0.78, L.turretBodyH], [0, L.turretBodyH]
    ], lodSeg(14, 10));
    const turretDrum = markNamedPart(makeMesh('turret_armored_dome', turretDrumGeo, matIron));
    turretDrum.position.set(0, -0.02 * S, 0);
    turretYawPivot.add(turretDrum);

    // Chunky Side Cheek Armor Plates & Bronze Trunnion Cheeks
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.68 * S, 1.38 * S, 0.05 * S, 2, 2.4, 0.88));
    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.48 * S, 0.04 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_armor_${tag}`, cheekGeo, matStoneDark);
        cheek.position.set(sgn * (rTurret * 0.84), 0.36 * S, 0.04 * S);
        const trunnion = makeMesh(`turret_trunnion_${tag}`, trunnionGeo, matBronze);
        trunnion.position.set(sgn * 0.56 * S, L.trunnionLocalY - 0.06 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek, trunnion);

        for (const rz of [-0.42 * S, 0.42 * S]) {
            const rv = makeMesh(`turret_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
            rv.position.set(sgn * (rTurret * 0.96), 0.38 * S, rz);
            turretYawPivot.add(rv);
        }
    }
    cheekGeo.dispose();
    trunnionGeo.dispose();
    rivetGeo.dispose();

    // Rear Counterweight Bustle, Twin Steam Accumulator Tanks & Pressure Gauge Dial
    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.28 * S, 0.64 * S, 0.68 * S, 0.06 * S, 2, 2.4, 0.92)), matIron));
    bustleMesh.position.set(0, 0.42 * S, -0.84 * S);
    turretYawPivot.add(bustleMesh);

    const rTank = 0.16 * S;
    const tankH = 0.54 * S;
    const tankGeo = makeLatheProfile([
        [0, 0], [rTank * 0.78, 0.03 * S], [rTank, 0.10 * S], [rTank, tankH - 0.10 * S], [rTank * 0.78, tankH - 0.03 * S], [0, tankH]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`turret_steam_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matBronze);
        tank.position.set(sgn * 0.38 * S, 0.18 * S, -1.18 * S);
        turretYawPivot.add(tank);
    }
    tankGeo.dispose();

    const rGauge = 0.14 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.07 * S], [rGauge * 0.88, 0.09 * S], [0, 0.09 * S]], lodSeg(12, 8));
    const gaugeMesh = makeMesh('turret_pressure_gauge', gaugeGeo, matBronze);
    gaugeMesh.rotation.x = -Math.PI * 0.5;
    gaugeMesh.position.set(0, 0.48 * S, -1.16 * S);
    turretYawPivot.add(gaugeMesh);

    const gaugeDialMat = makeCanvasDecal('mat_dwarven_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EDD6';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3A2E20';
        ctx2d.lineWidth = Math.round(w * 0.03);
        ctx2d.stroke();
        for (let k = 0; k <= 8; k++) {
            const ang = Math.PI * 0.75 + (k / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.40, h * 0.5 + Math.sin(ang) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B3B';
        ctx2d.lineWidth = Math.round(w * 0.045);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.34);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });
    mountSurfaceDecal('turret_gauge_dial', gaugeMesh, gaugeDialMat, [rGauge * 1.62, rGauge * 1.62], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot });

    // Top Commander Cupola Hatch & Beacon (Top-Down Polish)
    const rCupola = 0.42 * S;
    const cupolaGeo = makeLatheProfile([
        [0, 0], [rCupola, 0], [rCupola * 0.96, 0.22 * S], [rCupola * 0.84, 0.30 * S], [0, 0.30 * S]
    ], lodSeg(12, 8));
    const cupolaMesh = markNamedPart(makeMesh('turret_commander_cupola', cupolaGeo, matBronze));
    cupolaMesh.position.set(0, L.turretBodyH - 0.04 * S, -0.18 * S);
    turretYawPivot.add(cupolaMesh);

    const cupolaBeacon = makeMesh('turret_cupola_beacon', makeRoundedBox(0.24 * S, 0.10 * S, 0.14 * S, 0.025 * S, 1, 2.5), matGlow, false);
    cupolaBeacon.position.set(0, L.turretBodyH + 0.10 * S, -0.18 * S + rCupola * 0.86);
    turretYawPivot.add(cupolaBeacon);

    // 4. Articulated Barrel Elevation & Recoil Rig
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    });
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', [-0.14, 0, 0]);

    const mantletMesh = markNamedPart(makeMesh('cannon_armored_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.62 * S, 0.56 * S, 0.07 * S, 2, 2.35)), matIron));
    mantletMesh.position.set(0, 0, 0.14 * S);
    barrelPitchOffset.add(mantletMesh);

    const cradleMesh = makeMesh('cannon_recoil_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.22 * S, 0.92 * S, 0.04 * S, 2, 2.4)), matBronze);
    cradleMesh.position.set(0, -0.24 * S, 0.44 * S);
    barrelPitchOffset.add(cradleMesh);

    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    // Parametric Multi-Barrel Builder (single_siege | twin_heavy | triple_bombard)
    const barrelSpecs = barrelTier === 'single_siege'
        ? { rBarrel: 0.23 * S, offsets: [[0, 0.02 * S]] }
        : barrelTier === 'twin_heavy'
            ? { rBarrel: 0.155 * S, offsets: [[-0.22 * S, 0.02 * S], [0.22 * S, 0.02 * S]] }
            : {
                rBarrel: 0.13 * S,
                offsets: [0, 1, 2].map((b) => {
                    const ang = Math.PI * 0.5 + (b * Math.PI * 2) / 3;
                    return [Math.cos(ang) * 0.19 * S, Math.sin(ang) * 0.19 * S + 0.02 * S];
                })
            };

    const rB = barrelSpecs.rBarrel;
    const bLen = L.barrelLen;
    const barrelProfileGeo = makeLatheProfile([
        [0, 0], [rB * 1.24, 0], [rB * 1.24, bLen * 0.28], [rB * 1.06, bLen * 0.34],
        [rB * 0.96, bLen * 0.78], [rB * 1.22, bLen * 0.84], [rB * 1.28, bLen * 0.96],
        [rB * 1.18, bLen], [0, bLen]
    ], lodSeg(14, 10));
    const muzzleRingGeo = makeLatheProfile([
        [0, 0], [rB * 1.34, 0], [rB * 1.34, 0.12 * S], [rB * 1.16, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(14, 10));
    const borePlugGeo = makeLatheProfile([[0, 0], [rB * 0.68, 0], [rB * 0.68, 0.04 * S], [0, 0.04 * S]], lodSeg(12, 8));

    for (const [bi, [bx, by]] of barrelSpecs.offsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`cannon_barrel_${bi + 1}`, barrelProfileGeo, matIron));
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(bx, by, 0.06 * S);

        const mRing = makeMesh(`cannon_muzzle_ring_${bi + 1}`, muzzleRingGeo, matBronze);
        mRing.rotation.x = Math.PI * 0.5;
        mRing.position.set(bx, by, bLen - 0.12 * S);

        const bore = makeMesh(`cannon_bore_${bi + 1}`, borePlugGeo, matBoreDark, false);
        bore.rotation.x = Math.PI * 0.5;
        bore.position.set(bx, by, bLen + 0.045 * S);

        recoilPivot.add(bMesh, mRing, bore);
    }
    barrelProfileGeo.dispose();
    muzzleRingGeo.dispose();
    borePlugGeo.dispose();

    // Barrel Clamp Collar & Twin Bronze Recuperator Cylinders
    if (barrelTier !== 'single_siege') {
        const clampW = barrelTier === 'twin_heavy' ? 0.78 * S : 0.68 * S;
        const clampH = barrelTier === 'twin_heavy' ? 0.36 * S : 0.66 * S;
        const clampCollar = makeMesh('cannon_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.22 * S, 0.05 * S, 2, 2.3)), matBronze);
        clampCollar.position.set(0, 0.02 * S, bLen * 0.56);
        recoilPivot.add(clampCollar);
    }

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `cannon_recuperator_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.28 * S, -0.18 * S, 0.10 * S],
            [sgn * 0.28 * S, -0.18 * S, bLen * 0.52],
            0.058 * S, matBronze, { parent: recoilPivot, embed: 0.02 * S }
        );
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bunkerD * 0.5 + 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.cupolaTopLocalY, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0.02 * S, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, L.wallBaseY + 0.58 * S, -(L.bunkerD * 0.5 + 0.16 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_bunker_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretDrum, bustleMesh, cupolaMesh], { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_cannon_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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