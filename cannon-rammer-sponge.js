// Asset: cannon_rammer_sponge | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed vinyl-chibi artillery cannon rammer & sheepskin sponge pole tool with forged brass ferrules, concave rammer head, optional cartridge worm hook, and skinned naval lanyard.

export const meta = {
    id: 'cannon_rammer_sponge',
    name: 'Cannon Rammer Sponge',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'cannon', 'rammer', 'sponge', 'artillery', 'pirate', 'naval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'naval_brass', options: ['naval_brass', 'iron_corsair', 'royal_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.10 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasWormHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Deck Standard', values: { finish: 'naval_brass', accentColor: '', staffLength: 1.65, headScale: 1.0, hasWormHook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Carronade Short Swab', values: { finish: 'iron_corsair', accentColor: '', staffLength: 1.35, headScale: 0.85, hasWormHook: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Fortress Siege Rammer', values: { finish: 'royal_gilded', accentColor: '', staffLength: 1.95, headScale: 1.25, hasWormHook: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Ember Swab', values: { finish: 'iron_corsair', accentColor: '#FF9E2C', staffLength: 1.75, headScale: 1.05, hasWormHook: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Bore Rammer', values: { finish: 'royal_gilded', accentColor: '#00E5FF', staffLength: 1.55, headScale: 1.20, hasWormHook: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['naval_deck_cannon', 'iron_cannonball_stack', 'pirate_powder_keg', 'brass_linstock_match'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeTaperedTube, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['naval_brass', 'iron_corsair', 'royal_gilded'], 'naval_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.35, 1.95, 1.65);
    const headScale = clamp(options.headScale, 0.85, 1.25, 1.0);
    const hasWormHook = options.hasWormHook !== undefined ? Boolean(options.hasWormHook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, staffLength, headScale, hasWormHook, nightMode, scale: S });

    const rarityMap = { iron_corsair: 'rare', naval_brass: 'epic', royal_gilded: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic' });

    const PALETTES = {
        naval_brass: { wood: '#9C6B3F', ramWood: '#7A502C', brass: '#D4A24C', iron: '#3E4650', sponge: '#EDE3CE', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        iron_corsair: { wood: '#7D5434', ramWood: '#5E3C22', brass: '#A68854', iron: '#353C46', sponge: '#D8CEBA', grip: '#3F2B1D', tassel: '#2F6FD6', glow: '#FF6B2B' },
        royal_gilded: { wood: '#8A5A32', ramWood: '#6A4222', brass: '#E2B456', iron: '#4B5564', sponge: '#F6EFE0', grip: '#5C2C2E', tassel: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.naval_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const staffLenScaled = staffLength * S;
    const staffHalf = staffLenScaled * 0.5;
    const hs = headScale * S;
    const spongeBaseY = staffHalf - 0.24 * hs;
    const spongeH = 0.27 * hs;
    const rammerTopY = -staffHalf + 0.22 * hs;
    const rammerH = 0.22 * hs;

    const L = strictLayout({
        S,
        staffLen: staffLenScaled,
        staffHalf,
        headS: hs,
        rShaft: 0.023 * S,
        rGrip: 0.027 * S,
        rFerruleSponge: 0.042 * hs,
        rFerruleRammer: 0.040 * hs,
        rSponge: 0.082 * hs,
        rRammer: 0.076 * hs,
        rRivet: 0.009 * hs,
        rStud: 0.011 * hs,
        offhandY: -Math.min(0.36 * S, staffHalf * 0.44),
        collarY: Math.min(0.24 * S, staffHalf * 0.30),
        spongeBaseY,
        spongeH,
        spongeTipY: spongeBaseY + spongeH + 0.016 * hs,
        rammerTopY,
        rammerH,
        rammerBotY: rammerTopY - rammerH
    });

    const matWood = makeMat('mat_rammer_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matRamWood = makeMat('mat_rammer_head_wood', 'wood_natural', { color: pal.ramWood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_rammer_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rammer_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matSponge = makeMat('mat_rammer_sponge', 'cloth_accent', { color: pal.sponge, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold' });
    const matGrip = makeMat('mat_rammer_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_rammer_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_rammer_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.naval_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rammer_wood) matByName.mat_rammer_wood.color.set(p.wood);
        if (matByName.mat_rammer_head_wood) matByName.mat_rammer_head_wood.color.set(p.ramWood);
        if (matByName.mat_rammer_brass) matByName.mat_rammer_brass.color.set(p.brass);
        if (matByName.mat_rammer_iron) matByName.mat_rammer_iron.color.set(p.iron);
        if (matByName.mat_rammer_sponge) matByName.mat_rammer_sponge.color.set(p.sponge);
        if (matByName.mat_rammer_grip) matByName.mat_rammer_grip.color.set(p.grip);
        if (matByName.mat_rammer_tassel) matByName.mat_rammer_tassel.color.set(p.tassel);
        if (matByName.mat_rammer_ember) {
            matByName.mat_rammer_ember.color.set(g);
            setDayEmissive(matByName.mat_rammer_ember, g, 0.18);
            setNightEmissive(matByName.mat_rammer_ember, g, 1.45);
        }
    });

    // 1. Turned wooden pole staff (watertight lathe)
    const shaftY0 = L.rammerTopY - 0.04 * S;
    const shaftY1 = L.spongeBaseY + 0.04 * S;
    const shaftGeo = makeLatheProfile([
        [0, shaftY0],
        [L.rShaft * 0.96, shaftY0],
        [L.rShaft * 1.06, L.offhandY],
        [L.rShaft * 0.96, L.offhandY * 0.5],
        [L.rShaft * 1.12, 0],
        [L.rShaft * 0.98, L.collarY],
        [L.rShaft * 0.96, shaftY1],
        [0, shaftY1]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('rammer_staff_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. Primary grip wrap at y = 0 + sculpted brass bolsters
    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip, -0.115 * S, 0.115 * S, {
        turns: 6.5, samples: 72, thickness: 0.008 * S, width: 0.026 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_wrap_main', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const makeBolster = (name, yPos, rOuter) => {
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yPos - 0.020 * S],
            [L.rShaft * 1.02, yPos - 0.020 * S],
            [rOuter, yPos - 0.010 * S],
            [rOuter * 1.06, yPos],
            [rOuter, yPos + 0.010 * S],
            [L.rShaft * 1.02, yPos + 0.020 * S],
            [0, yPos + 0.020 * S]
        ], 18), 0.12);
        const m = makeMesh(name, bGeo, matBrass);
        animGroup.add(m);
        bGeo.dispose();
        return m;
    };
    makeBolster('grip_bolster_top', 0.125 * S, L.rGrip + 0.011 * S);
    makeBolster('grip_bolster_bot', -0.125 * S, L.rGrip + 0.011 * S);

    // 3. Offhand grip wrap + retaining rings
    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 0.96, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 5.5, samples: 60, thickness: 0.007 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_wrap_offhand', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    makeBolster('offhand_ring_top', L.offhandY + 0.105 * S, L.rGrip + 0.008 * S);
    makeBolster('offhand_ring_bot', L.offhandY - 0.105 * S, L.rGrip + 0.008 * S);

    // 4. Naval artillery crest collar (+Z maritime anchor decal, -Z ember core_pivot)
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.108 * S, 0.084 * S, 0.016 * S, 2, 2.5), 0.12);
    const collarMesh = markNamedPart(makeMesh('naval_crest_collar', collarGeo, matIron));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const collarCapTop = makeBolster('collar_trim_top', L.collarY + 0.056 * S, 0.036 * S);
    const collarCapBot = makeBolster('collar_trim_bot', L.collarY - 0.056 * S, 0.036 * S);
    markNamedPart(collarCapTop);
    markNamedPart(collarCapBot);

    const anchorDecalMat = makeCanvasDecal('mat_naval_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('naval_crest_decal', collarMesh, anchorDecalMat, [0.066 * S, 0.066 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(0.025 * S, 0.007 * S, 8, 16);
    const backBezel = makeMesh('ember_core_bezel', bezelGeo, matBrass);
    backBezel.position.set(0, L.collarY, -0.041 * S);
    animGroup.add(backBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY, -0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)), 0.14);
    corePivot.add(makeMesh('rammer_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    // 5. Top (+Y) Sheepskin Sponge Head & Brass Ferrule
    const spFerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spongeBaseY - 0.075 * hs],
        [L.rShaft * 1.12, L.spongeBaseY - 0.075 * hs],
        [L.rShaft * 1.24, L.spongeBaseY - 0.055 * hs],
        [L.rFerruleSponge * 0.92, L.spongeBaseY - 0.015 * hs],
        [L.rFerruleSponge * 1.12, L.spongeBaseY + 0.012 * hs],
        [L.rFerruleSponge * 1.04, L.spongeBaseY + 0.036 * hs],
        [0, L.spongeBaseY + 0.036 * hs]
    ], 20), 0.14);
    animGroup.add(markNamedPart(makeMesh('sponge_brass_ferrule', spFerGeo, matBrass)));
    spFerGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const riv = makeMesh(`sponge_ferrule_rivet_${i}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * (L.rFerruleSponge * 0.92), L.spongeBaseY - 0.022 * hs, Math.sin(ang) * (L.rFerruleSponge * 0.92));
        animGroup.add(riv);
    }

    const spCoreGeo = makeLatheProfile([
        [0, L.spongeBaseY + 0.016 * hs],
        [L.rFerruleSponge * 0.92, L.spongeBaseY + 0.018 * hs],
        [L.rSponge * 0.94, L.spongeBaseY + 0.055 * hs],
        [L.rSponge * 1.04, L.spongeBaseY + L.spongeH * 0.45],
        [L.rSponge * 0.98, L.spongeBaseY + L.spongeH * 0.78],
        [L.rSponge * 0.68, L.spongeBaseY + L.spongeH * 0.96],
        [0, L.spongeBaseY + L.spongeH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('sponge_wool_core', spCoreGeo, matSponge)));
    spCoreGeo.dispose();

    const tuftRings = [
        { yFrac: 0.34, count: 4, angOff: 0.2, rDist: L.rSponge * 0.54, rBlob: 0.056 * hs },
        { yFrac: 0.68, count: 4, angOff: Math.PI * 0.25 + 0.15, rDist: L.rSponge * 0.48, rBlob: 0.052 * hs }
    ];
    let tuftIdx = 0;
    for (const ring of tuftRings) {
        for (let i = 0; i < ring.count; i++) {
            const ang = ring.angOff + (i / ring.count) * Math.PI * 2;
            const tGeo = makeSmoothBlob(ring.rBlob, {
                wSeg: 12, hSeg: 10, amp: 0.16, freq: 2.6, scaleX: 1.05, scaleY: 1.18, scaleZ: 1.05, seed: 101 + tuftIdx * 17
            });
            const tuft = makeMesh(`sponge_fleece_tuft_${tuftIdx}`, tGeo, matSponge);
            tuft.position.set(
                Math.cos(ang) * ring.rDist,
                L.spongeBaseY + L.spongeH * ring.yFrac + (rand() - 0.5) * 0.012 * hs,
                Math.sin(ang) * ring.rDist
            );
            tuft.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
            animGroup.add(tuft);
            tGeo.dispose();
            tuftIdx++;
        }
    }

    const spCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spongeBaseY + L.spongeH - 0.014 * hs],
        [0.036 * hs, L.spongeBaseY + L.spongeH - 0.014 * hs],
        [0.032 * hs, L.spongeBaseY + L.spongeH + 0.004 * hs],
        [0.016 * hs, L.spongeBaseY + L.spongeH + 0.014 * hs],
        [0, L.spongeBaseY + L.spongeH + 0.016 * hs]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('sponge_crown_cap', spCapGeo, matBrass)));
    spCapGeo.dispose();

    // 6. Bottom (-Y) Heavy Concave Cannon Rammer Head & Iron Hoops
    const ramFerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rammerTopY - 0.036 * hs],
        [L.rFerruleRammer * 1.08, L.rammerTopY - 0.036 * hs],
        [L.rFerruleRammer * 1.12, L.rammerTopY - 0.008 * hs],
        [L.rFerruleRammer * 0.90, L.rammerTopY + 0.022 * hs],
        [L.rShaft * 1.18, L.rammerTopY + 0.060 * hs],
        [L.rShaft * 1.06, L.rammerTopY + 0.074 * hs],
        [0, L.rammerTopY + 0.074 * hs]
    ], 20), 0.14);
    animGroup.add(markNamedPart(makeMesh('rammer_brass_ferrule', ramFerGeo, matBrass)));
    ramFerGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.26;
        const riv = makeMesh(`rammer_ferrule_rivet_${i}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * (L.rFerruleRammer * 0.92), L.rammerTopY + 0.018 * hs, Math.sin(ang) * (L.rFerruleRammer * 0.92));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const ramHeadGeo = makeLatheProfile([
        [0, L.rammerBotY + 0.024 * hs],
        [L.rRammer * 0.56, L.rammerBotY + 0.012 * hs],
        [L.rRammer * 0.86, L.rammerBotY],
        [L.rRammer * 0.98, L.rammerBotY + 0.014 * hs],
        [L.rRammer * 1.02, L.rammerBotY + L.rammerH * 0.36],
        [L.rRammer * 0.96, L.rammerBotY + L.rammerH * 0.72],
        [L.rFerruleRammer * 1.04, L.rammerTopY - 0.014 * hs],
        [0, L.rammerTopY - 0.014 * hs]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('rammer_mallet_head', ramHeadGeo, matRamWood)));
    ramHeadGeo.dispose();

    const makeIronHoop = (name, yCenter, rHoop, hHoop) => {
        const hGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yCenter - hHoop * 0.5],
            [rHoop, yCenter - hHoop * 0.5],
            [rHoop + 0.008 * hs, yCenter - hHoop * 0.35],
            [rHoop + 0.009 * hs, yCenter + hHoop * 0.35],
            [rHoop, yCenter + hHoop * 0.5],
            [0, yCenter + hHoop * 0.5]
        ], 20), 0.14);
        const m = makeMesh(name, hGeo, matIron);
        animGroup.add(m);
        hGeo.dispose();
        return m;
    };
    markNamedPart(makeIronHoop('rammer_iron_band_lower', L.rammerBotY + L.rammerH * 0.24, L.rRammer * 0.98, 0.032 * hs));
    markNamedPart(makeIronHoop('rammer_iron_band_upper', L.rammerBotY + L.rammerH * 0.64, L.rRammer * 0.95, 0.028 * hs));

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`rammer_band_stud_${i}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * (L.rRammer * 1.06), L.rammerBotY + L.rammerH * 0.24, Math.sin(ang) * (L.rRammer * 1.06));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 7. Optional Structure Knob: Forged Iron Cartridge Worm Hook (asymmetric hero accent)
    if (hasWormHook) {
        const wormY = L.spongeBaseY - 0.118 * hs;
        markNamedPart(makeIronHoop('worm_mount_collar', wormY, L.rShaft * 1.15, 0.038 * hs));

        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.018 * hs], [0.068 * hs, -0.014 * hs], [0.074 * hs, 0.016 * hs], [0, 0.020 * hs]
        ], 0.026 * hs, 0.005 * hs, { axis: 'z', cornerRadius: 0.006 * hs, bevelSegments: 2 }), 0.14);
        const lugMesh = markNamedPart(makeMesh('worm_hook_bracket', lugGeo, matIron));
        lugMesh.position.set(L.rShaft * 0.90, wormY, 0);
        animGroup.add(lugMesh);
        lugGeo.dispose();

        const prongAGeo = makeTaperedTube([
            [L.rShaft + 0.052 * hs, wormY + 0.004 * hs, 0.008 * hs],
            [L.rShaft + 0.082 * hs, wormY + 0.055 * hs, 0.028 * hs],
            [L.rShaft + 0.062 * hs, wormY + 0.112 * hs, 0.012 * hs],
            [L.rShaft + 0.088 * hs, wormY + 0.165 * hs, -0.014 * hs]
        ], [0.010 * hs, 0.009 * hs, 0.007 * hs, 0.004 * hs], 16, 8, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('worm_hook_prong_a', prongAGeo, matIron)));
        prongAGeo.dispose();

        const prongBGeo = makeTaperedTube([
            [L.rShaft + 0.052 * hs, wormY + 0.004 * hs, -0.008 * hs],
            [L.rShaft + 0.082 * hs, wormY + 0.055 * hs, -0.028 * hs],
            [L.rShaft + 0.062 * hs, wormY + 0.112 * hs, -0.012 * hs],
            [L.rShaft + 0.088 * hs, wormY + 0.165 * hs, 0.014 * hs]
        ], [0.010 * hs, 0.009 * hs, 0.007 * hs, 0.004 * hs], 16, 8, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('worm_hook_prong_b', prongBGeo, matIron)));
        prongBGeo.dispose();
    }

    // 8. Naval lanyard ring + skinned rope tassel (<= 0.15m)
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const lanyardRing = markNamedPart(makeMesh('lanyard_brass_ring', ringGeo, matBrass));
    lanyardRing.position.set(-(L.rGrip + 0.018 * S), L.offhandY - 0.105 * S, 0);
    lanyardRing.rotation.set(0, Math.PI * 0.5, 0);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [-(L.rGrip + 0.026 * S), L.offhandY - 0.112 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('naval_lanyard_tassel', [
        [0, 0, 0], [-0.010 * S, -0.068 * S, -0.008 * S], [-0.014 * S, -0.142 * S, -0.012 * S]
    ], [0.013 * S, 0.020 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.spongeTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_rammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}