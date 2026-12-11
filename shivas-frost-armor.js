// Asset: shivas_frost_armor | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted glacial plate cuirass pickup on a carved frost-slate plinth with spinning ice core,
// layered winged pauldrons, lamellar faulds, frosted rune decal, and optional orbiting frost ring.

export const meta = {
    id: 'shivas_frost_armor',
    name: "Shiva's Frost Armor",
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_armor_relic'],
    sceneTags: ['armor', 'frost', 'ice', 'cuirass', 'loot', 'pickup', 'fantasy', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_royal', options: ['glacial_royal', 'abyssal_rime', 'aurora_valkyrie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasIceSpikes: { type: 'boolean', group: 'structure', default: true },
        hasFrostRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Royal Guard', values: { colorway: 'glacial_royal', accentColor: '', armorBulk: 1.0, hasIceSpikes: true, hasFrostRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Rime Cuirass', values: { colorway: 'glacial_royal', accentColor: '', armorBulk: 0.85, hasIceSpikes: false, hasFrostRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Aurora Plate', values: { colorway: 'aurora_valkyrie', accentColor: '', armorBulk: 1.20, hasIceSpikes: true, hasFrostRing: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Abyssal Frost Glow', values: { colorway: 'abyssal_rime', accentColor: '#00E5FF', armorBulk: 1.05, hasIceSpikes: true, hasFrostRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Rime Mantle', values: { colorway: 'abyssal_rime', accentColor: '#7CE8FF', armorBulk: 0.95, hasIceSpikes: false, hasFrostRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glacial_frost_helm', 'cryo_rune_greatsword', 'frost_nova_vfx_ring', 'winter_paladin_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_royal', 'abyssal_rime', 'aurora_valkyrie'], 'glacial_royal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasIceSpikes = options.hasIceSpikes !== undefined ? Boolean(options.hasIceSpikes) : true;
    const hasFrostRing = options.hasFrostRing !== undefined ? Boolean(options.hasFrostRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasIceSpikes, hasFrostRing, nightMode, scale: S });

    const PALETTES = {
        glacial_royal: { plate: '#4B82C4', trim: '#D2E4F5', lining: '#1B2840', slate: '#475569', ice: '#9EEBFF', core: '#00E5FF' },
        abyssal_rime: { plate: '#2B3E5E', trim: '#AFC6DE', lining: '#141B29', slate: '#364152', ice: '#7FD8FF', core: '#4CC9F0' },
        aurora_valkyrie: { plate: '#DCE8F5', trim: '#D4A24C', lining: '#24344D', slate: '#55657A', ice: '#B8F7FF', core: '#26F7D0' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_royal;
    const coreHex = resolveHex(accentColor, pal.core);

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: 'legendary', hostRoleTrack: 'paladin_knight'
    });

    const L = strictLayout({
        S,
        torsoW: 0.250 * S * armorBulk,
        torsoH: 0.295 * S,
        torsoD: 0.162 * S * armorBulk,
        torsoY: 0.305 * S,
        plinthH: 0.058 * S,
        coreY: 0.340 * S,
        coreZ: 0.162 * S * armorBulk * 0.56 + 0.032 * S,
        pauldronX: 0.250 * S * armorBulk * 0.61,
        pauldronY: 0.410 * S,
        ringY: 0.102 * S,
        rRingInner: 0.250 * S * armorBulk * 0.61 + 0.132 * S,
        rRingOuter: 0.250 * S * armorBulk * 0.61 + 0.156 * S
    });

    const matPlate = makeMat('mat_armor_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_armor_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoMode: 'cool'
    });
    const matLining = makeMat('mat_armor_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.84, metalness: 0.02,
        microKind: 'leather', aoMode: 'cool'
    });
    const matSlate = makeMat('mat_plinth_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoMode: 'cool'
    });
    const matIce = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.ice, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12, nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_frost_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42, nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRing = makeMat('mat_frost_ring', 'emissive_core', {
        color: pal.ice, roughness: 0.18, metalness: 0.32, aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28, nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_frost_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = '#182840';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.08);
        ctx.lineTo(w * 0.86, h * 0.26);
        ctx.lineTo(w * 0.74, h * 0.76);
        ctx.lineTo(cx, h * 0.94);
        ctx.lineTo(w * 0.26, h * 0.76);
        ctx.lineTo(w * 0.14, h * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = w * 0.035;
        ctx.strokeStyle = '#CFE6FA';
        ctx.stroke();

        ctx.strokeStyle = '#7CE8FF';
        ctx.lineWidth = w * 0.028;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const rOut = w * 0.29;
            const rMid = w * 0.18;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
            ctx.stroke();
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.55;
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(a) * rMid, cy + Math.sin(a) * rMid);
                ctx.lineTo(cx + Math.cos(a) * rMid + Math.cos(ba) * w * 0.09, cy + Math.sin(a) * rMid + Math.sin(ba) * w * 0.09);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#E6FBFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.34, metalness: 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_royal;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_armor_plate) matByName.mat_armor_plate.color.set(p.plate);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_armor_lining) matByName.mat_armor_lining.color.set(p.lining);
        if (matByName.mat_plinth_slate) matByName.mat_plinth_slate.color.set(p.slate);
        if (matByName.mat_ice_crystal) {
            matByName.mat_ice_crystal.color.set(p.ice);
            setDayEmissive(matByName.mat_ice_crystal, c, 0.12);
            setNightEmissive(matByName.mat_ice_crystal, c, 0.55);
        }
        if (matByName.mat_frost_core) {
            matByName.mat_frost_core.color.set(c);
            setDayEmissive(matByName.mat_frost_core, c, 0.42);
            setNightEmissive(matByName.mat_frost_core, c, 1.55);
        }
        if (matByName.mat_frost_ring) {
            matByName.mat_frost_ring.color.set(p.ice);
            setDayEmissive(matByName.mat_frost_ring, c, 0.28);
            setNightEmissive(matByName.mat_frost_ring, c, 1.15);
        }
        if (matByName.decal_frost_crest) {
            setDayEmissive(matByName.decal_frost_crest, c, 0.18);
            setNightEmissive(matByName.decal_frost_crest, c, 0.95);
        }
    });

    const plinthBase = markNamedPart(makeMesh('armor_plinth_base', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.158 * S, 0], [0.168 * S, 0.018 * S], [0.146 * S, 0.046 * S], [0.118 * S, L.plinthH], [0, L.plinthH]
    ], 8)), matSlate));
    const plinthTrim = makeMesh('armor_plinth_trim', bakeConvexEdgeHighlight(makeLatheProfile([
        [0.116 * S, 0.046 * S], [0.148 * S, 0.046 * S], [0.138 * S, 0.064 * S], [0.106 * S, 0.064 * S], [0.106 * S, 0.046 * S]
    ], 8)), matTrim);
    const standPost = markNamedPart(makeMesh('armor_stand_post', makeLatheProfile([
        [0, 0.044 * S], [0.046 * S, 0.044 * S], [0.036 * S, 0.088 * S], [0.030 * S, 0.172 * S], [0, 0.172 * S]
    ], 10), matTrim));
    const standCollar = makeMesh('armor_stand_collar', makeLatheProfile([
        [0.032 * S, 0.058 * S], [0.062 * S, 0.058 * S], [0.054 * S, 0.082 * S], [0.032 * S, 0.082 * S]
    ], 8), matPlate);
    animGroup.add(plinthBase, plinthTrim, standPost, standCollar);

    const innerLining = makeMesh('cuirass_inner_lining', makeRoundedBox(
        L.torsoW * 0.88, L.torsoH * 1.05, L.torsoD * 0.86, 0.026 * S,
        { segments: 3, smoothness: 2.3, taper: 1.18, taperAnchor: 'bottom' }
    ), matLining);
    innerLining.position.set(0, L.torsoY + 0.010 * S, 0);

    const torsoCore = markNamedPart(makeMesh('cuirass_torso_core', bakeConvexEdgeHighlight(makeRoundedBox(
        L.torsoW, L.torsoH, L.torsoD, 0.034 * S,
        { segments: 3, smoothness: 2.4, taper: 1.24, taperAnchor: 'bottom' }
    )), matPlate));
    torsoCore.position.set(0, L.torsoY, 0);
    animGroup.add(innerLining, torsoCore);

    const chestPlatePts = [
        [-0.082 * S * armorBulk, 0.088 * S], [0.082 * S * armorBulk, 0.088 * S],
        [0.106 * S * armorBulk, 0.024 * S], [0.072 * S * armorBulk, -0.072 * S],
        [0, -0.104 * S], [-0.072 * S * armorBulk, -0.072 * S],
        [-0.106 * S * armorBulk, 0.024 * S]
    ];
    const breastplate = markNamedPart(makeMesh('cuirass_breastplate_front', bakeConvexEdgeHighlight(
        makeBeveledExtrude(chestPlatePts, 0.044 * S, 0.009 * S, { axis: 'z', bevelSegments: 2 })
    ), matPlate));
    breastplate.position.set(0, L.torsoY + 0.026 * S, L.torsoD * 0.45);
    animGroup.add(breastplate);

    const backPlatePts = [
        [-0.076 * S * armorBulk, 0.082 * S], [0.076 * S * armorBulk, 0.082 * S],
        [0.092 * S * armorBulk, 0.018 * S], [0.064 * S * armorBulk, -0.078 * S],
        [0, -0.098 * S], [-0.064 * S * armorBulk, -0.078 * S],
        [-0.092 * S * armorBulk, 0.018 * S]
    ];
    const backplate = markNamedPart(makeMesh('cuirass_backplate', bakeConvexEdgeHighlight(
        makeBeveledExtrude(backPlatePts, 0.042 * S, 0.009 * S, { axis: 'z', bevelSegments: 2 })
    ), matPlate));
    backplate.position.set(0, L.torsoY + 0.022 * S, -L.torsoD * 0.45);
    animGroup.add(backplate);

    for (let i = 0; i < 3; i++) {
        const sy = L.torsoY + (0.072 - i * 0.056) * S;
        const spineFin = makeMesh(`cuirass_spine_ridge_${i + 1}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.036 * S, 0.042 * S, 0.034 * S, 0.008 * S, { segments: 2, smoothness: 2.3, taper: 0.78, taperAnchor: 'bottom' })
        ), matTrim);
        spineFin.position.set(0, sy, -L.torsoD * 0.56 - 0.014 * S);
        spineFin.rotation.x = -0.18;
        animGroup.add(spineFin);
    }

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const vent = makeMesh(`cuirass_back_vent_${side}`, makeRoundedBox(0.048 * S, 0.082 * S, 0.020 * S, 0.006 * S, 2, 2.4), matTrim);
        vent.position.set(sgn * 0.066 * S * armorBulk, L.torsoY + 0.042 * S, -L.torsoD * 0.52 - 0.006 * S);
        vent.rotation.y = -sgn * 0.24;
        vent.rotation.z = -sgn * 0.14;
        animGroup.add(vent);

        const ribTrim = makeMesh(`cuirass_chest_trim_${side}`, makeTaperedTube([
            [sgn * 0.036 * S * armorBulk, L.torsoY - 0.048 * S, L.torsoD * 0.52 + 0.014 * S],
            [sgn * 0.092 * S * armorBulk, L.torsoY + 0.018 * S, L.torsoD * 0.50 + 0.012 * S],
            [sgn * 0.078 * S * armorBulk, L.torsoY + 0.104 * S, L.torsoD * 0.46 + 0.010 * S]
        ], [0.010 * S, 0.013 * S, 0.010 * S], 10, 6, { profile: 'd_trim' }), matTrim);
        animGroup.add(ribTrim);
    }

    const coreBezel = markNamedPart(makeMesh('cuirass_core_bezel', bakeConvexEdgeHighlight(makeLatheProfile([
        [0.034 * S, -0.018 * S], [0.058 * S, -0.018 * S], [0.064 * S, 0.006 * S],
        [0.050 * S, 0.020 * S], [0.034 * S, 0.014 * S], [0.034 * S, -0.018 * S]
    ], 6)), matTrim));
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, L.coreY, L.coreZ);

    const coreWell = makeMesh('cuirass_core_well', makeLatheProfile([
        [0, -0.014 * S], [0.038 * S, -0.014 * S], [0.038 * S, 0.004 * S], [0, 0.004 * S]
    ], 6), matLining);
    coreWell.rotation.x = Math.PI * 0.5;
    coreWell.position.set(0, L.coreY, L.coreZ);
    animGroup.add(coreBezel, coreWell);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ + 0.014 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heartGem = markNamedPart(makeMesh('frost_heart_gem', bakeConvexEdgeHighlight(
        makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))
    ), matCore, false));
    heartGem.scale.set(0.92, 1.24, 0.72);
    corePivot.add(heartGem);

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`core_prong_${i + 1}`, makeTaperedTube([
            [Math.cos(a) * 0.044 * S, Math.sin(a) * 0.044 * S, -0.008 * S],
            [Math.cos(a) * 0.030 * S, Math.sin(a) * 0.030 * S, 0.016 * S]
        ], [0.007 * S, 0.003 * S], 6, 6), matTrim);
        corePivot.add(prong);
    }

    for (let i = 0; i < 3; i++) {
        const fy = 0.214 * S - i * 0.033 * S;
        const fw = L.torsoW * (0.94 + i * 0.075);
        const fd = L.torsoD * (0.94 + i * 0.068);
        const fauld = makeMesh(`cuirass_fauld_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(
            fw, 0.036 * S, fd, 0.012 * S, { segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom' }
        )), i === 1 ? matTrim : matPlate);
        fauld.position.set(0, fy, 0);
        animGroup.add(fauld);
    }

    const tassetBuckle = markNamedPart(makeMesh('cuirass_tasset_buckle', bakeConvexEdgeHighlight(
        makeRoundedBox(0.076 * S, 0.088 * S, 0.022 * S, 0.007 * S, 2, 2.4)
    ), matTrim));
    tassetBuckle.position.set(0, 0.178 * S, L.torsoD * 0.52 + 0.024 * S);
    animGroup.add(tassetBuckle);

    mountSurfaceDecal('cuirass_frost_crest_decal', tassetBuckle, matCrestDecal, [0.058 * S, 0.068 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const hipClaspR = makeMesh('waist_rune_clasp_r', bakeConvexEdgeHighlight(
        makeRoundedBox(0.026 * S, 0.064 * S, 0.044 * S, 0.008 * S, 2, 2.4)
    ), matTrim);
    hipClaspR.position.set(-L.torsoW * 0.54 - 0.012 * S, 0.184 * S, 0.018 * S);
    hipClaspR.rotation.z = 0.16;
    const hipGemR = makeMesh('waist_rune_gem_r', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matCore, false);
    hipGemR.position.set(-L.torsoW * 0.54 - 0.024 * S, 0.184 * S, 0.018 * S);
    animGroup.add(hipClaspR, hipGemR);

    const gorgetPts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = (-0.82 + (i / 8) * 1.64) * Math.PI;
        const gx = Math.sin(ang) * (0.096 * S * armorBulk);
        const gz = -Math.cos(ang) * (0.078 * S * armorBulk);
        const gy = 0.456 * S + Math.max(0, Math.cos(ang)) * 0.034 * S;
        gorgetPts.push([gx, gy, gz]);
    }
    const gorgetArc = markNamedPart(makeMesh('cuirass_gorget_collar', bakeConvexEdgeHighlight(
        makeTaperedTube(gorgetPts, [0.016 * S, 0.022 * S, 0.026 * S, 0.022 * S, 0.016 * S], 16, 8, { profile: 'strap', aspect: 1.75, normalHint: [0, 1, 0] })
    ), matTrim));
    animGroup.add(gorgetArc);

    const pauldronRefs = [];
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pGroup = makeGroup(`pauldron_group_${side}`);
        pGroup.position.set(sgn * L.pauldronX, L.pauldronY, 0);
        animGroup.add(pGroup);

        const strapBridge = makeStrutBetween(
            `pauldron_strap_${side}`,
            [sgn * L.torsoW * 0.36, L.pauldronY - 0.016 * S, 0],
            [sgn * (L.pauldronX + 0.018 * S), L.pauldronY - 0.008 * S, 0],
            [0.026 * S, 0.022 * S], matLining, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
        strapBridge.scale.z = 1.65;

        const mainDome = markNamedPart(makeMesh(`pauldron_main_${side}`, bakeConvexEdgeHighlight(
            makeCurvedPatch(0.145 * S * armorBulk, 0.128 * S, 0.022 * S, 0.62, 0.52, { segX: 10, segY: 8, oval: 0.72 })
        ), matPlate));
        mainDome.rotation.y = sgn * Math.PI * 0.5;
        mainDome.rotation.z = -sgn * 0.38;
        pGroup.add(mainDome);
        pauldronRefs.push(mainDome);

        const subLame = makeMesh(`pauldron_sub_${side}`, bakeConvexEdgeHighlight(
            makeCurvedPatch(0.132 * S * armorBulk, 0.072 * S, 0.016 * S, 0.58, 0.35, { segX: 8, segY: 6, oval: 0.55 })
        ), matTrim);
        subLame.position.set(sgn * 0.030 * S, -0.052 * S, 0);
        subLame.rotation.y = sgn * Math.PI * 0.5;
        subLame.rotation.z = -sgn * 0.24;
        pGroup.add(subLame);

        const rimArc = makeMesh(`pauldron_rim_${side}`, makeTaperedTube([
            [sgn * 0.026 * S, -0.056 * S, 0.064 * S * armorBulk],
            [sgn * 0.044 * S, -0.062 * S, 0],
            [sgn * 0.026 * S, -0.056 * S, -0.064 * S * armorBulk]
        ], [0.009 * S, 0.012 * S, 0.009 * S], 10, 6), matTrim);
        pGroup.add(rimArc);

        if (side === 'l') {
            const crestFin = makeMesh('pauldron_crest_l', bakeConvexEdgeHighlight(
                makeRoundedBox(0.026 * S, 0.074 * S, 0.118 * S * armorBulk, 0.008 * S, { segments: 2, smoothness: 2.3, taper: 0.62, taperAnchor: 'bottom' })
            ), matTrim);
            crestFin.position.set(0.012 * S, 0.056 * S, 0);
            crestFin.rotation.z = -0.32;
            pGroup.add(crestFin);
        } else {
            const ridgeR = makeMesh('pauldron_ridge_r', bakeConvexEdgeHighlight(
                makeRoundedBox(0.024 * S, 0.036 * S, 0.096 * S * armorBulk, 0.007 * S, 2, 2.3)
            ), matTrim);
            ridgeR.position.set(-0.014 * S, 0.038 * S, 0);
            ridgeR.rotation.z = 0.26;
            pGroup.add(ridgeR);
        }
    }

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [idx, sx, sy, sz] of [
        [1, 0.078 * armorBulk, 0.398, L.torsoD * 0.53 + 0.024 * S],
        [2, -0.078 * armorBulk, 0.398, L.torsoD * 0.53 + 0.024 * S],
        [3, 0.068 * armorBulk, 0.268, L.torsoD * 0.51 + 0.024 * S],
        [4, -0.068 * armorBulk, 0.268, L.torsoD * 0.51 + 0.024 * S],
        [5, 0.064 * armorBulk, 0.388, -L.torsoD * 0.53 - 0.022 * S],
        [6, -0.064 * armorBulk, 0.388, -L.torsoD * 0.53 - 0.022 * S]
    ]) {
        const stud = makeMesh(`cuirass_rivet_${idx}`, studGeo, matTrim);
        stud.position.set(sx * S, sy * S, sz);
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasIceSpikes) {
        const spikeSpecs = [
            { name: 'ice_spike_pauldron_l1', pos: [L.pauldronX + 0.022 * S, L.pauldronY + 0.042 * S, 0.012 * S], rot: [0.16, 0.12, -0.52], len: 0.135 * S, rad: 0.024 * S },
            { name: 'ice_spike_pauldron_l2', pos: [L.pauldronX + 0.034 * S, L.pauldronY + 0.024 * S, -0.036 * S], rot: [-0.28, -0.15, -0.78], len: 0.098 * S, rad: 0.018 * S },
            { name: 'ice_spike_pauldron_l3', pos: [L.pauldronX + 0.008 * S, L.pauldronY + 0.056 * S, 0.044 * S], rot: [0.34, 0.22, -0.34], len: 0.084 * S, rad: 0.016 * S },
            { name: 'ice_spike_pauldron_r1', pos: [-L.pauldronX - 0.020 * S, L.pauldronY + 0.036 * S, -0.008 * S], rot: [-0.14, 0.10, 0.58], len: 0.112 * S, rad: 0.021 * S },
            { name: 'ice_spike_pauldron_r2', pos: [-L.pauldronX - 0.028 * S, L.pauldronY + 0.018 * S, 0.034 * S], rot: [0.26, -0.18, 0.82], len: 0.082 * S, rad: 0.016 * S },
            { name: 'ice_spike_gorget_l', pos: [0.088 * S * armorBulk, 0.462 * S, -0.028 * S], rot: [-0.24, 0, -0.36], len: 0.086 * S, rad: 0.015 * S },
            { name: 'ice_spike_gorget_r', pos: [-0.088 * S * armorBulk, 0.462 * S, -0.028 * S], rot: [-0.24, 0, 0.36], len: 0.086 * S, rad: 0.015 * S },
            { name: 'ice_spike_spine_top', pos: [0, 0.388 * S, -L.torsoD * 0.56 - 0.012 * S], rot: [-0.95, 0, 0], len: 0.096 * S, rad: 0.018 * S }
        ];
        for (const sp of spikeSpecs) {
            const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.022 * S], [sp.rad * 0.82, -0.022 * S], [sp.rad, sp.len * 0.26], [sp.rad * 0.52, sp.len * 0.74], [0, sp.len]
            ], 6)));
            const spikeMesh = makeMesh(sp.name, spikeGeo, matIce, false);
            spikeMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spikeMesh.rotation.set(sp.rot[0] + (rand() - 0.5) * 0.06, sp.rot[1], sp.rot[2] + (rand() - 0.5) * 0.06);
            animGroup.add(spikeMesh);
        }
    }

    if (hasFrostRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
        }));
        const ringMidR = (L.rRingInner + L.rRingOuter) * 0.5;
        const ringBand = makeMesh('frost_aura_ring', bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, 0], [ringMidR, 0.009 * S], [L.rRingOuter, 0], [ringMidR, -0.009 * S], [L.rRingInner, 0]
        ], 24)), matRing, false);
        ringBand.userData.allowFloat = true;
        ringPivot.add(ringBand);

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const shard = makeMesh(`frost_ring_shard_${i + 1}`, shardGeo, matCore, false);
            shard.position.set(Math.cos(a) * ringMidR, 0.012 * S, Math.sin(a) * ringMidR);
            shard.scale.set(0.75, 1.45, 0.75);
            shard.rotation.y = -a;
            shard.userData.allowFloat = true;
            ringPivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([plinthBase, torsoCore, ...pauldronRefs], {
        name: 'col_shivas_armor_main', type: 'box', parentNode: animGroup, layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}