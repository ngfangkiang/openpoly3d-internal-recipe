// Asset: jousting_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'jousting_lance',
    name: 'Royal Jousting Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'mounted_charge', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'jousting', 'knight', 'paladin', 'tournament', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.10 },
        vamplateRadius: { type: 'number', group: 'proportion', default: 0.21, min: 0.16, max: 0.26, step: 0.02 },
        hasPennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tournament Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.55, vamplateRadius: 0.21, hasPennant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Practice Lance', values: { rarity: 'rare', accentColor: '', lanceLength: 1.25, vamplateRadius: 0.16, hasPennant: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Champion Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.85, vamplateRadius: 0.26, hasPennant: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Starlight Jousting Lance', values: { rarity: 'epic', accentColor: '#00E5FF', lanceLength: 1.65, vamplateRadius: 0.22, hasPennant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy War Lance', values: { rarity: 'epic', accentColor: '#FF9E2C', lanceLength: 1.45, vamplateRadius: 0.24, hasPennant: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'armored_warhorse_mount', 'tournament_tilting_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeDiamondBlade,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 1.25, 1.85, 1.55);
    const vamplateRadius = clamp(options.vamplateRadius, 0.16, 0.26, 0.21);
    const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, vamplateRadius, hasPennant, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#C2CEDB', brass: '#9AA6B5', iron: '#343B46', wood: '#9C6B3F', leather: '#523624', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#C6D0E0', brass: '#B68CD4', iron: '#282C38', wood: '#6E4726', leather: '#3C2838', cloth: '#7B3FE4', glow: '#A371F7' },
        legendary: { steel: '#DCE4EC', brass: '#D4A24C', iron: '#323842', wood: '#9C6B3F', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.026 * S,
        buttLen: 0.30 * S,
        rButt: 0.056 * S,
        rVamp: vamplateRadius * S,
        vampH: 0.27 * S,
        shaftLen: lanceLength * S * 0.72,
        rShaftBase: 0.072 * S,
        rShaftTip: 0.028 * S,
        tipLen: 0.28 * S,
        rCore: 0.030 * S,
        pennantLen: 0.34 * S
    });

    const matSteel = makeMat('mat_lance_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_lance_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_lance_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_lance_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_lance_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_lance_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lance_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
        if (matByName.mat_lance_brass) matByName.mat_lance_brass.color.set(p.brass);
        if (matByName.mat_lance_iron) matByName.mat_lance_iron.color.set(p.iron);
        if (matByName.mat_lance_wood) matByName.mat_lance_wood.color.set(p.wood);
        if (matByName.mat_lance_leather) matByName.mat_lance_leather.color.set(p.leather);
        if (matByName.mat_lance_cloth) matByName.mat_lance_cloth.color.set(p.cloth);
        if (matByName.mat_lance_gem) {
            matByName.mat_lance_gem.color.set(g);
            setDayEmissive(matByName.mat_lance_gem, g, 0.35);
            setNightEmissive(matByName.mat_lance_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'lance_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const buttTopY = gripRes.pommelBottomY + 0.028 * S;
    const buttBotY = buttTopY - L.buttLen;
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBotY],
        [L.rButt * 0.62, buttBotY + 0.015 * S],
        [L.rButt * 0.94, buttBotY + L.buttLen * 0.24],
        [L.rButt, buttBotY + L.buttLen * 0.50],
        [L.rButt * 0.84, buttBotY + L.buttLen * 0.78],
        [L.rGrip * 1.38, buttTopY],
        [0, buttTopY]
    ], 18), 0.10);
    animGroup.add(markNamedPart(makeMesh('lance_butt_stock', buttGeo, matWood)));
    buttGeo.dispose();

    const graperY = buttTopY - 0.032 * S;
    const graperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, graperY - 0.026 * S],
        [L.rButt * 0.96, graperY - 0.022 * S],
        [L.rButt * 1.24, graperY - 0.008 * S],
        [L.rButt * 1.24, graperY + 0.010 * S],
        [L.rGrip * 1.46, graperY + 0.026 * S],
        [0, graperY + 0.026 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_graper_ring', graperGeo, matIron)));
    graperGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, buttBotY - 0.042 * S],
        [L.rButt * 0.42, buttBotY - 0.030 * S],
        [L.rButt * 0.76, buttBotY - 0.006 * S],
        [L.rButt * 0.80, buttBotY + 0.024 * S],
        [0, buttBotY + 0.024 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_butt_cap', capGeo, matBrass)));
    capGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`graper_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rButt * 1.18, graperY, Math.sin(ang) * L.rButt * 1.18);
        animGroup.add(riv);
    }

    const vampBaseY = gripRes.topY - 0.012 * S;
    const vampTopY = vampBaseY + L.vampH;
    const vampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vampBaseY + 0.030 * S],
        [L.rVamp * 0.82, vampBaseY + 0.022 * S],
        [L.rVamp * 0.96, vampBaseY + 0.004 * S],
        [L.rVamp, vampBaseY + 0.018 * S],
        [L.rVamp * 0.92, vampBaseY + L.vampH * 0.18],
        [L.rVamp * 0.66, vampBaseY + L.vampH * 0.48],
        [L.rShaftBase * 1.28, vampBaseY + L.vampH * 0.80],
        [L.rShaftBase * 1.12, vampTopY],
        [0, vampTopY]
    ], 24), 0.15);
    animGroup.add(markNamedPart(makeMesh('lance_vamplate_cone', vampGeo, matSteel)));
    vampGeo.dispose();

    const vampRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vampBaseY - 0.002 * S],
        [L.rVamp * 0.94, vampBaseY - 0.002 * S],
        [L.rVamp * 1.045, vampBaseY + 0.012 * S],
        [L.rVamp * 1.03, vampBaseY + 0.034 * S],
        [L.rVamp * 0.92, vampBaseY + 0.036 * S],
        [0, vampBaseY + 0.034 * S]
    ], 24), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_vamplate_rim', vampRimGeo, matBrass)));
    vampRimGeo.dispose();

    const collarBaseY = vampTopY - 0.022 * S;
    const collarTopY = vampTopY + 0.068 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, collarBaseY],
        [L.rShaftBase * 1.24, collarBaseY],
        [L.rShaftBase * 1.32, collarBaseY + 0.026 * S],
        [L.rShaftBase * 1.20, collarTopY - 0.014 * S],
        [L.rShaftBase * 1.06, collarTopY],
        [0, collarTopY]
    ], 18), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_vamplate_collar', collarGeo, matIron)));
    collarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const ribPts = [
            [Math.cos(ang) * L.rVamp * 0.96, vampBaseY + 0.024 * S, Math.sin(ang) * L.rVamp * 0.96],
            [Math.cos(ang) * L.rVamp * 0.67, vampBaseY + L.vampH * 0.48, Math.sin(ang) * L.rVamp * 0.67],
            [Math.cos(ang) * L.rShaftBase * 1.14, vampTopY + 0.006 * S, Math.sin(ang) * L.rShaftBase * 1.14]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.013 * S, 0.011 * S], 10, 8, { profile: 'd_trim', aspect: 0.72 });
        animGroup.add(makeMesh(`vamplate_rib_${i}`, ribGeo, matBrass));
        ribGeo.dispose();
    }

    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25 + Math.PI * 0.125;
        const riv = makeMesh(`vamplate_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rVamp * 0.96, vampBaseY + 0.040 * S, Math.sin(ang) * L.rVamp * 0.96);
        animGroup.add(riv);
    }

    const plaqueW = 0.088 * S;
    const plaqueH = 0.104 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-plaqueW * 0.5, plaqueH * 0.46],
        [plaqueW * 0.5, plaqueH * 0.46],
        [plaqueW * 0.44, -plaqueH * 0.10],
        [0, -plaqueH * 0.52],
        [-plaqueW * 0.44, -plaqueH * 0.10]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const plaqueMesh = markNamedPart(makeMesh('lance_heraldry_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, collarBaseY + 0.044 * S, L.rShaftBase * 1.24);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_lance_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, transparent: false });
    mountSurfaceDecal('lance_heraldry_decal', plaqueMesh, crestMat, [plaqueW * 0.72, plaqueH * 0.68], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.006 * S], parent: animGroup
    });

    const backBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.028 * S, 0.010 * S, 2, 2.5), 0.12);
    const backBoss = makeMesh('lance_back_boss', backBossGeo, matBrass);
    backBoss.position.set(0, collarBaseY + 0.042 * S, -(L.rShaftBase * 1.20));
    animGroup.add(backBoss);
    backBossGeo.dispose();

    const shaftStartY = collarTopY - 0.020 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const evalShaftR = (y) => {
        const t = clamp((y - shaftStartY) / Math.max(0.001, L.shaftLen), 0, 1, 0);
        return L.rShaftBase * (1 - t) + L.rShaftTip * t;
    };

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftStartY],
        [L.rShaftBase * 1.02, shaftStartY + 0.01 * S],
        [evalShaftR(shaftStartY + L.shaftLen * 0.33), shaftStartY + L.shaftLen * 0.33],
        [evalShaftR(shaftStartY + L.shaftLen * 0.66), shaftStartY + L.shaftLen * 0.66],
        [L.rShaftTip * 1.04, shaftEndY - 0.01 * S],
        [0, shaftEndY]
    ], 18), 0.08);
    animGroup.add(markNamedPart(makeMesh('lance_shaft_core', shaftGeo, matWood)));
    shaftGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(
        (y) => evalShaftR(y),
        shaftStartY + 0.04 * S,
        shaftEndY - 0.05 * S,
        { turns: 3.5, samples: 48, thickness: 0.008 * S, width: 0.052 * S, embed: 0.003 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('lance_spiral_ribbon', spiralGeo, matCloth)));
    spiralGeo.dispose();

    const bandFracs = [0.24, 0.54, 0.84];
    const bandNames = ['lance_band_low', 'lance_band_mid', 'lance_band_high'];
    for (let i = 0; i < bandFracs.length; i++) {
        const by = shaftStartY + L.shaftLen * bandFracs[i];
        const br = evalShaftR(by);
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, by - 0.024 * S],
            [br + 0.010 * S, by - 0.022 * S],
            [br + 0.016 * S, by],
            [br + 0.010 * S, by + 0.022 * S],
            [0, by + 0.024 * S]
        ], 16), 0.14);
        animGroup.add(markNamedPart(makeMesh(bandNames[i], bGeo, i === 1 ? matIron : matBrass)));
        bGeo.dispose();

        if (i === 1 && roleProfile.enableEnergyCore) {
            const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
            for (let k = 0; k < 4; k++) {
                const ang = k * Math.PI * 0.5;
                const stud = makeMesh(`lance_rune_stud_${k}`, studGeo, matGem, false);
                stud.position.set(Math.cos(ang) * (br + 0.014 * S), by, Math.sin(ang) * (br + 0.014 * S));
                animGroup.add(stud);
            }
            studGeo.dispose();
        }
    }

    const coreY = shaftEndY + 0.044 * S;
    const coreBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftEndY - 0.018 * S],
        [L.rShaftTip * 1.48, shaftEndY - 0.010 * S],
        [L.rShaftTip * 1.62, shaftEndY + 0.012 * S],
        [L.rShaftTip * 1.24, shaftEndY + 0.022 * S],
        [0, shaftEndY + 0.022 * S]
    ], 16), 0.14);
    animGroup.add(makeMesh('lance_core_pedestal', coreBaseGeo, matBrass));
    coreBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('lance_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const tipSocketBaseY = coreY + 0.036 * S;
    const tipSocketTopY = tipSocketBaseY + 0.056 * S;
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rInner = L.rShaftTip * 1.32;
        const rArch = L.rCore * 1.52;
        const prongGeo = makeTaperedTube([
            [Math.cos(ang) * rInner, shaftEndY + 0.008 * S, Math.sin(ang) * rInner],
            [Math.cos(ang) * rArch, coreY, Math.sin(ang) * rArch],
            [Math.cos(ang) * (L.rShaftTip * 1.15), tipSocketBaseY + 0.014 * S, Math.sin(ang) * (L.rShaftTip * 1.15)]
        ], [0.009 * S, 0.008 * S, 0.008 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`lance_cage_prong_${i}`, prongGeo, matBrass));
        prongGeo.dispose();
    }

    const tipSocketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, tipSocketBaseY],
        [L.rShaftTip * 1.38, tipSocketBaseY + 0.008 * S],
        [L.rShaftTip * 1.46, tipSocketBaseY + 0.028 * S],
        [L.rShaftTip * 1.16, tipSocketTopY],
        [0, tipSocketTopY]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_tip_socket', tipSocketGeo, matIron)));
    tipSocketGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.tipLen, 0.068 * S, 0.078 * S, 0.046 * S, 0.36), 0.15);
    const bladeMesh = markNamedPart(makeMesh('lance_tip_spearhead', bladeGeo, matSteel));
    bladeMesh.position.set(0, tipSocketTopY - 0.014 * S, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.016 * S], [0.062 * S, 0.022 * S], [0.052 * S, 0.048 * S], [0.012 * S, 0.024 * S], [0, 0.026 * S]
    ], 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`lance_tip_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matBrass);
        lug.position.set(0, tipSocketTopY + 0.006 * S, 0);
        if (sz < 0) lug.rotation.y = Math.PI;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    if (hasPennant) {
        const penY = shaftStartY + L.shaftLen * 0.84;
        const penR = evalShaftR(penY);
        const penRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const penRing = makeMesh('lance_pennant_ring', penRingGeo, matBrass);
        penRing.position.set(0, penY, -(penR + 0.018 * S));
        penRing.rotation.y = Math.PI * 0.5;
        animGroup.add(penRing);
        penRingGeo.dispose();

        const penClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.4), 0.12);
        const penClamp = makeMesh('lance_pennant_clamp', penClampGeo, matIron);
        penClamp.position.set(0, penY, -(penR + 0.006 * S));
        animGroup.add(penClamp);
        penClampGeo.dispose();

        const pennantPivot = markNamedPart(makeBonePivot('pennant_pivot', animGroup, [0, penY, -(penR + 0.024 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-45, 45], z: [-35, 35] }
        }));
        const pennant = makeSkinnedTube('lance_pennant_ribbon', [
            [0, 0, 0],
            [0.010 * S, -0.055 * S, -L.pennantLen * 0.36],
            [-0.012 * S, -0.105 * S, -L.pennantLen * 0.72],
            [0.008 * S, -0.135 * S, -L.pennantLen]
        ], [0.054 * S, 0.064 * S, 0.044 * S, 0.014 * S], matCloth, {
            boneCount: 3, bonePrefix: 'pennant', parent: pennantPivot,
            profile: 'ribbon', aspect: 0.14, normalHint: [1, 0, 0]
        });
        for (const b of pennant.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-30, 30], y: [-35, 35], z: [-30, 30] } });
        }
    }

    rivetGeo.dispose();

    const tipTopY = tipSocketTopY - 0.014 * S + L.tipLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.14 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}