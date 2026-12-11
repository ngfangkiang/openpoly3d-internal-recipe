// Asset: wooden_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi wooden warhammer with iron reinforcement bands, carved cheek runes, and skinned pommel tassel.

export const meta = {
    id: 'wooden_warhammer',
    name: 'Wooden Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'blunt_impact'],
    sceneTags: ['weapon', 'hammer', 'warhammer', 'wooden', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'ironwood', 'elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.18, step: 0.06 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Forge Maul', values: { woodFinish: 'oak', accentColor: '', shaftLength: 0.96, headScale: 1.0, hasIronBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Timber Mallet', values: { woodFinish: 'oak', accentColor: '', shaftLength: 0.76, headScale: 0.82, hasIronBands: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Ironwood Greatmaul', values: { woodFinish: 'ironwood', accentColor: '', shaftLength: 1.18, headScale: 1.22, hasIronBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Rune Maul', values: { woodFinish: 'elder', accentColor: '#FF9E2C', shaftLength: 1.02, headScale: 1.05, hasIronBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Timber Club', values: { woodFinish: 'ironwood', accentColor: '#00E5FF', shaftLength: 0.88, headScale: 1.18, hasIronBands: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['iron_battleaxe', 'wooden_buckler_shield', 'dwarf_blacksmith_hero', 'oak_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'ironwood', 'elder'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.76, 1.18, 0.96);
    const headScale = clamp(options.headScale, 0.80, 1.25, 1.0);
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shaftLength, headScale, hasIronBands, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: hasIronBands ? 'epic' : 'rare'
    });

    const PALETTES = {
        oak: { wood: '#9C6B3F', woodDark: '#6E4726', leather: '#5A3A22', iron: '#464E59', brass: '#D4A24C', tassel: '#C93B4B', glow: '#FF9E2C' },
        ironwood: { wood: '#6E4726', woodDark: '#472D18', leather: '#3F2A1B', iron: '#3A414A', brass: '#C79642', tassel: '#8F3238', glow: '#FF6B2B' },
        elder: { wood: '#876C52', woodDark: '#574332', leather: '#4D3727', iron: '#525964', brass: '#DFB460', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headScale,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.024 * S,
        rShaftMid: 0.027 * S,
        rShaftNeck: 0.036 * S,
        headW: 0.205 * headScale * S,
        headH: 0.215 * headScale * S,
        headLenZ: 0.36 * headScale * S,
        faceThick: 0.044 * headScale * S,
        rStud: 0.011 * headScale * S,
        rRivet: 0.010 * S
    });

    const matWood = makeMat('mat_wpn_wood_main', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_wpn_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_wpn_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_wpn_rune', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_wood_main) matByName.mat_wpn_wood_main.color.set(p.wood);
        if (matByName.mat_wpn_wood_dark) matByName.mat_wpn_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wpn_leather) matByName.mat_wpn_leather.color.set(p.leather);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_rune) {
            matByName.mat_wpn_rune.color.set(g);
            setDayEmissive(matByName.mat_wpn_rune, g, 0.28);
            setNightEmissive(matByName.mat_wpn_rune, g, 1.45);
        }
    });

    // 1. Primary sculpted grip centered at [0, 0, 0] + pommel tassel
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matRune }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.009 * S], [0.013 * S, -0.140 * S, -0.015 * S]
    ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted tapered wooden haft, upper offhand wrap & neck bolster
    const headCenterY = L.shaftLen - L.headH * 0.45;
    const headBotY = headCenterY - L.headH * 0.5;
    const headTopY = headCenterY + L.headH * 0.5;
    const shaftStartY = gripRes.topY - 0.022 * S;
    const shaftEndY = headTopY - 0.015 * S;

    const haftGeo = makeLatheProfile([
        [0, shaftStartY],
        [L.rShaftBot, shaftStartY],
        [L.rShaftBot * 1.05, shaftStartY + (shaftEndY - shaftStartY) * 0.28],
        [L.rShaftMid, shaftStartY + (shaftEndY - shaftStartY) * 0.56],
        [L.rShaftNeck * 0.92, headBotY - 0.095 * S],
        [L.rShaftNeck, headBotY + 0.02 * S],
        [L.rShaftNeck * 0.88, shaftEndY],
        [0, shaftEndY]
    ], 14);
    const haftMesh = markNamedPart(makeMesh('hammer_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const neckBotY = headBotY - 0.095 * S;
    const offhandBotY = gripRes.topY + 0.055 * S;
    const offhandTopY = Math.min(offhandBotY + 0.165 * S, neckBotY - 0.035 * S);
    const offhandCenterY = (offhandBotY + offhandTopY) * 0.5;

    const wrapGeo = wrapRibbonOnSurface(L.rShaftMid * 1.04, offhandBotY, offhandTopY, {
        turns: 4.5, samples: 40, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('haft_offhand_wrap', wrapGeo, matLeather));
    animGroup.add(offhandWrap);
    wrapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rShaftMid * 1.18, -0.016 * S], [L.rShaftMid * 1.32, -0.006 * S],
        [L.rShaftMid * 1.32, 0.006 * S], [L.rShaftMid * 1.18, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const lowerCollar = makeMesh('haft_collar_lower', collarGeo, matBrass);
    lowerCollar.position.set(0, offhandBotY - 0.008 * S, 0);
    animGroup.add(lowerCollar);
    const upperCollar = makeMesh('haft_collar_upper', collarGeo, matBrass);
    upperCollar.position.set(0, offhandTopY + 0.008 * S, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headW * 0.52, 0.105 * S, L.headLenZ * 0.34, 0.014 * S,
        { segments: 2, smoothness: 2.4, taper: 1.28, taperAnchor: 'bottom' }
    ), 0.10);
    const neckBolster = markNamedPart(makeMesh('hammer_neck_bolster', bolsterGeo, matWoodDark));
    neckBolster.position.set(0, headBotY - 0.032 * S, 0);
    animGroup.add(neckBolster);
    bolsterGeo.dispose();

    const throatCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headW * 0.62, 0.034 * S, L.headLenZ * 0.40, 0.009 * S, 2, 2.45
    ), 0.12);
    const throatCollar = markNamedPart(makeMesh('hammer_throat_collar', throatCollarGeo, hasIronBands ? matIron : matBrass));
    throatCollar.position.set(0, headBotY - 0.006 * S, 0);
    animGroup.add(throatCollar);
    throatCollarGeo.dispose();

    // 3. Chunky sculpted wooden warhammer head (+Z/-Z striking faces)
    const hz = L.headLenZ * 0.5;
    const hy = L.headH * 0.5;
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz, -hy * 0.80],
        [-hz * 0.64, -hy],
        [0, -hy * 0.88],
        [hz * 0.64, -hy],
        [hz, -hy * 0.80],
        [hz, hy * 0.80],
        [hz * 0.64, hy],
        [0, hy * 0.88],
        [-hz * 0.64, hy],
        [-hz, hy * 0.80]
    ], L.headW, 0.015 * headScale * S, { axis: 'x', cornerRadius: 0.016 * headScale * S, bevelSegments: 2 }), 0.14);
    const headBlock = markNamedPart(makeMesh('hammer_head_block', headGeo, matWood));
    headBlock.position.set(0, headCenterY, 0);
    animGroup.add(headBlock);
    headGeo.dispose();

    const faceW = L.headW * 0.86;
    const faceH = L.headH * 0.82;
    const faceBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceW, faceH, L.faceThick, 0.012 * headScale * S, 2, 2.4), 0.12);
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const faceMesh = markNamedPart(makeMesh(`hammer_face_${tag}`, faceBlockGeo, matWoodDark));
        faceMesh.position.set(0, headCenterY, sz * (hz + L.faceThick * 0.34));
        animGroup.add(faceMesh);

        const plateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            faceW * 0.84, faceH * 0.84, 0.022 * headScale * S,
            0.016 * headScale * S, 0.009 * headScale * S, 0.004 * headScale * S,
            { upAxis: sz > 0 ? '+z' : '-z' }
        ), 0.14);
        const plateMesh = markNamedPart(makeMesh(`hammer_plate_${tag}`, plateGeo, hasIronBands ? matIron : matBrass));
        plateMesh.position.set(0, headCenterY, sz * (hz + L.faceThick * 0.84));
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const studOffX = faceW * 0.28;
        const studOffY = faceH * 0.28;
        const studZ = sz * (hz + L.faceThick * 0.94);
        let idx = 0;
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`face_stud_${tag}_${idx++}`, studGeo, matBrass);
                stud.position.set(sx * studOffX, headCenterY + sy * studOffY, studZ);
                animGroup.add(stud);
            }
        }
    }
    faceBlockGeo.dispose();
    studGeo.dispose();

    // 4. Forged iron reinforcement bands, cheek langets & rivets (structure knob)
    const crownPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headW * 0.64, 0.036 * headScale * S, L.headLenZ * 0.42, 0.010 * S, 2, 2.45
    ), 0.12);
    const crownPlinth = markNamedPart(makeMesh('hammer_crown_plinth', crownPlinthGeo, matWoodDark));
    crownPlinth.position.set(0, headTopY + 0.008 * headScale * S, 0);
    animGroup.add(crownPlinth);
    crownPlinthGeo.dispose();

    let crownTopY = headTopY + 0.026 * headScale * S;

    if (hasIronBands) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headW + 0.026 * S, L.headH + 0.022 * S, 0.044 * headScale * S, 0.010 * S, 2, 2.5
        ), 0.14);
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const bandZ = sz * (hz * 0.58);
            const band = markNamedPart(makeMesh(`head_band_${tag}`, bandGeo, matIron));
            band.position.set(0, headCenterY, bandZ);
            animGroup.add(band);

            for (const sx of [-1, 1]) {
                for (const sy of [-1, 1]) {
                    const riv = makeMesh(`band_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
                    riv.position.set(sx * (L.headW * 0.5 + 0.014 * S), headCenterY + sy * (hy * 0.54), bandZ);
                    animGroup.add(riv);
                }
            }
        }
        bandGeo.dispose();

        const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.016 * S, 0.165 * S, 0.036 * S, 0.006 * S, 2, 2.4
        ), 0.12);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const langet = markNamedPart(makeMesh(`cheek_langet_${sideTag}`, langetGeo, matIron));
            langet.position.set(sx * (L.headW * 0.28 + 0.008 * S), headBotY - 0.048 * S, 0);
            animGroup.add(langet);

            for (const dy of [-0.038 * S, 0.032 * S]) {
                const lRiv = makeMesh(`langet_rivet_${sideTag}_${dy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
                lRiv.position.set(sx * (L.headW * 0.28 + 0.017 * S), headBotY - 0.048 * S + dy, 0);
                animGroup.add(lRiv);
            }
        }
        langetGeo.dispose();
        rivetGeo.dispose();

        const ironCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.056 * headScale * S, 0], [0.062 * headScale * S, 0.016 * S],
            [0.044 * headScale * S, 0.042 * S], [0.018 * headScale * S, 0.072 * S], [0, 0.082 * S]
        ], 10), 0.15);
        const ironCrown = markNamedPart(makeMesh('hammer_iron_crown', ironCrownGeo, matIron));
        ironCrown.position.set(0, crownTopY - 0.006 * S, 0);
        animGroup.add(ironCrown);
        ironCrownGeo.dispose();
        crownTopY += 0.076 * S;
    } else {
        const pegGeo = makeLatheProfile([
            [0, -0.016 * S], [0.015 * S, -0.016 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const peg = makeMesh(`wood_peg_${sx > 0 ? 'l' : 'r'}`, pegGeo, matWoodDark);
            peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            peg.position.set(sx * (L.headW * 0.5 + 0.006 * S), headCenterY, hz * 0.58);
            animGroup.add(peg);
        }
        pegGeo.dispose();

        const woodCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headW * 0.44, 0.032 * S, L.headLenZ * 0.28, 0.010 * S,
            { segments: 2, smoothness: 2.4, taper: 0.78, taperAnchor: 'bottom' }
        ), 0.10);
        const woodCrown = markNamedPart(makeMesh('hammer_wood_crown', woodCrownGeo, matWood));
        woodCrown.position.set(0, crownTopY + 0.010 * S, 0);
        animGroup.add(woodCrown);
        woodCrownGeo.dispose();
        crownTopY += 0.026 * S;
    }

    // 5. Carved cheek rune medallion decals & core_pivot ember gem
    const runeDecalMat = makeCanvasDecal('mat_wpn_cheek_rune', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - w * 0.26);
        ctx2d.lineTo(cx, cy + w * 0.26);
        ctx2d.moveTo(cx - w * 0.16, cy - w * 0.10);
        ctx2d.lineTo(cx, cy - w * 0.24);
        ctx2d.lineTo(cx + w * 0.16, cy - w * 0.10);
        ctx2d.moveTo(cx - w * 0.14, cy + w * 0.08);
        ctx2d.lineTo(cx + w * 0.14, cy - w * 0.08);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.25, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const runeSize = L.headH * 0.50;
    mountSurfaceDecal('hammer_cheek_rune_l', headBlock, runeDecalMat, [runeSize, runeSize], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('hammer_cheek_rune_r', headBlock, runeDecalMat, [runeSize, runeSize], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownTopY + 0.024 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * headScale * S, 0)), 0.12);
    corePivot.add(makeMesh('hammer_core_gem', gemGeo, matRune, false));
    gemGeo.dispose();

    // Sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandCenterY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crownTopY + 0.056 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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