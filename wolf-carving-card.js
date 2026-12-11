// Asset: wolf_carving_card | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted tabletop wooden beast card featuring a layered 3D bas-relief wolf head carving, brass corner brackets, stat plaques, and optional display plinth.

export const meta = {
    id: 'wolf_carving_card',
    name: 'Wolf Carving Card',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_card', 'totem_relic'],
    sceneTags: ['card', 'wolf', 'carving', 'tabletop', 'boardgame', 'wood', 'relic', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'ebony_bone', 'birch_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carvingDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        hasBrassFrame: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Wolf Card', values: { woodFinish: 'aged_oak', accentColor: '', carvingDepth: 1.0, hasBrassFrame: true, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Birch Token', values: { woodFinish: 'birch_amber', accentColor: '', carvingDepth: 0.75, hasBrassFrame: false, hasDisplayStand: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Ebony Relic', values: { woodFinish: 'ebony_bone', accentColor: '#FF9E2C', carvingDepth: 1.30, hasBrassFrame: true, hasDisplayStand: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Spirit Card', values: { woodFinish: 'ebony_bone', accentColor: '#00E5FF', carvingDepth: 1.05, hasBrassFrame: true, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pocket Crimson Card', values: { woodFinish: 'aged_oak', accentColor: '#FF3B6B', carvingDepth: 1.15, hasBrassFrame: true, hasDisplayStand: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['carved_raven_card', 'runic_dice_set', 'wooden_totem_stand', 'obsidian_deck_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['aged_oak', 'ebony_bone', 'birch_amber'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carvingDepth = clamp(options.carvingDepth, 0.70, 1.35, 1.0);
    const hasBrassFrame = options.hasBrassFrame !== undefined ? Boolean(options.hasBrassFrame) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, carvingDepth, hasBrassFrame, hasDisplayStand, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        aged_oak: { wood: '#8B5A32', recess: '#4D301A', carving: '#D4B282', darkCarve: '#5A3820', metal: '#D4A24C', glow: '#FF9E2C' },
        ebony_bone: { wood: '#383B44', recess: '#22252C', carving: '#E8DEC8', darkCarve: '#4A4E59', metal: '#B8C4D0', glow: '#00E5FF' },
        birch_amber: { wood: '#B88958', recess: '#6E4A28', carving: '#EFE0C4', darkCarve: '#7A512B', metal: '#C98F3A', glow: '#FF7A29' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardW = 0.28 * S;
    const cardH = 0.40 * S;
    const cardD = 0.032 * S;
    const borderW = 0.024 * S;
    const recessD = 0.011 * S;
    const standSeatY = hasDisplayStand ? 0.034 * S : 0;
    const cardCenterY = standSeatY + cardH * 0.5;
    const zFront = cardD * 0.5;
    const zBack = -cardD * 0.5;
    const zRecessFloor = zFront - recessD;
    const wolfCenterY = cardCenterY + 0.012 * S;
    const reliefScale = carvingDepth * S;

    const L = strictLayout({
        S, cardW, cardH, cardD, borderW, recessD,
        standSeatY, cardCenterY, zFront, zBack, zRecessFloor,
        wolfCenterY, reliefScale,
        rMedallion: 0.068 * S,
        rRivet: 0.0065 * S,
        rEye: 0.0105 * S
    });

    const matWood = makeMat('mat_card_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matRecess = makeMat('mat_card_recess', 'wood_natural', {
        color: pal.recess, roughness: 0.85, metalness: 0.02, microKind: 'wood'
    });
    const matCarving = makeMat('mat_wolf_carving', 'primary_surface', {
        color: pal.carving, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matDarkCarve = makeMat('mat_wolf_accent', 'secondary_trim', {
        color: pal.darkCarve, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_card_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_wolf_eye', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_wood) matByName.mat_card_wood.color.set(p.wood);
        if (matByName.mat_card_recess) matByName.mat_card_recess.color.set(p.recess);
        if (matByName.mat_wolf_carving) matByName.mat_wolf_carving.color.set(p.carving);
        if (matByName.mat_wolf_accent) matByName.mat_wolf_accent.color.set(p.darkCarve);
        if (matByName.mat_card_metal) matByName.mat_card_metal.color.set(p.metal);
        if (matByName.mat_wolf_eye) {
            matByName.mat_wolf_eye.color.set(g);
            setDayEmissive(matByName.mat_wolf_eye, g, 0.35);
            setNightEmissive(matByName.mat_wolf_eye, g, 1.45);
        }
    });

    // 1. Primary Card Slab with Recessed Front Carving Bay
    const slabGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.cardW, L.cardH, L.cardD, L.borderW, L.recessD, 0.005 * S, { upAxis: '+z' })
    );
    const slabMesh = makeMesh('card_slab_body', slabGeo, matWood);
    slabMesh.position.set(0, L.cardCenterY, 0);
    animGroup.add(markNamedPart(slabMesh));
    slabGeo.dispose();

    const linerW = L.cardW - L.borderW * 2 - 0.006 * S;
    const linerH = L.cardH - L.borderW * 2 - 0.006 * S;
    const linerGeo = makeRoundedBox(linerW, linerH, 0.006 * S, 0.002 * S, 1, 2.4);
    const linerMesh = makeMesh('card_recess_liner', linerGeo, matRecess);
    linerMesh.position.set(0, L.cardCenterY, L.zRecessFloor + 0.001 * S);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    // 2. Top Title Plaque & Bottom Stat Plaques with Canvas Decals
    const titlePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    const titlePlaque = makeMesh('card_title_plaque', titlePlaqueGeo, matDarkCarve);
    titlePlaque.position.set(0, L.cardCenterY + L.cardH * 0.5 - 0.036 * S, L.zFront + 0.002 * S);
    animGroup.add(markNamedPart(titlePlaque));
    titlePlaqueGeo.dispose();

    const titleDecalMat = makeCanvasDecal('mat_decal_title', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2414';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6E8CC';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DIRE WOLF', w * 0.5, h * 0.54, w * 0.80);
    }, { width: 256, height: 64, roughness: 0.65, metalness: 0.05 });
    const titleDecal = mountSurfaceDecal('decal_card_title', titlePlaque, titleDecalMat, [0.140 * S, 0.028 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (titleDecal) animGroup.add(titleDecal);

    const makeStatDecalMat = (name, valText, subText, accentHex) => makeCanvasDecal(name, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1B10';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF5E0';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(valText, w * 0.5, h * 0.44, w * 0.72);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(subText, w * 0.5, h * 0.78, w * 0.76);
    }, { width: 128, height: 128, roughness: 0.58, metalness: 0.08 });

    const statPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.012 * S, 0.005 * S, 2, 2.4));
    const statY = L.cardCenterY - L.cardH * 0.5 + 0.044 * S;
    const statOffX = L.cardW * 0.5 - 0.044 * S;

    const atkPlaque = makeMesh('card_stat_atk_plaque', statPlaqueGeo, matDarkCarve);
    atkPlaque.position.set(-statOffX, statY, L.zFront + 0.002 * S);
    animGroup.add(markNamedPart(atkPlaque));
    const atkDecal = mountSurfaceDecal('decal_stat_atk', atkPlaque, makeStatDecalMat('mat_decal_atk', '3', 'ATK', '#E8834A'), [0.046 * S, 0.046 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (atkDecal) animGroup.add(atkDecal);

    const hpPlaque = makeMesh('card_stat_hp_plaque', statPlaqueGeo, matDarkCarve);
    hpPlaque.position.set(statOffX, statY, L.zFront + 0.002 * S);
    animGroup.add(markNamedPart(hpPlaque));
    const hpDecal = mountSurfaceDecal('decal_stat_hp', hpPlaque, makeStatDecalMat('mat_decal_hp', '2', 'HP', '#59B878'), [0.046 * S, 0.046 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (hpDecal) animGroup.add(hpDecal);
    statPlaqueGeo.dispose();

    // 3. 3D Bas-Relief Wolf Head Carving inside the Recessed Bay
    const reliefBaseZ = L.zRecessFloor + 0.002 * S;
    const ruffDepth = 0.012 * L.reliefScale;
    const ruffPts = [
        [0, 0.098], [0.042, 0.088], [0.078, 0.052], [0.092, 0.006],
        [0.076, -0.022], [0.086, -0.052], [0.052, -0.088], [0.024, -0.078],
        [0, -0.104], [-0.024, -0.078], [-0.052, -0.088], [-0.086, -0.052],
        [-0.076, -0.022], [-0.092, 0.006], [-0.078, 0.052], [-0.042, 0.088]
    ].map(([x, y]) => [x * S, y * S]);
    const ruffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ruffPts, ruffDepth, 0.0035 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const ruffMesh = makeMesh('wolf_mane_ruff', ruffGeo, matDarkCarve);
    ruffMesh.position.set(0, L.wolfCenterY, reliefBaseZ + ruffDepth * 0.35);
    animGroup.add(markNamedPart(ruffMesh));
    ruffGeo.dispose();

    const skullDepth = 0.020 * L.reliefScale;
    const skullPts = [
        [0, 0.078], [0.044, 0.068], [0.066, 0.024], [0.060, -0.024],
        [0.036, -0.062], [0, -0.078], [-0.036, -0.062], [-0.060, -0.024],
        [-0.066, 0.024], [-0.044, 0.068]
    ].map(([x, y]) => [x * S, y * S]);
    const skullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skullPts, skullDepth, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const skullMesh = makeMesh('wolf_head_cranium', skullGeo, matCarving);
    skullMesh.position.set(0, L.wolfCenterY + 0.004 * S, reliefBaseZ + ruffDepth * 0.55 + skullDepth * 0.38);
    animGroup.add(markNamedPart(skullMesh));
    skullGeo.dispose();

    const earDepth = 0.016 * L.reliefScale;
    const earInnerDepth = 0.008 * L.reliefScale;
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const earPts = [
            [sgn * 0.018 * S, 0.054 * S],
            [sgn * 0.064 * S, 0.046 * S],
            [sgn * 0.074 * S, 0.122 * S],
            [sgn * 0.028 * S, 0.092 * S]
        ];
        const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, earDepth, 0.003 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const earMesh = makeMesh(`wolf_ear_${side}`, earGeo, matCarving);
        earMesh.position.set(0, L.wolfCenterY, reliefBaseZ + ruffDepth * 0.50 + earDepth * 0.35);
        animGroup.add(markNamedPart(earMesh));
        earGeo.dispose();

        const innerEarPts = [
            [sgn * 0.028 * S, 0.062 * S],
            [sgn * 0.054 * S, 0.058 * S],
            [sgn * 0.062 * S, 0.104 * S],
            [sgn * 0.034 * S, 0.084 * S]
        ];
        const innerEarGeo = makeBeveledExtrude(innerEarPts, earInnerDepth, 0.002 * S, { cornerRadius: 0.002 * S, bevelSegments: 1 });
        const innerEarMesh = makeMesh(`wolf_inner_ear_${side}`, innerEarGeo, matDarkCarve);
        innerEarMesh.position.set(0, L.wolfCenterY, reliefBaseZ + ruffDepth * 0.50 + earDepth * 0.72);
        animGroup.add(innerEarMesh);
        innerEarGeo.dispose();

        const cheekPts = [
            [sgn * 0.046 * S, 0.016 * S],
            [sgn * 0.084 * S, -0.004 * S],
            [sgn * 0.070 * S, -0.026 * S],
            [sgn * 0.080 * S, -0.044 * S],
            [sgn * 0.042 * S, -0.050 * S]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.014 * L.reliefScale, 0.003 * S, { cornerRadius: 0.003 * S, bevelSegments: 2 }));
        const cheekMesh = makeMesh(`wolf_cheek_tuft_${side}`, cheekGeo, matCarving);
        cheekMesh.position.set(0, L.wolfCenterY, reliefBaseZ + ruffDepth * 0.58 + 0.006 * L.reliefScale);
        animGroup.add(cheekMesh);
        cheekGeo.dispose();

        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.014 * L.reliefScale, 0.004 * S, 2, 2.3));
        const browMesh = makeMesh(`wolf_brow_${side}`, browGeo, matCarving);
        browMesh.position.set(sgn * 0.026 * S, L.wolfCenterY + 0.032 * S, reliefBaseZ + ruffDepth * 0.60 + skullDepth * 0.80);
        browMesh.rotation.z = sgn * 0.30;
        animGroup.add(browMesh);
        browGeo.dispose();

        const eyeGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEye, 1));
        const eyeMesh = makeMesh(`wolf_eye_${side}`, eyeGeo, matGlow, false);
        eyeMesh.scale.set(1.25, 0.72, 0.65);
        eyeMesh.position.set(sgn * 0.027 * S, L.wolfCenterY + 0.016 * S, reliefBaseZ + ruffDepth * 0.60 + skullDepth * 0.84);
        eyeMesh.rotation.z = sgn * 0.22;
        animGroup.add(markNamedPart(eyeMesh));
        eyeGeo.dispose();
    }

    const snoutZ = reliefBaseZ + ruffDepth * 0.55 + skullDepth * 0.82;
    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.024 * L.reliefScale, 0.009 * S, 2, 2.3, 0.78));
    const snoutMesh = makeMesh('wolf_snout_bridge', snoutGeo, matCarving);
    snoutMesh.position.set(0, L.wolfCenterY - 0.020 * S, snoutZ + 0.005 * L.reliefScale);
    animGroup.add(markNamedPart(snoutMesh));
    snoutGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.028 * S, 0.020 * S, 0.014 * L.reliefScale, 0.005 * S, 1, 2.2, 0.72)));
    const noseMesh = makeMesh('wolf_nose_tip', noseGeo, matDarkCarve);
    noseMesh.position.set(0, L.wolfCenterY - 0.036 * S, snoutZ + 0.016 * L.reliefScale);
    animGroup.add(markNamedPart(noseMesh));
    noseGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.016 * L.reliefScale, 0.006 * S, 2, 2.4));
    const jawMesh = makeMesh('wolf_jaw_lower', jawGeo, matDarkCarve);
    jawMesh.position.set(0, L.wolfCenterY - 0.064 * S, snoutZ - 0.002 * L.reliefScale);
    animGroup.add(jawMesh);
    jawGeo.dispose();

    const fangPts = [[0, 0.010 * S], [0.006 * S, 0.010 * S], [0.002 * S, -0.012 * S], [-0.004 * S, 0.010 * S]];
    const fangGeo = makeBeveledExtrude(fangPts, 0.008 * L.reliefScale, 0.0015 * S, { cornerRadius: 0.001 * S, bevelSegments: 1 });
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const fangMesh = makeMesh(`wolf_fang_${side}`, fangGeo, matCarving);
        fangMesh.position.set(sgn * 0.014 * S, L.wolfCenterY - 0.056 * S, snoutZ + 0.006 * L.reliefScale);
        animGroup.add(fangMesh);
    }
    fangGeo.dispose();

    // 4. Energy Core Pivot: Inlaid Crescent Moon Rune above Wolf Brow
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.wolfCenterY + 0.098 * S, reliefBaseZ + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const moonPts = [
        [0, -0.014], [0.014, -0.011], [0.022, 0.002], [0.018, 0.016],
        [0.010, 0.004], [0, -0.002], [-0.010, 0.004], [-0.018, 0.016],
        [-0.022, 0.002], [-0.014, -0.011]
    ].map(([x, y]) => [x * S, y * S]);
    const moonGeo = makeBeveledExtrude(moonPts, 0.008 * S, 0.002 * S, { cornerRadius: 0.002 * S, bevelSegments: 1 });
    corePivot.add(markNamedPart(makeMesh('wolf_moon_rune_core', moonGeo, matGlow, false)));
    moonGeo.dispose();

    // 5. Back-Face Carving Frame & Medallion (back_34 polish)
    const backFrameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.cardW - 0.044 * S, L.cardH - 0.048 * S, 0.008 * S, 0.014 * S, 0.004 * S, 0.002 * S, { upAxis: '-z' })
    );
    const backFrame = makeMesh('card_back_frame', backFrameGeo, matDarkCarve);
    backFrame.position.set(0, L.cardCenterY, L.zBack - 0.002 * S);
    animGroup.add(backFrame);
    backFrameGeo.dispose();

    const circlePts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        circlePts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const backMedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(circlePts, 0.010 * S, 0.003 * S, { bevelSegments: 2 }));
    const backMedallion = makeMesh('card_back_medallion', backMedGeo, matCarving);
    backMedallion.position.set(0, L.cardCenterY, L.zBack - 0.004 * S);
    animGroup.add(markNamedPart(backMedallion));
    backMedGeo.dispose();

    const backDecalMat = makeCanvasDecal('mat_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#3A2314';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad - 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8D5B2';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 20, 34, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        for (const [ox, oy] of [[-42, -26], [-15, -46], [15, -46], [42, -26]]) {
            ctx.beginPath();
            ctx.ellipse(cx + ox, cy + oy, 14, 20, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.08 });
    const backDecal = mountSurfaceDecal('decal_card_back', backMedallion, backDecalMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (backDecal) animGroup.add(backDecal);

    // 6. Optional Brass Corner Brackets, Rivets, Side Bands & Top Crest (Structure Knob 1)
    if (hasBrassFrame) {
        const cornerD = L.cardD + 0.010 * S;
        const cornerArm = 0.044 * S;
        const cornerThick = 0.014 * S;
        const lPts = [
            [0, 0], [cornerArm, 0], [cornerArm, cornerThick],
            [cornerThick, cornerThick], [cornerThick, cornerArm], [0, cornerArm]
        ];
        const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lPts, cornerD, 0.0025 * S, { cornerRadius: 0.002 * S, bevelSegments: 1 }));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const halfW = L.cardW * 0.5 + 0.003 * S;
        const halfH = L.cardH * 0.5 + 0.003 * S;

        for (const [tag, sx, sy, rotZ] of [
            ['bl', -1, -1, 0],
            ['br', 1, -1, Math.PI * 0.5],
            ['tr', 1, 1, Math.PI],
            ['tl', -1, 1, -Math.PI * 0.5]
        ]) {
            const bracket = makeMesh(`card_corner_${tag}`, cornerGeo, matMetal);
            bracket.position.set(sx * halfW, L.cardCenterY + sy * halfH, 0);
            bracket.rotation.z = rotZ;
            animGroup.add(bracket);

            for (const [fTag, zSign] of [['f', 1], ['b', -1]]) {
                const riv = makeMesh(`card_rivet_${tag}_${fTag}`, rivetGeo, matMetal);
                riv.position.set(sx * (halfW - 0.012 * S), L.cardCenterY + sy * (halfH - 0.012 * S), zSign * (cornerD * 0.5 + 0.001 * S));
                riv.scale.set(1, 1, 0.55);
                animGroup.add(riv);
            }
        }
        cornerGeo.dispose();
        rivetGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.088 * S, cornerD, 0.003 * S, 1, 2.3));
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const band = makeMesh(`card_edge_band_${side}`, bandGeo, matMetal);
            band.position.set(sgn * (L.cardW * 0.5 + 0.001 * S), L.cardCenterY, 0);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.022 * S, cornerD + 0.004 * S, 0.005 * S, 2, 2.4, 0.72));
        const crestMesh = makeMesh('card_top_crest_clasp', crestGeo, matMetal);
        crestMesh.position.set(0, L.cardCenterY + L.cardH * 0.5 + 0.006 * S, 0);
        animGroup.add(markNamedPart(crestMesh));
        crestGeo.dispose();

        const crestGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
        const crestGem = makeMesh('card_top_crest_gem', crestGemGeo, matGlow, false);
        crestGem.position.set(0, L.cardCenterY + L.cardH * 0.5 + 0.006 * S, cornerD * 0.5 + 0.005 * S);
        crestGem.scale.set(1.1, 1.1, 0.6);
        animGroup.add(crestGem);
        crestGemGeo.dispose();
    }

    // 7. Optional Carved Display Stand Plinth (Structure Knob 2)
    if (hasDisplayStand) {
        const standW = L.cardW + 0.056 * S;
        const standD = 0.132 * S;
        const baseH = 0.038 * S;
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, baseH, standD, 0.008 * S, 2, 2.3, 0.88));
        const baseMesh = makeMesh('stand_plinth_base', baseGeo, matWood);
        baseMesh.position.set(0, baseH * 0.5, 0);
        animGroup.add(markNamedPart(baseMesh));
        baseGeo.dispose();

        const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.016 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.3));
        const frontLip = makeMesh('stand_lip_front', lipGeo, matDarkCarve);
        frontLip.position.set(0, baseH + 0.008 * S, L.cardD * 0.5 + 0.014 * S);
        animGroup.add(frontLip);
        const backLip = makeMesh('stand_lip_back', lipGeo, matDarkCarve);
        backLip.position.set(0, baseH + 0.008 * S, -(L.cardD * 0.5 + 0.014 * S));
        animGroup.add(backLip);
        lipGeo.dispose();

        const buttressPts = [[0, 0], [0.044 * S, 0], [0.014 * S, 0.056 * S], [0, 0.056 * S]];
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const but = makeMesh(`stand_buttress_${side}`, buttressGeo, matDarkCarve);
            but.rotation.y = Math.PI;
            but.position.set(sgn * (L.cardW * 0.30), baseH - 0.004 * S, -(L.cardD * 0.5 + 0.004 * S));
            animGroup.add(but);
        }
        buttressGeo.dispose();

        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW * 0.55, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4));
        const frontTrim = makeMesh('stand_front_trim', trimGeo, matMetal);
        frontTrim.position.set(0, baseH * 0.48, standD * 0.5 + 0.002 * S);
        animGroup.add(frontTrim);
        trimGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_wolf_card_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}