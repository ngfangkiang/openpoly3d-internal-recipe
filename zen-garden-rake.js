// Asset: zen_garden_rake | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted karesansui wooden zen garden rake with rattan lashings, mortised tines, Enso seal, and silk tassel.

export const meta = {
    id: 'zen_garden_rake',
    name: 'Zen Garden Rake',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'two_handed_optional', 'energy_core'],
    sceneTags: ['tool', 'rake', 'zen', 'karesansui', 'japan', 'wood', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hinoki_cedar', options: ['hinoki_cedar', 'charred_yakisugi', 'golden_bamboo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        tineCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Temple Rake', values: { woodFinish: 'hinoki_cedar', accentColor: '', headWidth: 0.48, tineCount: 5, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Bamboo Rake', values: { woodFinish: 'golden_bamboo', accentColor: '', headWidth: 0.36, tineCount: 3, hasPommelTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Yakisugi Rake', values: { woodFinish: 'charred_yakisugi', accentColor: '', headWidth: 0.62, tineCount: 7, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Rake', values: { woodFinish: 'charred_yakisugi', accentColor: '#00E5FF', headWidth: 0.54, tineCount: 5, hasPommelTassel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Sand Comb', values: { woodFinish: 'golden_bamboo', accentColor: '#FF9E2C', headWidth: 0.60, tineCount: 7, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['karesansui_sand_tray', 'stone_toro_lantern', 'bamboo_shishi_odoshi', 'zen_monk_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hinoki_cedar', 'charred_yakisugi', 'golden_bamboo'], 'hinoki_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headWidth = clamp(options.headWidth, 0.36, 0.62, 0.48);
    const rawTines = clampInt(options.tineCount, 3, 7, 5);
    const tineCount = rawTines % 2 === 0 ? rawTines + 1 : rawTines;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, headWidth, tineCount, hasPommelTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        hinoki_cedar: { wood: '#C6925A', darkWood: '#6E4726', rattan: '#B89362', brass: '#D4A24C', iron: '#3A414A', tassel: '#C93B4B', glow: '#4ECDC4' },
        charred_yakisugi: { wood: '#4C3D35', darkWood: '#2B221E', rattan: '#9E825E', brass: '#C9973E', iron: '#2C313A', tassel: '#2F6FD6', glow: '#FF9E2C' },
        golden_bamboo: { wood: '#D4B46A', darkWood: '#8A6332', rattan: '#C6A674', brass: '#D9AE56', iron: '#424A54', tassel: '#3B8C5A', glow: '#F2A93B' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hinoki_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tineCount,
        gripLen: 0.42 * S,
        rGrip: 0.025 * S,
        shaftLen: 0.96 * S,
        rShaftBot: 0.023 * S,
        rShaftTop: 0.020 * S,
        beamW: headWidth * S,
        beamH: 0.078 * S,
        beamThickX: 0.056 * S,
        tineLen: 0.175 * S,
        tineBaseZ: 0.040 * S,
        tineTipZ: 0.020 * S,
        tineThickX: 0.036 * S,
        rBead: 0.026 * S,
        rPeg: 0.009 * S
    });

    const matWood = makeMat('mat_rake_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_rake_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matRattan = makeMat('mat_rake_rattan', 'secondary_trim', { color: pal.rattan, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_rake_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_rake_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82 });
    const matTassel = makeMat('mat_rake_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matJade = makeMat('mat_rake_jade', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hinoki_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rake_wood) matByName.mat_rake_wood.color.set(p.wood);
        if (matByName.mat_rake_dark_wood) matByName.mat_rake_dark_wood.color.set(p.darkWood);
        if (matByName.mat_rake_rattan) matByName.mat_rake_rattan.color.set(p.rattan);
        if (matByName.mat_rake_brass) matByName.mat_rake_brass.color.set(p.brass);
        if (matByName.mat_rake_tassel) matByName.mat_rake_tassel.color.set(p.tassel);
        if (matByName.mat_rake_jade) {
            matByName.mat_rake_jade.color.set(g);
            setDayEmissive(matByName.mat_rake_jade, g, 0.22);
            setNightEmissive(matByName.mat_rake_jade, g, 1.35);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matRattan, metal: matBrass, gem: matJade }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'ribbed_wood', name: 'rake_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftStartY = gripRes.topY - 0.018 * S;
    const headY = shaftStartY + L.shaftLen;
    const shaftPairs = [
        [0, shaftStartY],
        [L.rShaftBot, shaftStartY],
        [L.rShaftBot * 0.96, shaftStartY + L.shaftLen * 0.28],
        [L.rShaftBot * 1.12, shaftStartY + L.shaftLen * 0.31],
        [L.rShaftBot * 0.94, shaftStartY + L.shaftLen * 0.34],
        [L.rShaftTop * 1.04, shaftStartY + L.shaftLen * 0.62],
        [L.rShaftTop * 1.16, shaftStartY + L.shaftLen * 0.65],
        [L.rShaftTop * 1.00, shaftStartY + L.shaftLen * 0.68],
        [L.rShaftTop, headY + 0.015 * S],
        [0, headY + 0.015 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftPairs, 12);
    const shaftMesh = markNamedPart(makeMesh('rake_shaft_main', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    for (const [idx, frac] of [0.31, 0.65].entries()) {
        const ny = shaftStartY + L.shaftLen * frac;
        const rBand = (idx === 0 ? L.rShaftBot : L.rShaftTop) * 1.24;
        const bandGeo = makeLatheProfile([
            [0, -0.018 * S], [rBand * 0.92, -0.018 * S], [rBand, -0.008 * S],
            [rBand, 0.008 * S], [rBand * 0.92, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const bandMesh = makeMesh(`rake_node_band_${idx + 1}`, bandGeo, matDarkWood);
        bandMesh.position.set(0, ny, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const neckY = headY - L.beamH * 0.5 - 0.075 * S;
    const ferruleGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rShaftTop * 1.18, -0.055 * S], [L.rShaftTop * 1.38, -0.032 * S],
        [L.rShaftTop * 1.28, 0.020 * S], [L.rShaftTop * 1.48, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const ferruleMesh = markNamedPart(makeMesh('rake_neck_ferrule', ferruleGeo, matBrass));
    ferruleMesh.position.set(0, neckY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const lashingGeo = wrapRibbonOnSurface(L.rShaftTop * 1.30, neckY - 0.042 * S, neckY + 0.032 * S, {
        turns: 4.5, samples: 44, thickness: 0.005 * S, width: 0.013 * S, embed: 0.002 * S, profile: 'strap'
    });
    const lashingMesh = markNamedPart(makeMesh('rake_neck_lashing', lashingGeo, matRattan));
    animGroup.add(lashingMesh);
    lashingGeo.dispose();

    const beadY = neckY - 0.088 * S;
    const bezelGeo = new THREE.TorusGeometry(L.rBead * 1.05, 0.007 * S, 8, 16);
    const bezelMesh = makeMesh('rake_bead_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, beadY, 0);
    bezelMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beadY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 1)));
    corePivot.add(makeMesh('rake_zen_bead', beadGeo, matJade, false));
    beadGeo.dispose();

    const hw = L.beamW * 0.5;
    const bh = L.beamH * 0.5;
    const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -bh * 0.82], [-hw * 0.88, -bh], [hw * 0.88, -bh], [hw, -bh * 0.82],
        [hw, bh * 0.86], [hw * 0.90, bh], [-hw * 0.90, bh], [-hw, bh * 0.86]
    ], L.beamThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const beamMesh = markNamedPart(makeMesh('rake_head_beam', beamGeo, matWood));
    beamMesh.position.set(0, headY, 0);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamThickX + 0.028 * S, L.beamH + 0.022 * S, 0.118 * S, 0.012 * S, 2, 2.4));
    const bossMesh = markNamedPart(makeMesh('rake_central_boss', bossGeo, matIron));
    bossMesh.position.set(0, headY, 0);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const ensoDecalMat = makeCanvasDecal('mat_rake_enso_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F6ECD8';
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.27, 0.35, Math.PI * 1.88);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        for (const row of [-1, 0, 1]) {
            const yy = h * (0.5 + row * 0.10);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.33, yy);
            ctx2d.quadraticCurveTo(w * 0.42, yy - 8, w * 0.5, yy);
            ctx2d.quadraticCurveTo(w * 0.58, yy + 8, w * 0.67, yy);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24, clipCircle: true });

    mountSurfaceDecal('rake_seal_medallion_l', bossMesh, ensoDecalMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('rake_seal_medallion_r', bossMesh, ensoDecalMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`rake_boss_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.beamThickX * 0.5 + 0.015 * S), headY - 0.024 * S, sz * 0.042 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamThickX + 0.022 * S, L.beamH + 0.012 * S, 0.036 * S, 0.009 * S, 2, 2.4));
    const braceCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamThickX + 0.016 * S, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const endCap = makeMesh(`rake_head_cap_${tag}`, endCapGeo, matBrass);
        endCap.position.set(0, headY, sz * (hw - 0.006 * S));
        animGroup.add(endCap);

        const braceZ = sz * (hw * 0.64);
        makeStrutBetween(`rake_brace_${tag}`, [0, neckY - 0.010 * S, sz * (L.rShaftTop * 0.45)], [0, headY - bh * 0.45, braceZ], [0.013 * S, 0.011 * S], matDarkWood, {
            embed: 0.018 * S, radialSeg: 8, parent: animGroup
        });

        const bCollar = makeMesh(`rake_brace_collar_${tag}`, braceCollarGeo, matRattan);
        bCollar.position.set(0, headY - bh * 0.72, braceZ);
        animGroup.add(bCollar);
    }
    endCapGeo.dispose();
    braceCollarGeo.dispose();

    const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.tineBaseZ * 0.5, 0],
        [L.tineBaseZ * 0.5, 0],
        [L.tineTipZ * 0.5, L.tineLen * 0.84],
        [0, L.tineLen],
        [-L.tineTipZ * 0.5, L.tineLen * 0.84]
    ], L.tineThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);

    const pegGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rPeg * 0.78, -0.018 * S], [L.rPeg, 0], [L.rPeg, 0.014 * S], [0, 0.014 * S]
    ], 8);

    const spanZ = L.beamW * 0.80;
    for (let i = 0; i < L.tineCount; i++) {
        const frac = L.tineCount === 1 ? 0 : (i / (L.tineCount - 1)) * 2 - 1;
        const zPos = frac * (spanZ * 0.5);
        const tine = makeMesh(`rake_tine_${i + 1}`, tineGeo, matWood);
        tine.position.set(0, headY + bh * 0.62, zPos);
        tine.rotation.z = (rand() - 0.5) * 0.03;
        tine.rotation.x = (rand() - 0.5) * 0.025;
        animGroup.add(tine);

        const peg = makeMesh(`rake_tenon_peg_${i + 1}`, pegGeo, matDarkWood);
        peg.position.set(0, headY - bh * 0.92, zPos);
        animGroup.add(peg);
    }
    tineGeo.dispose();
    pegGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.021 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('rake_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('rake_silk_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.009 * S], [0.013 * S, -0.142 * S, -0.015 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_offhand', animGroup, [0, -0.15 * S, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, headY + bh * 0.62 + L.tineLen + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_zen_rake_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}