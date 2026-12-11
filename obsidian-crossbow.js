// Asset: obsidian_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian crossbow with recurve limbs, prismatic slide carriage, and rune core.
// Pivot: grip-center [0, 0, 0] | Muzzle: +Z | Rig: handheld_showcase

export const meta = {
    id: 'obsidian_crossbow',
    name: 'Obsidian Rune Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'crossbow', 'ranged', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.68, max: 0.96, step: 0.07 },
        bowSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.64, max: 0.92, step: 0.07 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'rune_scope', options: ['iron_sights', 'rune_scope', 'heavy_stirrup'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Volcanic Arbalest',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.82, bowSpan: 0.78, attachmentStyle: 'rune_scope', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Obsidian Handbow',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.68, bowSpan: 0.64, attachmentStyle: 'iron_sights', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege Magma Arbalest',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.96, bowSpan: 0.92, attachmentStyle: 'heavy_stirrup', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Abyssal Nightbow',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.85, bowSpan: 0.80, attachmentStyle: 'rune_scope', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Broad-Limb Stalker',
            values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.75, bowSpan: 0.88, attachmentStyle: 'heavy_stirrup', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['obsidian_bolt_quiver', 'obsidian_rune_dagger', 'volcanic_ranger_hero', 'obsidian_dungeon_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.68, 0.96, 0.82);
    const bowSpan = clamp(options.bowSpan, 0.64, 0.92, 0.78);
    const attachmentStyle = pick(options.attachmentStyle, ['iron_sights', 'rune_scope', 'heavy_stirrup'], 'rune_scope');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, bowSpan, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#222834', trim: '#8E99A8', core: '#2E3440', leather: '#4B3325', wood: '#5A3E2B', string: '#C8C2B8', glow: '#00E5FF' },
        epic: { obsidian: '#251E32', trim: '#9B8AB8', core: '#23202E', leather: '#3D273A', wood: '#48303E', string: '#D0C4D8', glow: '#A371F7' },
        legendary: { obsidian: '#1D2028', trim: '#D4A24C', core: '#2B303A', leather: '#5A3A22', wood: '#4E3422', string: '#DECDB6', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const muzzleZVal = (barrelLength - 0.24) * S;
    const prodZVal = muzzleZVal - 0.095 * S;
    const limbTipZVal = prodZVal - 0.185 * S;
    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.023 * S,
        receiverY: 0.105 * S,
        receiverH: 0.072 * S,
        receiverW: 0.076 * S,
        recRearZ: -0.055 * S,
        stockRearZ: -0.295 * S,
        muzzleZ: muzzleZVal,
        railY: 0.152 * S,
        prodZ: prodZVal,
        prodY: 0.114 * S,
        halfSpan: bowSpan * 0.5 * S,
        limbTipZ: limbTipZVal,
        stringRestZ: limbTipZVal - 0.078 * S,
        slideStroke: 0.095 * S,
        rCam: 0.032 * S,
        rBolt: 0.0085 * S,
        rScope: 0.024 * S
    });

    const matObsidian = makeMat('mat_xbow_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.20, metalness: 0.28, hdrMetalness: 0.45, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_xbow_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_xbow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_xbow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_xbow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matString = makeMat('mat_xbow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_xbow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_xbow_obsidian) matByName.mat_xbow_obsidian.color.set(p.obsidian);
        if (matByName.mat_xbow_trim) matByName.mat_xbow_trim.color.set(p.trim);
        if (matByName.mat_xbow_leather) matByName.mat_xbow_leather.color.set(p.leather);
        if (matByName.mat_xbow_wood) matByName.mat_xbow_wood.color.set(p.wood);
        if (matByName.mat_xbow_gem) {
            matByName.mat_xbow_gem.color.set(g);
            setDayEmissive(matByName.mat_xbow_gem, g, 0.38);
            setNightEmissive(matByName.mat_xbow_gem, g, 1.50);
        }
    });

    // 1. Ergonomic pistol grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'xbow_pistol_grip'
    });
    gripRes.group.rotation.x = -0.22;
    animGroup.add(markNamedPart(gripRes.group));

    // Trigger guard & articulated trigger
    const guardPts = [
        [0.018 * S, 0.068 * S], [0.108 * S, 0.068 * S], [0.116 * S, 0.022 * S],
        [0.090 * S, -0.008 * S], [0.026 * S, -0.008 * S], [0.024 * S, 0.010 * S],
        [0.082 * S, 0.010 * S], [0.096 * S, 0.028 * S], [0.090 * S, 0.052 * S], [0.018 * S, 0.052 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.024 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const trigGuard = markNamedPart(makeMesh('xbow_trigger_guard', trigGuardGeo, matTrim));
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.064 * S, 0.056 * S], {
        role: 'trigger', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 24] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.014 * S, -0.004 * S], [0.006 * S, -0.042 * S], [-0.008 * S, -0.036 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('xbow_trigger_lever', trigGeo, matTrim));
    trigGeo.dispose();

    // 2. Sculpted rear buttstock (z < 0)
    const stockPts = [
        [L.recRearZ + 0.025 * S, L.receiverY + 0.028 * S],
        [L.recRearZ + 0.025 * S, L.receiverY - 0.030 * S],
        [-0.105 * S, 0.056 * S],
        [-0.185 * S, 0.018 * S],
        [L.stockRearZ + 0.018 * S, -0.014 * S],
        [L.stockRearZ, 0.004 * S],
        [L.stockRearZ + 0.008 * S, 0.124 * S],
        [-0.175 * S, 0.132 * S],
        [-0.105 * S, 0.118 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.054 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const stockMesh = markNamedPart(makeMesh('xbow_buttstock', stockGeo, matObsidian));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const woodInlayGeo = makeRoundedBox(0.062 * S, 0.054 * S, 0.145 * S, 0.010 * S, 2, 2.4);
    const woodInlay = markNamedPart(makeMesh('xbow_stock_inlay', woodInlayGeo, matWood));
    woodInlay.position.set(0, 0.072 * S, -0.195 * S);
    woodInlay.rotation.x = -0.10;
    animGroup.add(woodInlay);
    woodInlayGeo.dispose();

    const buttPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.148 * S, 0.026 * S, 0.008 * S, 2, 2.4), 0.14);
    const buttPlate = markNamedPart(makeMesh('xbow_buttplate', buttPlateGeo, matTrim));
    buttPlate.position.set(0, 0.056 * S, L.stockRearZ - 0.004 * S);
    animGroup.add(buttPlate);
    buttPlateGeo.dispose();

    const cheekPadGeo = makeRoundedBox(0.058 * S, 0.028 * S, 0.125 * S, 0.010 * S, 2, 2.5);
    const cheekPad = markNamedPart(makeMesh('xbow_cheek_pad', cheekPadGeo, matLeather));
    cheekPad.position.set(0, 0.134 * S, -0.205 * S);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const slingRing = makeMesh('xbow_sling_ring', slingGeo, matTrim);
    slingRing.position.set(0, -0.008 * S, L.stockRearZ + 0.036 * S);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingGeo.dispose();

    // 3. Main receiver spine, obsidian shrouds, recessed vents, and twin bolt flight rails
    const recLen = L.muzzleZ - L.recRearZ - 0.015 * S;
    const recCenterZ = (L.recRearZ + L.muzzleZ - 0.015 * S) * 0.5;
    const coreSpineGeo = makeRoundedBox(L.receiverW * 0.78, L.receiverH * 0.88, recLen, 0.012 * S, 2, 2.4);
    const coreSpine = markNamedPart(makeMesh('xbow_receiver_core', coreSpineGeo, matCore));
    coreSpine.position.set(0, L.receiverY, recCenterZ);
    animGroup.add(coreSpine);
    coreSpineGeo.dispose();

    const shroudLen = recLen * 0.88;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, shroudLen, 0.014 * S, 2, 2.5), 0.16);
    const shroudMesh = markNamedPart(makeMesh('xbow_receiver_shroud', shroudGeo, matObsidian));
    shroudMesh.position.set(0, L.receiverY, recCenterZ - 0.012 * S);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventGeo = makeRecessedPanel(0.014 * S, 0.034 * S, shroudLen * 0.42, 0.007 * S, 0.008 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`xbow_side_vent_${tag}`, ventGeo, matTrim);
        vent.position.set(sx * (L.receiverW * 0.5 + 0.004 * S), L.receiverY - 0.004 * S, recCenterZ - 0.035 * S);
        animGroup.add(vent);
        ventGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.017 * S, 0.026 * S, recLen * 0.96, 0.005 * S, 2, 2.4), 0.14);
        const rail = markNamedPart(makeMesh(`xbow_flight_rail_${tag}`, railGeo, matObsidian));
        rail.position.set(sx * 0.021 * S, L.railY, recCenterZ + 0.006 * S);
        animGroup.add(rail);
        railGeo.dispose();

        const railTrimGeo = makeRoundedBox(0.008 * S, 0.008 * S, recLen * 0.82, 0.002 * S, 2, 2.2);
        const railTrim = makeMesh(`xbow_rail_trim_${tag}`, railTrimGeo, matTrim);
        railTrim.position.set(sx * 0.031 * S, L.railY - 0.004 * S, recCenterZ + 0.004 * S);
        animGroup.add(railTrim);
        railTrimGeo.dispose();
    }

    // 256px volcanic rune crest decal on unobstructed receiver flanks
    const runeDecalMat = makeCanvasDecal('mat_xbow_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    const plateW = 0.010 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.050 * S, 0.072 * S, 0.004 * S, 2, 2.3), 0.12);
        const crestPlate = makeMesh(`xbow_crest_plate_${tag}`, crestPlateGeo, matCore);
        crestPlate.position.set(sx * (L.receiverW * 0.5 + plateW * 0.45), L.receiverY + 0.004 * S, L.prodZ - 0.115 * S);
        animGroup.add(crestPlate);
        crestPlateGeo.dispose();
        mountSurfaceDecal(`xbow_rune_decal_${tag}`, crestPlate, runeDecalMat, [0.056 * S, 0.038 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // Forward ergonomic offhand foregrip
    const foregripZ = recCenterZ + 0.08 * S;
    const foregripGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.145 * S, 0.014 * S, 2, 2.5);
    const foregrip = markNamedPart(makeMesh('xbow_foregrip', foregripGeo, matLeather));
    foregrip.position.set(0, L.receiverY - 0.044 * S, foregripZ);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const foreCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.4), 0.14);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`xbow_foregrip_cap_${sz > 0 ? 'f' : 'b'}`, foreCapGeo, matTrim);
        cap.position.set(0, L.receiverY - 0.044 * S, foregripZ + sz * 0.074 * S);
        animGroup.add(cap);
    }
    foreCapGeo.dispose();

    // 4. Oversized prod hub, energy core chamber, and twin recurve obsidian limbs
    const prodHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.158 * S, 0.088 * S, 0.128 * S, 0.018 * S, 2, 2.5), 0.16);
    const prodHub = markNamedPart(makeMesh('xbow_prod_hub', prodHubGeo, matObsidian));
    prodHub.position.set(0, L.prodY - 0.006 * S, L.prodZ);
    animGroup.add(prodHub);
    prodHubGeo.dispose();

    const prodCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.172 * S, 0.068 * S, 0.046 * S, 0.012 * S, 2, 2.4), 0.14);
    const prodCollar = markNamedPart(makeMesh('xbow_prod_collar', prodCollarGeo, matTrim));
    prodCollar.position.set(0, L.prodY - 0.006 * S, L.prodZ + 0.028 * S);
    animGroup.add(prodCollar);
    prodCollarGeo.dispose();

    // Chunky oversized rivets on prod hub
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`xbow_prod_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * 0.062 * S, L.prodY + 0.036 * S, L.prodZ + sz * 0.034 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Recessed energy core chamber under core_pivot (below bolt rail, zero bore obstruction)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.prodY - 0.016 * S, L.prodZ + 0.068 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.12);
    corePivot.add(makeMesh('xbow_obsidian_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 6, 12);
    const coreBezel = makeMesh('xbow_core_bezel', bezelGeo, matTrim);
    coreBezel.position.set(0, L.prodY - 0.016 * S, L.prodZ + 0.058 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    // Twin recurve obsidian bow limbs, limb guards, cams, and bowstring
    const camGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rCam * 0.85, -0.018 * S], [L.rCam, -0.010 * S],
        [L.rCam * 0.72, 0], [L.rCam, 0.010 * S], [L.rCam * 0.85, 0.018 * S], [0, 0.018 * S]
    ], 14), 0.14);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const limbPts = [
            [sx * 0.042 * S, L.prodY, L.prodZ + 0.005 * S],
            [sx * (L.halfSpan * 0.34), L.prodY + 0.006 * S, L.prodZ + 0.022 * S],
            [sx * (L.halfSpan * 0.66), L.prodY + 0.004 * S, L.prodZ - 0.046 * S],
            [sx * (L.halfSpan * 0.90), L.prodY + 0.002 * S, L.prodZ - 0.142 * S],
            [sx * L.halfSpan, L.prodY + 0.004 * S, L.limbTipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            limbPts,
            [0.032 * S, 0.028 * S, 0.023 * S, 0.018 * S, 0.014 * S],
            16, 8,
            { profile: 'blade_lock', aspect: 0.56, normalHint: [0, 1, 0] }
        ), 0.16);
        animGroup.add(markNamedPart(makeMesh(`xbow_limb_${tag}`, limbGeo, matObsidian)));
        limbGeo.dispose();

        // Reinforced obsidian/brass limb collar near hub
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.056 * S, 0.010 * S, 2, 2.4), 0.14);
        const clampMesh = makeMesh(`xbow_limb_clamp_${tag}`, clampGeo, matTrim);
        clampMesh.position.set(sx * (L.halfSpan * 0.24), L.prodY + 0.004 * S, L.prodZ + 0.016 * S);
        clampMesh.rotation.y = sx * -0.14;
        animGroup.add(clampMesh);
        clampGeo.dispose();

        // Limb rune accent strip
        const runeBarGeo = makeRoundedBox(L.halfSpan * 0.32, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.2);
        const runeBar = makeMesh(`xbow_limb_rune_${tag}`, runeBarGeo, matGem, false);
        runeBar.position.set(sx * (L.halfSpan * 0.54), L.prodY + 0.018 * S, L.prodZ - 0.018 * S);
        runeBar.rotation.y = sx * 0.36;
        animGroup.add(runeBar);
        runeBarGeo.dispose();

        // Pulley cam at limb tip
        const cam = markNamedPart(makeMesh(`xbow_cam_${tag}`, camGeo, matTrim));
        cam.position.set(sx * L.halfSpan, L.prodY + 0.004 * S, L.limbTipZ);
        animGroup.add(cam);

        // Bowstring half connecting cam to string rest latch
        const strMesh = makeStrutBetween(
            `xbow_bowstring_${tag}`,
            [sx * (L.halfSpan - 0.006 * S), L.prodY + 0.006 * S, L.limbTipZ - 0.004 * S],
            [sx * 0.014 * S, L.railY + 0.010 * S, L.stringRestZ],
            0.0045 * S,
            matString,
            { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(strMesh);
    }
    camGeo.dispose();

    // 5. Prismatic recoil/draw slide carriage & loaded obsidian bolt (slides strictly -Z)
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.railY + 0.010 * S, L.stringRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideOffset = makeOffsetGroup(slidePivot, 'slide_offset', [0, 0, 0], [0, 0, 0]);

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.4), 0.14);
    slideOffset.add(makeMesh('xbow_string_latch', latchGeo, matTrim));
    latchGeo.dispose();

    // Loaded obsidian bolt seated in rail channel (stops strictly at muzzleZ)
    const boltLen = Math.max(0.24 * S, L.muzzleZ - L.stringRestZ - 0.055 * S);
    const boltShaftGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0], [L.rBolt, 0.02 * S],
        [L.rBolt * 0.92, boltLen], [0, boltLen]
    ], 10);
    const boltShaft = markNamedPart(makeMesh('xbow_bolt_shaft', boltShaftGeo, matCore));
    boltShaft.rotation.x = Math.PI * 0.5;
    boltShaft.position.set(0, 0.004 * S, 0.012 * S);
    slideOffset.add(boltShaft);
    boltShaftGeo.dispose();

    // Faceted 4-edge obsidian broadhead (tip sits at z = muzzleZ - 0.004 * S, zero bore overhang)
    const headLen = 0.058 * S;
    const headPts = [
        [0, 0], [0.018 * S, 0.016 * S], [headLen, 0], [0.018 * S, -0.016 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.008 * S, 0.002 * S, {
        axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2
    }), 0.18);
    const headV = makeMesh('xbow_bolt_head_v', headGeo, matObsidian);
    headV.position.set(0, 0.004 * S, boltLen + 0.002 * S);
    slideOffset.add(headV);
    const headH = makeMesh('xbow_bolt_head_h', headGeo, matObsidian);
    headH.position.set(0, 0.004 * S, boltLen + 0.002 * S);
    headH.rotation.z = Math.PI * 0.5;
    slideOffset.add(headH);
    headGeo.dispose();

    // Glowing fletching vanes
    const vaneGeo = makeRoundedBox(0.004 * S, 0.020 * S, 0.056 * S, 0.0015 * S, 1, 2.2);
    for (const ang of [0, (Math.PI * 2) / 3, (-Math.PI * 2) / 3]) {
        const vane = makeMesh(`xbow_bolt_vane_${Math.round((ang + 4) * 10)}`, vaneGeo, matGem, false);
        vane.position.set(Math.sin(ang) * 0.012 * S, 0.004 * S + Math.cos(ang) * 0.012 * S, 0.048 * S);
        vane.rotation.z = -ang;
        slideOffset.add(vane);
    }
    vaneGeo.dispose();

    // 6. Structural attachment variants (attachmentStyle adds/removes meshes)
    const opticMountZ = L.recRearZ + 0.115 * S;
    const opticBaseY = L.railY + 0.034 * S;

    // Arch bridge straddling the bolt track cleanly
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, 0.115 * S, 0.005 * S, 2, 2.4), 0.14);
    const opticBridge = markNamedPart(makeMesh('xbow_optic_bridge', bridgeGeo, matCore));
    opticBridge.position.set(0, opticBaseY + 0.016 * S, opticMountZ);
    animGroup.add(opticBridge);
    bridgeGeo.dispose();
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `xbow_bridge_leg_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.028 * S, L.railY + 0.006 * S, opticMountZ],
            [sx * 0.028 * S, opticBaseY + 0.016 * S, opticMountZ],
            0.009 * S,
            matTrim,
            { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
        );
    }

    if (attachmentStyle === 'rune_scope') {
        const scopeY = opticBaseY + 0.056 * S;
        const scopeLen = 0.215 * S;
        const scopeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -scopeLen * 0.5],
            [L.rScope * 1.15, -scopeLen * 0.5],
            [L.rScope * 1.15, -scopeLen * 0.34],
            [L.rScope * 0.78, -scopeLen * 0.26],
            [L.rScope * 0.78, scopeLen * 0.22],
            [L.rScope * 1.28, scopeLen * 0.36],
            [L.rScope * 1.28, scopeLen * 0.5],
            [0, scopeLen * 0.5]
        ], 16), 0.14);
        const scopeMesh = markNamedPart(makeMesh('xbow_rune_scope', scopeGeo, matObsidian));
        scopeMesh.rotation.x = Math.PI * 0.5;
        scopeMesh.position.set(0, scopeY, opticMountZ + 0.015 * S);
        animGroup.add(scopeMesh);
        scopeGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rScope * 1.02, 12, 8);
        const frontLens = makeMesh('xbow_scope_lens_f', lensGeo, matGem, false);
        frontLens.scale.set(1, 1, 0.32);
        frontLens.position.set(0, scopeY, opticMountZ + 0.015 * S + scopeLen * 0.49);
        animGroup.add(frontLens);
        const rearLens = makeMesh('xbow_scope_lens_r', lensGeo, matGem, false);
        rearLens.scale.set(0.86, 0.86, 0.30);
        rearLens.position.set(0, scopeY, opticMountZ + 0.015 * S - scopeLen * 0.49);
        animGroup.add(rearLens);
        lensGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rScope * 0.88, 0.006 * S, 6, 14);
        for (const sz of [-0.042 * S, 0.042 * S]) {
            const ring = makeMesh(`xbow_scope_ring_${sz > 0 ? 'f' : 'b'}`, ringGeo, matTrim);
            ring.position.set(0, scopeY, opticMountZ + sz);
            animGroup.add(ring);
            makeStrutBetween(
                `xbow_scope_post_${sz > 0 ? 'f' : 'b'}`,
                [0, opticBaseY + 0.020 * S, opticMountZ + sz],
                [0, scopeY - L.rScope * 0.72, opticMountZ + sz],
                0.008 * S,
                matTrim,
                { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
            );
        }
        ringGeo.dispose();
    } else if (attachmentStyle === 'iron_sights') {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.004 * S, 2, 2.3), 0.14);
        const rearSight = markNamedPart(makeMesh('xbow_rear_iron_sight', rearSightGeo, matTrim));
        rearSight.position.set(0, opticBaseY + 0.036 * S, opticMountZ - 0.032 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const postGeo = makeRoundedBox(0.009 * S, 0.034 * S, 0.014 * S, 0.003 * S, 2, 2.2);
        for (const sx of [-1, 1]) {
            const post = makeMesh(`xbow_front_sight_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matTrim);
            post.position.set(sx * 0.026 * S, L.railY + 0.022 * S, L.muzzleZ - 0.030 * S);
            animGroup.add(post);
        }
        postGeo.dispose();
    } else {
        // heavy_stirrup: angled downward foot stirrup (strictly below +Z bore corridor) + stabilizer fins
        const stirrupPts = [
            [-0.058 * S, L.prodY - 0.030 * S, L.prodZ + 0.038 * S],
            [-0.072 * S, L.prodY - 0.095 * S, L.prodZ + 0.088 * S],
            [0, L.prodY - 0.118 * S, L.prodZ + 0.106 * S],
            [0.072 * S, L.prodY - 0.095 * S, L.prodZ + 0.088 * S],
            [0.058 * S, L.prodY - 0.030 * S, L.prodZ + 0.038 * S]
        ];
        const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube(stirrupPts, 0.011 * S, 18, 8, {
            profile: 'round'
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('xbow_foot_stirrup', stirrupGeo, matTrim)));
        stirrupGeo.dispose();

        const finPts = [
            [0, 0], [0.095 * S, -0.012 * S], [0.068 * S, -0.054 * S], [-0.015 * S, -0.038 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.012 * S, 0.003 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.16);
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`xbow_stabilizer_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matObsidian);
            fin.position.set(sx * 0.068 * S, L.prodY - 0.010 * S, L.prodZ - 0.032 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // Standard sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.receiverY - 0.048 * S, foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.railY + 0.012 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, opticBaseY + 0.025 * S, opticMountZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_xbow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}