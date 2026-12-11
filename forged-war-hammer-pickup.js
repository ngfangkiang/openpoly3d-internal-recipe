// Asset: forged_war_hammer_pickup | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Dwarf-forged two-handed war hammer pickup with ember hearth core, recessed rune fullers & skinned pommel tassel.

export const meta = {
    id: 'forged_war_hammer_pickup',
    name: 'Forged War Hammer Pickup',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'collectible_pickup', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'warhammer', 'forged', 'dwarf', 'blacksmith', 'pickup', 'loot', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.96, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasForgeCrownAndTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emberforge Warhammer', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.78, headWidth: 0.44, hasForgeCrownAndTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ironbound Maul', values: { rarity: 'rare', accentColor: '', shaftLength: 0.58, headWidth: 0.34, hasForgeCrownAndTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Anvil Breaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.96, headWidth: 0.56, hasForgeCrownAndTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Runeforge', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.82, headWidth: 0.46, hasForgeCrownAndTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Froststeel Siege Hammer', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.70, headWidth: 0.52, hasForgeCrownAndTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_forge_anvil', 'runed_tower_shield', 'ember_elixir_flask', 'ironclad_dwarf_smith'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.96, 0.78);
    const headWidth = clamp(options.headWidth, 0.34, 0.56, 0.44);
    const hasForgeCrownAndTassel = options.hasForgeCrownAndTassel !== undefined ? Boolean(options.hasForgeCrownAndTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headWidth, hasForgeCrownAndTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B4C2D0', iron: '#3A414A', brass: '#9AA4B2', wood: '#7A5230', leather: '#4D3220', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#B8C4D8', iron: '#2F3340', brass: '#C28A42', wood: '#5E3C24', leather: '#3F2820', cloth: '#7A3E9D', glow: '#FF6B00' },
        legendary: { steel: '#CDD8E2', iron: '#343A44', brass: '#D4A24C', wood: '#6E4726', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF7A1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headCenterY = (0.14 + shaftLength) * S;
    const headH = 0.245 * S;
    const headW = headWidth * S;
    const headThickX = 0.215 * S;
    const coreY = headCenterY + headH * 0.56;
    const tipFxY = hasForgeCrownAndTassel ? coreY + 0.165 * S : coreY + 0.085 * S;

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.026 * S,
        rShaftBot: 0.025 * S,
        rShaftTop: 0.032 * S,
        shaftLen: shaftLength * S,
        offhandY: (0.14 + shaftLength * 0.52) * S,
        headCenterY,
        headH,
        headW,
        headHalfW: headW * 0.5,
        headThickX,
        panelDepth: 0.024 * S,
        coreY,
        rGem: 0.044 * S,
        rRivet: 0.012 * S,
        tipFxY
    });

    const matSteel = makeMat('mat_hammer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_hammer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_hammer_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_hammer_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_hammer_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_hammer_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_hammer_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hammer_steel) matByName.mat_hammer_steel.color.set(p.steel);
        if (matByName.mat_hammer_iron) matByName.mat_hammer_iron.color.set(p.iron);
        if (matByName.mat_hammer_brass) matByName.mat_hammer_brass.color.set(p.brass);
        if (matByName.mat_hammer_cloth) matByName.mat_hammer_cloth.color.set(p.cloth);
        if (matByName.mat_hammer_ember) {
            matByName.mat_hammer_ember.color.set(g);
            setDayEmissive(matByName.mat_hammer_ember, g, 0.38);
            setNightEmissive(matByName.mat_hammer_ember, g, 1.50);
        }
    });

    // 1. Ergonomic leather-wrapped grip centered at [0, 0, 0] + heavy forged pommel counterweight
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'hammer_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelWeightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripRes.pommelBottomY - 0.036 * S],
        [0.022 * S, gripRes.pommelBottomY - 0.032 * S],
        [0.046 * S, gripRes.pommelBottomY - 0.008 * S],
        [0.042 * S, gripRes.pommelBottomY + 0.018 * S],
        [0, gripRes.pommelBottomY + 0.018 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('hammer_pommel_counterweight', pommelWeightGeo, matIron)));
    pommelWeightGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripRes.topY - 0.014 * S],
        [L.rGrip * 1.48, gripRes.topY - 0.008 * S],
        [L.rGrip * 1.62, gripRes.topY + 0.014 * S],
        [L.rShaftBot * 1.24, gripRes.topY + 0.038 * S],
        [0, gripRes.topY + 0.038 * S]
    ], 10));
    animGroup.add(markNamedPart(makeMesh('hammer_grip_collar', lowerCollarGeo, matBrass)));
    lowerCollarGeo.dispose();

    // 2. Reinforced octagonal oak haft + upper offhand leather wrap + riveted iron langets
    const shaftBotY = gripRes.topY - 0.012 * S;
    const shaftTopY = L.headCenterY + L.headH * 0.44;
    const haftGeo = makeLatheProfile([
        [0, shaftBotY],
        [L.rShaftBot, shaftBotY],
        [L.rShaftBot * 1.06, L.offhandY - 0.08 * S],
        [L.rShaftTop * 0.96, L.offhandY + 0.08 * S],
        [L.rShaftTop, L.headCenterY - L.headH * 0.45],
        [L.rShaftTop * 1.08, shaftTopY],
        [0, shaftTopY]
    ], 8);
    animGroup.add(markNamedPart(makeMesh('hammer_oak_haft', haftGeo, matWood)));
    haftGeo.dispose();

    const offhandWrapY0 = L.offhandY - 0.075 * S;
    const offhandWrapY1 = L.offhandY + 0.075 * S;
    const offhandRibbonGeo = wrapRibbonOnSurface(L.rShaftTop * 0.98, offhandWrapY0, offhandWrapY1, {
        turns: 4.5, samples: 48, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('hammer_offhand_wrap', offhandRibbonGeo, matLeather)));
    offhandRibbonGeo.dispose();

    for (const [idx, yBand] of [offhandWrapY0 - 0.006 * S, offhandWrapY1 + 0.006 * S].entries()) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yBand - 0.011 * S],
            [L.rShaftTop * 1.24, yBand - 0.011 * S],
            [L.rShaftTop * 1.30, yBand],
            [L.rShaftTop * 1.24, yBand + 0.011 * S],
            [0, yBand + 0.011 * S]
        ], 10));
        animGroup.add(makeMesh(`hammer_offhand_ferrule_${idx + 1}`, ringGeo, matBrass));
        ringGeo.dispose();
    }

    const langetLen = Math.min(0.24 * S, L.shaftLen * 0.34);
    const langetCenterY = L.headCenterY - L.headH * 0.52 - langetLen * 0.42;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, langetLen, 0.016 * S, 0.005 * S, 2, 2.5));
    const smallRivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const langet = makeMesh(`hammer_iron_langet_${tag}`, langetGeo, matIron);
        langet.position.set(0, langetCenterY, sz * (L.rShaftTop * 0.95));
        animGroup.add(langet);
        for (const [ri, ry] of [-0.28, 0.22].entries()) {
            const riv = makeMesh(`hammer_langet_rivet_${tag}_${ri + 1}`, smallRivetGeo, matBrass);
            riv.position.set(0, langetCenterY + ry * langetLen, sz * (L.rShaftTop * 0.95 + 0.008 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();
    smallRivetGeo.dispose();

    // 3. Stepped socket collars anchoring the forged hammer head
    const lowerSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.68, 0.056 * S, L.headW * 0.42, 0.012 * S, 2, 2.45));
    const lowerSocket = markNamedPart(makeMesh('hammer_lower_socket', lowerSocketGeo, matIron));
    lowerSocket.position.set(0, L.headCenterY - L.headH * 0.50, 0);
    animGroup.add(lowerSocket);
    lowerSocketGeo.dispose();

    const upperSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.66, 0.048 * S, L.headW * 0.40, 0.012 * S, 2, 2.45));
    const upperSocket = markNamedPart(makeMesh('hammer_upper_socket', upperSocketGeo, matBrass));
    upperSocket.position.set(0, L.headCenterY + L.headH * 0.49, 0);
    animGroup.add(upperSocket);
    upperSocketGeo.dispose();

    // 4. Primary forged hammer head: central eye block + heavy flared front striking block + beveled rear poll
    const waistHalfZ = L.headHalfW * 0.46;
    const waistHalfY = L.headH * 0.45;
    const coreBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-waistHalfZ, -waistHalfY], [waistHalfZ, -waistHalfY],
        [waistHalfZ * 1.12, -waistHalfY * 0.55], [waistHalfZ * 1.12, waistHalfY * 0.55],
        [waistHalfZ, waistHalfY], [-waistHalfZ, waistHalfY],
        [-waistHalfZ * 1.12, waistHalfY * 0.55], [-waistHalfZ * 1.12, -waistHalfY * 0.55]
    ], L.headThickX, 0.016 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
    const coreBlock = markNamedPart(makeMesh('hammer_head_core', coreBlockGeo, matIron));
    coreBlock.position.set(0, L.headCenterY, 0);
    animGroup.add(coreBlock);
    coreBlockGeo.dispose();

    const frontStartZ = waistHalfZ * 0.78;
    const frontEndZ = L.headHalfW;
    const strikeHalfY = L.headH * 0.56;
    const frontBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [frontStartZ, -waistHalfY * 0.90],
        [frontEndZ - 0.022 * S, -strikeHalfY],
        [frontEndZ, -strikeHalfY * 0.74],
        [frontEndZ, strikeHalfY * 0.74],
        [frontEndZ - 0.022 * S, strikeHalfY],
        [frontStartZ, waistHalfY * 0.90]
    ], L.headThickX * 1.16, 0.018 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const frontBlock = markNamedPart(makeMesh('hammer_striking_head_f', frontBlockGeo, matSteel));
    frontBlock.position.set(0, L.headCenterY, 0);
    animGroup.add(frontBlock);
    frontBlockGeo.dispose();

    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.94, strikeHalfY * 1.44, 0.036 * S, 0.012 * S, 2, 2.35));
    const frontPlate = markNamedPart(makeMesh('hammer_anvil_face_f', frontPlateGeo, matSteel));
    frontPlate.position.set(0, L.headCenterY, frontEndZ + 0.014 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const rearStartZ = -waistHalfZ * 0.78;
    const rearEndZ = -L.headHalfW * 0.96;
    const rearHalfY = L.headH * 0.50;
    const rearBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [rearStartZ, -waistHalfY * 0.88],
        [rearEndZ + 0.032 * S, -rearHalfY],
        [rearEndZ, -rearHalfY * 0.56],
        [rearEndZ, rearHalfY * 0.56],
        [rearEndZ + 0.032 * S, rearHalfY],
        [rearStartZ, waistHalfY * 0.88]
    ], L.headThickX * 1.04, 0.016 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const rearBlock = markNamedPart(makeMesh('hammer_poll_head_b', rearBlockGeo, matSteel));
    rearBlock.position.set(0, L.headCenterY, 0);
    animGroup.add(rearBlock);
    rearBlockGeo.dispose();

    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.78, rearHalfY * 1.06, 0.032 * S, 0.010 * S, 2, 2.35));
    const rearCap = markNamedPart(makeMesh('hammer_poll_cap_b', rearCapGeo, matBrass));
    rearCap.position.set(0, L.headCenterY, rearEndZ - 0.012 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    // 5. Twin recessed rune fuller panels + inlaid ember bars + brass collar bands + chunky rivets
    const fullerH = L.headH * 0.54;
    const fullerLenZ = waistHalfZ * 1.52;
    const emberBarGeo = makeRoundedBox(0.008 * S, fullerH * 0.44, fullerLenZ * 0.52, 0.003 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.panelDepth, fullerH, fullerLenZ, 0.014 * S, 0.011 * S, 0.005 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const panel = markNamedPart(makeMesh(`hammer_rune_panel_${sideTag}`, panelGeo, matBrass));
        panel.position.set(sx * (L.headThickX * 0.50 + L.panelDepth * 0.42), L.headCenterY, 0);
        animGroup.add(panel);
        panelGeo.dispose();

        const emberBar = makeMesh(`hammer_ember_inlay_${sideTag}`, emberBarGeo, matEmber, false);
        emberBar.position.set(sx * (L.headThickX * 0.50 + L.panelDepth * 0.54), L.headCenterY, 0);
        animGroup.add(emberBar);
    }
    emberBarGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.08, L.headH * 0.96, 0.034 * S, 0.008 * S, 2, 2.45));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const zBand = sz * (waistHalfZ * 0.88);
        const band = makeMesh(`hammer_brass_band_${zTag}`, bandGeo, matBrass);
        band.position.set(0, L.headCenterY, zBand);
        animGroup.add(band);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            for (const [ri, sy] of [-1, 1].entries()) {
                const riv = makeMesh(`hammer_head_rivet_${xTag}_${zTag}_${ri + 1}`, rivetGeo, matSteel);
                riv.position.set(sx * (L.headThickX * 0.54 + 0.004 * S), L.headCenterY + sy * (L.headH * 0.30), zBand);
                animGroup.add(riv);
            }
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // 6. Dwarven forge crest decal mounted on unobstructed outer striking-head flanks (+X and -X)
    const runeDecalMat = makeCanvasDecal('mat_hammer_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.48);
        ctx2d.lineTo(w * 0.62, h * 0.48);
        ctx2d.lineTo(w * 0.62, h * 0.84);
        ctx2d.lineTo(w * 0.38, h * 0.84);
        ctx2d.lineTo(w * 0.38, h * 0.48);
        ctx2d.lineTo(w * 0.24, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, transparent: true });

    const decalW = Math.min(0.088 * S, (frontEndZ - frontStartZ) * 0.55);
    const decalH = L.headH * 0.48;
    mountSurfaceDecal('hammer_crest_decal_l', frontBlock, runeDecalMat, [decalW, decalH], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('hammer_crest_decal_r', frontBlock, runeDecalMat, [decalW, decalH], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Standard energy core_pivot nestled in the top forge hearth
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('hammer_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    // 8. Structure knob: sculpted forged crown prongs, under-head cheek braces & skinned pommel tassel
    if (hasForgeCrownAndTassel) {
        const crownProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.022 * S, -0.024 * S],
            [0.082 * S, -0.014 * S],
            [0.098 * S, 0.056 * S],
            [0.058 * S, 0.118 * S],
            [0.036 * S, 0.068 * S],
            [0.034 * S, 0.008 * S]
        ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const prong = makeMesh(`hammer_crown_prong_${sz > 0 ? 'f' : 'b'}`, crownProngGeo, matIron);
            prong.position.set(0, L.coreY - 0.010 * S, 0);
            if (sz < 0) prong.rotation.y = Math.PI;
            animGroup.add(prong);
        }
        crownProngGeo.dispose();

        const crownSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.036 * S, 0], [0.036 * S, 0], [0.018 * S, 0.064 * S], [0, 0.098 * S], [-0.018 * S, 0.064 * S]
        ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        const crownSpike = markNamedPart(makeMesh('hammer_crown_finial', crownSpikeGeo, matSteel));
        crownSpike.position.set(0, L.coreY + L.rGem * 1.18, 0);
        animGroup.add(crownSpike);
        crownSpikeGeo.dispose();

        const cheekBraceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.018 * S, -0.072 * S],
            [0.095 * S, 0.012 * S],
            [0.095 * S, 0.028 * S],
            [0.018 * S, 0.028 * S]
        ], 0.052 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        for (const sz of [-1, 1]) {
            const brace = makeMesh(`hammer_cheek_brace_${sz > 0 ? 'f' : 'b'}`, cheekBraceGeo, matBrass);
            brace.position.set(0, L.headCenterY - L.headH * 0.50, 0);
            if (sz < 0) brace.rotation.y = Math.PI;
            animGroup.add(brace);
        }
        cheekBraceGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('hammer_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.044 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.052 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('hammer_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.017 * S, 0.025 * S, 0.009 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Standard weapon sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_war_hammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}