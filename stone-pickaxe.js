// Asset: stone_pickaxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi stone pickaxe with chiseled layered head, forged iron collars,
// rawhide X-lashings, embedded ore crystal core, and optional skinned rope lanyard.

export const meta = {
    id: 'stone_pickaxe',
    name: 'Stone Pickaxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'mining_tool', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'pickaxe', 'stone', 'mining', 'dwarf', 'survival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        stoneType: { type: 'select', group: 'style', default: 'granite', options: ['granite', 'basalt', 'moss_flint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.92, step: 0.04 },
        headSpan: { type: 'number', group: 'proportion', default: 0.52, min: 0.40, max: 0.66, step: 0.04 },
        hasRopeLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Prospector', values: { stoneType: 'granite', accentColor: '', shaftLength: 0.72, headSpan: 0.52, hasRopeLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Handpick', values: { stoneType: 'granite', accentColor: '', shaftLength: 0.56, headSpan: 0.40, hasRopeLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Deepcore Mattock', values: { stoneType: 'basalt', accentColor: '#FF9E2C', shaftLength: 0.92, headSpan: 0.66, hasRopeLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Vein Pick', values: { stoneType: 'basalt', accentColor: '#00E5FF', shaftLength: 0.76, headSpan: 0.54, hasRopeLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flint Adze Pick', values: { stoneType: 'moss_flint', accentColor: '#FF9E2C', shaftLength: 0.64, headSpan: 0.62, hasRopeLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mining_lantern', 'wooden_ore_cart', 'dwarf_miner_helmet', 'iron_mining_shovel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const stoneType = pick(options.stoneType, ['granite', 'basalt', 'moss_flint'], 'granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.56, 0.92, 0.72);
    const headSpan = clamp(options.headSpan, 0.40, 0.66, 0.52);
    const hasRopeLanyard = options.hasRopeLanyard !== undefined ? Boolean(options.hasRopeLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ stoneType, accentColor, shaftLength, headSpan, hasRopeLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        granite: { stone: '#7A828E', chip: '#9AA3B0', wood: '#9C6B3F', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', rope: '#C8A878', glow: '#FF9E2C' },
        basalt: { stone: '#4E5560', chip: '#6D7684', wood: '#7D512D', leather: '#472D1B', iron: '#2E343D', brass: '#C99642', rope: '#B59668', glow: '#00E5FF' },
        moss_flint: { stone: '#68786C', chip: '#8C9E8E', wood: '#8E6238', leather: '#52361F', iron: '#3C434B', brass: '#D4A24C', rope: '#C4AA7A', glow: '#66E080' }
    };
    const pal = PALETTES[stoneType] || PALETTES.granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.24 * S;
    const headY = (shaftLength - 0.14) * S;
    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        shaftTopY: headY + 0.095 * S,
        rShaftBase: 0.025 * S,
        rShaftTop: 0.033 * S,
        headY,
        headSpan: headSpan * S,
        halfSpan: headSpan * 0.5 * S,
        headThickX: 0.088 * S,
        headHeightY: 0.118 * S,
        eyeW: 0.104 * S,
        eyeH: 0.128 * S,
        eyeD: 0.126 * S,
        rRivet: 0.011 * S,
        offhandY: Math.min(headY - 0.18 * S, 0.26 * S)
    });

    const matStone = makeMat('mat_pick_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle' });
    const matStoneChip = makeMat('mat_pick_stone_chip', 'stone_mineral', { color: pal.chip, roughness: 0.82, metalness: 0.04, weathering: 'subtle' });
    const matWood = makeMat('mat_pick_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_pick_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_pick_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_pick_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_pick_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matOre = makeMat('mat_pick_ore', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.stoneType] || PALETTES.granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pick_stone) matByName.mat_pick_stone.color.set(p.stone);
        if (matByName.mat_pick_stone_chip) matByName.mat_pick_stone_chip.color.set(p.chip);
        if (matByName.mat_pick_wood) matByName.mat_pick_wood.color.set(p.wood);
        if (matByName.mat_pick_leather) matByName.mat_pick_leather.color.set(p.leather);
        if (matByName.mat_pick_iron) matByName.mat_pick_iron.color.set(p.iron);
        if (matByName.mat_pick_rope) matByName.mat_pick_rope.color.set(p.rope);
        if (matByName.mat_pick_ore) {
            matByName.mat_pick_ore.color.set(g);
            setDayEmissive(matByName.mat_pick_ore, g, 0.30);
            setNightEmissive(matByName.mat_pick_ore, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'pickaxe_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftStartY = gripRes.topY - 0.018 * S;
    const shaftH = L.shaftTopY - shaftStartY;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 0.98, 0],
        [L.rShaftBase * 1.06, shaftH * 0.08],
        [L.rShaftBase * 0.94, shaftH * 0.32],
        [L.rShaftBase * 1.02, shaftH * 0.62],
        [L.rShaftTop * 1.05, shaftH * 0.84],
        [L.rShaftTop * 1.12, shaftH * 0.94],
        [L.rShaftTop * 0.96, shaftH],
        [0, shaftH]
    ], 14, [1.0, 1.0, 1.18]);
    const shaftMesh = markNamedPart(makeMesh('pickaxe_wood_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaftBase * 1.16, L.offhandY - 0.055 * S, L.offhandY + 0.055 * S, {
        turns: 3.5, samples: 40, thickness: 0.008 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('pickaxe_offhand_wrap', offhandWrapGeo, matLeather));
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftTop * 2.55, 0.052 * S, L.rShaftTop * 2.95, 0.012 * S, 2, 2.4));
    const lowerCollar = markNamedPart(makeMesh('pickaxe_neck_collar', lowerCollarGeo, matIron));
    lowerCollar.position.set(0, L.headY - L.headHeightY * 0.62, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const brassBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftTop * 2.68, 0.018 * S, L.rShaftTop * 3.08, 0.006 * S, 2, 2.4));
    const brassBand = makeMesh('pickaxe_neck_brass_ring', brassBandGeo, matBrass);
    brassBand.position.set(0, L.headY - L.headHeightY * 0.82, 0);
    animGroup.add(brassBand);
    brassBandGeo.dispose();

    const hs = L.halfSpan;
    const hh = L.headHeightY * 0.5;
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hs * 0.94, -hh * 0.88],
        [-hs * 0.52, -hh * 0.42],
        [-hs * 0.18, -hh * 0.92],
        [hs * 0.18, -hh * 0.92],
        [hs * 0.54, -hh * 0.36],
        [hs * 1.0, -hh * 0.72],
        [hs * 0.78, hh * 0.24],
        [hs * 0.36, hh * 0.84],
        [0, hh * 1.05],
        [-hs * 0.38, hh * 0.86],
        [-hs * 0.82, hh * 0.46],
        [-hs * 0.98, -hh * 0.22]
    ], L.headThickX, 0.016 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2, creaseDeg: 38 }), 0.16);
    const headMesh = markNamedPart(makeMesh('pickaxe_stone_head', headGeo, matStone));
    headMesh.position.set(0, L.headY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const chipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hs * 0.46, -hh * 0.26],
        [hs * 0.96, -hh * 0.64],
        [hs * 0.76, hh * 0.18],
        [hs * 0.38, hh * 0.54]
    ], L.headThickX * 0.56, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, creaseDeg: 36 }), 0.18);
    const frontChip = markNamedPart(makeMesh('pickaxe_knapped_tip', chipGeo, matStoneChip));
    frontChip.position.set(0, L.headY, 0);
    animGroup.add(frontChip);
    chipGeo.dispose();

    const adzeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hs * 0.96, -hh * 0.82],
        [-hs * 0.54, -hh * 0.36],
        [-hs * 0.46, hh * 0.52],
        [-hs * 0.84, hh * 0.40],
        [-hs * 1.0, -hh * 0.18]
    ], L.headThickX * 1.14, 0.011 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, creaseDeg: 36 }), 0.16);
    const rearAdze = markNamedPart(makeMesh('pickaxe_rear_adze', adzeGeo, matStoneChip));
    rearAdze.position.set(0, L.headY, 0);
    animGroup.add(rearAdze);
    adzeGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW, L.eyeH, L.eyeD, 0.015 * S, 2, 2.45));
    const eyeSocket = markNamedPart(makeMesh('pickaxe_iron_eye', eyeGeo, matIron));
    eyeSocket.position.set(0, L.headY, 0);
    animGroup.add(eyeSocket);
    eyeGeo.dispose();

    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.eyeH * 0.76, L.eyeD * 0.82, 0.006 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    let rightCheekPlate = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const plate = makeMesh(`pickaxe_cheek_plate_${tag}`, cheekPlateGeo, matIron);
        plate.position.set(sx * (L.eyeW * 0.5 + 0.004 * S), L.headY, 0);
        animGroup.add(plate);
        if (sx > 0) rightCheekPlate = plate;

        const sideFacetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hs * 0.46, -hh * 0.32],
            [hs * 0.50, -hh * 0.28],
            [hs * 0.34, hh * 0.56],
            [-hs * 0.36, hh * 0.54]
        ], 0.018 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const sideFacet = makeMesh(`pickaxe_stone_ridge_${tag}`, sideFacetGeo, matStoneChip);
        sideFacet.position.set(sx * (L.headThickX * 0.48), L.headY + 0.004 * S, 0);
        animGroup.add(sideFacet);
        sideFacetGeo.dispose();

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`pickaxe_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.eyeW * 0.5 + 0.012 * S), L.headY + sz * (L.eyeH * 0.24), sz * (L.eyeD * 0.26));
            animGroup.add(riv);
        }

        const lashPts = [
            [sx * (L.rShaftTop * 1.05), L.headY - L.headHeightY * 0.72, -L.eyeD * 0.38],
            [sx * (L.eyeW * 0.56), L.headY - L.headHeightY * 0.15, 0],
            [sx * (L.eyeW * 0.52), L.headY + L.headHeightY * 0.44, L.eyeD * 0.44],
            [0, L.headY + L.headHeightY * 0.62, L.eyeD * 0.50]
        ];
        const lashGeo = makeTaperedTube(lashPts, 0.013 * S, 12, 6, { profile: 'strap', aspect: 0.42, capEnds: true });
        animGroup.add(makeMesh(`pickaxe_rawhide_lash_a_${tag}`, lashGeo, matLeather));
        lashGeo.dispose();

        const lashPtsB = [
            [sx * (L.rShaftTop * 1.05), L.headY - L.headHeightY * 0.72, L.eyeD * 0.38],
            [sx * (L.eyeW * 0.56), L.headY - L.headHeightY * 0.15, 0],
            [sx * (L.eyeW * 0.52), L.headY + L.headHeightY * 0.44, -L.eyeD * 0.44],
            [0, L.headY + L.headHeightY * 0.62, -L.eyeD * 0.50]
        ];
        const lashGeoB = makeTaperedTube(lashPtsB, 0.013 * S, 12, 6, { profile: 'strap', aspect: 0.42, capEnds: true });
        animGroup.add(makeMesh(`pickaxe_rawhide_lash_b_${tag}`, lashGeoB, matLeather));
        lashGeoB.dispose();
    }
    cheekPlateGeo.dispose();

    const guildDecalMat = makeCanvasDecal('mat_pick_guild_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.72);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.moveTo(w * 0.28, h * 0.28);
        ctx2d.lineTo(w * 0.72, h * 0.72);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35 });
    if (rightCheekPlate) {
        mountSurfaceDecal('pickaxe_guild_decal', rightCheekPlate, guildDecalMat, [0.068 * S, 0.068 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftTop * 1.75, 0.046 * S, L.rShaftTop * 2.1, 0.008 * S, 2, 2.4));
    const topWedge = markNamedPart(makeMesh('pickaxe_top_wedge', wedgeGeo, matWood));
    topWedge.position.set(0, L.headY + L.eyeH * 0.5 + 0.012 * S, 0);
    animGroup.add(topWedge);
    wedgeGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const crownCradle = makeMesh('pickaxe_ore_cradle', cradleGeo, matBrass);
    crownCradle.position.set(0, L.headY + L.eyeH * 0.5 + 0.036 * S, 0);
    animGroup.add(crownCradle);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + L.eyeH * 0.5 + 0.072 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    }));
    const oreMainGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const oreMain = makeMesh('pickaxe_ore_crystal', oreMainGeo, matOre, false);
    oreMain.scale.set(0.85, 1.32, 0.85);
    corePivot.add(oreMain);
    oreMainGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (const [idx, cfg] of [
        [L.headThickX * 0.44, L.headY + 0.016 * S, hs * 0.34, 0.45],
        [-L.headThickX * 0.44, L.headY - 0.008 * S, -hs * 0.38, -0.55]
    ].entries()) {
        const shard = makeMesh(`pickaxe_vein_shard_${idx + 1}`, shardGeo, matOre, false);
        shard.position.set(cfg[0], cfg[1], cfg[2]);
        shard.rotation.set(cfg[3], 0.3, cfg[3] * 0.6);
        shard.scale.set(0.75, 1.35, 0.75);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    if (hasRopeLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('pickaxe_pommel_ring', ringGeo, matIron);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('pickaxe_rope_lanyard', [
            [0, 0, 0],
            [0.010 * S, -0.062 * S, -0.012 * S],
            [0.016 * S, -0.132 * S, -0.018 * S]
        ], [0.009 * S, 0.011 * S, 0.008 * S], matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round', tubularSeg: 12, radialSeg: 8
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const bead = makeMesh('pickaxe_lanyard_bead', rivetGeo, matBrass);
        bead.position.set(...lanyard.tipLocalPos);
        bead.scale.set(1.45, 1.25, 1.45);
        lanyard.tipBone.add(bead);
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY - L.headHeightY * 0.34, L.halfSpan], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_pickaxe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_pickaxe_head', type: 'box', parentNode: animGroup,
        center: [0, L.headY, 0], halfExtents: [L.eyeW * 0.56, L.headHeightY * 0.62, L.halfSpan * 1.02], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}