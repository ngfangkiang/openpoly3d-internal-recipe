// Asset: wooden_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_greatsword',
    name: 'Wooden Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'training_weapon'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'wooden', 'training', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'birch', 'ironwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Practice Greatsword', values: { woodFinish: 'oak', accentColor: '', bladeLength: 0.90, guardWidth: 0.34, hasIronBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Birch Training Blade', values: { woodFinish: 'birch', accentColor: '', bladeLength: 0.70, guardWidth: 0.26, hasIronBands: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Ironwood Claymore', values: { woodFinish: 'ironwood', accentColor: '', bladeLength: 1.10, guardWidth: 0.44, hasIronBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runed Ironwood Nightblade', values: { woodFinish: 'ironwood', accentColor: '#00E5FF', bladeLength: 0.94, guardWidth: 0.36, hasIronBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Carved Timberblade', values: { woodFinish: 'oak', accentColor: '#FF9E2C', bladeLength: 0.82, guardWidth: 0.42, hasIronBands: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_round_shield', 'training_dummy_post', 'weapons_rack_oak', 'novice_squire_vinyl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'birch', 'ironwood'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.10, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, guardWidth, hasIronBands, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: woodFinish === 'ironwood' ? 'epic' : woodFinish === 'oak' ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        oak: { blade: '#9C6B3F', darkWood: '#6E4726', iron: '#4A525E', brass: '#D4A24C', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        birch: { blade: '#C9A46E', darkWood: '#8E6A42', iron: '#5B6470', brass: '#D8B15E', grip: '#6B482C', cloth: '#3B8C5A', glow: '#7EE787' },
        ironwood: { blade: '#5C4332', darkWood: '#3A281E', iron: '#3A414A', brass: '#C89642', grip: '#422B1E', cloth: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.098 * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.178 * S,
        bladeThickX: 0.056 * S,
        rRivet: 0.011 * S,
        rPeg: 0.0085 * S
    });

    const matWoodBlade = makeMat('mat_wood_blade', 'wood_natural', { color: pal.blade, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_iron_band', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_leather_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_cloth_wrap', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_amber_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wood_blade) matByName.mat_wood_blade.color.set(p.blade);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.darkWood);
        if (matByName.mat_iron_band) matByName.mat_iron_band.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_leather_grip) matByName.mat_leather_grip.color.set(p.grip);
        if (matByName.mat_cloth_wrap) matByName.mat_cloth_wrap.color.set(p.cloth);
        if (matByName.mat_amber_core) {
            matByName.mat_amber_core.color.set(g);
            setDayEmissive(matByName.mat_amber_core, g, 0.25);
            setNightEmissive(matByName.mat_amber_core, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const collarGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.012 * S], [0.038 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const gripCollar = markNamedPart(makeMesh('weapon_grip_collar', collarGeo, matWoodDark));
    gripCollar.position.set(0, gripRes.topY - 0.008 * S, 0);
    animGroup.add(gripCollar);
    collarGeo.dispose();

    const guardY = gripRes.topY + 0.030 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.68, -0.028 * S], [0, -0.044 * S],
        [hw * 0.68, -0.028 * S], [hw, 0.024 * S], [hw * 0.88, 0.056 * S],
        [hw * 0.34, 0.038 * S], [0, 0.056 * S], [-hw * 0.34, 0.038 * S], [-hw * 0.88, 0.056 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matWoodDark));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, 0.094 * S, 0.118 * S, 0.014 * S, 2, 2.4));
    const guardCore = markNamedPart(makeMesh('weapon_guard_core', guardCoreGeo, matWoodBlade));
    guardCore.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardCore);
    guardCoreGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.054 * S, 0.048 * S, 0.012 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, hasIronBands ? matIron : matBrass);
        cap.position.set(0, guardY + 0.032 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.115 * S, L.bladeWBase * 1.12, 0.014 * S, 2, 2.4));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matWoodDark));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wood_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.12 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.074 * S, 0.074 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.074 * S, 0.074 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matCore, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.56), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const bladeBaseY = guardY + 0.084 * S;
    const bladeRes = buildHeroBlade({ blade: matWoodBlade, core: matWoodDark, emissive: matCore }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const lashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.026 * S, L.bladeWBase * 1.08, 0.007 * S, 2, 2.4));
    for (const [idx, yFrac] of [0.055, 0.115].entries()) {
        const lash = makeMesh(`blade_cloth_lashing_${idx + 1}`, lashGeo, matCloth);
        lash.position.set(0, bladeBaseY + L.bladeLen * yFrac, 0);
        lash.rotation.x = idx === 0 ? 0.04 : -0.04;
        animGroup.add(lash);
    }
    lashGeo.dispose();

    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, L.bladeThickX * 1.24, 8);
    pegGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, yFrac] of [0.18, 0.34].entries()) {
        for (const sz of [-1, 1]) {
            const peg = makeMesh(`blade_wood_peg_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matWoodDark);
            peg.position.set(0, bladeBaseY + L.bladeLen * yFrac, sz * L.bladeWBase * 0.24);
            animGroup.add(peg);
        }
    }
    pegGeo.dispose();

    if (hasIronBands) {
        const bandSpecs = [
            { yFrac: 0.26, wScale: 1.06, h: 0.032 * S },
            { yFrac: 0.52, wScale: 1.12, h: 0.030 * S },
            { yFrac: 0.74, wScale: 0.96, h: 0.026 * S }
        ];
        const boltGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [idx, b] of bandSpecs.entries()) {
            const bandW = L.bladeWBase * b.wScale;
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.14, b.h, bandW, 0.006 * S, 2, 2.5));
            const band = markNamedPart(makeMesh(`iron_blade_band_${idx + 1}`, bandGeo, matIron));
            band.position.set(0, bladeBaseY + L.bladeLen * b.yFrac, 0);
            animGroup.add(band);
            bandGeo.dispose();

            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`iron_band_bolt_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
                bolt.position.set(sx * (L.bladeThickX * 0.58), bladeBaseY + L.bladeLen * b.yFrac, 0);
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.022 * S], [0.056 * S, 0.012 * S], [0.044 * S, 0.034 * S], [0, 0.022 * S]
        ], L.bladeThickX * 0.72, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const lug = markNamedPart(makeMesh(`iron_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron));
            lug.position.set(0, bladeBaseY + L.bladeLen * 0.16, sz * (L.bladeWBase * 0.46));
            if (sz < 0) lug.rotation.y = Math.PI;
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.10, 0.028 * S, L.guardW * 0.78, 0.006 * S, 2, 2.4));
        const guardBrace = markNamedPart(makeMesh('iron_guard_brace', braceGeo, matIron));
        guardBrace.position.set(0, guardY - 0.026 * S, 0);
        animGroup.add(guardBrace);
        braceGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.015 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}