// Asset: colossal_stone_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Dwarven Monolith Warhammer with Forged Iron Bands, Rune Decals & Crown Forge Core

export const meta = {
    id: 'colossal_stone_warhammer',
    name: 'Colossal Stone Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'stone', 'dwarf', 'colossal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.04, max: 1.48, step: 0.08 },
        headMass: { type: 'number', group: 'proportion', default: 0.50, min: 0.38, max: 0.62, step: 0.04 },
        armorStyle: { type: 'select', group: 'structure', default: 'rune_plated', options: ['raw_monolith', 'banded_iron', 'rune_plated'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Runeforged Titan Maul', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.24, headMass: 0.50, armorStyle: 'rune_plated', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cragstone Sledge', values: { rarity: 'rare', accentColor: '', shaftLength: 1.04, headMass: 0.38, armorStyle: 'raw_monolith', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossus Earthbreaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.48, headMass: 0.62, armorStyle: 'rune_plated', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Embercore Nightmaul', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 1.28, headMass: 0.52, armorStyle: 'rune_plated', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbound Siegehammer', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.16, headMass: 0.58, armorStyle: 'banded_iron', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarf_runesmith_hero', 'dwarven_tower_shield', 'forge_anvil_station', 'obsidian_battleaxe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.04, 1.48, 1.24);
    const headMass = clamp(options.headMass, 0.38, 0.62, 0.50);
    const armorStyle = pick(options.armorStyle, ['raw_monolith', 'banded_iron', 'rune_plated'], 'rune_plated');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headMass, armorStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { stone: '#7A828E', stoneDark: '#58606C', iron: '#434B56', brass: '#B69A64', wood: '#7C5332', grip: '#4D321E', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { stone: '#5F6674', stoneDark: '#424854', iron: '#353B46', brass: '#C4914A', wood: '#6A4428', grip: '#3F2722', cloth: '#7C3AED', glow: '#A855F7' },
        legendary: { stone: '#6E7582', stoneDark: '#4D5460', iron: '#3A414A', brass: '#D4A24C', wood: '#845732', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF8A2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBands = armorStyle !== 'raw_monolith';
    const hasRunePlates = armorStyle === 'rune_plated';
    const headLenZ = headMass * S;
    const headHalfZ = headLenZ * 0.5;
    const headH = Math.max(0.24 * S, headMass * 0.56 * S);
    const headHalfY = headH * 0.5;
    const headThickX = Math.max(0.22 * S, headMass * 0.52 * S);
    const shaftTopY = (shaftLength - 0.24) * S;
    const headCenterY = shaftTopY - headHalfY * 0.12;
    const headBotY = headCenterY - headHalfY;
    const headTopY = headCenterY + headHalfY;
    const offhandY = Math.min(headBotY - 0.24 * S, Math.max(0.24 * S, shaftTopY * 0.42));

    const L = strictLayout({
        S,
        hasBands,
        hasRunePlates,
        gripLen: 0.28 * S,
        rGrip: 0.028 * S,
        rShaft: 0.032 * S,
        rCollar: 0.052 * S,
        shaftTopY,
        offhandY,
        headLenZ,
        headHalfZ,
        headH,
        headHalfY,
        headThickX,
        headCenterY,
        headBotY,
        headTopY,
        anvilW: headThickX * 0.88,
        anvilH: headH * 0.86,
        anvilThick: 0.044 * S,
        bandZ: headHalfZ * 0.54,
        rCore: 0.046 * S,
        coreY: headTopY + 0.072 * S,
        tipFxY: headTopY + (hasRunePlates ? 0.165 : 0.135) * S
    });

    const matStone = makeMat('mat_wh_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_wh_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_wh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wh_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wh_tassel', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wh_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wh_stone) matByName.mat_wh_stone.color.set(p.stone);
        if (matByName.mat_wh_stone_dark) matByName.mat_wh_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_wh_iron) matByName.mat_wh_iron.color.set(p.iron);
        if (matByName.mat_wh_brass) matByName.mat_wh_brass.color.set(p.brass);
        if (matByName.mat_wh_wood) matByName.mat_wh_wood.color.set(p.wood);
        if (matByName.mat_wh_grip) matByName.mat_wh_grip.color.set(p.grip);
        if (matByName.mat_wh_tassel) matByName.mat_wh_tassel.color.set(p.cloth);
        if (matByName.mat_wh_core) {
            matByName.mat_wh_core.color.set(g);
            setDayEmissive(matByName.mat_wh_core, g, 0.36);
            setNightEmissive(matByName.mat_wh_core, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftBotY = gripRes.topY - 0.02 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftBotY],
        [L.rShaft * 0.96, shaftBotY],
        [L.rShaft * 1.18, shaftBotY + 0.04 * S],
        [L.rShaft * 0.98, L.offhandY - 0.11 * S],
        [L.rShaft * 1.04, L.offhandY],
        [L.rShaft * 1.00, L.offhandY + 0.11 * S],
        [L.rShaft * 1.16, L.headBotY - 0.12 * S],
        [L.rShaft * 1.42, L.headBotY - 0.02 * S],
        [L.rShaft * 1.24, L.headTopY + 0.015 * S],
        [0, L.headTopY + 0.015 * S]
    ], 8, null, 28), 0.10);
    const shaftMesh = markNamedPart(makeMesh('weapon_haft_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const foreWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, L.offhandY - 0.10 * S, L.offhandY + 0.10 * S, {
        turns: 5.5, samples: 40, thickness: 0.006 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    const foreWrap = markNamedPart(makeMesh('weapon_foregrip_wrap', foreWrapGeo, matGrip));
    animGroup.add(foreWrap);
    foreWrapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S],
        [L.rShaft * 1.12, -0.020 * S],
        [L.rCollar * 0.92, -0.012 * S],
        [L.rCollar * 0.96, 0.012 * S],
        [L.rShaft * 1.12, 0.020 * S],
        [0, 0.020 * S]
    ], 8, null, 28), 0.12);
    for (const [idx, cy] of [L.offhandY - 0.108 * S, L.offhandY + 0.108 * S].entries()) {
        const ring = makeMesh(`weapon_foregrip_collar_${idx === 0 ? 'bot' : 'top'}`, collarGeo, matIron);
        ring.position.set(0, cy, 0);
        animGroup.add(ring);
    }
    collarGeo.dispose();

    const throatY = L.headBotY - 0.055 * S;
    const throatW = L.headHalfZ * 0.56;
    const throatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-throatW * 0.52, -0.068 * S],
        [throatW * 0.52, -0.068 * S],
        [throatW, 0.015 * S],
        [throatW * 0.88, 0.068 * S],
        [-throatW * 0.88, 0.068 * S],
        [-throatW, 0.015 * S]
    ], L.headThickX * 0.62, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const throatMesh = markNamedPart(makeMesh('weapon_throat_shroud', throatGeo, matIron));
    throatMesh.position.set(0, throatY, 0);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    for (const sz of [-1, 1]) {
        const gusset = makeStrutBetween(
            `weapon_throat_gusset_${sz > 0 ? 'f' : 'b'}`,
            [0, throatY - 0.05 * S, sz * L.rShaft * 1.1],
            [0, L.headBotY + 0.02 * S, sz * (L.headHalfZ * 0.66)],
            [0.016 * S, 0.022 * S],
            matBrass,
            { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
        animGroup.add(gusset);
    }

    const charmLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.4));
    const charmLug = makeMesh('weapon_neck_charm_lug', charmLugGeo, matBrass);
    charmLug.position.set(L.headThickX * 0.30, throatY - 0.012 * S, 0);
    animGroup.add(charmLug);
    charmLugGeo.dispose();

    const charmRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12);
    const charmRing = makeMesh('weapon_neck_charm_ring', charmRingGeo, matIron);
    charmRing.position.set(L.headThickX * 0.36, throatY - 0.036 * S, 0);
    charmRing.rotation.set(0, Math.PI * 0.5, 0.22);
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const hz = L.headHalfZ;
    const hy = L.headHalfY;
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz, -hy * 0.72],
        [-hz * 0.82, -hy],
        [-hz * 0.26, -hy * 0.88],
        [hz * 0.26, -hy * 0.88],
        [hz * 0.82, -hy],
        [hz, -hy * 0.72],
        [hz, hy * 0.72],
        [hz * 0.82, hy],
        [hz * 0.26, hy * 0.90],
        [-hz * 0.26, hy * 0.90],
        [-hz * 0.82, hy],
        [-hz, hy * 0.72]
    ], L.headThickX, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }), 0.16);
    const headMesh = markNamedPart(makeMesh('hammer_stone_head', headGeo, matStone));
    headMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.74, 0.042 * S, L.headLenZ * 0.44, 0.012 * S, 2, 2.45
    ), 0.14);
    const topCap = markNamedPart(makeMesh('hammer_crown_keystone', topCapGeo, matStoneDark));
    topCap.position.set(0, L.headTopY + 0.008 * S, 0);
    animGroup.add(topCap);
    topCapGeo.dispose();

    const botKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.72, 0.036 * S, L.headLenZ * 0.42, 0.010 * S, 2, 2.45
    ), 0.12);
    const botKey = makeMesh('hammer_base_keystone', botKeyGeo, matStoneDark);
    botKey.position.set(0, L.headBotY - 0.006 * S, 0);
    animGroup.add(botKey);
    botKeyGeo.dispose();

    for (const sz of [-1, 1]) {
        const anvilGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.anvilW, L.anvilH, L.anvilThick,
            0.026 * S, 0.014 * S, 0.009 * S,
            { upAxis: sz > 0 ? '+z' : '-z' }
        ), 0.15);
        const anvil = markNamedPart(makeMesh(`hammer_anvil_${sz > 0 ? 'f' : 'b'}`, anvilGeo, matStoneDark));
        anvil.position.set(0, L.headCenterY, sz * (L.headHalfZ + L.anvilThick * 0.5 - 0.010 * S));
        animGroup.add(anvil);
        anvilGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.anvilW * 0.56, L.anvilH * 0.54, 0.014 * S, 0.006 * S, 2, 2.5
        ), 0.14);
        const boss = makeMesh(`hammer_anvil_boss_${sz > 0 ? 'f' : 'b'}`, rimGeo, matIron);
        boss.position.set(0, L.headCenterY, sz * (L.headHalfZ + L.anvilThick - 0.024 * S));
        animGroup.add(boss);
        rimGeo.dispose();
    }

    const cheekHosts = { l: headMesh, r: headMesh };

    if (L.hasBands) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX + 0.022 * S, L.headH + 0.018 * S, 0.044 * S, 0.010 * S, 2, 2.55
        ), 0.15);
        const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

        for (const sz of [-1, 1]) {
            const band = markNamedPart(makeMesh(`hammer_iron_band_${sz > 0 ? 'f' : 'b'}`, bandGeo, matIron));
            band.position.set(0, L.headCenterY, sz * L.bandZ);
            animGroup.add(band);

            for (const sx of [-1, 1]) {
                for (const sy of [-1, 1]) {
                    const riv = makeMesh(
                        `band_rivet_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'd'}`,
                        rivetGeo, matBrass
                    );
                    riv.position.set(
                        sx * (L.headThickX * 0.5 + 0.011 * S),
                        L.headCenterY + sy * (L.headHalfY * 0.62),
                        sz * L.bandZ
                    );
                    animGroup.add(riv);
                }
            }

            const topRiv = makeMesh(`band_top_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            topRiv.position.set(0, L.headTopY + 0.010 * S, sz * L.bandZ);
            animGroup.add(topRiv);
        }
        bandGeo.dispose();

        const waistClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX + 0.016 * S, 0.042 * S, L.headLenZ * 0.78, 0.009 * S, 2, 2.5
        ), 0.14);
        const waistClamp = markNamedPart(makeMesh('hammer_waist_clamp', waistClampGeo, matIron));
        waistClamp.position.set(0, L.headCenterY, 0);
        animGroup.add(waistClamp);
        waistClampGeo.dispose();
        rivetGeo.dispose();
    }

    if (L.hasRunePlates) {
        const plateW = L.headLenZ * 0.36;
        const plateH = L.headH * 0.56;
        const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-plateW * 0.5, -plateH * 0.36],
            [-plateW * 0.30, -plateH * 0.5],
            [plateW * 0.30, -plateH * 0.5],
            [plateW * 0.5, -plateH * 0.36],
            [plateW * 0.5, plateH * 0.36],
            [plateW * 0.30, plateH * 0.5],
            [-plateW * 0.30, plateH * 0.5],
            [-plateW * 0.5, plateH * 0.36]
        ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);

        const cheekL = markNamedPart(makeMesh('hammer_rune_plate_l', plateGeo, matBrass));
        cheekL.position.set(L.headThickX * 0.5 + 0.012 * S, L.headCenterY, 0);
        animGroup.add(cheekL);

        const cheekR = markNamedPart(makeMesh('hammer_rune_plate_r', plateGeo, matBrass));
        cheekR.position.set(-(L.headThickX * 0.5 + 0.012 * S), L.headCenterY, 0);
        animGroup.add(cheekR);
        plateGeo.dispose();

        cheekHosts.l = cheekL;
        cheekHosts.r = cheekR;

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.026 * S, 0.022 * S],
            [0.014 * S, 0.056 * S],
            [0, 0.072 * S]
        ], 6, null, 24), 0.16);
        const crownSpikeF = makeMesh('hammer_crown_horn_f', finialGeo, matBrass);
        crownSpikeF.position.set(0, L.headTopY + 0.014 * S, L.headHalfZ * 0.72);
        crownSpikeF.rotation.x = 0.26;
        animGroup.add(crownSpikeF);

        const crownSpikeB = makeMesh('hammer_crown_horn_b', finialGeo, matBrass);
        crownSpikeB.position.set(0, L.headTopY + 0.014 * S, -L.headHalfZ * 0.72);
        crownSpikeB.rotation.x = -0.26;
        animGroup.add(crownSpikeB);
        finialGeo.dispose();
    }

    const runeMat = makeCanvasDecal('mat_wh_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.50, h * 0.84);
        ctx2d.moveTo(w * 0.24, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.34);
        ctx2d.moveTo(w * 0.28, h * 0.52);
        ctx2d.lineTo(w * 0.50, h * 0.68);
        ctx2d.lineTo(w * 0.72, h * 0.52);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.32, metalness: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const decalSize = Math.min(L.headLenZ * 0.26, L.headH * 0.42);
    mountSurfaceDecal('hammer_rune_decal_l', cheekHosts.l, runeMat, [decalSize, decalSize], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('hammer_rune_decal_r', cheekHosts.r, runeMat, [decalSize, decalSize], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const prongAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (const [i, ang] of prongAngles.entries()) {
        const px0 = Math.cos(ang) * 0.056 * S;
        const pz0 = Math.sin(ang) * 0.068 * S;
        const px1 = Math.cos(ang) * 0.036 * S;
        const pz1 = Math.sin(ang) * 0.044 * S;
        const prong = makeStrutBetween(
            `hammer_crown_prong_${i}`,
            [px0, L.headTopY + 0.012 * S, pz0],
            [px1, L.coreY + 0.022 * S, pz1],
            [0.014 * S, 0.008 * S],
            matIron,
            { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
        animGroup.add(prong);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    const coreMesh = makeMesh('weapon_core_gem', coreGeo, matCore, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    if (L.hasBands) {
        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.015 * S, -0.142 * S, -0.018 * S]
        ], [0.018 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headMesh, { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}