// Asset: mjollnir_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi Norse warhammer with chamfered Uru-steel head, recessed strike faces,
// forged runic collar bands, 512px Elder Futhark decals, spinning storm core_pivot, and skinned leather strap.

export const meta = {
    id: 'mjollnir_warhammer',
    name: 'Mjollnir Storm Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'warhammer', 'mjollnir', 'nordic', 'viking', 'dwarf', 'lightning', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.04 },
        hasRunicBands: { type: 'boolean', group: 'structure', default: true },
        hasLeatherStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stormforged Mjollnir', values: { rarity: 'legendary', accentColor: '', headWidth: 0.44, hasRunicBands: true, hasLeatherStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Iron Forge Mallet', values: { rarity: 'rare', accentColor: '', headWidth: 0.34, hasRunicBands: false, hasLeatherStrap: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Asgardian Crusher', values: { rarity: 'legendary', accentColor: '', headWidth: 0.54, hasRunicBands: true, hasLeatherStrap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Thunderstruck Surge', values: { rarity: 'epic', accentColor: '#00E5FF', headWidth: 0.46, hasRunicBands: true, hasLeatherStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Runeless Warmaul', values: { rarity: 'epic', accentColor: '#FF9E2C', headWidth: 0.50, hasRunicBands: false, hasLeatherStrap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_shieldmaiden', 'nordic_round_shield', 'storm_rune_axe', 'valhalla_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headWidth = clamp(options.headWidth, 0.34, 0.54, 0.44);
    const hasRunicBands = options.hasRunicBands !== undefined ? Boolean(options.hasRunicBands) : true;
    const hasLeatherStrap = options.hasLeatherStrap !== undefined ? Boolean(options.hasLeatherStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, headWidth, hasRunicBands, hasLeatherStrap, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { head: '#8E99A8', trim: '#B8C4D0', core: '#323842', wood: '#7D5432', grip: '#4A3120', strap: '#3A5878', glow: '#48B8FF' },
        epic: { head: '#76829B', trim: '#9B82C4', core: '#262B36', wood: '#664328', grip: '#3B2834', strap: '#5A3A6E', glow: '#A371F7' },
        legendary: { head: '#A2AEBC', trim: '#D4A24C', core: '#2E343E', wood: '#845732', grip: '#543520', strap: '#6E3622', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.25 * S;
    const shaftExtLen = 0.20 * S;
    const headW = headWidth * S;
    const headH = 0.245 * S;
    const headThickX = 0.225 * S;
    const gripTopY = gripLen * 0.5 + 0.028 * S;
    const headCenterY = gripTopY + shaftExtLen + headH * 0.44;
    const headTopY = headCenterY + headH * 0.5;
    const crownTopY = headTopY + 0.044 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.027 * S,
        shaftExtLen,
        rShaft: 0.025 * S,
        headW,
        headH,
        headThickX,
        gripTopY,
        headCenterY,
        headTopY,
        crownTopY,
        rRivet: 0.011 * S,
        rGem: 0.036 * S
    });

    const matHead = makeMat('mat_mjollnir_head', 'metal_hardware', {
        color: pal.head, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mjollnir_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.23, metalness: 0.55, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_mjollnir_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_mjollnir_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_mjollnir_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matStrap = makeMat('mat_mjollnir_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matGem = makeMat('mat_mjollnir_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const runeSideDecalMat = makeCanvasDecal('mat_mjollnir_rune_side', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(46, 46, w - 92, h - 92);

        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 120);
        ctx2d.lineTo(cx + 88, cy - 32);
        ctx2d.lineTo(cx, cy + 56);
        ctx2d.lineTo(cx - 88, cy - 32);
        ctx2d.closePath();
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 148);
        ctx2d.lineTo(cx, cy + 148);
        ctx2d.moveTo(cx - 64, cy + 68);
        ctx2d.lineTo(cx, cy + 122);
        ctx2d.lineTo(cx + 64, cy + 68);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.trim;
        for (const [rx, ry] of [[72, 72], [w - 72, 72], [72, h - 72], [w - 72, h - 72]]) {
            ctx2d.beginPath();
            ctx2d.arc(rx, ry, 14, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const crownMedallionMat = makeCanvasDecal('mat_mjollnir_crown_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 16;
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * 44, cy + Math.sin(ang) * 44);
            ctx2d.lineTo(cx + Math.cos(ang) * 145, cy + Math.sin(ang) * 145);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 78, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.36,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mjollnir_head) matByName.mat_mjollnir_head.color.set(p.head);
        if (matByName.mat_mjollnir_trim) matByName.mat_mjollnir_trim.color.set(p.trim);
        if (matByName.mat_mjollnir_core) matByName.mat_mjollnir_core.color.set(p.core);
        if (matByName.mat_mjollnir_wood) matByName.mat_mjollnir_wood.color.set(p.wood);
        if (matByName.mat_mjollnir_grip) matByName.mat_mjollnir_grip.color.set(p.grip);
        if (matByName.mat_mjollnir_strap) matByName.mat_mjollnir_strap.color.set(p.strap);
        if (matByName.mat_mjollnir_gem) {
            matByName.mat_mjollnir_gem.color.set(g);
            setDayEmissive(matByName.mat_mjollnir_gem, g, 0.35);
            setNightEmissive(matByName.mat_mjollnir_gem, g, 1.55);
        }
        if (matByName.mat_mjollnir_rune_side) {
            setDayEmissive(matByName.mat_mjollnir_rune_side, g, 0.18);
            setNightEmissive(matByName.mat_mjollnir_rune_side, g, 1.15);
        }
        if (matByName.mat_mjollnir_crown_decal) {
            setDayEmissive(matByName.mat_mjollnir_crown_decal, g, 0.15);
            setNightEmissive(matByName.mat_mjollnir_crown_decal, g, 1.05);
        }
    });

    // Layer 1: Sculpted leather-wrapped grip + Nordic ash haft + forged throat collar
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'mjollnir_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.96, 0],
        [L.rShaft * 1.04, L.shaftExtLen * 0.25],
        [L.rShaft * 1.08, L.shaftExtLen * 0.72],
        [L.rShaft * 1.32, L.shaftExtLen * 0.94],
        [L.rShaft * 1.36, L.shaftExtLen + 0.04 * S],
        [0, L.shaftExtLen + 0.04 * S]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('mjollnir_haft_upper', shaftGeo, matWood));
    shaftMesh.position.set(0, gripRes.topY - 0.015 * S, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarRingGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.28, 0], [L.rShaft * 1.44, 0.009 * S],
        [L.rShaft * 1.44, 0.022 * S], [L.rShaft * 1.28, 0.031 * S], [0, 0.031 * S]
    ], 14);
    for (const [idx, yFrac] of [0.16, 0.56].entries()) {
        const ring = makeMesh(`haft_iron_collar_${idx + 1}`, collarRingGeo, matCore);
        ring.position.set(0, gripRes.topY + L.shaftExtLen * yFrac, 0);
        animGroup.add(ring);
    }
    collarRingGeo.dispose();

    const throatY = L.headCenterY - L.headH * 0.5 - 0.016 * S;
    const throatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.024 * S], [0.088 * S, -0.024 * S],
        [0.118 * S, 0.018 * S], [0.095 * S, 0.036 * S],
        [-0.095 * S, 0.036 * S], [-0.118 * S, 0.018 * S]
    ], L.headThickX * 0.72, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const throatMesh = markNamedPart(makeMesh('mjollnir_throat_collar', throatGeo, matTrim));
    throatMesh.position.set(0, throatY, 0);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    // Layer 2: Primary Chamfered Uru-Steel Hammer Head + Dark Tang Core + Recessed Strike Faces
    const headGroup = markNamedPart(makeGroup('mjollnir_head_assembly'));
    animGroup.add(headGroup);

    const hw = L.headW * 0.5;
    const hh = L.headH * 0.5;
    const chZ = 0.048 * S;
    const chY = 0.042 * S;
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-(hw - chZ), -hh],
        [hw - chZ, -hh],
        [hw, -(hh - chY)],
        [hw, hh - chY],
        [hw - chZ, hh],
        [-(hw - chZ), hh],
        [-hw, hh - chY],
        [-hw, -(hh - chY)]
    ], L.headThickX, 0.018 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const headMesh = markNamedPart(makeMesh('mjollnir_head_block', headGeo, matHead));
    headMesh.position.set(0, L.headCenterY, 0);
    headGroup.add(headMesh);
    headGeo.dispose();

    const tangCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.62, L.headH + 0.052 * S, 0.115 * S, 0.014 * S, 2, 2.45
    ));
    const tangCore = markNamedPart(makeMesh('mjollnir_tang_core', tangCoreGeo, matCore));
    tangCore.position.set(0, L.headCenterY + 0.008 * S, 0);
    headGroup.add(tangCore);
    tangCoreGeo.dispose();

    const strikeW = L.headThickX * 0.78;
    const strikeH = L.headH * 0.66;
    const strikeD = 0.032 * S;
    for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'front' : 'back';
        const strikeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            strikeW, strikeH, strikeD, 0.022 * S, 0.012 * S, 0.006 * S,
            { face: sz > 0 ? '+z' : '-z' }
        ), 0.14);
        const strikePlate = markNamedPart(makeMesh(`mjollnir_strike_face_${faceTag}`, strikeGeo, matTrim));
        strikePlate.position.set(0, L.headCenterY, sz * (hw + 0.008 * S));
        headGroup.add(strikePlate);
        strikeGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            strikeW * 0.44, strikeH * 0.42, 0.018 * S, 0.006 * S, 2, 2.4
        ));
        const boss = makeMesh(`mjollnir_strike_boss_${faceTag}`, bossGeo, matCore);
        boss.position.set(0, L.headCenterY, sz * (hw + 0.016 * S));
        headGroup.add(boss);
        bossGeo.dispose();
    }

    // Layer 3: Crown Plinth, Side Rune Decals & Toggleable Runic Bands / Storm Crest
    const crownPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.72, 0.044 * S, L.headW * 0.56, 0.012 * S, 2, 2.5
    ));
    const crownPlinth = markNamedPart(makeMesh('mjollnir_crown_plinth', crownPlinthGeo, matTrim));
    crownPlinth.position.set(0, L.headTopY + 0.016 * S, 0);
    headGroup.add(crownPlinth);
    crownPlinthGeo.dispose();

    // Asymmetric Nordic forge-buckle accent on +X throat flank
    const asymClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.046 * S, 0.008 * S, 2, 2.4));
    const asymClasp = makeMesh('mjollnir_asymmetric_clasp', asymClaspGeo, matTrim);
    asymClasp.position.set(L.headThickX * 0.36, throatY + 0.006 * S, 0.042 * S);
    headGroup.add(asymClasp);
    asymClaspGeo.dispose();

    const decalSpan = Math.min(L.headW * 0.44, L.headH * 0.72);
    mountSurfaceDecal('mjollnir_rune_decal_l', headMesh, runeSideDecalMat, [decalSpan, decalSpan], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: headGroup
    });
    mountSurfaceDecal('mjollnir_rune_decal_r', headMesh, runeSideDecalMat, [decalSpan, decalSpan], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: headGroup
    });
    mountSurfaceDecal('mjollnir_crown_medallion', crownPlinth, crownMedallionMat, [L.headThickX * 0.54, L.headThickX * 0.54], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: headGroup
    });

    if (hasRunicBands) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX + 0.022 * S, L.headH + 0.018 * S, 0.036 * S, 0.009 * S, 2, 2.45
        ), 0.14);
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const sz of [-1, 1]) {
            const bandTag = sz > 0 ? 'front' : 'back';
            const bandZ = sz * (hw * 0.62);
            const band = markNamedPart(makeMesh(`mjollnir_runic_band_${bandTag}`, bandGeo, matTrim));
            band.position.set(0, L.headCenterY, bandZ);
            headGroup.add(band);

            for (const sx of [-1, 1]) {
                for (const sy of [-1, 1]) {
                    const riv = makeMesh(
                        `mjollnir_band_rivet_${bandTag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                        rivetGeo, matCore
                    );
                    riv.position.set(
                        sx * (L.headThickX * 0.5 + 0.011 * S),
                        L.headCenterY + sy * (hh * 0.66),
                        bandZ
                    );
                    headGroup.add(riv);
                }
            }
        }
        bandGeo.dispose();
        rivetGeo.dispose();

        const runeChannelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, L.headW * 0.34, 0.004 * S, 2, 2.3));
        for (const sx of [-1, 1]) {
            const glowStrip = makeMesh(`mjollnir_rune_inlay_${sx > 0 ? 'l' : 'r'}`, runeChannelGeo, matGem, false);
            glowStrip.position.set(sx * (L.headThickX * 0.5 + 0.004 * S), L.headCenterY - hh * 0.74, 0);
            headGroup.add(glowStrip);
        }
        runeChannelGeo.dispose();

        const crestFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.072 * S, 0], [0.072 * S, 0],
            [0.048 * S, 0.034 * S], [0, 0.048 * S], [-0.048 * S, 0.034 * S]
        ], 0.034 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const crestFin = markNamedPart(makeMesh('mjollnir_crown_crest', crestFinGeo, matCore));
        crestFin.position.set(0, L.headTopY + 0.032 * S, 0);
        headGroup.add(crestFin);
        crestFinGeo.dispose();
    }

    // Layer 4: Spinning Storm Core Pivot (core_pivot, role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY + 0.034 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const coreGem = makeMesh('mjollnir_storm_core', gemGeo, matGem, false);
    coreGem.scale.set(0.85, 1.25, 0.85);
    corePivot.add(coreGem);
    gemGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(L.rGem * 1.18, 0.006 * S, 6, 12);
    const haloRing = makeMesh('mjollnir_core_ring', haloRingGeo, matTrim);
    haloRing.rotation.x = Math.PI * 0.5;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    // Layer 5: Skinned Leather Wrist Strap / Pommel Lanyard (<= 0.16m hang)
    if (hasLeatherStrap) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = markNamedPart(makeMesh('mjollnir_pommel_ring', ringGeo, matTrim));
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const strap = makeSkinnedTube('mjollnir_leather_strap', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, -0.014 * S],
            [0.018 * S, -0.142 * S, -0.020 * S]
        ], [0.014 * S, 0.018 * S, 0.011 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.34
        });
        for (const b of strap.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.085 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownTopY + 0.072 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}