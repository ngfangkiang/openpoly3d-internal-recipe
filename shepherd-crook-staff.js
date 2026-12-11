// Asset: shepherd_crook_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'shepherd_crook_staff',
    name: 'Shepherd Crook Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'shepherd', 'crook', 'pastoral', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'ash_iron', 'ebony_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        crookRadius: { type: 'number', group: 'proportion', default: 0.17, min: 0.13, max: 0.22, step: 0.02 },
        crookAttachment: { type: 'select', group: 'structure', default: 'lantern_ribbon', options: ['lantern_ribbon', 'ribbon_only', 'bell_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pastoral Hearth Crook', values: { woodFinish: 'oak_brass', accentColor: '', staffLength: 1.72, crookRadius: 0.17, crookAttachment: 'lantern_ribbon', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Walking Crook', values: { woodFinish: 'ash_iron', accentColor: '', staffLength: 1.48, crookRadius: 0.13, crookAttachment: 'ribbon_only', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'High Shepherd Greatstaff', values: { woodFinish: 'ebony_gold', accentColor: '', staffLength: 1.96, crookRadius: 0.22, crookAttachment: 'lantern_ribbon', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Flock Lantern', values: { woodFinish: 'ebony_gold', accentColor: '#00E5FF', staffLength: 1.76, crookRadius: 0.18, crookAttachment: 'lantern_ribbon', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbound Bell Crook', values: { woodFinish: 'ash_iron', accentColor: '#FF9E2C', staffLength: 1.64, crookRadius: 0.20, crookAttachment: 'bell_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pastoral_flock_lantern', 'shepherd_wool_cloak', 'fluffy_meadow_sheep', 'wooden_pasture_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeRoundedBox, makeStrutBetween,
        wrapRibbonOnSurface, makeFaceted, bakeConvexEdgeHighlight,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak_brass', 'ash_iron', 'ebony_gold'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.96, 1.72);
    const crookRadius = clamp(options.crookRadius, 0.13, 0.22, 0.17);
    const crookAttachment = pick(options.crookAttachment, ['lantern_ribbon', 'ribbon_only', 'bell_only'], 'lantern_ribbon');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, staffLength, crookRadius, crookAttachment, nightMode, scale: S });

    const rarityHint = woodFinish === 'ebony_gold' ? 'legendary' : woodFinish === 'oak_brass' ? 'epic' : 'rare';
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityHint });

    const PALETTES = {
        oak_brass: { wood: '#9C6B3F', leather: '#5A3A22', metal: '#D4A24C', darkMetal: '#483D32', ribbon: '#C93B4B', glass: '#FFF0C8', glow: '#FF9E2C' },
        ash_iron: { wood: '#B4956E', leather: '#4D3B2C', metal: '#8E99A8', darkMetal: '#3A414A', ribbon: '#3B8C5A', glass: '#D8EEF8', glow: '#FF9E2C' },
        ebony_gold: { wood: '#5A3C26', leather: '#3B2820', metal: '#E0B454', darkMetal: '#2E333B', ribbon: '#2F6FD6', glass: '#C8F0FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLantern = crookAttachment === 'lantern_ribbon';
    const hasBell = crookAttachment === 'bell_only';
    const hasRibbon = crookAttachment === 'lantern_ribbon' || crookAttachment === 'ribbon_only';

    const staffLen = staffLength * S;
    const rCrook = crookRadius * S;
    const yBot = -staffLen * 0.46;
    const yNeck = staffLen * 0.54 - rCrook * 2.02;
    const yCrown = yNeck + rCrook * 2.02;

    const L = strictLayout({
        S,
        staffLen,
        rCrook,
        yBot,
        yNeck,
        yCrown,
        rShaft: 0.023 * S,
        rGrip: 0.028 * S,
        gripHalfH: 0.135 * S,
        offhandY: -0.30 * S,
        midBandY: yNeck * 0.46,
        hangZ: rCrook * 0.68,
        hangY: yCrown - 0.044 * S,
        rLantern: 0.048 * S,
        lanternH: 0.125 * S,
        rBell: 0.042 * S
    });

    const matWood = makeMat('mat_crook_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matLeather = makeMat('mat_crook_leather', 'secondary_trim', { color: pal.leather, roughness: 0.75, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_crook_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_crook_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matRibbon = makeMat('mat_crook_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_crook_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false });
    const matGem = makeMat('mat_crook_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crook_wood) matByName.mat_crook_wood.color.set(p.wood);
        if (matByName.mat_crook_leather) matByName.mat_crook_leather.color.set(p.leather);
        if (matByName.mat_crook_metal) matByName.mat_crook_metal.color.set(p.metal);
        if (matByName.mat_crook_dark_metal) matByName.mat_crook_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_crook_ribbon) matByName.mat_crook_ribbon.color.set(p.ribbon);
        if (matByName.mat_crook_glass) matByName.mat_crook_glass.color.set(p.glass);
        if (matByName.mat_crook_core) {
            matByName.mat_crook_core.color.set(g);
            setDayEmissive(matByName.mat_crook_core, g, 0.42);
            setNightEmissive(matByName.mat_crook_core, g, 1.55);
        }
    });

    // 1. Hand-carved organic wooden shaft with subtle S-taper
    const shaftPts = [
        [0, L.yBot + 0.08 * S, 0],
        [0.003 * S, L.yBot * 0.55, -0.004 * S],
        [0, L.offhandY, 0],
        [0, 0, 0],
        [-0.003 * S, L.midBandY, 0.004 * S],
        [0, L.yNeck + 0.025 * S, 0]
    ];
    const shaftRadii = [
        L.rShaft * 0.88,
        L.rShaft * 0.96,
        L.rShaft * 1.02,
        L.rShaft * 1.04,
        L.rShaft * 1.08,
        L.rShaft * 1.24
    ];
    const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 20, 12, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('staff_shaft_main', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. Primary ergonomic leather grip centered at [0, 0, 0] + brass bolsters
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripHalfH],
        [L.rGrip * 0.92, -L.gripHalfH],
        [L.rGrip * 1.04, -L.gripHalfH * 0.52],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 1.04, L.gripHalfH * 0.52],
        [L.rGrip * 0.92, L.gripHalfH],
        [0, L.gripHalfH]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_grip_core', gripCoreGeo, matLeather)));
    gripCoreGeo.dispose();

    const gripSpiralGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.06 - 0.08 * Math.pow(y / L.gripHalfH, 2)),
        -L.gripHalfH * 0.90,
        L.gripHalfH * 0.90,
        { turns: 5.5, samples: 64, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('staff_grip_spiral', gripSpiralGeo, matLeather)));
    gripSpiralGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rShaft * 1.10, -0.018 * S],
        [L.rGrip * 1.28, -0.006 * S],
        [L.rGrip * 1.32, 0.006 * S],
        [L.rShaft * 1.12, 0.018 * S],
        [0, 0.018 * S]
    ], 14), 0.12);
    for (const [tag, yPos] of [['top', L.gripHalfH + 0.008 * S], ['bot', -L.gripHalfH - 0.008 * S]]) {
        const bolster = makeMesh(`staff_grip_bolster_${tag}`, bolsterGeo, matMetal);
        bolster.position.set(0, yPos, 0);
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    // 3. Secondary offhand grip wrap & rings
    const offhandWrapGeo = wrapRibbonOnSurface(
        L.rShaft * 1.06,
        L.offhandY - 0.085 * S,
        L.offhandY + 0.085 * S,
        { turns: 3.5, samples: 44, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('staff_offhand_wrap', offhandWrapGeo, matLeather)));
    offhandWrapGeo.dispose();

    const smallRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.011 * S],
        [L.rShaft * 1.06, -0.011 * S],
        [L.rShaft * 1.24, 0],
        [L.rShaft * 1.06, 0.011 * S],
        [0, 0.011 * S]
    ], 12), 0.12);
    for (const [tag, yPos] of [['top', L.offhandY + 0.092 * S], ['bot', L.offhandY - 0.092 * S]]) {
        const ring = makeMesh(`staff_offhand_ring_${tag}`, smallRingGeo, matDarkMetal);
        ring.position.set(0, yPos, 0);
        animGroup.add(ring);
    }
    smallRingGeo.dispose();

    // 4. Heavy ironbound bottom ferrule + chunky rivets
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yBot],
        [0.014 * S, L.yBot + 0.008 * S],
        [0.022 * S, L.yBot + 0.026 * S],
        [0.026 * S, L.yBot + 0.072 * S],
        [0.032 * S, L.yBot + 0.098 * S],
        [0.029 * S, L.yBot + 0.122 * S],
        [0, L.yBot + 0.122 * S]
    ], 14), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_ferrule_body', ferruleGeo, matDarkMetal)));
    ferruleGeo.dispose();

    const ferruleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yBot + 0.096 * S],
        [0.033 * S, L.yBot + 0.096 * S],
        [0.036 * S, L.yBot + 0.112 * S],
        [0.031 * S, L.yBot + 0.128 * S],
        [0, L.yBot + 0.128 * S]
    ], 14), 0.12);
    animGroup.add(makeMesh('staff_ferrule_collar', ferruleCollarGeo, matMetal));
    ferruleCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`ferrule_rivet_${i}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(ang) * 0.031 * S, L.yBot + 0.112 * S, Math.sin(ang) * 0.031 * S);
        animGroup.add(riv);
    }

    // 5. Mid-shaft pastoral crest band & 256px circular emblem decal
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S],
        [L.rShaft * 1.18, -0.036 * S],
        [L.rShaft * 1.38, -0.018 * S],
        [L.rShaft * 1.38, 0.018 * S],
        [L.rShaft * 1.18, 0.036 * S],
        [0, 0.036 * S]
    ], 14), 0.12);
    const midBand = makeMesh('staff_mid_band', midBandGeo, matMetal);
    midBand.position.set(0, L.midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const crestBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.072 * S, 0.014 * S, 2, 2.4), 0.12);
    const crestBoss = markNamedPart(makeMesh('staff_crest_boss', crestBossGeo, matDarkMetal));
    crestBoss.position.set(0, L.midBandY, 0.008 * S);
    animGroup.add(crestBoss);
    crestBossGeo.dispose();

    const crestMat = makeCanvasDecal('mat_crook_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 16;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.44, h * 0.78);
        ctx2d.lineTo(w * 0.44, h * 0.36);
        ctx2d.arc(w * 0.56, h * 0.36, w * 0.12, Math.PI, Math.PI * 0.18, false);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.28 });
    mountSurfaceDecal('staff_crest_decal_f', crestBoss, crestMat, [0.048 * S, 0.048 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('staff_crest_decal_b', crestBoss, crestMat, [0.048 * S, 0.048 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Ornate crook neck collar + beveled reinforcement bracket
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S],
        [L.rShaft * 1.24, -0.052 * S],
        [L.rShaft * 1.62, -0.026 * S],
        [L.rShaft * 1.88, 0.002 * S],
        [L.rShaft * 1.96, 0.024 * S],
        [L.rShaft * 1.54, 0.048 * S],
        [0, 0.048 * S]
    ], 14), 0.14);
    const neckCollar = markNamedPart(makeMesh('crook_neck_collar', neckCollarGeo, matMetal));
    neckCollar.position.set(0, L.yNeck, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.062 * S, -0.032 * S],
        [0.068 * S, -0.032 * S],
        [0.088 * S, 0.018 * S],
        [0.048 * S, 0.046 * S],
        [-0.054 * S, 0.046 * S],
        [-0.078 * S, 0.014 * S]
    ], 0.048 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const neckBracket = markNamedPart(makeMesh('crook_neck_bracket', bracketGeo, matDarkMetal));
    neckBracket.position.set(0, L.yNeck + 0.012 * S, 0);
    animGroup.add(neckBracket);
    bracketGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const nr = makeMesh(`neck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            nr.position.set(sx * 0.025 * S, L.yNeck + 0.014 * S, sz * 0.042 * S);
            animGroup.add(nr);
        }
    }
    rivetGeo.dispose();

    // 7. Hero sculpted Shepherd Crook spiral arch (+Y / +Z plane)
    const rC = L.rCrook;
    const y0 = L.yNeck;
    const crookPts = [
        [0, y0 - 0.02 * S, 0],
        [0, y0 + rC * 0.34, -rC * 0.14],
        [0, y0 + rC * 0.86, -rC * 0.24],
        [0, y0 + rC * 1.40, -rC * 0.16],
        [0, y0 + rC * 1.84, rC * 0.14],
        [0, y0 + rC * 2.02, rC * 0.58],
        [0, y0 + rC * 1.94, rC * 1.04],
        [0, y0 + rC * 1.62, rC * 1.36],
        [0, y0 + rC * 1.18, rC * 1.44],
        [0, y0 + rC * 0.82, rC * 1.24],
        [0, y0 + rC * 0.72, rC * 0.92],
        [0, y0 + rC * 0.88, rC * 0.72]
    ];
    const crookRadii = [
        0.032 * S, 0.033 * S, 0.034 * S, 0.035 * S,
        0.036 * S, 0.035 * S, 0.033 * S, 0.030 * S,
        0.027 * S, 0.024 * S, 0.022 * S, 0.019 * S
    ];
    const crookGeo = makeTaperedTube(crookPts, crookRadii, 36, 12, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('crook_hook_body', crookGeo, matWood)));
    crookGeo.dispose();

    // Outer metallic spine ridge hugging the crook's back & crown (360-deg back_34 / top_down polish)
    const ridgePts = [
        [0, y0 + rC * 0.36, -rC * 0.14 - 0.024 * S],
        [0, y0 + rC * 0.88, -rC * 0.24 - 0.028 * S],
        [0, y0 + rC * 1.44, -rC * 0.16 - 0.024 * S],
        [0, y0 + rC * 1.88 + 0.022 * S, rC * 0.14 - 0.010 * S],
        [0, y0 + rC * 2.02 + 0.028 * S, rC * 0.58],
        [0, y0 + rC * 1.94 + 0.024 * S, rC * 1.04 + 0.012 * S],
        [0, y0 + rC * 1.62 + 0.012 * S, rC * 1.36 + 0.024 * S],
        [0, y0 + rC * 1.18, rC * 1.44 + 0.022 * S]
    ];
    const ridgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(ridgePts, [
        0.011 * S, 0.015 * S, 0.017 * S, 0.018 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.010 * S
    ], 24, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }), 0.14);
    animGroup.add(markNamedPart(makeMesh('crook_spine_ridge', ridgeGeo, matMetal)));
    ridgeGeo.dispose();

    // Brass acorn scroll finial capping the curled tip
    const tipPt = crookPts[crookPts.length - 1];
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [0.022 * S, -0.012 * S],
        [0.028 * S, 0.008 * S],
        [0.024 * S, 0.028 * S],
        [0.012 * S, 0.044 * S],
        [0, 0.050 * S]
    ], 12), 0.14);
    const finial = markNamedPart(makeMesh('crook_scroll_finial', finialGeo, matMetal));
    finial.position.set(tipPt[0], tipPt[1], tipPt[2]);
    finial.rotation.x = -Math.PI * 0.32;
    animGroup.add(finial);
    finialGeo.dispose();

    // Structural brass scroll brace reinforcing the crook heel to the neck bracket
    animGroup.add(makeStrutBetween(
        'crook_inner_brace',
        [0, y0 + 0.02 * S, 0.045 * S],
        [0, y0 + rC * 0.72, -rC * 0.18],
        [0.012 * S, 0.010 * S],
        matMetal,
        { embed: 0.018 * S, radialSeg: 8 }
    ));

    // Brass suspension eye loop embedded under the crook crown
    const hangLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const hangLoop = makeMesh('crook_hang_loop', hangLoopGeo, matMetal);
    hangLoop.position.set(0, L.hangY + 0.008 * S, L.hangZ);
    hangLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(hangLoop);
    hangLoopGeo.dispose();

    // 8. Hanging Centerpiece under core_pivot (structure-knob driven)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hangY - 0.006 * S, L.hangZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: hasBell ? ['x', 'z'] : ['y', 'z'],
        limitsDeg: { x: [-25, 25], z: [-25, 25] },
        idleMotion: hasBell
            ? { swayAmpDeg: 7, swayHz: 1.1 }
            : { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    }));

    const bailGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 10);
    const bailMesh = makeMesh('core_bail_link', bailGeo, matMetal);
    bailMesh.position.set(0, -0.012 * S, 0);
    corePivot.add(bailMesh);
    bailGeo.dispose();

    if (hasLantern) {
        const yLanTop = -0.026 * S;
        const yLanMid = yLanTop - L.lanternH * 0.50;
        const yLanBot = yLanTop - L.lanternH;

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yLanTop + 0.016 * S],
            [0.016 * S, yLanTop + 0.008 * S],
            [L.rLantern * 0.92, yLanTop - 0.012 * S],
            [L.rLantern * 1.18, yLanTop - 0.026 * S],
            [L.rLantern * 1.05, yLanTop - 0.032 * S],
            [0, yLanTop - 0.032 * S]
        ], 12), 0.14);
        corePivot.add(markNamedPart(makeMesh('lantern_cap_top', capGeo, matMetal)));
        capGeo.dispose();

        const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yLanBot - 0.022 * S],
            [0.018 * S, yLanBot - 0.014 * S],
            [L.rLantern * 0.96, yLanBot],
            [L.rLantern * 1.10, yLanBot + 0.014 * S],
            [L.rLantern * 0.88, yLanBot + 0.022 * S],
            [0, yLanBot + 0.022 * S]
        ], 12), 0.14);
        corePivot.add(markNamedPart(makeMesh('lantern_base_cup', baseGeo, matDarkMetal)));
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, yLanBot + 0.018 * S],
            [L.rLantern * 0.72, yLanBot + 0.022 * S],
            [L.rLantern * 0.86, yLanMid],
            [L.rLantern * 0.74, yLanTop - 0.028 * S],
            [0, yLanTop - 0.028 * S]
        ], 12);
        corePivot.add(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
        glassGeo.dispose();

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.16);
        const crystalMesh = markNamedPart(makeMesh('lantern_core_crystal', crystalGeo, matGem, false));
        crystalMesh.position.set(0, yLanMid, 0);
        crystalMesh.scale.set(0.86, 1.32, 0.86);
        corePivot.add(crystalMesh);
        crystalGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang) * L.rLantern * 0.98;
            const cz = Math.sin(ang) * L.rLantern * 0.98;
            corePivot.add(makeStrutBetween(
                `lantern_cage_bar_${i}`,
                [cx, yLanTop - 0.024 * S, cz],
                [cx * 0.94, yLanBot + 0.014 * S, cz * 0.94],
                0.0045 * S,
                matMetal,
                { embed: 0.008 * S, radialSeg: 6 }
            ));
        }
    } else if (hasBell) {
        const bellBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S],
            [L.rBell * 0.42, -0.026 * S],
            [L.rBell * 0.68, -0.048 * S],
            [L.rBell * 0.82, -0.088 * S],
            [L.rBell * 1.12, -0.116 * S],
            [L.rBell * 1.16, -0.126 * S],
            [L.rBell * 0.88, -0.126 * S],
            [0, -0.102 * S]
        ], 16), 0.15);
        corePivot.add(markNamedPart(makeMesh('shepherd_bell_body', bellBodyGeo, matMetal)));
        bellBodyGeo.dispose();

        const bellRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.056 * S],
            [L.rBell * 0.78, -0.056 * S],
            [L.rBell * 0.84, -0.064 * S],
            [L.rBell * 0.78, -0.072 * S],
            [0, -0.072 * S]
        ], 14), 0.12);
        corePivot.add(makeMesh('shepherd_bell_band', bellRimGeo, matDarkMetal));
        bellRimGeo.dispose();

        corePivot.add(makeStrutBetween('shepherd_bell_stem', [0, -0.092 * S, 0], [0, -0.132 * S, 0], 0.005 * S, matDarkMetal, { embed: 0.008 * S, radialSeg: 6 }));
        const clapperGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
        const clapper = makeMesh('shepherd_bell_clapper', clapperGeo, matDarkMetal);
        clapper.position.set(0, -0.136 * S, 0);
        corePivot.add(clapper);
        clapperGeo.dispose();

        const bellGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14);
        const bellGem = makeMesh('shepherd_bell_gem', bellGemGeo, matGem, false);
        bellGem.position.set(0, -0.064 * S, L.rBell * 0.82);
        corePivot.add(bellGem);
        bellGemGeo.dispose();
    } else {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024 * S],
            [0.022 * S, -0.026 * S],
            [0.028 * S, -0.036 * S],
            [0.020 * S, -0.044 * S],
            [0, -0.044 * S]
        ], 12), 0.14);
        corePivot.add(makeMesh('charm_bezel_cap', bezelGeo, matMetal));
        bezelGeo.dispose();

        const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.16);
        const charmMesh = markNamedPart(makeMesh('charm_stone_core', charmGeo, matGem, false));
        charmMesh.position.set(0, -0.064 * S, 0);
        charmMesh.scale.set(0.84, 1.38, 0.84);
        corePivot.add(charmMesh);
        charmGeo.dispose();
    }

    // 9. Skinned pastoral wool ribbon & asymmetric collar charm bell
    if (hasRibbon) {
        const tieRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const tieRing = makeMesh('ribbon_tie_ring', tieRingGeo, matMetal);
        tieRing.position.set(0.026 * S, L.yNeck - 0.018 * S, -0.036 * S);
        tieRing.rotation.y = Math.PI * 0.25;
        animGroup.add(tieRing);
        tieRingGeo.dispose();

        const knotGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.026 * S, 0.009 * S, 2, 2.4);
        const knot = makeMesh('ribbon_knot', knotGeo, matRibbon);
        knot.position.set(0.030 * S, L.yNeck - 0.024 * S, -0.042 * S);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.030 * S, L.yNeck - 0.030 * S, -0.044 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('staff_wool_ribbon', [
            [0, 0, 0],
            [0.016 * S, -0.072 * S, -0.018 * S],
            [0.028 * S, -0.148 * S, -0.026 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const miniBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.010 * S, -0.004 * S],
            [0.016 * S, -0.020 * S],
            [0.020 * S, -0.032 * S],
            [0, -0.028 * S]
        ], 10), 0.14);
        const miniBell = makeMesh('collar_mini_bell', miniBellGeo, matMetal);
        miniBell.position.set(-0.036 * S, L.yNeck - 0.022 * S, 0.028 * S);
        miniBell.rotation.z = 0.22;
        animGroup.add(miniBell);
        miniBellGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.yCrown + 0.045 * S, L.rCrook * 0.58], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}