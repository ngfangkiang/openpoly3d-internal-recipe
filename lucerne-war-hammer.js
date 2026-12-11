// Asset: lucerne_war_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed Swiss Lucerne polehammer with 4-pronged crown face (+Z), curved armor-piercing fluke (-Z),
// quadrangular top awl spike (+Y), optional rondel guard, caged forge-core, and skinned heraldic tassel.

export const meta = {
    id: 'lucerne_war_hammer',
    name: 'Lucerne War Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'polearm', 'lucerne', 'knight', 'dwarf_veteran', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.12, max: 1.64, step: 0.06 },
        headMass: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasRondelGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Swiss Guard Lucerne', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.38, headMass: 1.0, hasRondelGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Polehammer', values: { rarity: 'rare', accentColor: '', shaftLength: 1.14, headMass: 0.84, hasRondelGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Siege Lucerne', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.62, headMass: 1.22, hasRondelGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Lucerne', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.44, headMass: 1.06, hasRondelGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Bec-de-Corbin', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.26, headMass: 1.18, hasRondelGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'medieval_iron_halberd', 'knight_war_mace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.12, 1.64, 1.38);
    const headMass = clamp(options.headMass, 0.82, 1.24, 1.0);
    const hasRondelGuard = options.hasRondelGuard !== undefined ? Boolean(options.hasRondelGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headMass, hasRondelGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#C2CDD8', brass: '#9AA4B2', iron: '#353C46', wood: '#7C5331', grip: '#4B3221', cloth: '#2F6FD6', glow: '#38B6FF' },
        epic: { steel: '#B9C6D8', brass: '#6D5B8E', iron: '#282C38', wood: '#5E3D28', grip: '#3A2838', cloth: '#8B4FD9', glow: '#A371F7' },
        legendary: { steel: '#D8E2EC', brass: '#D4A24C', iron: '#343B44', wood: '#7E522D', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const hm = headMass * S;
    const headCenterY = shaftLen * 0.56;
    const shaftBotY = -shaftLen * 0.44;
    const socketH = 0.132 * hm;
    const cageH = 0.072 * hm;
    const spikeBaseY = headCenterY + socketH * 0.5 + cageH;
    const spikeLen = 0.285 * hm;

    const L = strictLayout({
        S, hm, shaftLen, headCenterY, shaftBotY,
        buttTipY: shaftBotY - 0.125 * S,
        rShaft: 0.0235 * S,
        rGrip: 0.0265 * S,
        gripHalfLen: 0.135 * S,
        offhandY: -0.34 * S,
        offhandHalfLen: 0.095 * S,
        rondelY: 0.195 * S,
        rRondel: 0.078 * S,
        socketW: 0.088 * hm,
        socketH,
        socketD: 0.108 * hm,
        cageH,
        hammerNeckLen: 0.082 * hm,
        hammerBlockW: 0.092 * hm,
        hammerBlockH: 0.098 * hm,
        hammerBlockD: 0.056 * hm,
        prongLen: 0.056 * hm,
        rProng: 0.022 * hm,
        flukeLen: 0.225 * hm,
        flukeThickX: 0.036 * hm,
        langetLen: Math.min(0.42 * S, headCenterY - 0.24 * S),
        spikeBaseY,
        spikeLen,
        spikeTipY: spikeBaseY + spikeLen + 0.018 * hm,
        rCore: 0.030 * hm,
        tasselLen: 0.148 * S
    });

    const matSteel = makeMat('mat_lucerne_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_lucerne_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matIron = makeMat('mat_lucerne_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_lucerne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_lucerne_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.75, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_lucerne_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lucerne_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lucerne_steel) matByName.mat_lucerne_steel.color.set(p.steel);
        if (matByName.mat_lucerne_brass) matByName.mat_lucerne_brass.color.set(p.brass);
        if (matByName.mat_lucerne_iron) matByName.mat_lucerne_iron.color.set(p.iron);
        if (matByName.mat_lucerne_wood) matByName.mat_lucerne_wood.color.set(p.wood);
        if (matByName.mat_lucerne_grip) matByName.mat_lucerne_grip.color.set(p.grip);
        if (matByName.mat_lucerne_cloth) matByName.mat_lucerne_cloth.color.set(p.cloth);
        if (matByName.mat_lucerne_gem) {
            matByName.mat_lucerne_gem.color.set(g);
            setDayEmissive(matByName.mat_lucerne_gem, g, 0.32);
            setNightEmissive(matByName.mat_lucerne_gem, g, 1.5);
        }
    });

    // 1. Hardwood Octagonal Shaft & Weighted Steel Butt-Spike (Queue)
    const shaftSeg = lodSeg(10, 8);
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY],
        [L.rShaft * 0.98, L.offhandY],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 1.06, L.headCenterY - 0.04 * S],
        [L.rShaft * 1.04, L.headCenterY + 0.03 * S],
        [0, L.headCenterY + 0.03 * S]
    ], shaftSeg);
    animGroup.add(markNamedPart(makeMesh('lucerne_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttTipY],
        [0.008 * S, L.buttTipY + 0.022 * S],
        [L.rShaft * 1.24, L.shaftBotY - 0.018 * S],
        [L.rShaft * 1.38, L.shaftBotY + 0.004 * S],
        [L.rShaft * 1.18, L.shaftBotY + 0.024 * S],
        [L.rShaft * 1.14, L.shaftBotY + 0.068 * S],
        [0, L.shaftBotY + 0.068 * S]
    ], lodSeg(12, 8)), 0.14);
    animGroup.add(markNamedPart(makeMesh('lucerne_butt_spike', buttGeo, matSteel)));
    buttGeo.dispose();

    // 2. Primary Ergonomic Grip ([0,0,0]) & Offhand Polearm Grip Wrap
    const makeFerrule = (name, yCenter, rOut, h) => {
        const g = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yCenter - h * 0.5],
            [rOut * 0.94, yCenter - h * 0.5],
            [rOut * 1.12, yCenter - h * 0.18],
            [rOut * 1.12, yCenter + h * 0.18],
            [rOut * 0.94, yCenter + h * 0.5],
            [0, yCenter + h * 0.5]
        ], lodSeg(14, 10)), 0.12);
        animGroup.add(makeMesh(name, g, matBrass));
        g.dispose();
    };

    const primaryWrapGeo = wrapRibbonOnSurface(L.rGrip, -L.gripHalfLen, L.gripHalfLen, {
        turns: 7.5, samples: 84, thickness: 0.0075 * S, width: 0.028 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_primary_wrap', primaryWrapGeo, matGrip)));
    primaryWrapGeo.dispose();
    makeFerrule('grip_ferrule_top', L.gripHalfLen + 0.010 * S, L.rGrip * 1.18, 0.032 * S);
    makeFerrule('grip_ferrule_bot', -L.gripHalfLen - 0.010 * S, L.rGrip * 1.18, 0.032 * S);

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.06, L.offhandY - L.offhandHalfLen, L.offhandY + L.offhandHalfLen, {
        turns: 5.5, samples: 64, thickness: 0.0065 * S, width: 0.026 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();
    makeFerrule('offhand_ferrule_top', L.offhandY + L.offhandHalfLen + 0.009 * S, L.rShaft * 1.24, 0.026 * S);
    makeFerrule('offhand_ferrule_bot', L.offhandY - L.offhandHalfLen - 0.009 * S, L.rShaft * 1.24, 0.026 * S);

    // 3. Optional Sculpted Rondel Handguard (Structure Knob)
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    if (hasRondelGuard) {
        const rondelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.rondelY - 0.012 * S],
            [L.rRondel * 0.55, L.rondelY - 0.012 * S],
            [L.rRondel * 0.92, L.rondelY - 0.008 * S],
            [L.rRondel, L.rondelY],
            [L.rRondel * 0.96, L.rondelY + 0.014 * S],
            [L.rRondel * 0.74, L.rondelY + 0.009 * S],
            [L.rShaft * 1.36, L.rondelY + 0.016 * S],
            [0, L.rondelY + 0.016 * S]
        ], lodSeg(16, 12)), 0.15);
        animGroup.add(markNamedPart(makeMesh('lucerne_rondel_guard', rondelGeo, matSteel)));
        rondelGeo.dispose();

        makeFerrule('rondel_base_collar', L.rondelY - 0.020 * S, L.rShaft * 1.38, 0.024 * S);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const riv = makeMesh(`rondel_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(ang) * L.rRondel * 0.78, L.rondelY + 0.011 * S, Math.sin(ang) * L.rRondel * 0.78);
            animGroup.add(riv);
        }
    }

    // 4. Reinforced Steel Langets & Domed Brass Rivets
    const langetTopY = L.headCenterY - L.socketH * 0.36;
    const langetMidY = langetTopY - L.langetLen * 0.5;
    const langetSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.langetLen, 0.022 * S, 0.004 * S, 2, 2.4));
    const langetFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.langetLen, 0.014 * S, 0.004 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const lx = makeMesh(`langet_${sgn > 0 ? 'px' : 'nx'}`, langetSideGeo, matIron);
        lx.position.set(sgn * (L.rShaft + 0.002 * S), langetMidY, 0);
        animGroup.add(lx);

        const lz = makeMesh(`langet_${sgn > 0 ? 'pz' : 'nz'}`, langetFrontGeo, matIron);
        lz.position.set(0, langetMidY, sgn * (L.rShaft + 0.002 * S));
        animGroup.add(lz);

        for (let r = 0; r < 2; r++) {
            const ry = langetTopY - L.langetLen * (0.28 + r * 0.46);
            const rvx = makeMesh(`langet_rivet_x_${sgn > 0 ? 'l' : 'r'}_${r}`, rivetGeo, matBrass);
            rvx.position.set(sgn * (L.rShaft + 0.009 * S), ry, 0);
            animGroup.add(rvx);
        }
    }
    langetSideGeo.dispose();
    langetFrontGeo.dispose();
    makeFerrule('langet_lower_band', langetTopY - L.langetLen + 0.016 * S, L.rShaft * 1.32, 0.028 * S);

    // 5. Central Hammer Socket Housing & Cheek Heraldry Decals
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.014 * hm, 2, 2.5), 0.14);
    const socketMesh = markNamedPart(makeMesh('lucerne_head_socket', socketGeo, matIron));
    socketMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    makeFerrule('head_collar_lower', L.headCenterY - L.socketH * 0.52, L.socketW * 0.56, 0.030 * hm);
    makeFerrule('head_collar_upper', L.headCenterY + L.socketH * 0.50, L.socketW * 0.52, 0.026 * hm);

    const crestMat = makeCanvasDecal('mat_lucerne_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.cloth;
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(w * 0.41, h * 0.18, w * 0.18, h * 0.64);
        ctx2d.fillRect(w * 0.18, h * 0.41, w * 0.64, h * 0.18);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.24 });
    mountSurfaceDecal('socket_crest_l', socketMesh, crestMat, [0.068 * hm, 0.072 * hm], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('socket_crest_r', socketMesh, crestMat, [0.068 * hm, 0.072 * hm], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Four-Pronged Crowned Hammer Face (+Z)
    const neckZ = L.socketD * 0.42 + L.hammerNeckLen * 0.5;
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.74, L.socketH * 0.64, L.hammerNeckLen + 0.02 * hm, 0.012 * hm, 2, 2.4), 0.14);
    const neckMesh = makeMesh('hammer_neck', neckGeo, matBrass);
    neckMesh.position.set(0, L.headCenterY, neckZ);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const blockZ = neckZ + L.hammerNeckLen * 0.5 + L.hammerBlockD * 0.42;
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hammerBlockW, L.hammerBlockH, L.hammerBlockD, 0.013 * hm, 2, 2.5), 0.16);
    const blockMesh = markNamedPart(makeMesh('hammer_striking_block', blockGeo, matSteel));
    blockMesh.position.set(0, L.headCenterY, blockZ);
    animGroup.add(blockMesh);
    blockGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rProng, 0.006 * hm],
        [L.rProng * 0.78, L.prongLen * 0.48],
        [L.rProng * 0.24, L.prongLen * 0.92],
        [0, L.prongLen]
    ], 4)), 0.16);
    const prongBaseZ = blockZ + L.hammerBlockD * 0.36;
    let prongIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const prong = makeMesh(`hammer_prong_${prongIdx++}`, prongGeo, matSteel);
            prong.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.25);
            prong.position.set(sx * L.hammerBlockW * 0.24, L.headCenterY + sy * L.hammerBlockH * 0.24, prongBaseZ);
            animGroup.add(prong);
        }
    }
    prongGeo.dispose();

    // 7. Curved Armor-Piercing Fluke / Raven's Beak (-Z)
    const fl = L.flukeLen;
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * hm, 0.044 * hm],
        [-fl * 0.28, 0.048 * hm],
        [-fl * 0.62, 0.032 * hm],
        [-fl * 0.88, -0.004 * hm],
        [-fl, -0.056 * hm],
        [-fl * 0.78, -0.032 * hm],
        [-fl * 0.46, -0.014 * hm],
        [-fl * 0.18, -0.028 * hm],
        [0.015 * hm, -0.038 * hm]
    ], L.flukeThickX, 0.010 * hm, { axis: 'x', cornerRadius: 0.007 * hm, bevelSegments: 2 }), 0.16);
    const flukeMesh = markNamedPart(makeMesh('lucerne_fluke_beak', flukeGeo, matSteel));
    flukeMesh.position.set(0, L.headCenterY, -L.socketD * 0.40);
    animGroup.add(flukeMesh);
    flukeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * hm, 0.052 * hm],
        [-fl * 0.34, 0.056 * hm],
        [-fl * 0.66, 0.038 * hm],
        [-fl * 0.32, 0.028 * hm],
        [0.010 * hm, 0.030 * hm]
    ], L.flukeThickX * 0.56, 0.006 * hm, { axis: 'x', cornerRadius: 0.005 * hm, bevelSegments: 2 }), 0.14);
    const spineMesh = makeMesh('lucerne_fluke_spine', spineGeo, matBrass);
    spineMesh.position.set(0, L.headCenterY, -L.socketD * 0.40);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // 8. Caged Energy Core (core_pivot) & Quadrangular Top Awl Spike (+Y)
    const coreY = L.headCenterY + L.socketH * 0.5 + L.cageH * 0.5;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    corePivot.add(makeMesh('lucerne_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rBot = L.socketW * 0.42;
        const rTop = L.socketW * 0.32;
        makeStrutBetween(`core_cage_strut_${i + 1}`,
            [Math.cos(ang) * rBot, L.headCenterY + L.socketH * 0.42, Math.sin(ang) * rBot],
            [Math.cos(ang) * rTop, L.spikeBaseY + 0.008 * hm, Math.sin(ang) * rTop],
            [0.008 * hm, 0.007 * hm], matBrass, { embed: 0.010 * hm, radialSeg: 6, parent: animGroup }
        );
    }

    const spikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spikeBaseY - 0.012 * hm],
        [L.socketW * 0.40, L.spikeBaseY - 0.012 * hm],
        [L.socketW * 0.46, L.spikeBaseY + 0.006 * hm],
        [L.socketW * 0.30, L.spikeBaseY + 0.026 * hm],
        [0, L.spikeBaseY + 0.026 * hm]
    ], lodSeg(12, 8)), 0.14);
    animGroup.add(makeMesh('spike_base_collar', spikeCollarGeo, matBrass));
    spikeCollarGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.spikeLen, 0.044 * hm, 0.036 * hm, 0.036 * hm, 0.18), 0.16);
    const spikeMesh = markNamedPart(makeMesh('lucerne_top_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, L.spikeBaseY + 0.018 * hm, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    // 9. Skinned Heraldic Banneret Tassel under Rear Socket Collar
    const ringPos = [0, L.headCenterY - L.socketH * 0.58, -(L.rShaft + 0.018 * S)];
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const tasselRing = makeMesh('tassel_hanger_ring', ringGeo, matBrass);
    tasselRing.position.set(ringPos[0], ringPos[1], ringPos[2]);
    tasselRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ringPos[0], ringPos[1] - 0.008 * S, ringPos[2]], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('lucerne_banner_tassel', [
        [0, 0, 0],
        [0.005 * S, -L.tasselLen * 0.48, -0.012 * S],
        [0.009 * S, -L.tasselLen, -0.020 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }
    rivetGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.spikeTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_lucerne_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}