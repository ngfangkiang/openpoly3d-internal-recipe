// Asset: shattering_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky dwarf-forged seismic warhammer with split armor plates, glowing fissure core, and orbiting shatter shards.

export const meta = {
    id: 'shattering_warhammer',
    name: 'Shattering Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'dwarf', 'fantasy', 'shattering', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.56, max: 0.96, step: 0.05 },
        headStyle: { type: 'select', group: 'structure', default: 'shatter_maul', options: ['shatter_maul', 'dual_anvil', 'spike_beak'] },
        hasShatterShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Seismic Forgebreaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.76, headStyle: 'shatter_maul', hasShatterShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ironclad Maul', values: { rarity: 'rare', accentColor: '', shaftLength: 0.56, headStyle: 'dual_anvil', hasShatterShards: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Earthshaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.96, headStyle: 'shatter_maul', hasShatterShards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforge Nightbreaker', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.80, headStyle: 'shatter_maul', hasShatterShards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Beakhammer', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.72, headStyle: 'spike_beak', hasShatterShards: true, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['dwarven_forge_knight', 'runic_tower_shield', 'seismic_shockwave_vfx', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.56, 0.96, 0.76);
    const headStyle = pick(options.headStyle, ['shatter_maul', 'dual_anvil', 'spike_beak'], 'shatter_maul');
    const hasShatterShards = options.hasShatterShards !== undefined ? Boolean(options.hasShatterShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headStyle, hasShatterShards, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#9AA8B8', trim: '#8A96A6', core: '#2E3440', wood: '#6E4726', grip: '#4A3222', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { steel: '#8B95A8', trim: '#6B588E', core: '#222630', wood: '#54382A', grip: '#3A2838', tassel: '#9333EA', glow: '#A855F7' },
        legendary: { steel: '#B4C0CE', trim: '#D4A24C', core: '#2A303A', wood: '#7A4E2B', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF7A1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.28 * S;
    const shaftLen = shaftLength * S;
    const headW = 0.21 * S;
    const headH = 0.24 * S;
    const headD = 0.42 * S;
    const headY = gripLen * 0.5 + shaftLen;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        shaftLen,
        rShaft: 0.024 * S,
        headY,
        headW,
        headH,
        headD,
        halfHeadW: headW * 0.5,
        halfHeadH: headH * 0.5,
        halfHeadD: headD * 0.5,
        rRivet: 0.011 * S,
        rGem: 0.044 * S,
        crownH: 0.11 * S
    });

    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.38);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    // Layer 4: Ergonomic main grip & counterweight pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Tapered hardwood haft rising from grip top into hammer socket
    const shaftY0 = gripRes.topY - 0.015 * S;
    const shaftY1 = L.headY + L.halfHeadH * 0.55;
    const shaftGeo = makeLatheProfile([
        [0, shaftY0],
        [L.rShaft * 0.96, shaftY0],
        [L.rShaft * 1.08, shaftY0 + 0.04 * S],
        [L.rShaft * 0.92, shaftY0 + L.shaftLen * 0.36],
        [L.rShaft * 1.04, shaftY0 + L.shaftLen * 0.68],
        [L.rShaft * 1.24, L.headY - L.halfHeadH * 0.68],
        [L.rShaft * 1.15, shaftY1],
        [0, shaftY1]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('weapon_haft_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // Offhand upper leather choke-wrap
    const wrapY0 = shaftY0 + L.shaftLen * 0.16;
    const wrapY1 = wrapY0 + 0.18 * S;
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 0.98, wrapY0, wrapY1, {
        turns: 5, samples: 40, thickness: 0.008 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('weapon_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    // Sculpted brass mid-shaft collar and heavy flared socket bolster
    const midCollarY = wrapY1 + 0.016 * S;
    const midCollarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rShaft * 1.16, -0.022 * S], [L.rShaft * 1.38, -0.008 * S],
        [L.rShaft * 1.38, 0.008 * S], [L.rShaft * 1.16, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const midCollar = markNamedPart(makeMesh('weapon_haft_collar_mid', midCollarGeo, matTrim));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const topCollarY = L.headY - L.halfHeadH * 0.66;
    const topCollarGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rShaft * 1.28, -0.048 * S], [L.rShaft * 1.56, -0.018 * S],
        [L.rShaft * 1.88, 0.024 * S], [L.rShaft * 2.02, 0.050 * S], [0, 0.050 * S]
    ], 12);
    const topCollar = markNamedPart(makeMesh('weapon_socket_bolster', topCollarGeo, matCore));
    topCollar.position.set(0, topCollarY, 0);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    // Reinforced iron langets (side straps bracing head to haft)
    const langetH = Math.min(0.24 * S, L.shaftLen * 0.34);
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, langetH, 0.036 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`weapon_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matTrim);
        langet.position.set(sx * (L.rShaft * 1.18), topCollarY - langetH * 0.44, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    // Layer 1: Dark metallic inner hammer core chassis
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, L.headH * 0.72, L.headD * 0.74, 0.016 * S, 2, 2.4));
    const coreBlock = markNamedPart(makeMesh('hammer_head_core', coreGeo, matCore));
    coreBlock.position.set(0, L.headY, 0);
    animGroup.add(coreBlock);
    coreGeo.dispose();

    // Glowing recessed seismic fissure band peeking between split armor shells
    const fissureGeo = makeRoundedBox(L.headW * 0.78, 0.036 * S, L.headD * 0.78, 0.008 * S, 2, 2.2);
    const fissureBand = makeMesh('hammer_seismic_fissure', fissureGeo, matGem, false);
    fissureBand.position.set(0, L.headY, 0);
    animGroup.add(fissureBand);
    fissureGeo.dispose();

    // Layer 2: Split beveled steel upper & lower shatter armor shells
    const shellThickX = L.headW * 0.88;
    const upperPts = [
        [-L.halfHeadD * 0.76, 0.016 * S], [L.halfHeadD * 0.76, 0.016 * S],
        [L.halfHeadD * 0.88, L.halfHeadH * 0.58], [L.halfHeadD * 0.56, L.halfHeadH],
        [-L.halfHeadD * 0.56, L.halfHeadH], [-L.halfHeadD * 0.88, L.halfHeadH * 0.58]
    ];
    const upperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperPts, shellThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const upperShell = markNamedPart(makeMesh('hammer_shell_upper', upperGeo, matSteel));
    upperShell.position.set(0, L.headY + 0.010 * S, 0);
    animGroup.add(upperShell);
    upperGeo.dispose();

    const lowerPts = [
        [-L.halfHeadD * 0.84, -L.halfHeadH * 0.56], [-L.halfHeadD * 0.52, -L.halfHeadH],
        [L.halfHeadD * 0.52, -L.halfHeadH], [L.halfHeadD * 0.84, -L.halfHeadH * 0.56],
        [L.halfHeadD * 0.72, -0.016 * S], [-L.halfHeadD * 0.72, -0.016 * S]
    ];
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, shellThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const lowerShell = markNamedPart(makeMesh('hammer_shell_lower', lowerGeo, matSteel));
    lowerShell.position.set(0, L.headY - 0.010 * S, 0);
    animGroup.add(lowerShell);
    lowerGeo.dispose();

    // Front (+Z) chunky faceted crushing anvil face
    const frontAnvilD = 0.088 * S;
    const frontAnvilZ = L.halfHeadD * 0.76 + frontAnvilD * 0.35;
    const frontAnvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.06, L.headH * 1.08, frontAnvilD, 0.018 * S, 2, 2.45), 0.16);
    const frontAnvil = markNamedPart(makeMesh('hammer_front_anvil', frontAnvilGeo, matSteel));
    frontAnvil.position.set(0, L.headY, frontAnvilZ);
    animGroup.add(frontAnvil);
    frontAnvilGeo.dispose();

    // Recessed impact bay proud of the front anvil face (zero Z-fighting)
    const frontFaceZ = frontAnvilZ + frontAnvilD * 0.5;
    const recessD = 0.028 * S;
    const recessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.headW * 0.78, L.headH * 0.78, recessD, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
    ), 0.14);
    const frontRecess = markNamedPart(makeMesh('hammer_front_recess', recessGeo, matTrim));
    frontRecess.position.set(0, L.headY, frontFaceZ + 0.006 * S);
    animGroup.add(frontRecess);
    recessGeo.dispose();

    // 4 faceted pyramid crusher studs inside the front impact face
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.020 * S, 0.028 * S, 4)));
    studGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`hammer_front_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, studGeo, matCore);
            stud.position.set(sx * 0.036 * S, L.headY + sy * 0.042 * S, frontFaceZ + 0.014 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Rear (-Z) silhouette driven by headStyle knob
    if (headStyle === 'dual_anvil') {
        const rearAnvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.04, L.headH * 1.04, frontAnvilD * 0.94, 0.018 * S, 2, 2.45), 0.16);
        const rearAnvil = markNamedPart(makeMesh('hammer_rear_anvil', rearAnvilGeo, matSteel));
        rearAnvil.position.set(0, L.headY, -frontAnvilZ + 0.006 * S);
        animGroup.add(rearAnvil);
        rearAnvilGeo.dispose();

        const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.68, L.headH * 0.68, 0.022 * S, 0.008 * S, 2, 2.3));
        const rearCap = makeMesh('hammer_rear_boss', rearCapGeo, matTrim);
        rearCap.position.set(0, L.headY, -(frontFaceZ - 0.002 * S));
        animGroup.add(rearCap);
        rearCapGeo.dispose();
    } else if (headStyle === 'spike_beak') {
        const beakPts = [
            [0.02 * S, L.halfHeadH * 0.72],
            [-0.08 * S, L.halfHeadH * 0.58],
            [-0.22 * S, 0.012 * S],
            [-0.20 * S, -0.024 * S],
            [-0.07 * S, -L.halfHeadH * 0.56],
            [0.02 * S, -L.halfHeadH * 0.70]
        ];
        const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakPts, L.headW * 0.56, 0.014 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const rearBeak = markNamedPart(makeMesh('hammer_rear_beak', beakGeo, matSteel));
        rearBeak.position.set(0, L.headY, -L.halfHeadD * 0.68);
        animGroup.add(rearBeak);
        beakGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.88, 0.044 * S, 0.012 * S, 2, 2.4));
        const rearCollar = makeMesh('hammer_beak_collar', collarGeo, matTrim);
        rearCollar.position.set(0, L.headY, -L.halfHeadD * 0.70);
        animGroup.add(rearCollar);
        collarGeo.dispose();
    } else {
        // Default 'shatter_maul': stepped seismic wedge + cracked counterweight blocks
        const wedgePts = [
            [0.02 * S, L.halfHeadH * 0.92],
            [-0.09 * S, L.halfHeadH * 0.74],
            [-0.14 * S, 0.028 * S],
            [-0.14 * S, -0.028 * S],
            [-0.09 * S, -L.halfHeadH * 0.74],
            [0.02 * S, -L.halfHeadH * 0.92]
        ];
        const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.headW * 0.94, 0.016 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const rearWedge = markNamedPart(makeMesh('hammer_rear_wedge', wedgeGeo, matSteel));
        rearWedge.position.set(0, L.headY, -L.halfHeadD * 0.68);
        animGroup.add(rearWedge);
        wedgeGeo.dispose();

        const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.44, L.headH * 0.86, 0.046 * S, 0.010 * S, 2, 2.4));
        const rearSpine = makeMesh('hammer_rear_spine', spineGeo, matTrim);
        rearSpine.position.set(0, L.headY, -L.halfHeadD * 0.96);
        animGroup.add(rearSpine);
        spineGeo.dispose();
    }

    // Layer 3: Sculpted side cheek plates, gilded trim straps, and 1.5x domed rivets
    const cheekThick = 0.026 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekThick, L.headH * 0.74, L.headD * 0.62, 0.008 * S, 2, 2.4), 0.14);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, L.headD * 0.72, 0.005 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const cheekMeshes = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`hammer_cheek_${tag}`, cheekGeo, matCore));
        cheek.position.set(sx * (shellThickX * 0.5 + cheekThick * 0.35), L.headY, 0);
        animGroup.add(cheek);
        cheekMeshes.push({ mesh: cheek, sx, tag });

        for (const sy of [-1, 1]) {
            const strap = makeMesh(`hammer_cheek_strap_${tag}_${sy > 0 ? 'u' : 'd'}`, strapGeo, matTrim);
            strap.position.set(sx * (shellThickX * 0.5 + cheekThick * 0.52), L.headY + sy * (L.halfHeadH * 0.74), 0);
            animGroup.add(strap);

            for (const sz of [-1, 1]) {
                const riv = makeMesh(`hammer_rivet_${tag}_${sy > 0 ? 'u' : 'd'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
                riv.position.set(
                    sx * (shellThickX * 0.5 + cheekThick * 0.68),
                    L.headY + sy * (L.halfHeadH * 0.74),
                    sz * (L.halfHeadD * 0.54)
                );
                animGroup.add(riv);
            }
        }
    }
    cheekGeo.dispose();
    strapGeo.dispose();
    rivetGeo.dispose();

    // Top crown plinth & faceted finial (hero top-down detail)
    const crownBaseY = L.headY + L.halfHeadH + 0.012 * S;
    const crownPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.68, 0.036 * S, L.headD * 0.44, 0.010 * S, 2, 2.4));
    const crownPlinth = markNamedPart(makeMesh('hammer_crown_plinth', crownPlinthGeo, matTrim));
    crownPlinth.position.set(0, crownBaseY, 0);
    animGroup.add(crownPlinth);
    crownPlinthGeo.dispose();

    const crownSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.044 * S, L.crownH, 4)));
    crownSpikeGeo.rotateY(Math.PI * 0.25);
    const crownSpike = markNamedPart(makeMesh('hammer_crown_spike', crownSpikeGeo, matSteel));
    crownSpike.position.set(0, crownBaseY + L.crownH * 0.5 + 0.006 * S, 0);
    animGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    // Layer 5: 512px Dwarven Shatter-Rune Canvas Decal on unobstructed cheek plates
    const runeMat = makeCanvasDecal('mat_wpn_shatter_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.62, h * 0.48);
        ctx2d.lineTo(w * 0.54, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.lineTo(w * 0.38, h * 0.52);
        ctx2d.lineTo(w * 0.46, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    for (const c of cheekMeshes) {
        mountSurfaceDecal(`hammer_cheek_rune_${c.tag}`, c.mesh, runeMat, [L.headD * 0.44, L.headH * 0.52], {
            face: c.sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Energy Core Pivot + optional levitating Shatter Shards
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasShatterShards) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        shardGeo.scale(0.68, 1.45, 0.85);
        const shardOffsets = [
            [L.halfHeadW + 0.048 * S, L.halfHeadH * 0.52, L.halfHeadD * 0.32, 0.28, 0.4, -0.35],
            [-(L.halfHeadW + 0.046 * S), -L.halfHeadH * 0.44, -L.halfHeadD * 0.28, -0.32, -0.5, 0.25],
            [L.halfHeadW + 0.036 * S, -L.halfHeadH * 0.48, -L.halfHeadD * 0.36, 0.22, 0.8, 0.42],
            [-(L.halfHeadW + 0.042 * S), L.halfHeadH * 0.56, L.halfHeadD * 0.24, -0.26, -0.7, -0.30]
        ];
        shardOffsets.forEach(([x, y, z, rx, ry, rz], idx) => {
            const shard = makeMesh(`shatter_shard_${idx + 1}`, shardGeo, idx % 2 === 0 ? matGem : matCore, false);
            shard.position.set(x, y, z);
            shard.rotation.set(rx, ry, rz);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        });
        shardGeo.dispose();
    }

    // Skinned Pommel Tassel (kept <= 0.145 * S)
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
    ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Hardware Sockets & Analytical Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, (wrapY0 + wrapY1) * 0.5, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY, frontFaceZ + 0.028 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([frontAnvil, upperShell, lowerShell], { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}