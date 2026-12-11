// Asset: makeshift_wooden_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +-Z edge)
// 5-layer vinyl_chibi makeshift spear: gnarled shaft, rawhide wraps, split-fork collar, faceted head, skinned feather tassel

export const meta = {
    id: 'makeshift_wooden_spear',
    name: 'Makeshift Wooden Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'makeshift', 'survival', 'wood', 'tribal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.08 },
        headStyle: { type: 'select', group: 'structure', default: 'flint_lashed', options: ['flint_lashed', 'scrap_blade', 'bone_harpoon'] },
        hasFeatherTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Flintbound Survival Spear', values: { rarity: 'common', accentColor: '', shaftLength: 1.56, headStyle: 'flint_lashed', hasFeatherTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Hunting Javelin', values: { rarity: 'common', accentColor: '', shaftLength: 1.28, headStyle: 'flint_lashed', hasFeatherTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tribal Bone Harpoon', values: { rarity: 'epic', accentColor: '', shaftLength: 1.84, headStyle: 'bone_harpoon', hasFeatherTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Charred Night Spear', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.64, headStyle: 'flint_lashed', hasFeatherTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scrap Iron Pole-Cleaver', values: { rarity: 'rare', accentColor: '#FF7043', shaftLength: 1.48, headStyle: 'scrap_blade', hasFeatherTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stone_survival_hatchet', 'wooden_buckler_shield', 'tribal_hunting_bow', 'campfire_crafting_log'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile,
        makeBeveledExtrude, makeDiamondBlade, makeRoundedBox, makeSmoothBlob,
        makeFaceted, makeFeatherGeo, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.28, 1.84, 1.56);
    const headStyle = pick(options.headStyle, ['flint_lashed', 'scrap_blade', 'bone_harpoon'], 'flint_lashed');
    const hasFeatherTassel = options.hasFeatherTassel !== undefined ? Boolean(options.hasFeatherTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headStyle, hasFeatherTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { wood: '#9C6B3F', woodDark: '#6E4726', leather: '#5A3A22', twine: '#C8AE7E', flint: '#5B626E', metal: '#6E7782', bone: '#EAE0CC', feather: '#C93B4B', ember: '#FF9E2C' },
        rare: { wood: '#7D5432', woodDark: '#4D321C', leather: '#473024', twine: '#B59B6D', flint: '#414752', metal: '#8B95A2', bone: '#E2D4B8', feather: '#2F6FD6', ember: '#FF7043' },
        epic: { wood: '#5C3B28', woodDark: '#382218', leather: '#3B2520', twine: '#D4B47C', flint: '#2E323D', metal: '#B8C4D0', bone: '#F4ECDC', feather: '#D4A24C', ember: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const emberHex = resolveHex(accentColor, pal.ember);

    const shaftLenScaled = shaftLength * S;
    const buttY = -0.54 * shaftLenScaled;
    const neckY = 0.46 * shaftLenScaled;
    const headLen = (headStyle === 'bone_harpoon' ? 0.40 : headStyle === 'scrap_blade' ? 0.36 : 0.34) * S;

    const L = strictLayout({
        S,
        shaftLen: shaftLenScaled,
        buttY,
        neckY,
        headLen,
        tipY: neckY + 0.06 * S + headLen,
        rShaft: 0.024 * S,
        rGrip: 0.029 * S,
        rNeck: 0.031 * S,
        rButt: 0.032 * S,
        rPeg: 0.009 * S,
        rBead: 0.016 * S,
        offhandY: -0.34 * S,
        guardSpanZ: 0.19 * S,
        headThickX: 0.038 * S,
        forkThickX: 0.064 * S
    });

    const matWood = makeMat('mat_spear_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_spear_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matLeather = makeMat('mat_spear_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTwine = makeMat('mat_spear_twine', 'cloth_accent', { color: pal.twine, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matFlint = makeMat('mat_spear_flint', 'stone_mineral', { color: pal.flint, roughness: 0.42, metalness: 0.08, microKind: 'stone' });
    const matMetal = makeMat('mat_spear_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle' });
    const matBone = makeMat('mat_spear_bone', 'organic_skin', { color: pal.bone, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone' });
    const matFeather = makeMat('mat_spear_feather', 'cloth_accent', { color: pal.feather, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_spear_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.12,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_spear_wood) matByName.mat_spear_wood.color.set(p.wood);
        if (matByName.mat_spear_wood_dark) matByName.mat_spear_wood_dark.color.set(p.woodDark);
        if (matByName.mat_spear_leather) matByName.mat_spear_leather.color.set(p.leather);
        if (matByName.mat_spear_twine) matByName.mat_spear_twine.color.set(p.twine);
        if (matByName.mat_spear_flint) matByName.mat_spear_flint.color.set(p.flint);
        if (matByName.mat_spear_metal) matByName.mat_spear_metal.color.set(p.metal);
        if (matByName.mat_spear_bone) matByName.mat_spear_bone.color.set(p.bone);
        if (matByName.mat_spear_feather) matByName.mat_spear_feather.color.set(p.feather);
        if (matByName.mat_spear_ember) {
            matByName.mat_spear_ember.color.set(g);
            setDayEmissive(matByName.mat_spear_ember, g, 0.22);
            setNightEmissive(matByName.mat_spear_ember, g, 1.45);
        }
    });

    // 1. Hand-hewn gnarled wooden shaft
    const shaftPts = [
        [0, L.buttY, 0],
        [0.004 * S, L.buttY * 0.68, -0.005 * S],
        [-0.003 * S, L.offhandY, 0.004 * S],
        [0, 0, 0],
        [0.005 * S, L.neckY * 0.42, 0.005 * S],
        [-0.004 * S, L.neckY * 0.78, -0.004 * S],
        [0, L.neckY + 0.02 * S, 0]
    ];
    const shaftRadii = [L.rShaft * 0.88, L.rShaft * 0.94, L.rShaft * 1.02, L.rShaft * 1.06, L.rShaft * 0.98, L.rShaft * 1.08, L.rNeck];
    const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 24, 10, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('spear_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // Organic carved branch knots along shaft
    const knotDefs = [
        { y: L.buttY * 0.32, ang: 0.8, rx: 0.016 * S, ry: 0.024 * S, rz: 0.015 * S },
        { y: L.neckY * 0.36, ang: 3.4, rx: 0.017 * S, ry: 0.026 * S, rz: 0.016 * S },
        { y: L.neckY * 0.68, ang: 5.1, rx: 0.015 * S, ry: 0.022 * S, rz: 0.015 * S }
    ];
    knotDefs.forEach((kd, idx) => {
        const knotGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: kd.rx, scaleY: kd.ry, scaleZ: kd.rz, seed: 17 + idx * 11 });
        const knotMesh = makeMesh(`shaft_knot_${idx}`, knotGeo, matWoodDark);
        const rOff = L.rShaft * 0.72;
        knotMesh.position.set(Math.cos(kd.ang) * rOff, kd.y, Math.sin(kd.ang) * rOff);
        knotMesh.rotation.set((rand() - 0.5) * 0.2, kd.ang, (rand() - 0.5) * 0.2);
        animGroup.add(knotMesh);
        knotGeo.dispose();
    });

    // 2. Primary grip wrap at y = 0 & offhand grip wrap
    const primaryWrapGeo = wrapRibbonOnSurface(L.rGrip, -0.115 * S, 0.115 * S, { turns: 5.5, samples: 48, thickness: 0.007 * S, width: 0.032 * S, embed: 0.003 * S, profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('grip_leather_wrap', primaryWrapGeo, matLeather)));
    primaryWrapGeo.dispose();

    const gripRingGeo = new THREE.TorusGeometry(L.rGrip + 0.003 * S, 0.008 * S, 8, 16);
    for (const [idx, ry] of [-0.122 * S, 0.122 * S].entries()) {
        const ring = makeMesh(idx === 0 ? 'grip_ring_bot' : 'grip_ring_top', gripRingGeo, matTwine);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    gripRingGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft + 0.004 * S, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, { turns: 4.0, samples: 36, thickness: 0.006 * S, width: 0.028 * S, embed: 0.0025 * S, profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('offhand_grip_wrap', offhandWrapGeo, matLeather)));
    offhandWrapGeo.dispose();

    // 3. Fire-hardened buttcap bulb & lashed counterweight spike
    const buttBulbGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rButt * 0.85, -0.048 * S], [L.rButt * 1.18, -0.022 * S],
        [L.rButt * 1.10, 0.012 * S], [L.rShaft * 0.96, 0.042 * S], [0, 0.045 * S]
    ], 12);
    const buttBulb = markNamedPart(makeMesh('butt_wood_bulb', buttBulbGeo, matWoodDark));
    buttBulb.position.set(0, L.buttY, 0);
    animGroup.add(buttBulb);
    buttBulbGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.082 * S], [L.rButt * 0.58, -0.036 * S], [L.rButt * 0.82, 0.008 * S], [0, 0.015 * S]
    ], 6)), 0.14);
    const buttSpike = markNamedPart(makeMesh('butt_counterweight_spike', buttSpikeGeo, headStyle === 'scrap_blade' ? matMetal : matBone));
    buttSpike.position.set(0, L.buttY - 0.042 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const buttTwineGeo = wrapRibbonOnSurface(L.rButt * 1.02, L.buttY - 0.046 * S, L.buttY + 0.012 * S, { turns: 3.0, samples: 28, thickness: 0.006 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'round' });
    animGroup.add(makeMesh('butt_twine_lashing', buttTwineGeo, matTwine));
    buttTwineGeo.dispose();

    // 4. Split-fork wooden collar, boar-spear cross-lug & heavy rawhide lashing
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.155 * S, 0.072 * S, 0.008 * S, 2, 2.4), 0.10);
    const forkCheekL = markNamedPart(makeMesh('fork_cheek_l', cheekGeo, matWoodDark));
    forkCheekL.position.set(0.021 * S, L.neckY + 0.048 * S, 0);
    animGroup.add(forkCheekL);
    const forkCheekR = markNamedPart(makeMesh('fork_cheek_r', cheekGeo, matWoodDark));
    forkCheekR.position.set(-0.021 * S, L.neckY + 0.048 * S, 0);
    animGroup.add(forkCheekR);
    cheekGeo.dispose();

    // Survival tally marks decal on outer +X cheek
    const tallyMat = makeCanvasDecal('mat_spear_tally_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bone;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
            const x = w * (0.24 + i * 0.14);
            ctx2d.beginPath();
            ctx2d.moveTo(x, h * 0.24);
            ctx2d.lineTo(x - 6, h * 0.72);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = emberHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.62);
        ctx2d.lineTo(w * 0.78, h * 0.34);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.04 });
    mountSurfaceDecal('fork_tally_decal', forkCheekL, tallyMat, [0.052 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Chunky boar-spear wooden/bone cross-lug guard
    const hw = L.guardSpanZ * 0.5;
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.72, -0.020 * S], [0, -0.026 * S],
        [hw * 0.72, -0.020 * S], [hw, 0.018 * S], [hw * 0.82, 0.036 * S],
        [0, 0.028 * S], [-hw * 0.82, 0.036 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const lugMesh = markNamedPart(makeMesh('collar_cross_lug', lugGeo, headStyle === 'bone_harpoon' ? matBone : matWood));
    lugMesh.position.set(0, L.neckY - 0.015 * S, 0);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const lugCapGeo = makeRoundedBox(0.038 * S, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`lug_end_cap_${sz > 0 ? 'f' : 'b'}`, lugCapGeo, matBone);
        cap.position.set(0, L.neckY + 0.002 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
    }
    lugCapGeo.dispose();

    // Heavy overlapping hemp lashing collar & diagonal cross-straps
    const collarWrapGeo = wrapRibbonOnSurface((y, t) => L.rNeck + 0.011 * S + Math.sin(t * Math.PI) * 0.006 * S, L.neckY - 0.075 * S, L.neckY + 0.088 * S, {
        turns: 6.5, samples: 56, thickness: 0.008 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('collar_lashing_wrap', collarWrapGeo, matTwine)));
    collarWrapGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const strapPts = [
            [sgn * 0.038 * S, L.neckY - 0.052 * S, -0.042 * S],
            [sgn * 0.042 * S, L.neckY + 0.008 * S, 0],
            [sgn * 0.038 * S, L.neckY + 0.068 * S, 0.042 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
        animGroup.add(makeMesh(`collar_cross_strap_${idx}`, strapGeo, matLeather));
        strapGeo.dispose();
    }

    // Chunky locking pegs / rivets through split fork
    const pegGeo = new THREE.SphereGeometry(L.rPeg, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, py] of [L.neckY + 0.022 * S, L.neckY + 0.082 * S].entries()) {
            const peg = makeMesh(`fork_peg_${sx > 0 ? 'l' : 'r'}_${idx}`, pegGeo, headStyle === 'scrap_blade' ? matMetal : matBone);
            peg.position.set(sx * (L.forkThickX * 0.52), py, 0);
            animGroup.add(peg);
        }
    }
    pegGeo.dispose();

    // 5. Core Pivot: Lashed Ember Resin Talismans (<= 10% emissive accent)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.neckY - 0.008 * S, 0.046 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
    corePivot.add(makeMesh('spear_ember_core', charmGeo, matEmber, false));
    charmGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12);
    const bezelMesh = makeMesh('charm_twine_bezel', bezelGeo, matTwine);
    bezelMesh.position.set(0, L.neckY - 0.008 * S, 0.042 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // 6. Sculpted Faceted Spearhead (3 distinct silhouettes via headStyle)
    const headBaseY = L.neckY + 0.06 * S;
    if (headStyle === 'flint_lashed') {
        const flintPts = [
            [-0.036 * S, 0], [-0.072 * S, L.headLen * 0.18], [-0.058 * S, L.headLen * 0.28],
            [-0.082 * S, L.headLen * 0.42], [-0.064 * S, L.headLen * 0.56], [-0.046 * S, L.headLen * 0.74],
            [0, L.headLen],
            [0.046 * S, L.headLen * 0.74], [0.064 * S, L.headLen * 0.56], [0.082 * S, L.headLen * 0.42],
            [0.058 * S, L.headLen * 0.28], [0.072 * S, L.headLen * 0.18], [0.036 * S, 0]
        ];
        const flintGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(flintPts, L.headThickX, 0.013 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        })), 0.16);
        const flintMesh = markNamedPart(makeMesh('spearhead_flint_main', flintGeo, matFlint));
        flintMesh.position.set(0, headBaseY, 0);
        animGroup.add(flintMesh);
        flintGeo.dispose();

        const ridgeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen * 0.86, 0.048 * S, 0.064 * S, L.headThickX * 1.28, 0.32), 0.16);
        const ridgeMesh = makeMesh('spearhead_flint_ridge', ridgeGeo, matFlint);
        ridgeMesh.position.set(0, headBaseY + 0.015 * S, 0);
        animGroup.add(ridgeMesh);
        ridgeGeo.dispose();
    } else if (headStyle === 'scrap_blade') {
        const scrapPts = [
            [-0.038 * S, 0], [-0.058 * S, L.headLen * 0.22], [-0.062 * S, L.headLen * 0.58],
            [-0.048 * S, L.headLen * 0.76], [0.008 * S, L.headLen],
            [0.088 * S, L.headLen * 0.70], [0.098 * S, L.headLen * 0.42],
            [0.082 * S, L.headLen * 0.16], [0.042 * S, 0]
        ];
        const scrapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scrapPts, L.headThickX * 0.92, 0.011 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const scrapMesh = markNamedPart(makeMesh('spearhead_scrap_main', scrapGeo, matMetal));
        scrapMesh.position.set(0, headBaseY, 0);
        animGroup.add(scrapMesh);
        scrapGeo.dispose();

        const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.24, L.headLen * 0.62, 0.034 * S, 0.008 * S, 2, 2.4), 0.14);
        const spineMesh = makeMesh('spearhead_scrap_spine', spineGeo, matWoodDark);
        spineMesh.position.set(0, headBaseY + L.headLen * 0.30, -0.022 * S);
        animGroup.add(spineMesh);
        spineGeo.dispose();
    } else {
        const harpoonPts = [
            [-0.032 * S, 0], [-0.042 * S, L.headLen * 0.18], [-0.112 * S, L.headLen * 0.14],
            [-0.056 * S, L.headLen * 0.44], [-0.098 * S, L.headLen * 0.42], [-0.044 * S, L.headLen * 0.72],
            [0, L.headLen],
            [0.044 * S, L.headLen * 0.72], [0.098 * S, L.headLen * 0.42], [0.056 * S, L.headLen * 0.44],
            [0.112 * S, L.headLen * 0.14], [0.042 * S, L.headLen * 0.18], [0.032 * S, 0]
        ];
        const harpoonGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(harpoonPts, L.headThickX, 0.011 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        })), 0.16);
        const harpoonMesh = markNamedPart(makeMesh('spearhead_bone_harpoon', harpoonGeo, matBone));
        harpoonMesh.position.set(0, headBaseY, 0);
        animGroup.add(harpoonMesh);
        harpoonGeo.dispose();

        const coreGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen * 0.90, 0.042 * S, 0.056 * S, L.headThickX * 1.22, 0.28), 0.14);
        const coreMesh = makeMesh('spearhead_bone_core', coreGeo, matBone);
        coreMesh.position.set(0, headBaseY + 0.012 * S, 0);
        animGroup.add(coreMesh);
        coreGeo.dispose();
    }

    // 7. Skinned Feather & Cloth Streamer Tassel (Structure Knob)
    if (hasFeatherTassel) {
        const beadGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rBead, -0.012 * S], [L.rBead * 1.15, 0], [L.rBead, 0.012 * S], [0, 0.018 * S]
        ], 10);
        const beadMesh = makeMesh('tassel_bone_bead', beadGeo, matBone);
        beadMesh.position.set(0, L.neckY - 0.072 * S, -0.044 * S);
        animGroup.add(beadMesh);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.neckY - 0.084 * S, -0.044 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spear_tassel_streamer', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.018 * S], [0.014 * S, -0.142 * S, -0.028 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matFeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const featherDefs = [
            { side: 'l', pos: [0.024 * S, L.neckY - 0.056 * S, -0.036 * S], rot: [Math.PI * 0.62, 0.28, -0.22], len: 0.145 * S, w: 0.038 * S },
            { side: 'r', pos: [-0.022 * S, L.neckY - 0.064 * S, -0.038 * S], rot: [Math.PI * 0.58, -0.32, 0.26], len: 0.125 * S, w: 0.034 * S }
        ];
        featherDefs.forEach((fd, idx) => {
            const fGeo = makeFeatherGeo(fd.len, fd.w, 0.006 * S, { side: fd.side, droop: 0.018 * S, style: 'avian_organic' });
            const fMesh = makeMesh(`collar_feather_${idx}`, fGeo, idx === 0 ? matFeather : matBone);
            fMesh.position.set(fd.pos[0], fd.pos[1], fd.pos[2]);
            fMesh.rotation.set(fd.rot[0], fd.rot[1], fd.rot[2]);
            animGroup.add(fMesh);
            fGeo.dispose();
        });
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}