// Asset: golden_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi gilded royal crossbow with recurve prod, prismatic bolt carriage, energy core, and optional spyglass sight.
// Hierarchy: anim_root -> recoil_slide_pivot (prismatic_slide -Z), core_pivot (energy_core), tassel_pivot -> tassel_1..3_bone.

export const meta = {
    id: 'golden_crossbow',
    name: 'Golden Royal Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'crossbow', 'ranged', 'paladin', 'royal', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 0.76, min: 0.58, max: 0.94, step: 0.06 },
        stockLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.76, max: 1.00, step: 0.06 },
        hasOpticSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Solar Crossbow', values: { rarity: 'legendary', accentColor: '', bowSpan: 0.76, stockLength: 0.88, hasOpticSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Light Arbalest', values: { rarity: 'rare', accentColor: '', bowSpan: 0.58, stockLength: 0.76, hasOpticSight: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Siege Arbalest', values: { rarity: 'legendary', accentColor: '', bowSpan: 0.94, stockLength: 1.00, hasOpticSight: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Starlight Bow', values: { rarity: 'epic', accentColor: '#00E5FF', bowSpan: 0.82, stockLength: 0.88, hasOpticSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironclad Striker', values: { rarity: 'epic', accentColor: '#FF9E2C', bowSpan: 0.88, stockLength: 0.82, hasOpticSight: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_crossbow_bolt', 'golden_vinyl_ranger', 'golden_aegis_greatsword', 'royal_leather_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeDiamondBlade, makeCogPoints, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 0.58, 0.94, 0.76);
    const stockLength = clamp(options.stockLength, 0.76, 1.00, 0.88);
    const hasOpticSight = options.hasOpticSight !== undefined ? Boolean(options.hasOpticSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowSpan, stockLength, hasOpticSight, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C4D0DC', steel: '#2E3440', wood: '#7A5236', grip: '#423026', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#9A82C4', steel: '#252936', wood: '#583A44', grip: '#352634', cloth: '#A371F7', glow: '#A371F7' },
        legendary: { gold: '#DFB14B', steel: '#2C313A', wood: '#6E4226', grip: '#4A2E1E', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stockLen: stockLength * S,
        stockRearLen: stockLength * 0.36 * S,
        stockFwdLen: stockLength * 0.64 * S,
        halfSpan: bowSpan * 0.5 * S,
        stockW: 0.072 * S,
        stockH: 0.074 * S,
        stockY: 0.088 * S,
        flightY: 0.132 * S,
        riserZ: (stockLength * 0.64 - 0.048) * S,
        riserW: 0.148 * S,
        slideRestZ: 0.155 * S,
        slideStroke: 0.125 * S,
        muzzleZ: (stockLength * 0.64 + 0.056) * S,
        railTopY: 0.168 * S,
        rGrip: 0.024 * S,
        rCam: 0.036 * S,
        rOptic: 0.022 * S,
        rBolt: 0.0085 * S,
        rRivet: 0.009 * S
    });

    const matGold = makeMat('mat_xbow_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_xbow_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_xbow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_xbow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_xbow_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matString = makeMat('mat_xbow_string', 'secondary_trim', {
        color: '#E6D8B8', roughness: 0.86, metalness: 0.02
    });
    const matGlass = makeMat('mat_xbow_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGem = makeMat('mat_xbow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xbow_gold) matByName.mat_xbow_gold.color.set(p.gold);
        if (matByName.mat_xbow_steel) matByName.mat_xbow_steel.color.set(p.steel);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_grip) matByName.mat_xbow_grip.color.set(p.grip);
        if (matByName.mat_xbow_cloth) matByName.mat_xbow_cloth.color.set(p.cloth);
        if (matByName.mat_xbow_gem) {
            matByName.mat_xbow_gem.color.set(g);
            setDayEmissive(matByName.mat_xbow_gem, g, 0.35);
            setNightEmissive(matByName.mat_xbow_gem, g, 1.45);
        }
    });

    // 1. Pistol Grip centered strictly at [0, 0, 0] + Spiral Leather Wrap + Pommel Cap
    const gripGroup = makeGroup('xbow_pistol_grip');
    const gripProfile = [
        [0, -0.082 * S], [L.rGrip * 1.18, -0.076 * S], [L.rGrip * 1.02, -0.048 * S],
        [L.rGrip * 0.94, 0], [L.rGrip * 1.06, 0.048 * S], [L.rGrip * 1.16, 0.082 * S], [0, 0.088 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14, [0.92, 1.0, 1.16]);
    const gripMesh = makeMesh('xbow_grip_core', gripGeo, matGrip);
    gripMesh.rotation.x = 0.16;
    gripGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(() => L.rGrip * 1.04, -0.056 * S, 0.056 * S, {
        turns: 4.5, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('xbow_grip_wrap', wrapGeo, matCloth);
    wrapMesh.rotation.x = 0.16;
    gripGroup.add(wrapMesh);
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.12, -0.014 * S], [L.rGrip * 1.32, 0], [L.rGrip * 1.18, 0.014 * S], [0, 0.018 * S]
    ], 12));
    const pommelCap = makeMesh('xbow_grip_pommel', pommelGeo, matGold);
    pommelCap.position.set(0, -0.078 * S, -0.013 * S);
    pommelCap.rotation.x = 0.16;
    gripGroup.add(pommelCap);
    pommelGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.052 * S], [0.095 * S, 0.052 * S], [0.092 * S, -0.018 * S],
        [0.018 * S, -0.022 * S], [0.018 * S, -0.006 * S], [0.076 * S, -0.004 * S],
        [0.078 * S, 0.036 * S], [0.012 * S, 0.036 * S]
    ], 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    gripGroup.add(makeMesh('xbow_trigger_guard', trigGuardGeo, matGold));
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.048 * S, 0.048 * S], [0.062 * S, 0.048 * S], [0.054 * S, 0.012 * S],
        [0.042 * S, 0.002 * S], [0.034 * S, 0.008 * S], [0.044 * S, 0.022 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    gripGroup.add(makeMesh('xbow_trigger_blade', triggerGeo, matSteel));
    triggerGeo.dispose();
    animGroup.add(markNamedPart(gripGroup));

    // 2. Sculpted Hardwood Buttstock, Cheekrest & Golden Buttplate (-Z)
    const stockRearGeo = makeBeveledExtrude([
        [-L.stockRearLen, 0.002 * S], [-L.stockRearLen + 0.016 * S, 0.118 * S],
        [-0.08 * S, 0.122 * S], [0.02 * S, 0.116 * S],
        [0.02 * S, 0.054 * S], [-0.07 * S, 0.048 * S], [-L.stockRearLen + 0.012 * S, 0.002 * S]
    ], L.stockW * 0.86, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const stockRear = markNamedPart(makeMesh('xbow_buttstock', stockRearGeo, matWood));
    animGroup.add(stockRear);
    stockRearGeo.dispose();

    const cheekPadGeo = makeRoundedBox(L.stockW * 0.96, 0.026 * S, L.stockRearLen * 0.48, 0.010 * S, 2, 2.4);
    const cheekPad = makeMesh('xbow_cheek_pad', cheekPadGeo, matGrip);
    cheekPad.position.set(0, 0.118 * S, -L.stockRearLen * 0.56);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.stockRearLen - 0.018 * S, -0.004 * S], [-L.stockRearLen + 0.008 * S, -0.004 * S],
        [-L.stockRearLen + 0.018 * S, 0.124 * S], [-L.stockRearLen - 0.010 * S, 0.124 * S]
    ], L.stockW * 1.02, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    animGroup.add(markNamedPart(makeMesh('xbow_buttplate', buttPlateGeo, matGold)));
    buttPlateGeo.dispose();

    // 3. Central Armored Receiver, Forward Forestock & Recessed Flight Rail (+Z)
    const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.18, L.stockH * 1.06, 0.28 * S, 0.012 * S, 2, 2.5), 0.14);
    const receiver = markNamedPart(makeMesh('xbow_receiver_body', recvGeo, matGold));
    receiver.position.set(0, L.stockY, 0.08 * S);
    animGroup.add(receiver);
    recvGeo.dispose();

    const foreLen = L.stockFwdLen - 0.16 * S;
    const foreCenterZ = 0.18 * S + foreLen * 0.5;
    const foreWoodGeo = makeRoundedBox(L.stockW * 0.96, L.stockH * 0.88, foreLen, 0.012 * S, 2, 2.4);
    const foreWood = markNamedPart(makeMesh('xbow_forestock', foreWoodGeo, matWood));
    foreWood.position.set(0, L.stockY - 0.004 * S, foreCenterZ);
    animGroup.add(foreWood);
    foreWoodGeo.dispose();

    const handguardGeo = makeRoundedBox(L.stockW * 1.08, 0.036 * S, foreLen * 0.62, 0.011 * S, 2, 2.4);
    const handguard = makeMesh('xbow_foregrip_pad', handguardGeo, matGrip);
    handguard.position.set(0, L.stockY - 0.036 * S, foreCenterZ - 0.02 * S);
    animGroup.add(handguard);
    handguardGeo.dispose();

    for (const sx of [-1, 1]) {
        const sidePanelGeo = makeRecessedPanel(0.014 * S, 0.034 * S, foreLen * 0.66, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const sidePanel = makeMesh(`xbow_fore_recess_${sx > 0 ? 'l' : 'r'}`, sidePanelGeo, matSteel);
        sidePanel.position.set(sx * (L.stockW * 0.50), L.stockY, foreCenterZ);
        animGroup.add(sidePanel);
        sidePanelGeo.dispose();
    }

    const railLen = L.stockFwdLen + 0.04 * S;
    const railGeo = makeRecessedPanel(L.stockW * 0.90, 0.024 * S, railLen, 0.014 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
    const flightRail = markNamedPart(makeMesh('xbow_flight_rail', railGeo, matSteel));
    flightRail.position.set(0, L.flightY - 0.008 * S, railLen * 0.5 - 0.02 * S);
    animGroup.add(flightRail);
    railGeo.dispose();

    // 4. Royal Crest 512px Canvas Decal on Receiver Sides
    const crestMat = makeCanvasDecal('mat_xbow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.steel;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SOLAR', w * 0.5, h * 0.92, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('xbow_crest_l', receiver, crestMat, [0.16 * S, 0.054 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('xbow_crest_r', receiver, crestMat, [0.16 * S, 0.054 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Gilded Front Prod Riser, Twin Recurve Limbs, Cog Cams, Bowstring & Foot Stirrup
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, 0.074 * S, 0.088 * S, 0.014 * S, 2, 2.5), 0.16);
    const riser = markNamedPart(makeMesh('xbow_prod_riser', riserGeo, matGold));
    riser.position.set(0, L.stockY - 0.002 * S, L.riserZ);
    animGroup.add(riser);
    riserGeo.dispose();

    const riserCollarGeo = makeRoundedBox(L.riserW * 0.72, 0.084 * S, 0.044 * S, 0.010 * S, 2, 2.4);
    const riserCollar = makeMesh('xbow_riser_collar', riserCollarGeo, matSteel);
    riserCollar.position.set(0, L.stockY - 0.004 * S, L.riserZ - 0.022 * S);
    animGroup.add(riserCollar);
    riserCollarGeo.dispose();

    const camTipZ = L.riserZ - 0.155 * S;
    const camTipY = L.stockY + 0.008 * S;
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rCam, L.rCam * 0.68, 0.44), 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const limbPts = [
            [sx * 0.042 * S, L.stockY, L.riserZ],
            [sx * (L.halfSpan * 0.38), L.stockY + 0.004 * S, L.riserZ - 0.026 * S],
            [sx * (L.halfSpan * 0.76), L.stockY + 0.006 * S, L.riserZ - 0.105 * S],
            [sx * (L.halfSpan * 0.96), camTipY, L.riserZ - 0.172 * S],
            [sx * L.halfSpan, camTipY, camTipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(limbPts, [0.026 * S, 0.023 * S, 0.018 * S, 0.014 * S, 0.013 * S], 18, 10, {
            profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh(`xbow_limb_${tag}`, limbGeo, matGold)));
        limbGeo.dispose();

        const backingGeo = makeTaperedTube([
            [sx * 0.056 * S, L.stockY, L.riserZ + 0.016 * S],
            [sx * (L.halfSpan * 0.40), L.stockY + 0.004 * S, L.riserZ - 0.010 * S],
            [sx * (L.halfSpan * 0.72), L.stockY + 0.006 * S, L.riserZ - 0.084 * S]
        ], [0.015 * S, 0.012 * S, 0.008 * S], 12, 8, { profile: 'rect', aspect: 1.3, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`xbow_limb_spine_${tag}`, backingGeo, matSteel));
        backingGeo.dispose();

        const cam = markNamedPart(makeMesh(`xbow_cam_${tag}`, cogGeo, matGold));
        cam.position.set(sx * L.halfSpan, camTipY, camTipZ);
        animGroup.add(cam);

        const axle = makeMesh(`xbow_cam_axle_${tag}`, makeLatheProfile([[0, -0.020 * S], [0.011 * S, -0.018 * S], [0.011 * S, 0.018 * S], [0, 0.020 * S]], 10), matSteel);
        axle.position.set(sx * L.halfSpan, camTipY, camTipZ);
        animGroup.add(axle);

        const stud = makeMesh(`xbow_limb_gem_${tag}`, rivetGeo, matGem, false);
        stud.position.set(sx * (L.halfSpan * 0.46), L.stockY + 0.024 * S, L.riserZ - 0.036 * S);
        animGroup.add(stud);

        const riserRiv = makeMesh(`xbow_riser_rivet_${tag}`, rivetGeo, matSteel);
        riserRiv.position.set(sx * (L.riserW * 0.36), L.stockY + 0.036 * S, L.riserZ + 0.018 * S);
        animGroup.add(riserRiv);
    }
    cogGeo.dispose();
    rivetGeo.dispose();

    const stringY = L.flightY - 0.002 * S;
    const stringCatchZ = L.slideRestZ - 0.018 * S;
    const bowstringGeo = makeTaperedTube([
        [L.halfSpan, stringY, camTipZ],
        [L.halfSpan * 0.45, stringY, (camTipZ + stringCatchZ) * 0.5],
        [0, stringY, stringCatchZ],
        [-L.halfSpan * 0.45, stringY, (camTipZ + stringCatchZ) * 0.5],
        [-L.halfSpan, stringY, camTipZ]
    ], 0.0042 * S, 16, 6);
    animGroup.add(markNamedPart(makeMesh('xbow_bowstring', bowstringGeo, matString)));
    bowstringGeo.dispose();

    // Downward-angled Foot Stirrup (strictly below flightY so +Z bore corridor is 100% clear)
    const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [-0.044 * S, L.stockY - 0.022 * S, L.riserZ + 0.020 * S],
        [-0.068 * S, L.stockY - 0.066 * S, L.riserZ + 0.088 * S],
        [0, L.stockY - 0.094 * S, L.riserZ + 0.112 * S],
        [0.068 * S, L.stockY - 0.066 * S, L.riserZ + 0.088 * S],
        [0.044 * S, L.stockY - 0.022 * S, L.riserZ + 0.020 * S]
    ], [0.011 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.011 * S], 18, 8), 0.14);
    animGroup.add(markNamedPart(makeMesh('xbow_foot_stirrup', stirrupGeo, matGold)));
    stirrupGeo.dispose();

    // 6. Prismatic Slide Bolt Carriage & Loaded Golden Bolt (recoil_slide_pivot, slides -Z)
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.flightY, L.slideRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));

    const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 0.72, 0.024 * S, 0.056 * S, 0.005 * S, 2, 2.4), 0.14);
    slidePivot.add(makeMesh('xbow_bolt_sled', sledGeo, matGold));
    sledGeo.dispose();

    const boltLen = (L.stockFwdLen - L.slideRestZ) - 0.015 * S;
    const boltShaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0.004 * S], [L.rBolt * 0.92, boltLen], [0, boltLen + 0.004 * S]
    ], 10);
    const boltShaft = makeMesh('xbow_bolt_shaft', boltShaftGeo, matSteel);
    boltShaft.rotation.x = Math.PI * 0.5;
    boltShaft.position.set(0, 0.006 * S, 0.004 * S);
    slidePivot.add(boltShaft);
    boltShaftGeo.dispose();

    const broadheadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.064 * S, 0.028 * S, 0.032 * S, 0.012 * S, 0.25), 0.16);
    const broadhead = makeMesh('xbow_bolt_broadhead', broadheadGeo, matGold);
    broadhead.rotation.x = Math.PI * 0.5;
    broadhead.position.set(0, 0.006 * S, boltLen - 0.004 * S);
    slidePivot.add(broadhead);
    broadheadGeo.dispose();

    const fletchGeo = makeBeveledExtrude([
        [0, 0], [0.058 * S, 0], [0.048 * S, 0.018 * S], [0.008 * S, 0.014 * S]
    ], 0.004 * S, 0.001 * S, { axis: 'x', bevelSegments: 1 });
    for (const ang of [0, 2.094, -2.094]) {
        const vane = makeMesh(`xbow_bolt_vane_${Math.round(ang * 10)}`, fletchGeo, matCloth);
        vane.position.set(0, 0.006 * S, 0.014 * S);
        vane.rotation.z = ang;
        slidePivot.add(vane);
    }
    fletchGeo.dispose();

    // 7. Upper Receiver Bridge, Energy Core Cradle (core_pivot) & Optional Spyglass Sight
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.122 * S], [0.110 * S, 0.122 * S], [0.095 * S, 0.156 * S],
        [-0.072 * S, 0.156 * S]
    ], L.stockW * 0.94, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('xbow_optic_bridge', bridgeGeo, matSteel)));
    bridgeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.168 * S, -0.052 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('xbow_solar_core', gemGeo, matGem, false));
    gemGeo.dispose();

    const cradleRingGeo = new THREE.TorusGeometry(0.032 * S, 0.0055 * S, 8, 16);
    const cradleRing = makeMesh('xbow_core_cradle', cradleRingGeo, matGold);
    cradleRing.position.set(0, 0.168 * S, -0.052 * S);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    if (hasOpticSight) {
        const sightGroup = makeGroup('xbow_spyglass_sight');
        const mountPostGeo = makeRoundedBox(0.026 * S, 0.034 * S, 0.024 * S, 0.004 * S, 2, 2.4);
        for (const mz of [0.015 * S, 0.082 * S]) {
            const post = makeMesh(`xbow_sight_post_${mz > 0.05 * S ? 'f' : 'r'}`, mountPostGeo, matGold);
            post.position.set(0, 0.168 * S, mz);
            sightGroup.add(post);
        }
        mountPostGeo.dispose();

        const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.072 * S], [L.rOptic * 0.86, -0.072 * S], [L.rOptic * 0.92, -0.045 * S],
            [L.rOptic * 0.78, -0.035 * S], [L.rOptic * 0.82, 0.038 * S],
            [L.rOptic * 1.12, 0.052 * S], [L.rOptic * 1.18, 0.078 * S], [0, 0.078 * S]
        ], 14), 0.14);
        const tube = makeMesh('xbow_spyglass_tube', tubeGeo, matGold);
        tube.rotation.x = Math.PI * 0.5;
        tube.position.set(0, 0.194 * S, 0.052 * S);
        sightGroup.add(tube);
        tubeGeo.dispose();

        const lensGeo = makeLatheProfile([[0, -0.004 * S], [L.rOptic * 0.96, -0.002 * S], [L.rOptic * 0.96, 0.002 * S], [0, 0.004 * S]], 12);
        const frontLens = makeMesh('xbow_spyglass_lens_f', lensGeo, matGlass, false);
        frontLens.rotation.x = Math.PI * 0.5;
        frontLens.position.set(0, 0.194 * S, 0.128 * S);
        sightGroup.add(frontLens);
        lensGeo.dispose();

        animGroup.add(markNamedPart(sightGroup));
    }

    // 8. Skinned Royal Stock Tassel (tassel_pivot -> tassel_1..3_bone)
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const stockRing = makeMesh('xbow_stock_ring', ringGeo, matGold);
    stockRing.position.set(0, 0.004 * S, -L.stockRearLen + 0.022 * S);
    animGroup.add(stockRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.006 * S, -L.stockRearLen + 0.022 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('xbow_royal_tassel', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.012 * S], [0.010 * S, -0.132 * S, -0.020 * S]
    ], [0.012 * S, 0.020 * S, 0.006 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.036 * S, foreCenterZ - 0.02 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.flightY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, 0.052 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([stockRear, receiver, foreWood], { name: 'col_xbow_stock', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([riser], { name: 'col_xbow_prod', type: 'box', parentNode: animGroup, pad: 0.01 * S, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}