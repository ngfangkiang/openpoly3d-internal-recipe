// Asset: colony_banking_vault | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified vinyl-chibi sci-fi colony reserve vault with articulated circular blast door, recessed vestibule, tiered bunker cupola, and asymmetric comms rig.

export const meta = {
    id: 'colony_banking_vault',
    name: 'Colony Banking Vault',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_vault_door', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'colony', 'bank', 'vault', 'scifi', 'rts_base', 'bunker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_gold', options: ['titanium_gold', 'lunar_cobalt', 'frontier_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.35 },
        vaultTier: { type: 'select', group: 'structure', default: 'fortified', options: ['standard', 'fortified', 'citadel'] },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Reserve Vault', values: { colorway: 'titanium_gold', accentColor: '', footprintWidth: 4.8, vaultTier: 'fortified', hasCommsArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mini Safe', values: { colorway: 'frontier_olive', accentColor: '', footprintWidth: 4.2, vaultTier: 'standard', hasCommsArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lunar Citadel Treasury', values: { colorway: 'lunar_cobalt', accentColor: '#00E5FF', footprintWidth: 5.6, vaultTier: 'citadel', hasCommsArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Lockdown Mode', values: { colorway: 'titanium_gold', accentColor: '#FF9E2C', footprintWidth: 4.8, vaultTier: 'fortified', hasCommsArray: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Frontier Citadel', values: { colorway: 'frontier_olive', accentColor: '#00E5FF', footprintWidth: 5.2, vaultTier: 'citadel', hasCommsArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['colony_power_reactor', 'colony_cargo_rover', 'colony_defense_turret', 'colony_credit_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_gold', 'lunar_cobalt', 'frontier_olive'], 'titanium_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.8);
    const vaultTier = pick(options.vaultTier, ['standard', 'fortified', 'citadel'], 'fortified');
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, vaultTier, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_gold: { armor: '#D6DCE5', trim: '#3D4654', plinth: '#727A86', steel: '#B4C0CE', brass: '#D9A54A', glow: '#00E5FF', status: '#FF9E2C' },
        lunar_cobalt: { armor: '#C9D7E8', trim: '#293D5A', plinth: '#667180', steel: '#BAC7D6', brass: '#E2B659', glow: '#00E5FF', status: '#38BDF8' },
        frontier_olive: { armor: '#BFC4B6', trim: '#3B453A', plinth: '#767268', steel: '#AEB7B0', brass: '#D49B42', glow: '#FF9E2C', status: '#56D364' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isFortified = vaultTier === 'fortified' || vaultTier === 'citadel';
    const isCitadel = vaultTier === 'citadel';

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.4) * S,
        plinthH: 0.28 * S,
        plinthD: 5.5 * S,
        deckH: 0.12 * S,
        wallW: footprintWidth * S,
        wallH: 2.75 * S,
        wallD: 3.65 * S,
        wallTaper: 0.92,
        skirtH: 0.62 * S,
        vestW: 2.15 * S,
        vestH: 2.18 * S,
        vestD: 0.56 * S,
        rDoor: 0.82 * S,
        doorThick: 0.22 * S,
        rWheel: 0.34 * S,
        roofCapH: 0.42 * S,
        upperW: (footprintWidth - 1.35) * S,
        upperH: 1.25 * S,
        upperD: 2.45 * S,
        rTank: 0.30 * S,
        rBollard: 0.11 * S,
        rDish: 0.44 * S
    });

    const matArmor = makeMat('mat_vault_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.14, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_vault_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68
    });
    const matPlinth = makeMat('mat_vault_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matSteel = makeMat('mat_vault_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matGlow = makeMat('mat_vault_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matStatus = makeMat('mat_vault_status', 'emissive_core', {
        color: pal.status, roughness: 0.18, metalness: 0.05,
        emissive: pal.status, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: pal.status, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.status, nightEmissiveIntensity: 1.25
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.6, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vault_armor) matByName.mat_vault_armor.color.set(p.armor);
        if (matByName.mat_vault_trim) matByName.mat_vault_trim.color.set(p.trim);
        if (matByName.mat_vault_plinth) matByName.mat_vault_plinth.color.set(p.plinth);
        if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_glow) {
            matByName.mat_vault_glow.color.set(g);
            setDayEmissive(matByName.mat_vault_glow, g, 0.28);
            setNightEmissive(matByName.mat_vault_glow, g, 1.55);
        }
        if (matByName.mat_vault_status) {
            matByName.mat_vault_status.color.set(p.status);
            setDayEmissive(matByName.mat_vault_status, p.status, 0.22);
            setNightEmissive(matByName.mat_vault_status, p.status, 1.25);
        }
    });

    // 1. Stepped Plinth & Security Apron
    const plinthBase = markNamedPart(makeMesh('vault_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matPlinth));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckW = L.plinthW - 0.36 * S;
    const deckD = L.plinthD - 0.36 * S;
    const deckTopY = L.plinthH + L.deckH;
    const plinthDeck = markNamedPart(makeMesh('vault_plinth_deck', makeRoundedBox(deckW, L.deckH, deckD, 0.05 * S, 2, 2.5), matTrim));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDeck);

    const rampPts = [[-0.45 * S, 0], [0.45 * S, 0], [0.45 * S, L.deckH + 0.01 * S], [-0.45 * S, 0.03 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, 1.85 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const entryRamp = markNamedPart(makeMesh('vault_entry_ramp', rampGeo, matSteel));
    entryRamp.position.set(0, L.plinthH - 0.01 * S, L.wallD * 0.5 + 0.52 * S);
    entryRamp.rotation.y = Math.PI;
    animGroup.add(entryRamp);

    // Clamped Corner Security Bollards
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.18, 0], [L.rBollard * 1.18, 0.08 * S],
        [L.rBollard, 0.12 * S], [L.rBollard * 0.88, 0.52 * S], [L.rBollard * 0.65, 0.60 * S], [0, 0.60 * S]
    ], 12);
    const bollardRingGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 0.94, 0], [L.rBollard * 0.94, 0.06 * S], [0, 0.06 * S]
    ], 12);
    const bolX = Math.min(L.wallW * 0.44, deckW * 0.5 - 0.26 * S);
    const bolZFront = Math.min(L.wallD * 0.5 + 0.68 * S, deckD * 0.5 - 0.24 * S);
    const bolZBack = -Math.min(L.wallD * 0.5 + 0.56 * S, deckD * 0.5 - 0.24 * S);
    for (const [bi, bx, bz] of [
        ['fl', bolX, bolZFront], ['fr', -bolX, bolZFront],
        ['bl', bolX, bolZBack], ['br', -bolX, bolZBack]
    ]) {
        const bol = makeMesh(`vault_bollard_${bi}`, bollardGeo, matTrim);
        bol.position.set(bx, deckTopY - 0.02 * S, bz);
        const cap = makeMesh(`vault_bollard_glow_${bi}`, bollardRingGeo, matStatus, false);
        cap.position.set(bx, deckTopY + 0.42 * S, bz);
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    bollardRingGeo.dispose();

    // 2. Primary Tapered Vault Hull & Armored Buttresses
    const wallBaseY = deckTopY - 0.02 * S;
    const mainHull = markNamedPart(makeMesh('vault_main_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.4, L.wallTaper), matArmor));
    mainHull.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainHull);

    const blastSkirt = markNamedPart(makeMesh('vault_blast_skirt', makeRoundedBox(L.wallW + 0.18 * S, L.skirtH, L.wallD + 0.18 * S, 0.08 * S, 2, 2.5, 0.96), matTrim));
    blastSkirt.position.set(0, wallBaseY + L.skirtH * 0.5, 0);
    animGroup.add(blastSkirt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.wallH + 0.08 * S, 0.56 * S, 0.06 * S, 2, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`vault_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(sx * (L.wallW * 0.46), wallBaseY + (L.wallH + 0.08 * S) * 0.5, sz * (L.wallD * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const wallTopY = wallBaseY + L.wallH;
    const topW = L.wallW * L.wallTaper;
    const topD = L.wallD * L.wallTaper;
    const cornice = markNamedPart(makeMesh('vault_cornice', bakeConvexEdgeHighlight(makeRoundedBox(topW + 0.24 * S, 0.22 * S, topD + 0.24 * S, 0.06 * S, 2, 2.5)), matSteel));
    cornice.position.set(0, wallTopY + 0.08 * S, 0);
    animGroup.add(cornice);

    // 3. Recessed Front Vault Vestibule & Articulated Circular Blast Door
    const vestBotY = wallBaseY + 0.06 * S;
    const zWallAtVestBot = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((vestBotY - wallBaseY) / L.wallH));
    const recessDepth = 0.34 * S;
    const vestCenterZ = zWallAtVestBot + recessDepth - L.vestD * 0.5 + 0.14 * S;
    const vestY = vestBotY + L.vestH * 0.5;

    const vestibule = markNamedPart(makeMesh('vault_vestibule', makeRecessedPanel(L.vestW, L.vestH, L.vestD, 0.18 * S, recessDepth, 0.03 * S), matTrim));
    vestibule.position.set(0, vestY, vestCenterZ);
    animGroup.add(vestibule);

    const innerBulkheadZ = vestCenterZ + L.vestD * 0.5 - recessDepth + 0.03 * S;
    const innerGlowBar = makeMesh('vault_vestibule_strip', makeRoundedBox(1.36 * S, 0.12 * S, 0.04 * S, 0.015 * S, 1, 2.5), matGlow, false);
    innerGlowBar.position.set(0, vestY + 0.72 * S, innerBulkheadZ);
    animGroup.add(innerGlowBar);

    const bullionGeo = makeRoundedBox(0.32 * S, 0.12 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (let bi = 0; bi < 3; bi++) {
        const bar = makeMesh(`vault_inner_bullion_${bi + 1}`, bullionGeo, matBrass);
        bar.position.set((-0.38 + bi * 0.38) * S, vestBotY + 0.24 * S, innerBulkheadZ + 0.08 * S);
        animGroup.add(bar);
    }
    bullionGeo.dispose();

    // Articulated Circular Vault Door Pivot (Zeroed Rest Pose, Viewer-Left -X Hinge)
    const doorFaceZ = vestCenterZ + L.vestD * 0.5 + 0.02 * S;
    const hingeX = -L.rDoor - 0.04 * S;
    const vaultDoorPivot = markNamedPart(mountPivotAtLocal('vault_door_pivot', animGroup, [hingeX, vestY - 0.04 * S, doorFaceZ], {
        role: 'vault_door',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] }
    }));
    const vaultDoorOffset = makeOffsetGroup(vaultDoorPivot, 'vault_door_offset', { rot: [0, 0, 0] });

    const hingeGeo = makeLatheProfile([
        [0, -0.14 * S], [0.09 * S, -0.14 * S], [0.09 * S, 0.14 * S], [0, 0.14 * S]
    ], 10);
    for (const [hi, hy] of [['top', 0.42 * S], ['bot', -0.42 * S]]) {
        const hk = makeMesh(`vault_hinge_${hi}`, hingeGeo, matBrass);
        hk.position.set(hingeX, vestY - 0.04 * S + hy, doorFaceZ - 0.02 * S);
        animGroup.add(hk);
        makeStrutBetween(`vault_hinge_arm_${hi}`, [0, hy, 0], [0.34 * S, hy, 0.06 * S], 0.045 * S, matTrim, { parent: vaultDoorOffset, embed: 0.02 * S });
    }
    hingeGeo.dispose();

    const doorCenterX = -hingeX;
    const doorGeo = makeLatheProfile([
        [0, 0], [L.rDoor * 0.94, 0], [L.rDoor, 0.04 * S], [L.rDoor, L.doorThick - 0.04 * S],
        [L.rDoor * 0.92, L.doorThick], [L.rDoor * 0.64, L.doorThick],
        [L.rDoor * 0.56, L.doorThick + 0.05 * S], [0, L.doorThick + 0.05 * S]
    ], 24);
    const doorMesh = markNamedPart(makeMesh('vault_blast_door', doorGeo, matSteel));
    doorMesh.position.set(doorCenterX, 0, -L.doorThick * 0.35);
    doorMesh.rotation.x = Math.PI * 0.5;
    vaultDoorOffset.add(doorMesh);

    const doorRimRing = makeMesh('vault_door_brass_ring', makeTaperedTube(
        Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * L.rDoor * 0.78, Math.sin(a) * L.rDoor * 0.78, 0];
        }),
        0.045 * S, 24, 8, { closed: true }
    ), matBrass);
    doorRimRing.position.set(doorCenterX, 0, L.doorThick * 0.66);
    vaultDoorOffset.add(doorRimRing);

    const rBolt = 0.052 * S;
    const boltGeo = makeLatheProfile([
        [0, 0], [rBolt, 0], [rBolt, 0.14 * S], [rBolt * 0.72, 0.17 * S], [0, 0.17 * S]
    ], 8);
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`vault_lock_bolt_${bi + 1}`, boltGeo, matBrass);
        bolt.position.set(doorCenterX + Math.cos(ang) * (L.rDoor * 0.90), Math.sin(ang) * (L.rDoor * 0.90), L.doorThick * 0.18);
        bolt.rotation.z = ang - Math.PI * 0.5;
        vaultDoorOffset.add(bolt);
    }
    boltGeo.dispose();

    // Spinning Lock Wheel Pivot
    const wheelPivot = markNamedPart(mountPivotAtLocal('vault_wheel_pivot', vaultDoorOffset, [doorCenterX, 0, L.doorThick * 0.78 + 0.08 * S], {
        role: 'lock_wheel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const wheelRim = makeMesh('vault_wheel_rim', makeTaperedTube(
        Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel, 0];
        }),
        0.038 * S, 20, 8, { closed: true }
    ), matBrass);
    wheelPivot.add(wheelRim);

    const wheelHub = makeMesh('vault_wheel_hub', makeLatheProfile([
        [0, -0.09 * S], [0.10 * S, -0.09 * S], [0.11 * S, 0.05 * S], [0.07 * S, 0.09 * S], [0, 0.09 * S]
    ], 12), matTrim);
    wheelHub.rotation.x = Math.PI * 0.5;
    wheelPivot.add(wheelHub);

    for (let si = 0; si < 4; si++) {
        const ang = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(`vault_wheel_spoke_${si + 1}`, [0, 0, 0], [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0], 0.028 * S, matBrass, { parent: wheelPivot, embed: 0.02 * S });
    }

    // Overhead Armored Lintel Hood + 512px Colony Bank Signage Decal
    const lintelHood = markNamedPart(makeMesh('vault_lintel_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.vestW + 0.36 * S, 0.44 * S, 0.62 * S, 0.05 * S, 2, 2.5)), matTrim));
    lintelHood.position.set(0, vestBotY + L.vestH + 0.22 * S, vestCenterZ + 0.08 * S);
    animGroup.add(lintelHood);

    const signMat = makeCanvasDecal('mat_vault_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D9A54A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D9A54A';
        ctx2d.fillRect(28, 36, 18, h - 72);
        ctx2d.fillRect(w - 46, 36, 18, h - 72);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COLONY RESERVE', w * 0.5, h * 0.40, w - 120);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('VAULT · SECTOR 01', w * 0.5, h * 0.72, w - 140);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.22, transparent: false, dayEmissive: '#16324A', dayEmissiveIntensity: 0.18, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('vault_lintel_sign', lintelHood, signMat, [1.72 * S, 0.32 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Front Side Security Keypad & Biometric Scanner (Right of Door, +X)
    const keypadX = L.vestW * 0.5 + 0.38 * S;
    const zWallAtMid = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * 0.45);
    const keypadBox = makeMesh('vault_keypad_panel', makeRoundedBox(0.38 * S, 0.56 * S, 0.20 * S, 0.04 * S, 2, 2.5), matTrim);
    keypadBox.position.set(keypadX, wallBaseY + 1.28 * S, zWallAtMid + 0.06 * S);
    animGroup.add(keypadBox);

    const dialMat = makeCanvasDecal('mat_vault_biometric_dial', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#13202E', primaryColor: '#00E5FF', accentColor: '#D9A54A' });
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.18, clipCircle: true, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('vault_biometric_scanner', keypadBox, dialMat, [0.24 * S, 0.24 * S], { face: '+z', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. Side & Rear Architectural Relief (4-View Detail)
    const sideBayGeo = makeRecessedPanel(0.28 * S, 1.32 * S, 1.65 * S, 0.12 * S, 0.14 * S, 0.025 * S, { upAxis: '+x' });
    const sideBayL = makeMesh('vault_side_bay_l', sideBayGeo, matTrim);
    sideBayL.position.set(L.wallW * 0.5 * 0.96 + 0.04 * S, wallBaseY + 1.48 * S, -0.15 * S);
    animGroup.add(sideBayL);
    sideBayGeo.dispose();

    const sideGlowL = makeMesh('vault_side_glow_l', makeRoundedBox(0.05 * S, 0.96 * S, 0.18 * S, 0.015 * S, 1, 2.5), matGlow, false);
    sideGlowL.position.set(L.wallW * 0.5 * 0.96 + 0.10 * S, wallBaseY + 1.48 * S, -0.15 * S);
    animGroup.add(sideGlowL);

    // Rear (-Z) Service Hatch & Twin Cryo-Chiller Tanks
    const rearHatch = markNamedPart(makeMesh('vault_rear_hatch', makeRecessedPanel(1.26 * S, 1.38 * S, 0.28 * S, 0.12 * S, 0.14 * S, 0.02 * S, { face: '-z' }), matTrim));
    rearHatch.position.set(0, wallBaseY + 1.24 * S, -(zWallAtMid + 0.06 * S));
    animGroup.add(rearHatch);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.12 * S], [L.rTank, 1.36 * S],
        [L.rTank * 0.85, 1.50 * S], [L.rTank * 0.45, 1.56 * S], [0, 1.56 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tx = sx * (L.wallW * 0.30);
        const tz = -(L.wallD * 0.5 + 0.28 * S);
        const tank = makeMesh(`vault_cryo_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matSteel);
        tank.position.set(tx, wallBaseY + 0.10 * S, tz);
        animGroup.add(tank);
        for (const py of [0.46 * S, 1.26 * S]) {
            makeStrutBetween(`vault_tank_pipe_${sx > 0 ? 'l' : 'r'}_${py > S ? 'top' : 'bot'}`, [tx, wallBaseY + py, tz], [tx, wallBaseY + py, -(L.wallD * 0.42)], 0.055 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        }
    }
    tankGeo.dispose();

    const rearStencilMat = makeCanvasDecal('mat_vault_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B323C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let i = -4; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 44);
            ctx2d.lineTo(i * 48 - 34, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRYO · POWER', w * 0.5, h * 0.62, w - 40);
    }, { width: 256, height: 160, roughness: 0.52, metalness: 0.12, transparent: false });
    mountSurfaceDecal('vault_rear_stencil', rearHatch, rearStencilMat, [0.84 * S, 0.52 * S], { face: '-z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.008 * S, parent: animGroup });

    // 5. Tiered Roof Structure (Standard -> Fortified -> Citadel)
    const roofBaseY = wallTopY + 0.16 * S;
    const roofCap = markNamedPart(makeMesh('vault_roof_cap', makeRoundedBox(topW - 0.12 * S, L.roofCapH, topD - 0.12 * S, 0.09 * S, 2, 2.45, 0.88), matArmor));
    roofCap.position.set(0, roofBaseY + L.roofCapH * 0.5, 0);
    animGroup.add(roofCap);

    const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.roofCapH + 0.10 * S, topD - 0.24 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`vault_roof_rib_${sx > 0 ? 'l' : 'r'}`, roofRibGeo, matTrim);
        rib.position.set(sx * (topW * 0.34), roofBaseY + L.roofCapH * 0.5 + 0.02 * S, 0);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    let roofMountY = roofBaseY + L.roofCapH;
    let upperBunker = null;

    if (isFortified) {
        const upperBaseY = roofBaseY + L.roofCapH - 0.04 * S;
        upperBunker = markNamedPart(makeMesh('vault_upper_bunker', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.10 * S, 2, 2.45, 0.86), matArmor));
        upperBunker.position.set(0, upperBaseY + L.upperH * 0.5, -0.06 * S);
        animGroup.add(upperBunker);

        const upperCap = makeMesh('vault_upper_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.90, 0.20 * S, L.upperD * 0.90, 0.05 * S, 2, 2.5)), matTrim);
        upperCap.position.set(0, upperBaseY + L.upperH + 0.06 * S, -0.06 * S);
        animGroup.add(upperCap);

        const viewport = makeMesh('vault_upper_viewport', makeRoundedBox(L.upperW * 0.56, 0.34 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlass, false);
        viewport.position.set(0, upperBaseY + L.upperH * 0.56, L.upperD * 0.5 * 0.91 - 0.02 * S);
        const vpGlow = makeMesh('vault_upper_viewport_glow', makeRoundedBox(L.upperW * 0.50, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        vpGlow.position.set(0, upperBaseY + L.upperH * 0.56, L.upperD * 0.5 * 0.91 - 0.06 * S);
        animGroup.add(viewport, vpGlow);

        const louverGeo = makeRecessedPanel(0.22 * S, 0.58 * S, 0.96 * S, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '+x' });
        for (const sx of [-1, 1]) {
            const lv = makeMesh(`vault_upper_vent_${sx > 0 ? 'l' : 'r'}`, louverGeo, matTrim);
            lv.position.set(sx * (L.upperW * 0.5 * 0.92 + 0.02 * S), upperBaseY + L.upperH * 0.52, -0.06 * S);
            if (sx < 0) lv.rotation.y = Math.PI;
            animGroup.add(lv);
        }
        louverGeo.dispose();

        roofMountY = upperBaseY + L.upperH + 0.16 * S;
    }

    if (isCitadel) {
        const crownBaseY = roofMountY - 0.04 * S;
        const crownPedestal = markNamedPart(makeMesh('vault_citadel_crown', makeRoundedBox(1.48 * S, 0.42 * S, 1.48 * S, 0.06 * S, 2, 2.5, 0.82), matSteel));
        crownPedestal.position.set(0, crownBaseY + 0.21 * S, -0.06 * S);
        animGroup.add(crownPedestal);

        for (const [si, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            makeStrutBetween(`vault_crown_strut_${si}`, [sx * 0.52 * S, crownBaseY + 0.34 * S, -0.06 * S + sz * 0.52 * S], [sx * 0.22 * S, crownBaseY + 1.24 * S, -0.06 * S + sz * 0.22 * S], 0.05 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        }

        const crownRing = makeMesh('vault_crown_ring', makeTaperedTube(
            Array.from({ length: 16 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return [Math.cos(a) * 0.46 * S, 0, Math.sin(a) * 0.46 * S];
            }),
            0.055 * S, 20, 8, { closed: true }
        ), matTrim);
        crownRing.position.set(0, crownBaseY + 1.24 * S, -0.06 * S);
        animGroup.add(crownRing);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownBaseY + 0.88 * S, -0.06 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.75 }
        }));
        const coreCrystal = makeMesh('vault_beacon_core', makeLatheProfile([
            [0, -0.26 * S], [0.22 * S, 0], [0, 0.26 * S]
        ], 6), matGlow, false);
        corePivot.add(coreCrystal);

        roofMountY = crownBaseY + 1.32 * S;
    }

    // 6. Hero Asymmetric Accents: Comms Radar Mast (-X) & Side Automated Teller Kiosk (+X)
    if (hasCommsArray) {
        const transX = -(L.wallW * 0.5 + 0.26 * S);
        const transZ = -0.35 * S;
        const transBox = markNamedPart(makeMesh('vault_comms_transformer', makeRoundedBox(0.68 * S, 1.36 * S, 1.05 * S, 0.06 * S, 2, 2.5), matTrim));
        transBox.position.set(transX, wallBaseY + 0.68 * S, transZ);
        animGroup.add(transBox);

        const mastTopY = roofBaseY + L.roofCapH + (isFortified ? 1.85 * S : 1.35 * S);
        makeStrutBetween('vault_comms_mast', [transX, wallBaseY + 1.26 * S, transZ], [transX, mastTopY, transZ], [0.065 * S, 0.042 * S], matSteel, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('vault_comms_brace', [transX, wallBaseY + 2.25 * S, transZ], [-(L.wallW * 0.44), wallBaseY + 2.45 * S, transZ], 0.036 * S, matTrim, { parent: animGroup, embed: 0.04 * S });

        const dishGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0.02 * S], [L.rDish * 0.72, 0.10 * S], [L.rDish, 0.20 * S],
            [L.rDish * 0.96, 0.23 * S], [L.rDish * 0.66, 0.13 * S], [0, 0.05 * S]
        ], 16);
        const dish = markNamedPart(makeMesh('vault_comms_dish', dishGeo, matArmor));
        dish.position.set(transX, mastTopY - 0.34 * S, transZ);
        dish.rotation.set(0.62, -0.45, 0.25);
        animGroup.add(dish);

        const beaconBulb = makeMesh('vault_comms_beacon', makeLatheProfile([
            [0, 0], [0.07 * S, 0.02 * S], [0.08 * S, 0.12 * S], [0, 0.16 * S]
        ], 10), matStatus, false);
        beaconBulb.position.set(transX, mastTopY - 0.02 * S, transZ);
        animGroup.add(beaconBulb);

        // Side Automated Credit Teller Kiosk (Front-Left +X Plinth Deck)
        const atmX = Math.min(L.wallW * 0.38, deckW * 0.5 - 0.44 * S);
        const atmZ = Math.min(L.wallD * 0.5 + 0.38 * S, deckD * 0.5 - 0.42 * S);
        const atmBody = markNamedPart(makeMesh('vault_credit_kiosk', makeRoundedBox(0.62 * S, 1.38 * S, 0.52 * S, 0.06 * S, 2, 2.45, 0.92), matSteel));
        atmBody.position.set(atmX, deckTopY + 0.67 * S, atmZ);
        animGroup.add(atmBody);

        const atmScreenMat = makeCanvasDecal('mat_vault_atm_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1C2A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#00E5FF';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#00E5FF';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CREDITS', w * 0.5, h * 0.36, w - 40);
            ctx2d.fillStyle = '#FACC15';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('DEPOSIT', w * 0.5, h * 0.68, w - 40);
        }, { width: 256, height: 192, roughness: 0.18, metalness: 0.08, transparent: false, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('vault_kiosk_screen', atmBody, atmScreenMat, [0.42 * S, 0.32 * S], { face: '+z', offsetUV: [0, 0.22 * S], surfaceOffset: 0.006 * S, parent: animGroup });
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.wallD * 0.5 + 0.56 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.wallW * 0.34, wallBaseY + 1.52 * S, zWallAtMid + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_vault_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mainHull, { name: 'col_vault_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (upperBunker) {
        addAutoCollider(upperBunker, { name: 'col_vault_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}