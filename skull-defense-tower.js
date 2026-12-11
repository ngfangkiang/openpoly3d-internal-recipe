// Asset: skull_defense_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Fortified vinyl-chibi skull defense tower with 360-degree yaw turret, pitch skull cannon, recoil barrel, and localized soul-fire glow.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot, core_pivot).

export const meta = {
    id: 'skull_defense_tower',
    name: 'Skull Defense Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_rotary', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'turret', 'skull', 'fortress', 'dark_fantasy', 'defense_tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_bone', options: ['obsidian_bone', 'cursed_jade', 'blood_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.35 },
        hasSideBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Bone Bastion', values: { colorway: 'obsidian_bone', accentColor: '', towerHeight: 3.4, hasSideBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Crypt Outpost', values: { colorway: 'obsidian_bone', accentColor: '', towerHeight: 2.8, hasSideBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Iron Citadel', values: { colorway: 'blood_iron', accentColor: '', towerHeight: 4.2, hasSideBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Jade Night Watch', values: { colorway: 'cursed_jade', accentColor: '#00E5FF', towerHeight: 3.75, hasSideBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Sentinel Spire', values: { colorway: 'cursed_jade', accentColor: '#FF3B6B', towerHeight: 3.75, hasSideBraziersAndBanner: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gothic_arrow_tower', 'arcane_crystal_spire', 'fortress_stone_gate', 'bone_catapult_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube, makeImplicitBlob,
        makeSubdividedSheet, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_bone', 'cursed_jade', 'blood_iron'], 'obsidian_bone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.8, 4.2, 3.4);
    const hasSideBraziersAndBanner = options.hasSideBraziersAndBanner !== undefined ? Boolean(options.hasSideBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSideBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_bone: { stone: '#4E545F', bone: '#E9DFCE', iron: '#343A44', brass: '#CFA049', cloth: '#8E2938', glow: '#00E5FF' },
        cursed_jade: { stone: '#3E4C4B', bone: '#DCE6DC', iron: '#2C383B', brass: '#BFA452', cloth: '#22594A', glow: '#39FF9C' },
        blood_iron: { stone: '#4A4348', bone: '#EFE3D6', iron: '#3B2E33', brass: '#D69442', cloth: '#9B1F2E', glow: '#FF4B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_bone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const plinthTierH = 0.24 * S;
    const shaftBaseY = plinthH + plinthTierH - 0.03 * S;
    const shaftH = (towerHeight - 1.15) * S;
    const shaftTopY = shaftBaseY + shaftH;
    const galleryH = 0.28 * S;
    const slewH = 0.14 * S;
    const yawPivotY = shaftTopY + galleryH + slewH - 0.04 * S;

    const L = strictLayout({
        S,
        plinthW: 3.10 * S,
        plinthD: 3.10 * S,
        plinthH,
        plinthTierW: 2.62 * S,
        plinthTierD: 2.62 * S,
        plinthTierH,
        shaftBaseY,
        shaftW: 1.96 * S,
        shaftD: 1.96 * S,
        shaftH,
        shaftTaper: 0.84,
        shaftTopY,
        galleryW: 2.18 * S,
        galleryD: 2.18 * S,
        galleryH,
        rSlewOuter: 0.82 * S,
        rSlewInner: 0.68 * S,
        slewH,
        yawPivotY,
        pitchLocalY: 0.62 * S,
        rSkull: 0.64 * S,
        barrelLocalY: -0.18 * S,
        barrelLocalZ: 0.34 * S,
        barrelLen: 1.18 * S,
        rBarrelBase: 0.20 * S,
        rBarrelMuzzle: 0.25 * S,
        recoilStroke: 0.28 * S,
        hasSideBraziersAndBanner
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBone = makeMat('mat_tower_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tower_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.9, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_bone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_bone) matByName.mat_tower_bone.color.set(p.bone);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.35);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // ---- 1. Static Plinth & Tapered Bastion Shaft ----
    const plinthBase = markNamedPart(makeMesh(
        'tower_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45, 0.95)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier = makeMesh(
        'tower_plinth_tier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTierW, L.plinthTierH, L.plinthTierD, 0.08 * S, 2, 2.45, 0.94)),
        matStone
    );
    plinthTier.position.set(0, L.plinthH + L.plinthTierH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthTier);

    const ironTrimBand = makeMesh(
        'tower_plinth_iron_band',
        makeRoundedBox(L.plinthTierW + 0.05 * S, 0.08 * S, L.plinthTierD + 0.05 * S, 0.02 * S, 2, 2.5),
        matIron
    );
    ironTrimBand.position.set(0, L.plinthH + L.plinthTierH - 0.06 * S, 0);
    animGroup.add(ironTrimBand);

    const shaftMesh = markNamedPart(makeMesh(
        'tower_shaft_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.4, L.shaftTaper)),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressH = L.shaftH * 0.72;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, buttressH, 0.46 * S, 0.06 * S, 2, 2.45, 0.68));
    const capGeo = makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.025 * S, 1, 2.5);
    const bOff = L.shaftW * 0.44;
    for (const [bName, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const bMesh = makeMesh(`tower_buttress_${bName}`, buttressGeo, matStone);
        bMesh.position.set(sx * bOff, L.shaftBaseY + buttressH * 0.5 - 0.02 * S, sz * bOff);
        const bCap = makeMesh(`tower_buttress_cap_${bName}`, capGeo, matIron);
        bCap.position.set(sx * bOff, L.shaftBaseY + buttressH + 0.01 * S, sz * bOff);
        animGroup.add(bMesh, bCap);
    }
    buttressGeo.dispose();
    capGeo.dispose();

    // Front Armored Hatch (proud of tapered shaft wall) + 512px Heraldry Decal
    const hatchH = 0.86 * S;
    const hatchMesh = markNamedPart(makeMesh(
        'tower_front_hatch',
        makeRecessedPanel(0.76 * S, hatchH, 0.24 * S, 0.09 * S, 0.12 * S, 0.02 * S),
        matIron
    ));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.02 * S, [0, -L.shaftH * 0.5 + hatchH * 0.5 + 0.12 * S, 0], animGroup);

    const hatchEmblemMat = makeCanvasDecal('mat_tower_hatch_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.iron, primaryColor: pal.brass, accentColor: pal.cloth });
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.43, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(w * 0.41, h * 0.54, w * 0.18, h * 0.11);
        ctx2d.fillStyle = '#181C22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.43, h * 0.43, w * 0.042, 0, Math.PI * 2);
        ctx2d.arc(w * 0.57, h * 0.43, w * 0.042, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('tower_hatch_emblem', hatchMesh, hatchEmblemMat, [0.44 * S, 0.44 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.12 * S, parent: animGroup
    });

    // Rear Maintenance Vent & Ribs (Back-3/4 Polish)
    const rearVent = markNamedPart(makeMesh(
        'tower_rear_vent',
        makeRecessedPanel(0.72 * S, 0.78 * S, 0.20 * S, 0.08 * S, 0.10 * S, 0.018 * S, { face: '-z' }),
        matIron
    ));
    mountOnBounds(rearVent, shaftMesh, '-z', 0.02 * S, [0, -L.shaftH * 0.12, 0], animGroup);

    const rearGlowCore = makeMesh('tower_rear_vent_glow', makeRoundedBox(0.46 * S, 0.50 * S, 0.05 * S, 0.01 * S, 1, 2.5), matGlow, false);
    mountOnBounds(rearGlowCore, rearVent, '-z', 0.08 * S, [0, 0, 0], animGroup);

    // Side Embrasure Slits (+X / -X) with localized night glow
    const slitH = 0.72 * S;
    const slitFrameGeo = makeRecessedPanel(0.18 * S, slitH, 0.34 * S, 0.06 * S, 0.09 * S, 0.016 * S, { face: '+x' });
    const slitFrameGeoR = makeRecessedPanel(0.18 * S, slitH, 0.34 * S, 0.06 * S, 0.09 * S, 0.016 * S, { face: '-x' });
    const slitGlowGeo = makeRoundedBox(0.04 * S, 0.50 * S, 0.14 * S, 0.01 * S, 1, 2.5);
    const slitL = makeMesh('tower_slit_l', slitFrameGeo, matIron);
    mountOnBounds(slitL, shaftMesh, '+x', 0.02 * S, [0, L.shaftH * 0.08, 0], animGroup);
    const slitGlowL = makeMesh('tower_slit_glow_l', slitGlowGeo, matGlow, false);
    mountOnBounds(slitGlowL, slitL, '+x', 0.07 * S, [0, 0, 0], animGroup);

    const slitR = makeMesh('tower_slit_r', slitFrameGeoR, matIron);
    mountOnBounds(slitR, shaftMesh, '-x', 0.02 * S, [0, L.shaftH * 0.08, 0], animGroup);
    const slitGlowR = makeMesh('tower_slit_glow_r', slitGlowGeo, matGlow, false);
    mountOnBounds(slitGlowR, slitR, '-x', 0.07 * S, [0, 0, 0], animGroup);
    slitFrameGeo.dispose(); slitFrameGeoR.dispose(); slitGlowGeo.dispose();

    // Upper Flared Corbel Gallery & Toothed Slew Ring
    const galleryDeck = markNamedPart(makeMesh(
        'tower_gallery_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.galleryW, L.galleryH, L.galleryD, 0.07 * S, 2, 2.45, 1.12)),
        matStone
    ));
    galleryDeck.position.set(0, L.shaftTopY + L.galleryH * 0.5 - 0.04 * S, 0);
    animGroup.add(galleryDeck);

    const galleryTrim = makeMesh(
        'tower_gallery_trim',
        makeRoundedBox(L.galleryW + 0.06 * S, 0.08 * S, L.galleryD + 0.06 * S, 0.02 * S, 2, 2.5),
        matBrass
    );
    galleryTrim.position.set(0, L.shaftTopY + L.galleryH - 0.07 * S, 0);
    animGroup.add(galleryTrim);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 2, 2.5));
    const mOff = L.galleryW * 0.44;
    for (const [mi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const merlon = makeMesh(`tower_merlon_${mi}`, merlonGeo, matStone);
        merlon.position.set(sx * mOff, L.shaftTopY + L.galleryH + 0.06 * S, sz * mOff);
        animGroup.add(merlon);
    }
    merlonGeo.dispose();

    const slewGearPts = makeCogPoints(16, L.rSlewOuter, L.rSlewInner, 0.48);
    const slewGearGeo = makeBeveledExtrude(slewGearPts, L.slewH, 0.015 * S, { axis: 'z', bevelSegments: 2 });
    const slewRing = markNamedPart(makeMesh('tower_slew_ring', slewGearGeo, matIron));
    slewRing.rotation.x = Math.PI * 0.5;
    slewRing.position.set(0, L.shaftTopY + L.galleryH + L.slewH * 0.5 - 0.05 * S, 0);
    animGroup.add(slewRing);

    // ---- 2. Asymmetric Static Details (Strictly Below yawPivotY - 0.14*S for 360 Sweep Clearance) ----
    if (L.hasSideBraziersAndBanner) {
        // Front-Left Clamped Brazier Pedestal (+X, +Z)
        const brazX = L.plinthW * 0.5 - 0.34 * S;
        const brazZ = L.plinthD * 0.5 - 0.34 * S;
        const brazBaseY = L.plinthH - 0.02 * S;
        const brazH = 0.72 * S;
        const brazPed = markNamedPart(makeMesh(
            'brazier_pedestal',
            makeLatheProfile([
                [0, 0], [0.22 * S, 0], [0.20 * S, 0.10 * S], [0.11 * S, 0.22 * S],
                [0.10 * S, brazH - 0.16 * S], [0.24 * S, brazH - 0.04 * S], [0.26 * S, brazH], [0, brazH]
            ], 12),
            matIron
        ));
        brazPed.position.set(brazX, brazBaseY, brazZ);
        animGroup.add(brazPed);

        const brazEmber = makeMesh(
            'brazier_ember',
            makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 19 })),
            matGlow,
            false
        );
        brazEmber.position.set(brazX, brazBaseY + brazH + 0.05 * S, brazZ);
        animGroup.add(brazEmber);

        // Rear-Right Clamped Gothic Banner Mast (-X, -Z), strictly capped below yawPivotY
        const mastX = -(L.plinthW * 0.5 - 0.28 * S);
        const mastZ = -(L.plinthD * 0.5 - 0.28 * S);
        const mastTopY = Math.min(L.shaftBaseY + L.shaftH * 0.82, L.yawPivotY - 0.24 * S);
        makeStrutBetween('banner_mast_post', [mastX, L.plinthH - 0.02 * S, mastZ], [mastX, mastTopY, mastZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_crossbar', [mastX - 0.04 * S, mastTopY - 0.08 * S, mastZ], [mastX - 0.04 * S, mastTopY - 0.08 * S, mastZ + 0.62 * S], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const bannerGeo = makeSubdividedSheet(0.50 * S, 0.96 * S, 0.022 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('tower_side_banner', bannerGeo, matCloth));
        bannerMesh.rotation.y = Math.PI * 0.5;
        bannerMesh.position.set(mastX - 0.04 * S, mastTopY - 0.14 * S, mastZ + 0.32 * S);
        animGroup.add(bannerMesh);

        for (const dz of [0.16 * S, 0.48 * S]) {
            makeStrutBetween(`banner_chain_${dz > 0.3 * S ? 'f' : 'b'}`, [mastX - 0.04 * S, mastTopY - 0.08 * S, mastZ + dz], [mastX - 0.04 * S, mastTopY - 0.16 * S, mastZ + dz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        // Right-Side Iron Soul Conduit Pipe (below gallery deck)
        const pipeX = -(L.shaftW * 0.5 + 0.08 * S);
        makeStrutBetween('tower_soul_conduit', [pipeX, L.shaftBaseY + 0.12 * S, 0.26 * S], [pipeX + 0.08 * S, L.shaftTopY - 0.10 * S, 0.26 * S], 0.055 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('tower_conduit_brace_low', [pipeX, L.shaftBaseY + 0.55 * S, 0.26 * S], [pipeX + 0.24 * S, L.shaftBaseY + 0.55 * S, 0.26 * S], 0.03 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('tower_conduit_brace_hi', [pipeX + 0.04 * S, L.shaftTopY - 0.45 * S, 0.26 * S], [pipeX + 0.26 * S, L.shaftTopY - 0.45 * S, 0.26 * S], 0.03 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 3. Rotary Turret Hierarchy (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot) ----
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const turntablePlate = markNamedPart(makeMesh(
        'turret_turntable_plate',
        makeLatheProfile([
            [0, 0], [L.rSlewInner * 0.96, 0], [L.rSlewInner * 1.02, 0.06 * S],
            [L.rSlewInner * 0.94, 0.18 * S], [0, 0.18 * S]
        ], 16),
        matIron
    ));
    turretYawPivot.add(turntablePlate);

    // Twin U-Shaped Trunnion Cheeks supporting barrel_pitch_pivot
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.pitchLocalY + 0.14 * S, 0.52 * S, 0.035 * S, 2, 2.45, 0.84));
    const pinGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.12 * S], [0.07 * S, 0.16 * S], [0, 0.16 * S]], 12);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`turret_trunnion_${side}`, cheekGeo, matIron);
        cheek.position.set(sgn * (L.rSkull + 0.10 * S), L.pitchLocalY * 0.5 + 0.08 * S, -0.02 * S);
        turretYawPivot.add(cheek);

        const pin = makeMesh(`turret_trunnion_pin_${side}`, pinGeo, matBrass);
        pin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pin.position.set(sgn * (L.rSkull + 0.16 * S), L.pitchLocalY, -0.02 * S);
        turretYawPivot.add(pin);
    }
    cheekGeo.dispose();
    pinGeo.dispose();

    // Rear Counterweight & Soul-Battery Core Cage (Back-3/4 Focal Accent)
    const counterWeight = markNamedPart(makeMesh(
        'turret_rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.44 * S, 0.46 * S, 0.06 * S, 2, 2.45)),
        matIron
    ));
    counterWeight.position.set(0, 0.34 * S, -0.68 * S);
    turretYawPivot.add(counterWeight);

    const corePivot = mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.72 * S, -0.68 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.85 }
    });
    const soulCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.18 * S], [0.13 * S, 0], [0, 0.22 * S]
    ], 6));
    const soulCrystal = markNamedPart(makeMesh('turret_soul_crystal', soulCrystalGeo, matGlow, false));
    corePivot.add(soulCrystal);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`core_cage_bar_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.20 * S, 0.52 * S, -0.68 * S], [sgn * 0.16 * S, 0.96 * S, -0.68 * S], 0.024 * S, matBrass, { parent: turretYawPivot, embed: 0.02 * S });
    }
    const coreCap = makeMesh('turret_core_cap', makeRoundedBox(0.42 * S, 0.07 * S, 0.22 * S, 0.02 * S, 1, 2.5), matBrass);
    coreCap.position.set(0, 0.98 * S, -0.68 * S);
    turretYawPivot.add(coreCap);

    // ---- 4. Pitching Hero Skull Housing (barrel_pitch_pivot) ----
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    });

    // Sculpted Vinyl-Chibi Skull Cranium via Implicit CSG (Add Dome/Cheeks/Brow, Subtract Deep Eye & Nose Cavities)
    const rS = L.rSkull;
    const skullGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * rS, -0.06 * rS], rx: 0.98 * rS, ry: 0.92 * rS, rz: 1.04 * rS },
        { op: 'add', pos: [0, -0.22 * rS, 0.28 * rS], rx: 0.68 * rS, ry: 0.50 * rS, rz: 0.64 * rS },
        { op: 'add', pos: [0.56 * rS, -0.08 * rS, 0.32 * rS], rx: 0.36 * rS, ry: 0.30 * rS, rz: 0.34 * rS },
        { op: 'add', pos: [-0.56 * rS, -0.08 * rS, 0.32 * rS], rx: 0.36 * rS, ry: 0.30 * rS, rz: 0.34 * rS },
        { op: 'add', pos: [0, 0.26 * rS, 0.56 * rS], rx: 0.72 * rS, ry: 0.20 * rS, rz: 0.30 * rS },
        { op: 'sub', pos: [0.34 * rS, 0.06 * rS, 0.80 * rS], r: 0.27 * rS, k: 0.08 },
        { op: 'sub', pos: [-0.34 * rS, 0.06 * rS, 0.80 * rS], r: 0.27 * rS, k: 0.08 },
        { op: 'sub', pos: [0, -0.14 * rS, 0.84 * rS], rx: 0.13 * rS, ry: 0.18 * rS, rz: 0.22 * rS, k: 0.06 }
    ], { resolution: 22, blend: 0.12, noiseAmp: 0.008 * S, creaseAO: 0.35, seed: 42 });
    const skullCranium = markNamedPart(makeMesh('skull_cranium', skullGeo, matBone));
    barrelPitchPivot.add(skullCranium);

    // Glowing Eye Orbs seated inside subtracted eye sockets
    const eyeGeo = makeLatheProfile([[0, -0.11 * S], [0.11 * S, 0], [0, 0.11 * S]], 12);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const eye = markNamedPart(makeMesh(`skull_eye_${side}`, eyeGeo, matGlow, false));
        eye.position.set(sgn * 0.33 * rS, 0.06 * rS, 0.64 * rS);
        barrelPitchPivot.add(eye);
    }
    eyeGeo.dispose();

    // Sculpted Upper Teeth & Armored Jaw Frame around Cannon Mouth
    const toothGeo = makeRoundedBox(0.11 * S, 0.15 * S, 0.12 * S, 0.024 * S, 1, 2.4);
    for (const [ti, tx] of [[1, -0.22 * S], [2, -0.075 * S], [3, 0.075 * S], [4, 0.22 * S]]) {
        const tooth = makeMesh(`skull_tooth_${ti}`, toothGeo, matBone);
        tooth.position.set(tx, -0.28 * rS, 0.72 * rS);
        barrelPitchPivot.add(tooth);
    }
    toothGeo.dispose();

    const jawGuard = markNamedPart(makeMesh(
        'skull_jaw_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.22 * S, 0.64 * S, 0.045 * S, 2, 2.45)),
        matIron
    ));
    jawGuard.position.set(0, -0.56 * rS, 0.26 * rS);
    barrelPitchPivot.add(jawGuard);

    // Gothic Iron Brow Crown, Cheek Armor Plates & Occipital Spine Ridge
    const browCrown = markNamedPart(makeMesh(
        'skull_brow_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.20 * S, 0.56 * S, 0.04 * S, 2, 2.45, 0.90)),
        matIron
    ));
    browCrown.position.set(0, 0.56 * rS, 0.30 * rS);
    browCrown.rotation.x = 0.22;
    barrelPitchPivot.add(browCrown);

    const browGem = makeMesh('skull_brow_gem', makeFaceted(makeRoundedBox(0.16 * S, 0.18 * S, 0.12 * S, 0.03 * S, 1, 2.4)), matBrass);
    browGem.position.set(0, 0.56 * rS, 0.56 * rS);
    browGem.rotation.x = 0.22;
    barrelPitchPivot.add(browGem);

    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.54 * S, 0.03 * S, 2, 2.45));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cp = makeMesh(`skull_cheek_plate_${side}`, cheekPlateGeo, matIron);
        cp.position.set(sgn * (rS * 0.92), -0.06 * rS, 0.02 * S);
        barrelPitchPivot.add(cp);
    }
    cheekPlateGeo.dispose();

    const backCrest = makeMesh(
        'skull_occipital_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.72 * S, 0.36 * S, 0.04 * S, 2, 2.45)),
        matIron
    );
    backCrest.position.set(0, 0.22 * rS, -0.84 * rS);
    backCrest.rotation.x = -0.18;
    barrelPitchPivot.add(backCrest);

    if (L.hasSideBraziersAndBanner) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const hornGeo = makeTaperedTube([
                [sgn * 0.42 * rS, 0.54 * rS, 0.08 * rS],
                [sgn * 0.82 * rS, 0.86 * rS, -0.04 * rS],
                [sgn * 0.96 * rS, 1.24 * rS, 0.18 * rS]
            ], [0.12 * S, 0.085 * S, 0.022 * S], 10, 8);
            const horn = markNamedPart(makeMesh(`skull_horn_${side}`, hornGeo, matBrass));
            barrelPitchPivot.add(horn);
        }
    }

    // ---- 5. Recoiling Gothic Cannon Barrel (recoil_pivot) ----
    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, L.barrelLocalY, L.barrelLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    const barrelGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rBarrelBase, -0.14 * S],
        [L.rBarrelBase * 0.94, L.barrelLen * 0.65],
        [L.rBarrelBase * 0.86, L.barrelLen * 0.78],
        [L.rBarrelMuzzle, L.barrelLen * 0.86],
        [L.rBarrelMuzzle, L.barrelLen],
        [L.rBarrelMuzzle * 0.56, L.barrelLen],
        [L.rBarrelMuzzle * 0.48, L.barrelLen - 0.14 * S],
        [0, L.barrelLen - 0.14 * S]
    ], 16);
    const cannonBarrel = markNamedPart(makeMesh('cannon_barrel_main', barrelGeo, matIron));
    cannonBarrel.rotation.x = Math.PI * 0.5;
    recoilPivot.add(cannonBarrel);

    const muzzleCollarGeo = makeLatheProfile([
        [0, 0], [L.rBarrelMuzzle * 1.08, 0], [L.rBarrelMuzzle * 1.12, 0.08 * S],
        [L.rBarrelMuzzle * 1.08, 0.16 * S], [0, 0.16 * S]
    ], 16);
    const muzzleCollar = makeMesh('cannon_muzzle_collar', muzzleCollarGeo, matBrass);
    muzzleCollar.rotation.x = Math.PI * 0.5;
    muzzleCollar.position.set(0, 0, L.barrelLen * 0.68);
    recoilPivot.add(muzzleCollar);

    const coreRingGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.02, 0], [L.rBarrelBase * 1.04, 0.07 * S], [0, 0.07 * S]
    ], 14);
    const coreRing = makeMesh('cannon_glow_ring', coreRingGeo, matGlow, false);
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.position.set(0, 0, L.barrelLen * 0.50);
    recoilPivot.add(coreRing);

    const finGeo = makeRoundedBox(0.06 * S, 0.16 * S, 0.24 * S, 0.014 * S, 1, 2.5);
    for (let fi = 0; fi < 4; fi++) {
        const ang = Math.PI * 0.25 + fi * Math.PI * 0.5;
        const fin = makeMesh(`cannon_muzzle_fin_${fi + 1}`, finGeo, matBrass);
        fin.position.set(Math.cos(ang) * (L.rBarrelMuzzle * 0.94), Math.sin(ang) * (L.rBarrelMuzzle * 0.94), L.barrelLen * 0.88);
        fin.rotation.z = ang - Math.PI * 0.5;
        recoilPivot.add(fin);
    }
    finGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.shaftD * 0.5 + 0.24 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYawPivot, [0, L.pitchLocalY + L.rSkull * 1.12, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthBase, plinthTier], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, galleryDeck], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turntablePlate, skullCranium, cannonBarrel], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}