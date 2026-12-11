// Asset: rts_bank_vault | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Armored RTS resource treasury bunker with recessed gold-hoard vestibule, hinged circular vault door, rotating lock wheel & asymmetric loader/comms bay.
// Archetype: nature_structure | Rig: static_diorama + autonomous door_vault_pivot / vault_wheel_pivot

export const meta = {
    id: 'rts_bank_vault',
    name: 'RTS Bank Vault',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'resource_treasury', 'openable_vault_door', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'bank', 'vault', 'treasury', 'bunker', 'building', 'gold', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_gold', options: ['fortress_gold', 'imperial_steel', 'syndicate_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasSecurityAndLoader: { type: 'boolean', group: 'structure', default: true },
        vaultOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fortress Gold Vault', values: { colorway: 'fortress_gold', accentColor: '', footprintWidth: 4.6, hasSecurityAndLoader: true, vaultOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Safe', values: { colorway: 'imperial_steel', accentColor: '', footprintWidth: 4.0, hasSecurityAndLoader: false, vaultOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Treasury Bunker', values: { colorway: 'fortress_gold', accentColor: '#FFBE3B', footprintWidth: 5.2, hasSecurityAndLoader: true, vaultOpen: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Lockdown Vault', values: { colorway: 'syndicate_obsidian', accentColor: '#00E5FF', footprintWidth: 4.6, hasSecurityAndLoader: true, vaultOpen: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Bullion Hoard', values: { colorway: 'imperial_steel', accentColor: '#FF9E2C', footprintWidth: 4.9, hasSecurityAndLoader: false, vaultOpen: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_resource_refinery', 'rts_turret_bunker', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_gold', 'imperial_steel', 'syndicate_obsidian'], 'fortress_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasSecurityAndLoader = options.hasSecurityAndLoader !== undefined ? Boolean(options.hasSecurityAndLoader) : true;
    const vaultOpen = clamp(options.vaultOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSecurityAndLoader, vaultOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_gold: {
            concrete: '#7D8692', trim: '#3D4552', steel: '#B4C0CC', gold: '#E2B246',
            faction: '#2E67B8', hazard: '#E5A932', glow: '#FF9E2C', plinth: '#5C6470'
        },
        imperial_steel: {
            concrete: '#8A939E', trim: '#363E4A', steel: '#C2CDD8', gold: '#D6A648',
            faction: '#B8393F', hazard: '#E09A2E', glow: '#FFBE42', plinth: '#565E6A'
        },
        syndicate_obsidian: {
            concrete: '#5A6270', trim: '#2B313C', steel: '#9AA8B8', gold: '#DFB04A',
            faction: '#2D8A70', hazard: '#D99B2C', glow: '#00E5FF', plinth: '#3E4552'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const plinthUpperH = 0.16 * S;
    const plinthTopY = plinthH + plinthUpperH - 0.02 * S;
    const wallBaseY = plinthTopY - 0.02 * S;
    const wallW = footprintWidth * S;
    const wallH = 2.65 * S;
    const wallD = 3.55 * S;
    const roofBaseY = wallBaseY + wallH - 0.04 * S;
    const roofH = 0.36 * S;
    const cupolaBaseY = roofBaseY + roofH - 0.02 * S;
    const cupolaH = 0.56 * S;
    const vestW = 2.08 * S;
    const vestH = 2.02 * S;
    const vestD = 0.56 * S;
    const vestRecess = 0.38 * S;
    const vestCenterZ = wallD * 0.5 + 0.14 * S;
    const vestFrontZ = vestCenterZ + vestD * 0.5;
    const rDoor = 0.84 * S;
    const doorThick = 0.22 * S;
    const doorCenterY = wallBaseY + 1.04 * S;
    const doorPlaneZ = vestFrontZ + doorThick * 0.5 - 0.02 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.48) * S,
        plinthH,
        plinthD: 4.95 * S,
        plinthUpperW: (footprintWidth + 0.96) * S,
        plinthUpperH,
        plinthUpperD: 4.38 * S,
        plinthTopY,
        wallBaseY,
        wallW,
        wallH,
        wallD,
        wallTaper: Math.min(0.94, Math.max(0.90, roleProfile.wallTaper || 0.92)),
        roofBaseY,
        roofW: wallW + 0.32 * S,
        roofH,
        roofD: wallD + 0.32 * S,
        cupolaBaseY,
        cupolaW: wallW * 0.56,
        cupolaH,
        cupolaD: wallD * 0.56,
        cupolaTopY: cupolaBaseY + cupolaH,
        vestW,
        vestH,
        vestD,
        vestRecess,
        vestCenterZ,
        vestFrontZ,
        vestBackInnerZ: vestCenterZ - vestD * 0.5 + (vestD - vestRecess),
        rDoor,
        doorThick,
        doorCenterY,
        doorPlaneZ,
        rWheel: 0.44 * S,
        rBolt: 0.055 * S,
        rBollard: 0.095 * S,
        rDish: 0.38 * S,
        rBeacon: 0.095 * S,
        openAngleRad: vaultOpen * (Math.PI * 0.52)
    });

    const matPlinth = makeMat('mat_vault_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matConcrete = makeMat('mat_vault_concrete', 'primary_surface', {
        color: pal.concrete, roughness: 0.86, metalness: 0.04, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_vault_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matSteel = makeMat('mat_vault_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matGold = makeMat('mat_vault_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFaction = makeMat('mat_vault_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.48, metalness: 0.14
    });
    const matHazard = makeMat('mat_vault_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.52, metalness: 0.10
    });
    const matGlow = makeMat('mat_vault_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vault_plinth) matByName.mat_vault_plinth.color.set(p.plinth);
        if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.concrete);
        if (matByName.mat_vault_trim) matByName.mat_vault_trim.color.set(p.trim);
        if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
        if (matByName.mat_vault_gold) matByName.mat_vault_gold.color.set(p.gold);
        if (matByName.mat_vault_faction) matByName.mat_vault_faction.color.set(p.faction);
        if (matByName.mat_vault_hazard) matByName.mat_vault_hazard.color.set(p.hazard);
        if (matByName.mat_vault_glow) {
            matByName.mat_vault_glow.color.set(g);
            setDayEmissive(matByName.mat_vault_glow, g, 0.28);
            setNightEmissive(matByName.mat_vault_glow, g, 1.55);
        }
    });

    // 1. Stepped Armored Foundation Plinth & Perimeter Bollards
    const plinth = markNamedPart(makeMesh(
        'vault_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthUpper = markNamedPart(makeMesh(
        'vault_plinth_upper',
        makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.06 * S, 2, 2.45),
        matTrim
    ));
    plinthUpper.position.set(0, L.plinthH + L.plinthUpperH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthUpper);

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.18, 0], [L.rBollard * 1.18, 0.08 * S],
        [L.rBollard, 0.11 * S], [L.rBollard * 0.92, 0.44 * S],
        [L.rBollard * 0.72, 0.52 * S], [0, 0.54 * S]
    ], 12);
    const bollardBandGeo = makeLatheProfile([
        [0, 0.30 * S], [L.rBollard * 1.02, 0.30 * S], [L.rBollard * 1.02, 0.38 * S], [0, 0.38 * S]
    ], 12);
    const bxLim = L.plinthW * 0.5 - 0.24 * S;
    const bzLim = L.plinthD * 0.5 - 0.24 * S;
    for (const [bi, bx, bz] of [
        [1, bxLim, bzLim], [2, -bxLim, bzLim], [3, bxLim, -bzLim], [4, -bxLim, -bzLim]
    ]) {
        const bMesh = makeMesh(`vault_bollard_${bi}`, bollardGeo, matTrim);
        bMesh.position.set(bx, L.plinthH - 0.02 * S, bz);
        const bBand = makeMesh(`vault_bollard_band_${bi}`, bollardBandGeo, matHazard);
        bBand.position.set(bx, L.plinthH - 0.02 * S, bz);
        animGroup.add(bMesh, bBand);
    }
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    // 2. Main Tapered Armored Bunker Core, Dado Skirt & Corner Buttresses
    const bunkerWalls = markNamedPart(makeMesh(
        'vault_bunker_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.35, L.wallTaper),
        matConcrete
    ));
    bunkerWalls.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(bunkerWalls);

    const armorDado = markNamedPart(makeMesh(
        'vault_armor_dado',
        makeRoundedBox(L.wallW + 0.14 * S, 0.62 * S, L.wallD + 0.14 * S, 0.08 * S, 2, 2.45, 0.96),
        matTrim
    ));
    armorDado.position.set(0, L.wallBaseY + 0.32 * S, 0);
    animGroup.add(armorDado);

    const factionBand = makeMesh(
        'vault_faction_band',
        makeRoundedBox(L.wallW * 0.97 + 0.08 * S, 0.22 * S, L.wallD * 0.97 + 0.08 * S, 0.04 * S, 2, 2.5),
        matFaction
    );
    factionBand.position.set(0, L.wallBaseY + L.wallH * 0.78, 0);
    animGroup.add(factionBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.wallH + 0.08 * S, 0.46 * S, 0.06 * S, 2, 2.4, 0.86));
    const buttressCapGeo = makeRoundedBox(0.54 * S, 0.16 * S, 0.54 * S, 0.04 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.wallW * 0.485);
            const bz = sz * (L.wallD * 0.485);
            const butt = makeMesh(`vault_buttress_${tag}`, buttressGeo, matTrim);
            butt.position.set(bx, L.wallBaseY + L.wallH * 0.5 + 0.02 * S, bz);
            const bCap = makeMesh(`vault_buttress_cap_${tag}`, buttressCapGeo, matSteel);
            bCap.position.set(bx, L.roofBaseY + L.roofH + 0.06 * S, bz);
            animGroup.add(butt, bCap);
        }
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // 3. Overhanging Fortress Roof Slab, Parapet & Central Treasury Cupola
    const roofSlab = markNamedPart(makeMesh(
        'vault_roof_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.09 * S, 2, 2.4, 0.94)),
        matTrim
    ));
    roofSlab.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofSlab);

    const roofCrown = makeMesh(
        'vault_roof_gold_trim',
        makeRoundedBox(L.roofW - 0.18 * S, 0.10 * S, L.roofD - 0.18 * S, 0.03 * S, 2, 2.5),
        matGold
    );
    roofCrown.position.set(0, L.roofBaseY + L.roofH + 0.03 * S, 0);
    animGroup.add(roofCrown);

    const roofCupola = markNamedPart(makeMesh(
        'vault_roof_cupola',
        makeRoundedBox(L.cupolaW, L.cupolaH, L.cupolaD, 0.10 * S, 2, 2.4, 0.88),
        matConcrete
    ));
    roofCupola.position.set(0, L.cupolaBaseY + L.cupolaH * 0.5, 0);
    animGroup.add(roofCupola);

    const cupolaPlate = makeMesh(
        'vault_cupola_plate',
        makeRoundedBox(L.cupolaW * 0.86, 0.12 * S, L.cupolaD * 0.86, 0.04 * S, 2, 2.45),
        matSteel
    );
    cupolaPlate.position.set(0, L.cupolaTopY + 0.04 * S, 0);
    animGroup.add(cupolaPlate);

    // Rooftop RTS Treasury Emblem Decal (Top-Down Readability)
    const roofDecalMat = makeCanvasDecal('mat_vault_roof_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = `900 ${Math.round(w * 0.44)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('$', cx, cy + w * 0.02, w * 0.55);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });
    const roofDecalSize = Math.min(L.cupolaW, L.cupolaD) * 0.72;
    mountSurfaceDecal('vault_roof_emblem', cupolaPlate, roofDecalMat, [roofDecalSize, roofDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Front Recessed Vault Vestibule, Gold Bullion Hoard & Armored Lintel
    const vestibule = markNamedPart(makeMesh(
        'vault_vestibule',
        makeRecessedPanel(L.vestW, L.vestH, L.vestD, 0.18 * S, L.vestRecess, 0.03 * S),
        matTrim
    ));
    vestibule.position.set(0, L.doorCenterY, L.vestCenterZ);
    animGroup.add(vestibule);

    const thresholdStep = makeMesh(
        'vault_threshold_step',
        makeRoundedBox(L.vestW + 0.24 * S, 0.18 * S, 0.54 * S, 0.03 * S, 2, 2.5),
        matSteel
    );
    thresholdStep.position.set(0, L.plinthH + 0.07 * S, L.vestFrontZ + 0.14 * S);
    animGroup.add(thresholdStep);

    const lintelBeam = markNamedPart(makeMesh(
        'vault_front_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.vestW + 0.44 * S, 0.44 * S, 0.46 * S, 0.05 * S, 2, 2.45)),
        matTrim
    ));
    lintelBeam.position.set(0, L.doorCenterY + L.vestH * 0.5 + 0.20 * S, L.vestCenterZ + 0.12 * S);
    animGroup.add(lintelBeam);

    // Front 512px Treasury Lintel Crest Decal
    const lintelDecalMat = makeCanvasDecal('mat_vault_lintel_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.trim, primaryColor: pal.faction, accentColor: pal.gold
        });
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = `900 ${Math.round(h * 0.48)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VAULT 01', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('vault_lintel_plaque', lintelBeam, lintelDecalMat, [1.56 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Gold Bullion Hoard inside the Recessed Vestibule
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.5, 0.82));
    const hoardBaseY = L.wallBaseY + 0.16 * S;
    const hoardZ = L.vestBackInnerZ + 0.14 * S;
    for (const [gi, gx, gy, gz, ry] of [
        [1, -0.36 * S, hoardBaseY, hoardZ, 0.05],
        [2, 0.00 * S, hoardBaseY, hoardZ, -0.04],
        [3, 0.36 * S, hoardBaseY, hoardZ, 0.06],
        [4, -0.18 * S, hoardBaseY + 0.13 * S, hoardZ, -0.05],
        [5, 0.18 * S, hoardBaseY + 0.13 * S, hoardZ, 0.04],
        [6, 0.00 * S, hoardBaseY + 0.26 * S, hoardZ, 0.02]
    ]) {
        const ingot = makeMesh(`vault_gold_ingot_${gi}`, ingotGeo, matGold);
        ingot.position.set(gx, gy, gz);
        ingot.rotation.y = ry;
        animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const hoardLight = makeMesh('vault_alcove_lamp', makeRoundedBox(0.76 * S, 0.08 * S, 0.12 * S, 0.02 * S, 1, 2.6), matGlow, false);
    hoardLight.position.set(0, L.doorCenterY + L.vestH * 0.5 - 0.22 * S, L.vestBackInnerZ + 0.12 * S);
    animGroup.add(hoardLight);

    // 5. Articulated Circular Bank Vault Door (door_vault_pivot -> door_vault_offset -> vault_wheel_pivot)
    const doorVaultPivot = markNamedPart(mountPivotAtLocal(
        'door_vault_pivot',
        animGroup,
        [-L.rDoor, L.doorCenterY, L.doorPlaneZ],
        {
            role: 'vault_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-105, 0] },
            defaultOpenRatio: vaultOpen
        }
    ));
    const doorVaultOffset = makeOffsetGroup(doorVaultPivot, 'door_vault_offset', { rot: [0, -L.openAngleRad, 0] });

    const doorDiscGeo = makeLatheProfile([
        [0, -L.doorThick * 0.5],
        [L.rDoor * 0.96, -L.doorThick * 0.5],
        [L.rDoor, -L.doorThick * 0.36],
        [L.rDoor, L.doorThick * 0.34],
        [L.rDoor * 0.93, L.doorThick * 0.5],
        [L.rDoor * 0.72, L.doorThick * 0.5],
        [L.rDoor * 0.68, L.doorThick * 0.56],
        [0, L.doorThick * 0.56]
    ], 24);
    const vaultDoorDisc = markNamedPart(makeMesh('vault_door_disc', doorDiscGeo, matSteel));
    vaultDoorDisc.rotation.x = Math.PI * 0.5;
    vaultDoorDisc.position.set(L.rDoor, 0, 0);
    doorVaultOffset.add(vaultDoorDisc);

    const doorBezelGeo = makeLatheProfile([
        [0, 0], [L.rDoor * 0.86, 0], [L.rDoor * 0.86, 0.05 * S],
        [L.rDoor * 0.78, 0.07 * S], [0, 0.07 * S]
    ], 24);
    const vaultDoorBezel = makeMesh('vault_door_brass_ring', doorBezelGeo, matGold);
    vaultDoorBezel.rotation.x = Math.PI * 0.5;
    vaultDoorBezel.position.set(L.rDoor, 0, L.doorThick * 0.44);
    doorVaultOffset.add(vaultDoorBezel);

    // 8 Radial Locking Bolts around Door Rim
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.16 * S], [L.rBolt * 0.75, 0.19 * S], [0, 0.19 * S]
    ], 10);
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`vault_lock_bolt_${bi + 1}`, boltGeo, matGold);
        bolt.position.set(L.rDoor + Math.cos(ang) * (L.rDoor * 0.89), Math.sin(ang) * (L.rDoor * 0.89), 0);
        bolt.rotation.z = ang - Math.PI * 0.5;
        doorVaultOffset.add(bolt);
    }
    boltGeo.dispose();

    // Heavy Sculpted Door Hinge Knuckles
    const hingeGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.28 * S, 0.04 * S, 2, 2.45);
    for (const [hi, hy] of [[1, 0.42 * S], [2, -0.42 * S]]) {
        const knuckle = makeMesh(`vault_hinge_knuckle_${hi}`, hingeGeo, matTrim);
        knuckle.position.set(0.02 * S, hy, -0.02 * S);
        doorVaultOffset.add(knuckle);
    }
    hingeGeo.dispose();

    // Rotating Spoked Vault Locking Wheel
    const vaultWheelPivot = markNamedPart(mountPivotAtLocal(
        'vault_wheel_pivot',
        doorVaultOffset,
        [L.rDoor, 0, L.doorThick * 0.56 + 0.08 * S],
        {
            role: 'lock_wheel',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }
    ));
    const vaultWheelOffset = makeOffsetGroup(vaultWheelPivot, 'vault_wheel_offset', { rot: [0, 0, -vaultOpen * Math.PI * 1.5] });

    const wheelHubGeo = makeLatheProfile([
        [0, -0.10 * S], [0.16 * S, -0.10 * S], [0.18 * S, 0.04 * S],
        [0.16 * S, 0.10 * S], [0, 0.10 * S]
    ], 18);
    const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', wheelHubGeo, matGold));
    wheelHub.rotation.x = Math.PI * 0.5;
    vaultWheelOffset.add(wheelHub);

    const wheelRimPts = [];
    for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        wheelRimPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel, 0.03 * S]);
    }
    const wheelRim = makeMesh('vault_wheel_rim', makeTaperedTube(wheelRimPts, 0.048 * S, 24, 10, { closed: true }), matGold);
    vaultWheelOffset.add(wheelRim);

    for (let si = 0; si < 4; si++) {
        const a = (si / 4) * Math.PI * 2;
        makeStrutBetween(
            `vault_wheel_spoke_${si + 1}`,
            [0, 0, 0.02 * S],
            [Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel, 0.03 * S],
            0.032 * S,
            matSteel,
            { parent: vaultWheelOffset, embed: 0.02 * S }
        );
    }

    // Circular Combination Dial Decal on Wheel Hub
    const dialMat = makeCanvasDecal('mat_vault_combo_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#1E242E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = w * 0.05;
        ctx2d.stroke();
        for (let t = 0; t < 12; t++) {
            const ta = (t / 12) * Math.PI * 2;
            ctx2d.strokeStyle = t % 3 === 0 ? '#FFFFFF' : pal.gold;
            ctx2d.lineWidth = t % 3 === 0 ? w * 0.035 : w * 0.02;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ta) * r * 0.62, cy + Math.sin(ta) * r * 0.62);
            ctx2d.lineTo(cx + Math.cos(ta) * r * 0.86, cy + Math.sin(ta) * r * 0.86);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('vault_dial_face', wheelHub, dialMat, [0.27 * S, 0.27 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: vaultWheelOffset
    });

    // 6. Side Observation Slits, Back Exhaust Louver & Cooling Pipes (Back-3/4 Polish)
    const slitFrameGeo = makeRecessedPanel(0.24 * S, 0.56 * S, 1.38 * S, 0.08 * S, 0.14 * S, 0.02 * S, { upAxis: '+x' });
    const slitGlowGeo = makeRoundedBox(0.06 * S, 0.32 * S, 1.12 * S, 0.015 * S, 1, 2.6);
    const slitY = L.wallBaseY + L.wallH * 0.56;
    const taperAtSlit = 1 - (1 - L.wallTaper) * ((slitY - L.wallBaseY) / L.wallH);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const frame = makeMesh(`vault_side_slit_${tag}`, slitFrameGeo, matTrim);
        frame.position.set(sx * (L.wallW * 0.5 * taperAtSlit + 0.03 * S), slitY, 0);
        if (sx < 0) frame.rotation.y = Math.PI;
        const glow = makeMesh(`vault_side_glow_${tag}`, slitGlowGeo, matGlow, false);
        glow.position.set(sx * (L.wallW * 0.5 * taperAtSlit + 0.07 * S), slitY, 0);
        animGroup.add(frame, glow);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Rear Armored Exhaust Vent & Twin Pipes (-Z face)
    const rearVent = markNamedPart(makeMesh(
        'vault_rear_exhaust',
        makeRecessedPanel(1.72 * S, 1.18 * S, 0.30 * S, 0.12 * S, 0.18 * S, 0.025 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearVent.position.set(0, L.wallBaseY + 1.38 * S, -(L.wallD * 0.5 * 0.96 + 0.05 * S));
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(1.42 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const luv = makeMesh(`vault_rear_louver_${li + 1}`, louverGeo, matSteel);
        luv.position.set(0, L.wallBaseY + 1.02 * S + li * 0.24 * S, -(L.wallD * 0.5 * 0.96 + 0.11 * S));
        luv.rotation.x = 0.26;
        animGroup.add(luv);
    }
    louverGeo.dispose();

    for (const sx of [-1, 1]) {
        const px = sx * (L.wallW * 0.30);
        const pz = -(L.wallD * 0.5 * 0.96 + 0.16 * S);
        const pipePts = [
            [px, L.wallBaseY + 0.42 * S, pz + 0.16 * S],
            [px, L.wallBaseY + 0.42 * S, pz - 0.12 * S],
            [px, L.roofBaseY - 0.12 * S, pz - 0.12 * S],
            [px, L.roofBaseY - 0.12 * S, pz + 0.18 * S]
        ];
        const pipe = makeMesh(`vault_rear_pipe_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.075 * S, 16, 10), matGold);
        animGroup.add(pipe);
    }

    // 7. Hero Asymmetry: Rooftop Security Radar Mast & Side Gold-Loader Bay (structure knob)
    if (hasSecurityAndLoader) {
        // Left-Rear Security Radar Mast & Status Beacon
        const mastX = L.wallW * 0.32;
        const mastZ = -L.wallD * 0.24;
        const mastBaseY = L.roofBaseY + L.roofH;
        const mastPedestal = markNamedPart(makeMesh(
            'vault_radar_pedestal',
            makeRoundedBox(0.56 * S, 0.32 * S, 0.56 * S, 0.05 * S, 2, 2.45),
            matTrim
        ));
        mastPedestal.position.set(mastX, mastBaseY + 0.14 * S, mastZ);
        animGroup.add(mastPedestal);

        makeStrutBetween(
            'vault_radar_mast',
            [mastX, mastBaseY + 0.22 * S, mastZ],
            [mastX, mastBaseY + 1.32 * S, mastZ],
            [0.08 * S, 0.055 * S],
            matSteel,
            { parent: animGroup, embed: 0.04 * S }
        );

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.45, 0.03 * S], [L.rDish, 0.14 * S],
            [L.rDish * 0.96, 0.17 * S], [L.rDish * 0.38, 0.07 * S], [0, 0.05 * S]
        ], 18);
        const radarDish = markNamedPart(makeMesh('vault_radar_dish', dishGeo, matSteel));
        radarDish.position.set(mastX + 0.08 * S, mastBaseY + 0.94 * S, mastZ + 0.14 * S);
        radarDish.rotation.set(Math.PI * 0.38, 0.35, 0);
        animGroup.add(radarDish);

        const beaconGeo = makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.14 * S], [L.rBeacon * 0.65, 0.20 * S], [0, 0.21 * S]
        ], 12);
        const beacon = markNamedPart(makeMesh('vault_security_beacon', beaconGeo, matGlow, false));
        beacon.position.set(mastX, mastBaseY + 1.28 * S, mastZ);
        animGroup.add(beacon);

        // Right-Side Armored Gold-Transfer Chute & Bullion Pallet (clamped inside plinth)
        const sideX = -(L.wallW * 0.5 + 0.34 * S);
        const chute = markNamedPart(makeMesh(
            'vault_loader_chute',
            makeRoundedBox(0.56 * S, 0.72 * S, 1.08 * S, 0.06 * S, 2, 2.45),
            matTrim
        ));
        chute.position.set(sideX + 0.08 * S, L.wallBaseY + 0.92 * S, 0.28 * S);
        animGroup.add(chute);

        const pallet = markNamedPart(makeMesh(
            'vault_bullion_pallet',
            makeRoundedBox(0.54 * S, 0.14 * S, 0.96 * S, 0.03 * S, 2, 2.5),
            matHazard
        ));
        pallet.position.set(sideX, L.plinthH + 0.06 * S, 0.28 * S);
        animGroup.add(pallet);

        const crateBarGeo = makeRoundedBox(0.36 * S, 0.15 * S, 0.20 * S, 0.024 * S, 2, 2.5, 0.84);
        for (const [ci, cz, cy] of [
            [1, 0.04 * S, L.plinthH + 0.19 * S],
            [2, 0.28 * S, L.plinthH + 0.19 * S],
            [3, 0.52 * S, L.plinthH + 0.19 * S],
            [4, 0.16 * S, L.plinthH + 0.33 * S],
            [5, 0.40 * S, L.plinthH + 0.33 * S]
        ]) {
            const bar = makeMesh(`vault_pallet_gold_${ci}`, crateBarGeo, matGold);
            bar.position.set(sideX, cy, cz);
            animGroup.add(bar);
        }
        crateBarGeo.dispose();
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.16 * S, L.vestFrontZ + 0.34 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.cupolaTopY + 0.10 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.wallBaseY + 0.42 * S, L.vestBackInnerZ + 0.16 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider([plinth, plinthUpper, bunkerWalls, roofSlab, roofCupola], {
        name: 'col_vault_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([vaultDoorDisc], {
        name: 'col_vault_door', type: 'box', parentNode: doorVaultOffset, layer: 'mechanism'
    });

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