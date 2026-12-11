// Asset: tower_shield_rectangular | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Rectangular Bastion Tower Shield with recessed oak field, gilded corner gussets,
// central energy umbo, 512px heraldic plaque, rear forearm harness, and optional ground spikes.

export const meta = {
    id: 'tower_shield_rectangular',
    name: 'Rectangular Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_guard', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'tower_shield', 'rectangular', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.36, step: 0.04 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.52, max: 0.76, step: 0.04 },
        hasGroundSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Bastion Pavise', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.16, shieldWidth: 0.64, hasGroundSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard Scutum', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.96, shieldWidth: 0.52, hasGroundSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Citadel Siege Wall', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.36, shieldWidth: 0.76, hasGroundSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aegis Ward Night', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.20, shieldWidth: 0.64, hasGroundSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Phalanx Bulwark', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.08, shieldWidth: 0.72, hasGroundSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'paladin_war_hammer', 'roman_scutum_shield', 'castle_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.96, 1.36, 1.16);
    const shieldWidth = clamp(options.shieldWidth, 0.52, 0.76, 0.64);
    const hasGroundSpikes = options.hasGroundSpikes !== undefined ? Boolean(options.hasGroundSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasGroundSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { frame: '#B8C4D0', trim: '#8E99A8', core: '#353C46', wood: '#8B5E38', leather: '#5A3A22', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { frame: '#9EA8BC', trim: '#7A649E', core: '#272B36', wood: '#5E4032', leather: '#3D2A38', cloth: '#8E44AD', glow: '#A371F7' },
        legendary: { frame: '#C8D2DC', trim: '#D4A24C', core: '#2E333D', wood: '#9C6B3F', leather: '#5A3A22', cloth: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        w: shieldWidth * S,
        h: shieldHeight * S,
        halfW: shieldWidth * 0.5 * S,
        halfH: shieldHeight * 0.5 * S,
        bodyDepth: 0.048 * S,
        bodyZ: 0.102 * S,
        backFaceZ: 0.078 * S,
        frontFaceZ: 0.126 * S,
        fieldDepth: 0.032 * S,
        fieldZ: 0.134 * S,
        bossY: 0.09 * S,
        rBoss: 0.118 * S,
        rGem: 0.044 * S,
        rGrip: 0.022 * S,
        gripLen: 0.22 * S,
        rRivet: 0.013 * S,
        armOffsetX: -0.155 * S,
        hasGroundSpikes
    });

    const matFrame = makeMat('mat_shd_frame', 'metal_hardware', { color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle' });
    const matCore = makeMat('mat_shd_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_shd_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm' });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_frame) matByName.mat_shd_frame.color.set(p.frame);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_wood) matByName.mat_shd_wood.color.set(p.wood);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.32);
            setNightEmissive(matByName.mat_shd_gem, g, 1.45);
        }
    });

    // Primary rectangular bastion silhouette (slight chamfered corners & subtle crown)
    const ch = 0.046 * S;
    const crownLift = 0.024 * S;
    const bodyPts = [
        [-L.halfW + ch, -L.halfH],
        [L.halfW - ch, -L.halfH],
        [L.halfW, -L.halfH + ch],
        [L.halfW, L.halfH - ch],
        [L.halfW - ch, L.halfH],
        [0, L.halfH + crownLift],
        [-L.halfW + ch, L.halfH],
        [-L.halfW, L.halfH - ch],
        [-L.halfW, -L.halfH + ch]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyDepth, 0.012 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.14);
    const bodyMesh = markNamedPart(makeMesh('shield_body_slab', bodyGeo, matFrame));
    bodyMesh.position.set(0, 0, L.bodyZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Recessed oak plank front field (proud of body slab, zero Z-fighting)
    const fieldGeo = makeRecessedPanel(L.w * 0.84, L.h * 0.86, L.fieldDepth, 0.038 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
    const fieldMesh = markNamedPart(makeMesh('shield_front_field', fieldGeo, matWood));
    fieldMesh.position.set(0, 0, L.fieldZ);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    // Cross-reinforcement iron & brass straps (stepped cleanly in Z)
    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.86, 0.072 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const crossH = markNamedPart(makeMesh('shield_cross_h', crossHGeo, matTrim));
    crossH.position.set(0, L.bossY, L.fieldZ + 0.012 * S);
    animGroup.add(crossH);
    crossHGeo.dispose();

    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.h * 0.88, 0.026 * S, 0.008 * S, 2, 2.5));
    const crossV = markNamedPart(makeMesh('shield_cross_v', crossVGeo, matTrim));
    crossV.position.set(0, 0, L.fieldZ + 0.016 * S);
    animGroup.add(crossV);
    crossVGeo.dispose();

    // 4 Oversized Corner Gusset Plates (L-brackets wrapping each corner)
    const gArm = 0.145 * S;
    const gBand = 0.056 * S;
    const gussetPts = [
        [0, 0], [gArm, 0], [gArm, gBand], [gBand, gBand], [gBand, gArm], [0, gArm]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, L.bodyDepth + 0.028 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const corners = [
        { tag: 'bl', x: -L.halfW - 0.006 * S, y: -L.halfH - 0.006 * S, rz: 0 },
        { tag: 'br', x: L.halfW + 0.006 * S, y: -L.halfH - 0.006 * S, rz: Math.PI * 0.5 },
        { tag: 'tr', x: L.halfW + 0.006 * S, y: L.halfH + 0.006 * S, rz: Math.PI },
        { tag: 'tl', x: -L.halfW - 0.006 * S, y: L.halfH + 0.006 * S, rz: -Math.PI * 0.5 }
    ];
    for (const c of corners) {
        const gm = makeMesh(`shield_corner_${c.tag}`, gussetGeo, matCore);
        gm.position.set(c.x, c.y, L.bodyZ + 0.010 * S);
        gm.rotation.z = c.rz;
        animGroup.add(gm);
    }
    gussetGeo.dispose();

    // Upper Armored Brow Hood & Battle Viewport Slit (top-down & front-3/4 silhouette detail)
    const browPts = [
        [-0.036 * S, -0.026 * S], [0.056 * S, -0.022 * S], [0.068 * S, 0.018 * S],
        [0.018 * S, 0.044 * S], [-0.036 * S, 0.028 * S]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, L.w * 0.68, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const browMesh = markNamedPart(makeMesh('shield_top_brow', browGeo, matTrim));
    browMesh.position.set(0, L.halfH - 0.038 * S, L.frontFaceZ + 0.026 * S);
    animGroup.add(browMesh);
    browGeo.dispose();

    const slitGeo = makeRoundedBox(L.w * 0.42, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4);
    const slitMesh = makeMesh('shield_eye_slit', slitGeo, matCore);
    slitMesh.position.set(0, L.halfH - 0.095 * S, L.fieldZ + 0.020 * S);
    animGroup.add(slitMesh);
    slitGeo.dispose();

    // Central Sculpted Umbo Boss & Rotating Energy Core
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.12, 0],
        [L.rBoss * 1.12, 0.014 * S],
        [L.rBoss * 0.92, 0.024 * S],
        [L.rBoss * 0.72, 0.048 * S],
        [L.rBoss * 0.46, 0.058 * S],
        [0, 0.058 * S]
    ], 12, null, 38), 0.15);
    const bossMesh = markNamedPart(makeMesh('shield_boss_base', bossGeo, matCore));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.bossY, L.fieldZ + 0.016 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rBoss * 0.54, 0.013 * S, 8, 12);
    const bezelMesh = makeMesh('shield_boss_ring', bezelGeo, matTrim);
    bezelMesh.position.set(0, L.bossY, L.fieldZ + 0.068 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.fieldZ + 0.072 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.12);
    corePivot.add(makeMesh('shield_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Lower Front Heraldic Plaque + 512px Unobstructed Decal
    const plaqueW = L.w * 0.36;
    const plaqueH = L.h * 0.22;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.008 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('shield_heraldry_plaque', plaqueGeo, matCore));
    plaqueMesh.position.set(0, -L.h * 0.22, L.fieldZ + 0.028 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shd_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.core,
            primaryColor: pal.trim,
            accentColor: glowHex,
            transparentBg: false
        });
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('shield_heraldry_decal', plaqueMesh, heraldryMat, [plaqueW * 0.86, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Chunky Vinyl-Chibi Domed Perimeter Rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-L.halfW + 0.036 * S, L.halfH - 0.036 * S], [L.halfW - 0.036 * S, L.halfH - 0.036 * S],
        [-L.halfW + 0.036 * S, -L.halfH + 0.036 * S], [L.halfW - 0.036 * S, -L.halfH + 0.036 * S],
        [-L.halfW + 0.032 * S, L.bossY], [L.halfW - 0.032 * S, L.bossY],
        [-L.halfW + 0.032 * S, L.halfH * 0.48], [L.halfW - 0.032 * S, L.halfH * 0.48],
        [-L.halfW + 0.032 * S, -L.halfH * 0.48], [L.halfW - 0.032 * S, -L.halfH * 0.48],
        [-L.halfW * 0.42, L.halfH - 0.034 * S], [L.halfW * 0.42, L.halfH - 0.034 * S]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_rivet_${idx + 1}`, rivetGeo, matFrame);
        riv.position.set(rx, ry, L.frontFaceZ + 0.024 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Optional Ground-Planting Spikes & Asymmetric Skinned Heraldic Pennant Tassel
    if (L.hasGroundSpikes) {
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.72, 0.064 * S, L.bodyDepth + 0.022 * S, 0.012 * S, 2, 2.5));
        const shoeMesh = markNamedPart(makeMesh('shield_bottom_shoe', shoeGeo, matCore));
        shoeMesh.position.set(0, -L.halfH - 0.014 * S, L.bodyZ + 0.006 * S);
        animGroup.add(shoeMesh);
        shoeGeo.dispose();

        const spikePts = [
            [-0.038 * S, 0.024 * S], [0.038 * S, 0.024 * S], [0.020 * S, -0.068 * S], [0, -0.118 * S], [-0.020 * S, -0.068 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.034 * S, 0.007 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.16);
        for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
            const spk = markNamedPart(makeMesh(`shield_spike_${tag}`, spikeGeo, matFrame));
            spk.position.set(sx * L.w * 0.24, -L.halfH - 0.036 * S, L.bodyZ + 0.006 * S);
            animGroup.add(spk);
        }
        spikeGeo.dispose();

        // Asymmetric Hero Accent: Forged Brass Ring + Skinned Heraldic Pennant on +X Lower Edge
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pennantRing = makeMesh('shield_pennant_ring', ringGeo, matTrim);
        pennantRing.position.set(L.halfW - 0.012 * S, -L.halfH * 0.34, L.bodyZ + 0.014 * S);
        pennantRing.rotation.y = Math.PI * 0.5;
        animGroup.add(pennantRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.halfW - 0.004 * S, -L.halfH * 0.34 - 0.018 * S, L.bodyZ + 0.014 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('shield_pennant_tassel', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, 0.010 * S],
            [0.016 * S, -0.132 * S, 0.016 * S]
        ], [0.022 * S, 0.030 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Rear (-Z) Structural Battens, Ergonomic Grip at [0,0,0], Forearm Pad & Leather Straps
    const backBoardGeo = makeRoundedBox(L.w * 0.86, L.h * 0.88, 0.022 * S, 0.008 * S, 2, 2.4);
    const backBoard = markNamedPart(makeMesh('shield_back_board', backBoardGeo, matWood));
    backBoard.position.set(0, 0, L.backFaceZ - 0.006 * S);
    animGroup.add(backBoard);
    backBoardGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.82, 0.052 * S, 0.020 * S, 0.006 * S, 2, 2.4));
    for (const [ry, tag] of [[L.halfH * 0.56, 'top'], [-L.halfH * 0.56, 'bot']]) {
        const rib = makeMesh(`shield_back_rib_${tag}`, ribGeo, matCore);
        rib.position.set(0, ry, L.backFaceZ - 0.020 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Central Vertical Grip Bar strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matGem }, {
        scale: S * 0.90, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip_bar'
    });
    animGroup.add(markNamedPart(gripRes.group));

    makeStrutBetween('shield_grip_bracket_top', [0, L.gripLen * 0.48, 0], [0, L.gripLen * 0.56, L.backFaceZ], [0.015 * S, 0.018 * S], matCore, {
        embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('shield_grip_bracket_bot', [0, -L.gripLen * 0.48, 0], [0, -L.gripLen * 0.56, L.backFaceZ], [0.015 * S, 0.018 * S], matCore, {
        embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });

    // Quilted Leather Forearm Cushion Pad & Twin Leather Arm Straps with Brass Buckles
    const padGeo = makeRoundedBox(0.16 * S, 0.28 * S, 0.026 * S, 0.010 * S, 2, 2.5);
    const padMesh = markNamedPart(makeMesh('shield_arm_pad', padGeo, matLeather));
    padMesh.position.set(L.armOffsetX, 0, L.backFaceZ - 0.022 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const [sy, tag] of [[0.088 * S, 'upper'], [-0.088 * S, 'lower']]) {
        const strapPts = [
            [L.armOffsetX - 0.072 * S, sy, L.backFaceZ],
            [L.armOffsetX - 0.068 * S, sy, -0.012 * S],
            [L.armOffsetX, sy, -0.044 * S],
            [L.armOffsetX + 0.068 * S, sy, -0.012 * S],
            [L.armOffsetX + 0.072 * S, sy, L.backFaceZ]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 14, 8, {
            profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh(`shield_strap_${tag}`, strapGeo, matLeather));
        strapGeo.dispose();

        const bkl = makeMesh(`shield_buckle_${tag}`, buckleGeo, matTrim);
        bkl.position.set(L.armOffsetX - 0.066 * S, sy, -0.006 * S);
        bkl.rotation.y = Math.PI * 0.35;
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.fieldZ + 0.118 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}