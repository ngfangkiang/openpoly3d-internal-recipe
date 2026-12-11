// Asset: wooden_trident | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi carved driftwood trident with lashed outer prongs, sea-pearl core_pivot, and optional nautical tassel.

export const meta = {
    id: 'wooden_trident',
    name: 'Wooden Trident',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'trident', 'polearm', 'wood', 'coastal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'driftwood', options: ['driftwood', 'oak_carved', 'ebony_sea'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.08 },
        prongSpan: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        hasRopeTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Driftwood Trident', values: { woodFinish: 'driftwood', accentColor: '', shaftLength: 1.56, prongSpan: 0.36, hasRopeTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Harbor Spear', values: { woodFinish: 'oak_carved', accentColor: '', shaftLength: 1.28, prongSpan: 0.26, hasRopeTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Abyssal Ebony Trident', values: { woodFinish: 'ebony_sea', accentColor: '', shaftLength: 1.84, prongSpan: 0.48, hasRopeTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Tidal Moonlit Trident', values: { woodFinish: 'ebony_sea', accentColor: '#00E5FF', shaftLength: 1.64, prongSpan: 0.38, hasRopeTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Oak Harpoon', values: { woodFinish: 'oak_carved', accentColor: '#FF9E2C', shaftLength: 1.44, prongSpan: 0.46, hasRopeTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sea_captain_cutlass', 'driftwood_buckler_shield', 'tidal_coral_staff', 'barnacle_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeDiamondBlade, makeRoundedBox,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['driftwood', 'oak_carved', 'ebony_sea'], 'driftwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.28, 1.84, 1.56);
    const prongSpan = clamp(options.prongSpan, 0.26, 0.48, 0.36);
    const hasRopeTassel = options.hasRopeTassel !== undefined ? Boolean(options.hasRopeTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shaftLength, prongSpan, hasRopeTassel, nightMode, scale: S });

    const roleRarity = woodFinish === 'ebony_sea' ? 'legendary' : (woodFinish === 'driftwood' ? 'epic' : 'rare');
    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: roleRarity });

    const PALETTES = {
        driftwood: { wood: '#9C7B5A', woodDark: '#6A4E35', rope: '#C8A978', bronze: '#D4A24C', iron: '#3A414A', tassel: '#2F6FD6', glow: '#38E8D6' },
        oak_carved: { wood: '#9C6B3F', woodDark: '#6E4726', rope: '#8C6842', bronze: '#C8923E', iron: '#444C56', tassel: '#C93B4B', glow: '#FF9E2C' },
        ebony_sea: { wood: '#52443C', woodDark: '#352B26', rope: '#A6906E', bronze: '#DFB25C', iron: '#2A3038', tassel: '#2D8A7B', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.driftwood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftScaled = shaftLength * S;
    const gripLen = 0.26 * S;
    const buttY = -shaftScaled * 0.44;
    const buttBottomY = buttY - 0.115 * S;
    const collarY = shaftScaled * 0.34;
    const yokeY = collarY + 0.088 * S;
    const centerProngLen = 0.42 * S;
    const centerProngBaseY = yokeY + 0.068 * S;

    const L = strictLayout({
        S,
        shaftLen: shaftScaled,
        gripLen,
        rGrip: 0.025 * S,
        rShaft: 0.024 * S,
        rButt: 0.044 * S,
        rCollar: 0.042 * S,
        rPearl: 0.032 * S,
        rRivet: 0.011 * S,
        buttY,
        buttBottomY,
        offhandY: clamp(-shaftScaled * 0.24, -0.44 * S, -0.26 * S, -0.34 * S),
        collarY,
        yokeY,
        prongSpanW: prongSpan * S,
        yokeThickX: 0.064 * S,
        centerProngLen,
        centerProngBaseY,
        centerTipY: centerProngBaseY + centerProngLen,
        outerProngLen: centerProngLen * 0.80,
        tasselLen: Math.min(0.145 * S, 0.155),
        hasRopeTassel
    });

    const matWood = makeMat('mat_wood_main', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'bark' });
    const matRope = makeMat('mat_rope_wrap', 'secondary_trim', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matBronze = makeMat('mat_bronze_hw', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_iron_dark', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matTassel = makeMat('mat_tassel_cloth', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matPearl = makeMat('mat_pearl_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.driftwood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wood_main) matByName.mat_wood_main.color.set(p.wood);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rope_wrap) matByName.mat_rope_wrap.color.set(p.rope);
        if (matByName.mat_bronze_hw) matByName.mat_bronze_hw.color.set(p.bronze);
        if (matByName.mat_iron_dark) matByName.mat_iron_dark.color.set(p.iron);
        if (matByName.mat_tassel_cloth) matByName.mat_tassel_cloth.color.set(p.tassel);
        if (matByName.mat_pearl_core) {
            matByName.mat_pearl_core.color.set(g);
            setDayEmissive(matByName.mat_pearl_core, g, 0.32);
            setNightEmissive(matByName.mat_pearl_core, g, 1.48);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matRope, metal: matBronze, gem: matPearl }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'trident_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const lowerShaftGeo = makeLatheProfile([
        [0, L.buttY - 0.015 * S],
        [L.rShaft * 0.92, L.buttY - 0.015 * S],
        [L.rShaft * 1.04, L.offhandY - 0.09 * S],
        [L.rShaft * 0.94, L.offhandY],
        [L.rShaft * 1.02, L.offhandY + 0.09 * S],
        [L.rShaft * 0.96, gripRes.pommelBottomY + 0.03 * S],
        [0, gripRes.pommelBottomY + 0.03 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('trident_shaft_lower', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const upperShaftGeo = makeLatheProfile([
        [0, gripRes.topY - 0.02 * S],
        [L.rShaft * 0.98, gripRes.topY - 0.02 * S],
        [L.rShaft * 1.08, (gripRes.topY + L.collarY) * 0.45],
        [L.rShaft * 1.22, L.collarY - 0.07 * S],
        [L.rCollar * 0.92, L.collarY + 0.02 * S],
        [0, L.collarY + 0.02 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('trident_shaft_upper', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.01, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 5.5, samples: 56, thickness: 0.008 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('trident_offhand_wrap', offWrapGeo, matRope)));
    offWrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rShaft * 1.18, -0.016 * S], [L.rShaft * 1.28, 0],
        [L.rShaft * 1.18, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const [idx, yPos] of [L.offhandY - 0.095 * S, L.offhandY + 0.095 * S].entries()) {
        const fer = makeMesh(`trident_offhand_ferrule_${idx}`, ferruleGeo, matBronze);
        fer.position.set(0, yPos, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    const buttWoodGeo = makeLatheProfile([
        [0, L.buttY - 0.092 * S],
        [L.rButt * 0.52, L.buttY - 0.082 * S],
        [L.rButt, L.buttY - 0.042 * S],
        [L.rButt * 0.88, L.buttY + 0.006 * S],
        [L.rShaft * 1.02, L.buttY + 0.026 * S],
        [0, L.buttY + 0.026 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('trident_butt_finial', buttWoodGeo, matWoodDark)));
    buttWoodGeo.dispose();

    const buttCapGeo = makeLatheProfile([
        [0, L.buttBottomY],
        [L.rButt * 0.42, L.buttBottomY + 0.014 * S],
        [L.rButt * 0.68, L.buttY - 0.072 * S],
        [0, L.buttY - 0.072 * S]
    ], 12);
    animGroup.add(makeMesh('trident_butt_cap', buttCapGeo, matBronze));
    buttCapGeo.dispose();

    const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.92, seed: 17 });
    const knotMesh = makeMesh('trident_driftwood_knot', knotGeo, matWoodDark);
    knotMesh.position.set(0.014 * S, (gripRes.topY + L.collarY) * 0.56, 0.018 * S);
    knotMesh.rotation.set(0.18, 0.24, -0.14);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const bolsterGeo = makeLatheProfile([
        [0, L.collarY - 0.055 * S],
        [L.rCollar * 0.85, L.collarY - 0.055 * S],
        [L.rCollar * 1.24, L.collarY - 0.012 * S],
        [L.rCollar * 1.38, L.collarY + 0.036 * S],
        [L.rCollar * 1.15, L.yokeY + 0.004 * S],
        [0, L.yokeY + 0.004 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('trident_bolster_wood', bolsterGeo, matWoodDark)));
    bolsterGeo.dispose();

    const bolsterBandGeo = makeLatheProfile([
        [0, L.collarY - 0.018 * S],
        [L.rCollar * 1.36, L.collarY - 0.018 * S],
        [L.rCollar * 1.44, L.collarY + 0.006 * S],
        [L.rCollar * 1.36, L.collarY + 0.024 * S],
        [0, L.collarY + 0.024 * S]
    ], 12);
    animGroup.add(makeMesh('trident_bolster_band', bolsterBandGeo, matBronze));
    bolsterBandGeo.dispose();

    const bolsterLashGeo = wrapRibbonOnSurface(L.rCollar * 1.08, L.collarY - 0.072 * S, L.collarY - 0.014 * S, {
        turns: 3.5, samples: 40, thickness: 0.009 * S, width: 0.022 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('trident_bolster_lashing', bolsterLashGeo, matRope));
    bolsterLashGeo.dispose();

    const hw = L.prongSpanW * 0.5;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw - 0.034 * S, 0.026 * S],
        [-hw * 0.72, -0.028 * S],
        [-0.048 * S, -0.052 * S],
        [0.048 * S, -0.052 * S],
        [hw * 0.72, -0.028 * S],
        [hw + 0.034 * S, 0.026 * S],
        [hw + 0.012 * S, 0.068 * S],
        [hw * 0.56, 0.038 * S],
        [0.056 * S, 0.058 * S],
        [0, 0.032 * S],
        [-0.056 * S, 0.058 * S],
        [-hw * 0.56, 0.038 * S],
        [-hw - 0.012 * S, 0.068 * S]
    ], L.yokeThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('trident_yoke_crown', yokeGeo, matWood));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.076 * S, 0.088 * S, 0.010 * S, 2, 2.5));
    const decalMat = makeCanvasDecal('mat_trident_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.38, h * 0.26, w * 0.52, h * 0.52);
        ctx2d.quadraticCurveTo(w * 0.66, h * 0.76, w * 0.78, h * 0.44);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bronze;
        ctx2d.beginPath();
        ctx2d.arc(cx, h * 0.28, w * 0.065, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });

    for (const sx of [-1, 1]) {
        const plate = makeMesh(`trident_yoke_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matIron);
        plate.position.set(sx * (L.yokeThickX * 0.48), L.yokeY - 0.008 * S, 0);
        animGroup.add(plate);
        mountSurfaceDecal(`trident_crest_decal_${sx > 0 ? 'l' : 'r'}`, plate, decalMat, [0.058 * S, 0.058 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    plateGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`trident_yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
            riv.position.set(sx * (L.yokeThickX * 0.50), L.yokeY + 0.006 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const pearlY = L.yokeY + 0.052 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, pearlY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPearl, 0)));
    corePivot.add(makeMesh('trident_sea_pearl', pearlGeo, matPearl, false));
    pearlGeo.dispose();

    const clawGeo = makeRoundedBox(0.011 * S, 0.044 * S, 0.011 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const claw = makeMesh(`trident_pearl_claw_${i}`, clawGeo, matBronze);
        claw.position.set(Math.cos(ang) * L.rPearl * 0.88, pearlY - 0.012 * S, Math.sin(ang) * L.rPearl * 0.88);
        claw.rotation.set(Math.sin(ang) * 0.22, 0, -Math.cos(ang) * 0.22);
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const centerCollarGeo = makeLatheProfile([
        [0, L.centerProngBaseY - 0.036 * S],
        [0.036 * S, L.centerProngBaseY - 0.036 * S],
        [0.044 * S, L.centerProngBaseY - 0.008 * S],
        [0.034 * S, L.centerProngBaseY + 0.024 * S],
        [0, L.centerProngBaseY + 0.024 * S]
    ], 12);
    animGroup.add(makeMesh('trident_center_collar', centerCollarGeo, matBronze));
    centerCollarGeo.dispose();

    const centerBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.centerProngLen, 0.072 * S, 0.112 * S, 0.046 * S, 0.52
    ), 0.16);
    const centerProng = markNamedPart(makeMesh('trident_prong_center', centerBladeGeo, matWood));
    centerProng.position.set(0, L.centerProngBaseY, 0);
    animGroup.add(centerProng);
    centerBladeGeo.dispose();

    const centerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.centerProngLen * 0.44, 0.034 * S, 0.008 * S, 2, 2.4));
    const centerSpine = makeMesh('trident_prong_center_spine', centerSpineGeo, matWoodDark);
    centerSpine.position.set(0, L.centerProngBaseY + L.centerProngLen * 0.26, 0);
    animGroup.add(centerSpine);
    centerSpineGeo.dispose();

    if (roleProfile.enableEnergyCore || nightMode) {
        const runeGeo = makeRoundedBox(0.058 * S, 0.068 * S, 0.016 * S, 0.004 * S, 2, 2.2);
        const runeMesh = makeMesh('trident_center_rune', runeGeo, matPearl, false);
        runeMesh.position.set(0, L.centerProngBaseY + L.centerProngLen * 0.28, 0);
        animGroup.add(runeMesh);
        runeGeo.dispose();
    }

    const pH = L.outerProngLen;
    const outerPts = [
        [-0.022 * S, -0.025 * S],
        [0.028 * S, -0.025 * S],
        [0.052 * S, pH * 0.28],
        [0.046 * S, pH * 0.62],
        [0.004 * S, pH],
        [-0.028 * S, pH * 0.68],
        [-0.046 * S, pH * 0.58],
        [-0.018 * S, pH * 0.54],
        [-0.006 * S, pH * 0.24]
    ];
    const outerLashGeo = makeLatheProfile([
        [0, -0.022 * S], [0.034 * S, -0.022 * S], [0.040 * S, 0.004 * S],
        [0.032 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);

    for (const sz of [-1, 1]) {
        const pts = sz > 0 ? outerPts : outerPts.slice().reverse().map(([u, v]) => [-u, v]);
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.040 * S, 0.011 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.15);
        const prongMesh = markNamedPart(makeMesh(`trident_prong_${sz > 0 ? 'fwd' : 'aft'}`, prongGeo, matWood));
        prongMesh.position.set(0, L.yokeY + 0.044 * S, sz * hw);
        animGroup.add(prongMesh);
        prongGeo.dispose();

        const lash = makeMesh(`trident_prong_lashing_${sz > 0 ? 'fwd' : 'aft'}`, outerLashGeo, matRope);
        lash.position.set(0, L.yokeY + 0.048 * S, sz * hw);
        animGroup.add(lash);
    }
    outerLashGeo.dispose();

    if (L.hasRopeTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12);
        const pommelRing = makeMesh('trident_pommel_ring', ringGeo, matBronze);
        pommelRing.position.set(0, L.buttBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);

        const beadGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 0.9, scaleY: 1.2, scaleZ: 0.9, seed: 31 });
        for (const sz of [-1, 1]) {
            const charmRing = makeMesh(`trident_yoke_ring_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBronze);
            charmRing.position.set(0, L.yokeY - 0.032 * S, sz * (hw * 0.72));
            charmRing.rotation.y = Math.PI * 0.5;
            animGroup.add(charmRing);

            const bead = makeMesh(`trident_yoke_bead_${sz > 0 ? 'f' : 'b'}`, beadGeo, matWoodDark);
            bead.position.set(0, L.yokeY - 0.056 * S, sz * (hw * 0.72));
            animGroup.add(bead);
        }
        ringGeo.dispose();
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.buttBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('trident_rope_tassel', [
            [0, 0, 0],
            [0.008 * S, -L.tasselLen * 0.48, -0.010 * S],
            [0.015 * S, -L.tasselLen, -0.016 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.centerTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_trident_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}