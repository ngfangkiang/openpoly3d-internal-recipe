// Asset: outer_lane_defense_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Outer-lane MOBA/TD bastion turret with tapered masonry shaft, armored slew turret, recoil cannon & arcane core.

export const meta = {
    id: 'outer_lane_defense_tower',
    name: 'Outer Lane Defense Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotating_head', 'recoil_barrel', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'defense', 'turret', 'lane', 'moba', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_bastion', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        hasArmoredMantletAndRelay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Outer Bastion',
            values: { colorway: 'vanguard_blue', accentColor: '', towerHeight: 4.8, hasArmoredMantletAndRelay: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Turret',
            values: { colorway: 'vanguard_blue', accentColor: '', towerHeight: 4.0, hasArmoredMantletAndRelay: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Citadel Tower',
            values: { colorway: 'obsidian_gold', accentColor: '', towerHeight: 5.8, hasArmoredMantletAndRelay: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Crimson Night Watch',
            values: { colorway: 'crimson_bastion', accentColor: '#FF3B6B', towerHeight: 5.1, hasArmoredMantletAndRelay: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Arcane Spire',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', towerHeight: 4.5, hasArmoredMantletAndRelay: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lane_crystal_nexus', 'arcane_slow_obelisk', 'siege_minion_cannon', 'fortified_lane_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_bastion', 'obsidian_gold'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const hasArmoredMantletAndRelay = options.hasArmoredMantletAndRelay !== undefined ? Boolean(options.hasArmoredMantletAndRelay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasArmoredMantletAndRelay, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_blue: {
            stone: '#7C8592',
            armor: '#2F6FD6',
            trim: '#464F5C',
            steel: '#B2C0CE',
            brass: '#D4A24C',
            banner: '#2558B0',
            glow: '#00E5FF'
        },
        crimson_bastion: {
            stone: '#737680',
            armor: '#B83444',
            trim: '#424752',
            steel: '#AEB8C4',
            brass: '#D8A852',
            banner: '#9A2636',
            glow: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#5E6470',
            armor: '#363C48',
            trim: '#2A2F38',
            steel: '#B8C4D0',
            brass: '#E2B24E',
            banner: '#4A3668',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseTotalH = towerHeight * S;
    const plinthH = 0.34 * S;
    const collarH = 0.22 * S;
    const crownH = 0.42 * S;
    const slewH = 0.24 * S;
    const shaftH = Math.max(1.85 * S, baseTotalH - plinthH - collarH - crownH - slewH - 1.05 * S);
    const shaftBotY = plinthH + collarH - 0.03 * S;
    const crownBotY = shaftBotY + shaftH - 0.05 * S;
    const yawPivotY = crownBotY + crownH + slewH * 0.52;

    const L = strictLayout({
        S,
        rPlinth: 1.78 * S,
        plinthH,
        rCollar: 1.46 * S,
        collarH,
        shaftW: 1.88 * S,
        shaftD: 1.88 * S,
        shaftH,
        shaftTaper: 0.84,
        shaftBotY,
        crownBotY,
        rCrown: 1.24 * S,
        crownH,
        rSlew: 0.86 * S,
        slewH,
        yawPivotY,
        turretDeckW: 1.44 * S,
        turretDeckH: 0.34 * S,
        turretDeckD: 1.62 * S,
        trunnionLocalY: 0.56 * S,
        trunnionLocalZ: 0.14 * S,
        cradleHalfW: 0.46 * S,
        recoilLocalZ: 0.48 * S,
        recoilStroke: 0.24 * S,
        barrelLen: 1.48 * S,
        rBarrel: 0.19 * S,
        rMuzzle: 0.24 * S,
        muzzleTipLocalZ: 1.56 * S,
        coreLocalY: 0.72 * S,
        coreLocalZ: -0.58 * S,
        coreH: 0.56 * S,
        rCore: 0.20 * S,
        rLens: 0.13 * S,
        hasArmoredMantletAndRelay
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.58,
        metalness: 0.14,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.55,
        hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matOptic = makeMat('mat_tower_optic', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.25,
        hdrClearcoat: 0.92,
        hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.7, pulseAmpRange: [0.82, 1.18] });

    const emblemMat = makeCanvasDecal('mat_tower_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.armor
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.round(w * 0.024);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.74);
        ctx2d.lineTo(w * 0.50, h * 0.88);
        ctx2d.lineTo(w * 0.76, h * 0.74);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('I', w * 0.50, h * 0.45, w * 0.55);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.35);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // ---- 1. Base Plinth, Stepped Collar & Tapered Bastion Shaft ----
    const octSeg = 8;
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.68],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], octSeg));
    const plinthMesh = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar, 0],
        [L.rCollar * 0.96, L.collarH * 0.72],
        [L.rCollar * 0.90, L.collarH],
        [0, L.collarH]
    ], octSeg));
    const collarMesh = markNamedPart(makeMesh('tower_plinth_collar', collarGeo, matTrim));
    collarMesh.position.y = L.plinthH - 0.015 * S;
    collarMesh.rotation.y = Math.PI / 8;
    animGroup.add(collarMesh);

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.35, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('tower_main_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    // Corner armored buttresses & vertical chamfer ribs
    const buttressH = L.shaftH * 0.54;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, buttressH, 0.52 * S, 0.06 * S, 2, 2.4, 0.76));
    const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.5));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.shaftH * 0.96, 0.22 * S, 0.04 * S, 1, 2.5));
    const cornerOffsets = [
        ['fl', 1, 1],
        ['fr', -1, 1],
        ['bl', 1, -1],
        ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of cornerOffsets) {
        const ang = Math.atan2(sx, sz);
        const bx = sx * (L.shaftW * 0.46);
        const bz = sz * (L.shaftD * 0.46);
        const buttress = makeMesh(`tower_buttress_${tag}`, buttressGeo, matTrim);
        buttress.position.set(bx, L.plinthH + buttressH * 0.46, bz);
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        const cap = makeMesh(`tower_buttress_cap_${tag}`, buttressCapGeo, matBrass);
        cap.position.set(bx * 0.96, L.plinthH + buttressH * 0.92, bz * 0.96);
        cap.rotation.y = ang;
        animGroup.add(cap);

        const rib = makeMesh(`tower_corner_rib_${tag}`, ribGeo, matArmor);
        rib.position.set(sx * (L.shaftW * 0.43), L.shaftBotY + L.shaftH * 0.5, sz * (L.shaftD * 0.43));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();
    ribGeo.dispose();

    // Recessed front access hatch + 512px outer-lane emblem decal (strictly proud of tapered wall)
    const hatchGeo = makeRecessedPanel(0.92 * S, 1.06 * S, 0.22 * S, 0.11 * S, 0.09 * S, 0.022 * S);
    const hatchMesh = markNamedPart(makeMesh('tower_front_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.015 * S, [0, -L.shaftH * 0.16, 0], animGroup);
    mountSurfaceDecal('tower_hatch_emblem', hatchMesh, emblemMat, [0.56 * S, 0.56 * S], {
        face: '+z',
        insideRecess: true,
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // Rear recessed cooling louver panel (back_34 detail)
    const rearVentGeo = makeRecessedPanel(0.86 * S, 0.72 * S, 0.20 * S, 0.09 * S, 0.08 * S, 0.02 * S, { upAxis: '-z' });
    const rearVentMesh = markNamedPart(makeMesh('tower_rear_vent', rearVentGeo, matTrim));
    mountOnBounds(rearVentMesh, shaftMesh, '-z', 0.015 * S, [0, 0.06 * S, 0], animGroup);

    // Four vertical shaft energy slits (localized emissive accents)
    const slitGeo = makeRoundedBox(0.10 * S, L.shaftH * 0.44, 0.08 * S, 0.02 * S, 1, 2.5);
    const slitFrameGeo = makeRoundedBox(0.18 * S, L.shaftH * 0.48, 0.10 * S, 0.025 * S, 1, 2.5);
    const slitY = L.shaftBotY + L.shaftH * 0.62;
    const taperAtSlit = 1 - (1 - L.shaftTaper) * ((slitY - L.shaftBotY) / L.shaftH);
    const halfSlitX = L.shaftW * 0.5 * taperAtSlit;
    const halfSlitZ = L.shaftD * 0.5 * taperAtSlit;
    for (const [tag, x, z, ry] of [
        ['f', 0, halfSlitZ + 0.015 * S, 0],
        ['b', 0, -(halfSlitZ + 0.015 * S), Math.PI],
        ['l', halfSlitX + 0.015 * S, 0, Math.PI * 0.5],
        ['r', -(halfSlitX + 0.015 * S), 0, -Math.PI * 0.5]
    ]) {
        const frame = makeMesh(`tower_slit_frame_${tag}`, slitFrameGeo, matBrass);
        frame.position.set(x, slitY, z);
        frame.rotation.y = ry;
        const slit = makeMesh(`tower_slit_glow_${tag}`, slitGeo, matGlow, false);
        slit.position.set(x + Math.sin(ry) * 0.022 * S, slitY, z + Math.cos(ry) * 0.022 * S);
        slit.rotation.y = ry;
        animGroup.add(frame, slit);
    }
    slitGeo.dispose();
    slitFrameGeo.dispose();

    // Upper parapet crown + crenellated armor shields + slew bearing ring
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCrown * 0.86, 0],
        [L.rCrown, L.crownH * 0.42],
        [L.rCrown, L.crownH * 0.88],
        [L.rCrown * 0.94, L.crownH],
        [0, L.crownH]
    ], octSeg));
    const crownMesh = markNamedPart(makeMesh('tower_parapet_crown', crownGeo, matArmor));
    crownMesh.position.y = L.crownBotY;
    crownMesh.rotation.y = Math.PI / 8;
    animGroup.add(crownMesh);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.24 * S, 0.16 * S, 0.03 * S, 2, 2.5));
    for (let mi = 0; mi < 4; mi++) {
        const mAng = mi * (Math.PI * 0.5) + Math.PI * 0.25;
        const merlon = makeMesh(`tower_parapet_shield_${mi + 1}`, merlonGeo, matBrass);
        merlon.position.set(Math.sin(mAng) * (L.rCrown * 0.86), L.crownBotY + L.crownH + 0.06 * S, Math.cos(mAng) * (L.rCrown * 0.86));
        merlon.rotation.y = mAng;
        animGroup.add(merlon);
    }
    merlonGeo.dispose();

    const slewSeg = lodSeg(20, 12);
    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSlew, 0],
        [L.rSlew, L.slewH * 0.55],
        [L.rSlew * 0.90, L.slewH],
        [0, L.slewH]
    ], slewSeg));
    const slewMesh = markNamedPart(makeMesh('tower_slew_ring', slewGeo, matSteel));
    slewMesh.position.y = L.crownBotY + L.crownH - 0.02 * S;
    animGroup.add(slewMesh);

    // Hero asymmetric lower attachments (strictly below yawPivotY - 0.5*S & clamped inside plinth)
    if (L.hasArmoredMantletAndRelay) {
        const relayX = L.shaftW * 0.5 + 0.24 * S;
        const relayY = L.plinthH + L.collarH + 0.42 * S;
        const relayBox = markNamedPart(makeMesh('tower_power_relay', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.72 * S, 0.56 * S, 0.05 * S, 2, 2.4)), matTrim));
        relayBox.position.set(relayX, relayY, -0.10 * S);
        animGroup.add(relayBox);

        const relayCap = makeMesh('tower_relay_indicator', makeRoundedBox(0.12 * S, 0.16 * S, 0.34 * S, 0.02 * S, 1, 2.5), matGlow, false);
        relayCap.position.set(relayX + 0.18 * S, relayY + 0.16 * S, -0.10 * S);
        animGroup.add(relayCap);

        makeStrutBetween('tower_relay_conduit_hi', [relayX - 0.04 * S, relayY + 0.34 * S, -0.10 * S], [L.shaftW * 0.44, relayY + 0.62 * S, -0.10 * S], 0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('tower_relay_conduit_lo', [relayX - 0.04 * S, relayY - 0.26 * S, -0.10 * S], [L.shaftW * 0.46, relayY - 0.30 * S, -0.10 * S], 0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        // Asymmetric lane pennant on viewer-right (-X) lower shaft
        const bannerPoleY = L.shaftBotY + L.shaftH * 0.72;
        const bannerAnchorX = -(L.shaftW * 0.45);
        makeStrutBetween('tower_banner_arm', [bannerAnchorX + 0.08 * S, bannerPoleY, 0.16 * S], [bannerAnchorX - 0.44 * S, bannerPoleY, 0.16 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        const bannerGeo = makeSubdividedSheet(0.38 * S, 0.96 * S, 0.028 * S, {
            segX: 4,
            segY: 8,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.62,
            curveZ: 0.06 * S,
            pleatAmp: 0.015 * S,
            pleatCount: 2,
            centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('tower_lane_pennant', bannerGeo, matBanner));
        bannerMesh.position.set(bannerAnchorX - 0.24 * S, bannerPoleY - 0.02 * S, 0.16 * S);
        bannerMesh.rotation.y = -Math.PI * 0.5;
        animGroup.add(bannerMesh);
    }

    // ---- 2. Rotary Turret Head (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckMesh = markNamedPart(makeMesh('turret_deck_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.turretDeckW, L.turretDeckH, L.turretDeckD, 0.08 * S, 2, 2.4)), matArmor));
    deckMesh.position.set(0, L.turretDeckH * 0.45, -0.06 * S);
    turretYaw.add(deckMesh);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.66 * S, 0.92 * S, 0.05 * S, 2, 2.45, 0.86));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.08 * S],
        [0.10 * S, 0.11 * S],
        [0, 0.11 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matTrim);
        cheek.position.set(sgn * (L.cradleHalfW + 0.11 * S), L.trunnionLocalY - 0.10 * S, L.trunnionLocalZ - 0.04 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cradleHalfW + 0.21 * S), L.trunnionLocalY, L.trunnionLocalZ);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear capacitor bustle + heat sink fins (back_34 & top_down silhouette)
    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.52 * S, 0.64 * S, 0.07 * S, 2, 2.4, 0.90)), matTrim));
    bustleMesh.position.set(0, 0.36 * S, -0.62 * S);
    turretYaw.add(bustleMesh);

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.34 * S, 0.24 * S, 0.02 * S, 1, 2.5));
    for (const [fi, fx] of [-0.32 * S, 0, 0.32 * S].entries()) {
        const fin = makeMesh(`turret_heat_fin_${fi + 1}`, finGeo, matSteel);
        fin.position.set(fx, 0.38 * S, -0.94 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Arcane / Energy Core Crystal (core_pivot under turret_yaw_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.coreLocalY, L.coreLocalZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.85 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.5],
        [L.rCore, -L.coreH * 0.08],
        [L.rCore * 0.92, L.coreH * 0.14],
        [0, L.coreH * 0.5]
    ], 6)));
    const coreCrystal = markNamedPart(makeMesh('turret_energy_crystal', coreGeo, matGlow, false));
    corePivot.add(coreCrystal);

    const coreRingGeo = makeLatheProfile([
        [L.rCore * 1.15, -0.04 * S],
        [L.rCore * 1.38, -0.04 * S],
        [L.rCore * 1.38, 0.04 * S],
        [L.rCore * 1.15, 0.04 * S],
        [L.rCore * 1.15, -0.04 * S]
    ], lodSeg(16, 10));
    const coreCradleRing = makeMesh('turret_core_cradle_ring', coreRingGeo, matBrass);
    coreCradleRing.position.set(0, L.coreLocalY - 0.12 * S, L.coreLocalZ);
    turretYaw.add(coreCradleRing);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`turret_core_prong_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.rCore * 1.24, L.coreLocalY - 0.28 * S, L.coreLocalZ], [sgn * L.rCore * 1.24, L.coreLocalY - 0.08 * S, L.coreLocalZ], 0.03 * S, matBrass, { parent: turretYaw, embed: 0.02 * S });
    }

    // Optional armored turret mantlet side shields
    if (L.hasArmoredMantletAndRelay) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.68 * S, 1.04 * S, 0.04 * S, 2, 2.4, 0.88));
        const shieldTrimGeo = makeRoundedBox(0.06 * S, 0.12 * S, 0.78 * S, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.cradleHalfW + 0.30 * S);
            const shield = markNamedPart(makeMesh(`turret_side_shield_${tag}`, shieldGeo, matArmor));
            shield.position.set(sx, L.trunnionLocalY - 0.06 * S, L.trunnionLocalZ + 0.06 * S);
            shield.rotation.z = -sgn * 0.12;
            turretYaw.add(shield);

            const trim = makeMesh(`turret_side_shield_trim_${tag}`, shieldTrimGeo, matBrass);
            trim.position.set(sx + sgn * 0.06 * S, L.trunnionLocalY - 0.06 * S, L.trunnionLocalZ + 0.06 * S);
            trim.rotation.z = -sgn * 0.12;
            turretYaw.add(trim);

            makeStrutBetween(`turret_shield_brace_${tag}`, [sgn * (L.cradleHalfW + 0.12 * S), L.trunnionLocalY - 0.14 * S, L.trunnionLocalZ], [sx, L.trunnionLocalY - 0.14 * S, L.trunnionLocalZ], 0.04 * S, matSteel, { parent: turretYaw, embed: 0.025 * S });
        }
        shieldGeo.dispose();
        shieldTrimGeo.dispose();
    }

    // ---- 3. Elevating Breech & Recoiling Main Cannon ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 12] }
    }));

    const breechMesh = markNamedPart(makeMesh('cannon_breech_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.56 * S, 0.94 * S, 0.07 * S, 2, 2.4)), matArmor));
    breechMesh.position.set(0, 0.02 * S, 0.04 * S);
    barrelPitch.add(breechMesh);

    const opticPod = markNamedPart(makeMesh('cannon_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.42 * S, 0.04 * S, 2, 2.45)), matTrim));
    opticPod.position.set(0, 0.38 * S, 0.12 * S);
    barrelPitch.add(opticPod);

    const lensGeo = makeLatheProfile([
        [0, 0],
        [L.rLens, 0],
        [L.rLens, 0.05 * S],
        [L.rLens * 0.82, 0.09 * S],
        [0, 0.09 * S]
    ], lodSeg(14, 10));
    const opticLens = makeMesh('cannon_optic_lens', lensGeo, matOptic);
    opticLens.position.set(0, 0.38 * S, 0.31 * S);
    opticLens.rotation.x = Math.PI * 0.5;
    barrelPitch.add(opticLens);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.recoilLocalZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        slideAxis: [0, 0, 1],
        defaultOpenRatio: 0
    }));

    const barrelSeg = lodSeg(16, 10);
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.12 * S],
        [L.rBarrel * 1.24, -0.12 * S],
        [L.rBarrel * 1.24, 0.36 * S],
        [L.rBarrel, 0.44 * S],
        [L.rBarrel * 0.92, L.barrelLen * 0.80],
        [L.rMuzzle, L.barrelLen * 0.84],
        [L.rMuzzle, L.barrelLen],
        [L.rBarrel * 0.64, L.barrelLen],
        [L.rBarrel * 0.64, L.barrelLen - 0.10 * S],
        [0, L.barrelLen - 0.10 * S]
    ], barrelSeg));
    const barrelMesh = markNamedPart(makeMesh('cannon_main_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);

    const jacketMesh = makeMesh('cannon_cooling_jacket', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.42 * S, 0.58 * S, 0.06 * S, 2, 2.4)), matTrim);
    jacketMesh.position.set(0, 0, 0.30 * S);
    recoilPivot.add(jacketMesh);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.12 * S, L.barrelLen * 0.72, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`cannon_focus_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matBrass);
        rail.position.set(sgn * (L.rBarrel + 0.05 * S), 0, L.barrelLen * 0.46);
        recoilPivot.add(rail);
    }
    railGeo.dispose();

    const muzzleCoilGeo = makeLatheProfile([
        [L.rBarrel * 0.94, 0],
        [L.rMuzzle * 1.06, 0],
        [L.rMuzzle * 1.06, 0.10 * S],
        [L.rBarrel * 0.94, 0.10 * S],
        [L.rBarrel * 0.94, 0]
    ], barrelSeg);
    const muzzleCoil = makeMesh('cannon_muzzle_coil', muzzleCoilGeo, matGlow, false);
    muzzleCoil.position.set(0, 0, L.barrelLen * 0.86);
    muzzleCoil.rotation.x = Math.PI * 0.5;
    recoilPivot.add(muzzleCoil);

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [0, L.coreLocalY + L.coreH * 0.56, L.coreLocalZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleTipLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [L.shaftW * 0.5 + 0.08 * S, L.plinthH + 0.55 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, collarMesh, shaftMesh, crownMesh, slewMesh], {
        name: 'col_tower_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([deckMesh, bustleMesh, breechMesh, barrelMesh], {
        name: 'col_tower_turret',
        type: 'box',
        parentNode: turretYaw,
        layer: 'mechanism'
    });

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