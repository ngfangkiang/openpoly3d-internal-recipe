// Asset: bell_tower_dome | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered medieval ashlar bell tower on stepped plinth -> open 4-pier belfry with articulated swinging bronze bell -> sculpted ribbed dome with lantern cupola & asymmetric side stair turret.
// Knobs: colorway, accentColor, towerHeightRatio, domeStyle, hasSideTurretAndLantern, nightMode, scale.

export const meta = {
    id: 'bell_tower_dome',
    name: 'Domed Bell Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'bell_swing', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'bell_tower', 'dome', 'belfry', 'medieval', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'verdigris_limestone', options: ['verdigris_limestone', 'gilded_marble', 'slate_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        domeStyle: { type: 'select', group: 'structure', default: 'ribbed_cupola', options: ['ribbed_cupola', 'onion_spire', 'classic_hemisphere'] },
        hasSideTurretAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Verdigris Domed Belfry',
            values: { colorway: 'verdigris_limestone', accentColor: '', towerHeightRatio: 1.0, domeStyle: 'ribbed_cupola', hasSideTurretAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Parish Belfry',
            values: { colorway: 'slate_sandstone', accentColor: '', towerHeightRatio: 0.85, domeStyle: 'classic_hemisphere', hasSideTurretAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cathedral Campanile',
            values: { colorway: 'gilded_marble', accentColor: '', towerHeightRatio: 1.18, domeStyle: 'ribbed_cupola', hasSideTurretAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Lantern Tower',
            values: { colorway: 'verdigris_limestone', accentColor: '#FF9E2C', towerHeightRatio: 1.05, domeStyle: 'ribbed_cupola', hasSideTurretAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Onion Spire Tower',
            values: { colorway: 'gilded_marble', accentColor: '#00E5FF', towerHeightRatio: 1.1, domeStyle: 'onion_spire', hasSideTurretAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_stone_chapel', 'town_square_fountain', 'castle_watchtower_gate', 'wrought_iron_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['verdigris_limestone', 'gilded_marble', 'slate_sandstone'], 'verdigris_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.18, 1.0);
    const domeStyle = pick(options.domeStyle, ['ribbed_cupola', 'onion_spire', 'classic_hemisphere'], 'ribbed_cupola');
    const hasSideTurretAndLantern = options.hasSideTurretAndLantern !== undefined ? Boolean(options.hasSideTurretAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, domeStyle, hasSideTurretAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        verdigris_limestone: {
            stone: '#E5DCCB', stoneDark: '#7C838C', timber: '#6E4726',
            dome: '#3E8A7A', brass: '#D4A24C', iron: '#383F48', banner: '#B83948', glow: '#FF9E2C'
        },
        gilded_marble: {
            stone: '#EFEAE0', stoneDark: '#8E8880', timber: '#5C3A22',
            dome: '#2F6296', brass: '#E2B44F', iron: '#3A3E46', banner: '#2E5B9A', glow: '#FFB84D'
        },
        slate_sandstone: {
            stone: '#D8BD96', stoneDark: '#6E665E', timber: '#5E3D23',
            dome: '#485A6E', brass: '#C49546', iron: '#323840', banner: '#3B7A57', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.verdigris_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLanternCupola = domeStyle !== 'classic_hemisphere';
    const domeBaseH = domeStyle === 'onion_spire' ? 2.28 : (domeStyle === 'classic_hemisphere' ? 1.52 : 1.92);

    const L = strictLayout({
        S,
        stepW: 5.10 * S, stepH: 0.20 * S,
        plinthW: 4.50 * S, plinthH: 0.40 * S,
        dadoW: 3.60 * S, dadoH: 0.92 * S,
        shaftW: 3.30 * S, shaftH: 4.30 * S * towerHeightRatio, shaftTaper: 0.92,
        deckW: 3.66 * S, deckH: 0.30 * S,
        belfryW: 2.86 * S, belfryH: 2.15 * S, pillarW: 0.44 * S,
        upperCorniceW: 3.48 * S, upperCorniceH: 0.28 * S,
        rDrum: 1.32 * S, drumH: 0.64 * S,
        rDome: 1.46 * S, domeH: domeBaseH * S,
        rLantern: 0.44 * S, lanternH: 0.74 * S,
        finialH: 0.92 * S,
        rBell: 0.56 * S, bellH: 0.92 * S,
        rTurret: 0.62 * S, turretH: 3.45 * S * towerHeightRatio,
        rMedallion: 0.58 * S
    });

    const matStone = makeMat('mat_btd_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_btd_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_btd_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matDome = makeMat('mat_btd_dome', 'primary_surface', {
        color: pal.dome, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.72, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_btd_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_btd_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBanner = makeMat('mat_btd_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_btd_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.verdigris_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_btd_stone) matByName.mat_btd_stone.color.set(p.stone);
        if (matByName.mat_btd_stone_dark) matByName.mat_btd_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_btd_timber) matByName.mat_btd_timber.color.set(p.timber);
        if (matByName.mat_btd_dome) matByName.mat_btd_dome.color.set(p.dome);
        if (matByName.mat_btd_brass) matByName.mat_btd_brass.color.set(p.brass);
        if (matByName.mat_btd_banner) matByName.mat_btd_banner.color.set(p.banner);
        if (matByName.mat_btd_glow) {
            matByName.mat_btd_glow.color.set(g);
            setDayEmissive(matByName.mat_btd_glow, g, 0.24);
            setNightEmissive(matByName.mat_btd_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth & Foundation Dado
    const baseStep = makeMesh('tower_base_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.06 * S, 2, 2.45), matStoneDark);
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const wallBaseY = L.stepH + L.plinthH - 0.04 * S;
    const dado = makeMesh('tower_stone_dado', makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.07 * S, 2, 2.5, 0.96), matStoneDark);
    dado.position.set(0, wallBaseY + L.dadoH * 0.5, 0);
    animGroup.add(dado);

    // 2. Main Tapered Ashlar Shaft & Corner Quoins
    const shaft = markNamedPart(makeMesh('tower_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.10 * S, 2, 2.5, L.shaftTaper)), matStone));
    shaft.position.set(0, wallBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const shaftTopY = wallBaseY + L.shaftH;
    const shaftHalfAtY = (y) => (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * clamp((y - wallBaseY) / L.shaftH, 0, 1, 0));

    const quoinGeo = makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.04 * S, 1, 2.5);
    for (let qi = 0; qi < 5; qi++) {
        const qy = wallBaseY + L.dadoH + 0.24 * S + qi * ((L.shaftH - L.dadoH - 0.55 * S) / 4);
        const qHalf = shaftHalfAtY(qy) - 0.08 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${qi + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                q.position.set(sx * qHalf, qy, sz * qHalf);
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    const midBandY = wallBaseY + L.shaftH * 0.54;
    const midBandW = shaftHalfAtY(midBandY) * 2 + 0.22 * S;
    const midBand = makeMesh('tower_mid_stringcourse', makeRoundedBox(midBandW, 0.20 * S, midBandW, 0.04 * S, 2, 2.5), matStoneDark);
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);

    // 3. Recessed Front Portal Vestibule, Double Oak Doors & Stepped Threshold
    const portalH = 1.88 * S;
    const portalW = 1.38 * S;
    const portalD = 0.42 * S;
    const portalZ = shaftHalfAtY(wallBaseY + 0.1 * S) + portalD * 0.5 - 0.06 * S;
    const portalFrame = markNamedPart(makeMesh('tower_front_portal', makeRecessedPanel(portalW, portalH, portalD, 0.16 * S, 0.24 * S, 0.03 * S), matStoneDark));
    portalFrame.position.set(0, wallBaseY + portalH * 0.5, portalZ);
    animGroup.add(portalFrame);

    const doorPanelGeo = makeRoundedBox(0.46 * S, 1.48 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const doorRingGeo = new THREE.TorusGeometry(0.06 * S, 0.016 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const leaf = makeMesh(`tower_door_leaf_${sx > 0 ? 'l' : 'r'}`, doorPanelGeo, matTimber);
        leaf.position.set(sx * 0.25 * S, wallBaseY + 0.80 * S, portalZ + 0.02 * S);
        const ring = makeMesh(`tower_door_ring_${sx > 0 ? 'l' : 'r'}`, doorRingGeo, matBrass);
        ring.position.set(sx * 0.10 * S, wallBaseY + 0.84 * S, portalZ + 0.075 * S);
        animGroup.add(leaf, ring);
    }
    doorPanelGeo.dispose();
    doorRingGeo.dispose();

    const lintelCap = makeMesh('tower_portal_lintel', bakeConvexEdgeHighlight(makeRoundedBox(portalW + 0.28 * S, 0.24 * S, portalD + 0.12 * S, 0.04 * S, 2, 2.5)), matStoneDark);
    lintelCap.position.set(0, wallBaseY + portalH + 0.10 * S, portalZ + 0.03 * S);
    animGroup.add(lintelCap);

    const entryStep = makeMesh('tower_entry_step', makeRoundedBox(portalW + 0.44 * S, 0.20 * S, 0.56 * S, 0.04 * S, 1, 2.5), matStoneDark);
    entryStep.position.set(0, L.stepH + 0.10 * S, L.plinthW * 0.5 - 0.16 * S);
    animGroup.add(entryStep);

    const heraldryMat = makeCanvasDecal('mat_btd_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('tower_portal_crest', lintelCap, heraldryMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.34 * S], surfaceOffset: 0.010 * S, parent: animGroup
    });

    // 4. Clock Medallions (Front +Z & Back -Z) & Recessed Lancet Windows (Left/Right)
    const clockY = wallBaseY + L.shaftH * 0.78;
    const clockZ = shaftHalfAtY(clockY) + 0.05 * S;
    const medPairs = [
        [0, -0.06 * S], [L.rMedallion, -0.06 * S], [L.rMedallion, 0.04 * S],
        [L.rMedallion * 0.90, 0.08 * S], [L.rMedallion * 0.86, 0.08 * S], [0, 0.08 * S]
    ];
    const medGeo = makeLatheProfile(medPairs, lodSeg(18, 12));
    medGeo.rotateX(Math.PI * 0.5);

    const clockDecalMat = makeCanvasDecal('mat_btd_clock_face', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#F7F1E3';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#383F48';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let hi = 0; hi < 12; hi++) {
            const ang = (hi / 12) * Math.PI * 2;
            const isMajor = hi % 3 === 0;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.fillStyle = isMajor ? '#242930' : '#4E5660';
            ctx2d.fillRect(isMajor ? -8 : -5, -r * 0.80, isMajor ? 16 : 10, isMajor ? 44 : 28);
            ctx2d.restore();
        }
        ctx2d.strokeStyle = '#1E232A';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.34, cy - r * 0.38);
        ctx2d.stroke();
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.48, cy - r * 0.24);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.12,
        dayEmissive: '#FFF4DA', dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    for (const [tag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const med = markNamedPart(makeMesh(`tower_clock_medallion_${tag}`, medGeo, matBrass));
        med.position.set(0, clockY, sz * clockZ);
        if (sz < 0) med.rotation.y = Math.PI;
        animGroup.add(med);
        mountSurfaceDecal(`tower_clock_dial_${tag}`, med, clockDecalMat, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
            face: faceName, shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }
    medGeo.dispose();

    const lancetFrameGeo = makeRecessedPanel(0.62 * S, 1.18 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const lancetGlassGeo = makeRoundedBox(0.42 * S, 0.96 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const lancetY = wallBaseY + L.shaftH * 0.74;
    const lancetOff = shaftHalfAtY(lancetY) + 0.03 * S;
    for (const [side, sx, ry] of [['l', 1, Math.PI * 0.5], ['r', -1, -Math.PI * 0.5]]) {
        const lf = makeMesh(`tower_lancet_frame_${side}`, lancetFrameGeo, matStoneDark);
        lf.position.set(sx * lancetOff, lancetY, 0);
        lf.rotation.y = ry;
        const lg = makeMesh(`tower_lancet_glass_${side}`, lancetGlassGeo, matGlow, false);
        lg.position.set(sx * (lancetOff + 0.015 * S), lancetY, 0);
        lg.rotation.y = ry;
        animGroup.add(lf, lg);
    }
    lancetFrameGeo.dispose();
    lancetGlassGeo.dispose();

    // 5. Belfry Deck, Open 4-Pier Belfry Chamber & Parapets
    const belfryDeck = markNamedPart(makeMesh('belfry_cornice_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckW, 0.06 * S, 2, 2.5)), matStoneDark));
    belfryDeck.position.set(0, shaftTopY + L.deckH * 0.5 - 0.04 * S, 0);
    animGroup.add(belfryDeck);

    const belfryFloorY = shaftTopY + L.deckH - 0.06 * S;
    const belfryTopY = belfryFloorY + L.belfryH;
    const pierOff = L.belfryW * 0.5 - L.pillarW * 0.5;

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.belfryH + 0.06 * S, L.pillarW, 0.05 * S, 2, 2.5));
    const capGeo = makeRoundedBox(L.pillarW + 0.12 * S, 0.16 * S, L.pillarW + 0.12 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`belfry_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matStone);
            pier.position.set(sx * pierOff, belfryFloorY + L.belfryH * 0.5, sz * pierOff);
            const cap = makeMesh(`belfry_pier_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matStoneDark);
            cap.position.set(sx * pierOff, belfryTopY - 0.10 * S, sz * pierOff);
            animGroup.add(pier, cap);
        }
    }
    pierGeo.dispose();
    capGeo.dispose();

    const spanLen = L.belfryW - L.pillarW * 2 + 0.08 * S;
    const parapetGeo = makeRoundedBox(spanLen, 0.52 * S, 0.26 * S, 0.04 * S, 1, 2.5);
    const archHeaderGeo = makeRoundedBox(spanLen, 0.28 * S, 0.34 * S, 0.04 * S, 1, 2.5);
    const balusterGeo = makeRoundedBox(0.12 * S, 0.44 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const [side, rx, rz, ry] of [
        ['f', 0, pierOff, 0], ['b', 0, -pierOff, Math.PI],
        ['l', pierOff, 0, Math.PI * 0.5], ['r', -pierOff, 0, -Math.PI * 0.5]
    ]) {
        const para = makeMesh(`belfry_parapet_${side}`, parapetGeo, matStoneDark);
        para.position.set(rx, belfryFloorY + 0.26 * S, rz);
        para.rotation.y = ry;
        const hdr = makeMesh(`belfry_arch_header_${side}`, archHeaderGeo, matStone);
        hdr.position.set(rx, belfryTopY - 0.18 * S, rz);
        hdr.rotation.y = ry;
        animGroup.add(para, hdr);
        for (const bi of [-1, 0, 1]) {
            const bal = makeMesh(`belfry_baluster_${side}_${bi + 2}`, balusterGeo, matBrass);
            const off = bi * 0.42 * S;
            bal.position.set(rx + Math.cos(ry) * off, belfryFloorY + 0.32 * S, rz - Math.sin(ry) * off);
            bal.rotation.y = ry;
            animGroup.add(bal);
        }
    }
    parapetGeo.dispose();
    archHeaderGeo.dispose();
    balusterGeo.dispose();

    // 6. Articulated Swinging Bronze Bell inside Open Belfry (Zeroed Rest Pose)
    const bellBeamY = belfryTopY - 0.42 * S;
    const bellBeam = makeMesh('belfry_cross_beam', makeRoundedBox(L.belfryW - 0.12 * S, 0.20 * S, 0.24 * S, 0.03 * S, 1, 2.5), matTimber);
    bellBeam.position.set(0, bellBeamY, 0);
    animGroup.add(bellBeam);

    const bellPivot = mountPivotAtLocal('bell_pivot', animGroup, [0, bellBeamY - 0.06 * S, 0], {
        role: 'bell_swing',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z', 'x'],
        limitsDeg: { z: [-38, 38], x: [-12, 12] },
        idleMotion: { swayAmpDeg: 10, swayHz: 0.45 }
    });

    const bellYoke = markNamedPart(makeMesh('belfry_bell_yoke', makeRoundedBox(0.76 * S, 0.22 * S, 0.30 * S, 0.04 * S, 1, 2.5), matTimber));
    bellYoke.position.set(0, 0.04 * S, 0);
    bellPivot.add(bellYoke);

    const bellPairs = [
        [0, -L.bellH],
        [L.rBell * 0.88, -L.bellH],
        [L.rBell * 1.00, -L.bellH * 0.92],
        [L.rBell * 0.72, -L.bellH * 0.68],
        [L.rBell * 0.54, -L.bellH * 0.34],
        [L.rBell * 0.46, -L.bellH * 0.14],
        [L.rBell * 0.24, -0.02 * S],
        [0, 0.02 * S]
    ];
    const bellMesh = markNamedPart(makeMesh('belfry_bronze_bell', makeLatheProfile(bellPairs, lodSeg(18, 12)), matBrass));
    bellPivot.add(bellMesh);

    makeStrutBetween('belfry_clapper_rod', [0, -0.18 * S, 0], [0, -L.bellH - 0.08 * S, 0], 0.032 * S, matIron, { parent: bellPivot, embed: 0.02 * S });
    const clapperBall = makeMesh('belfry_clapper_ball', new THREE.SphereGeometry(0.11 * S, 10, 8), matIron);
    clapperBall.position.set(0, -L.bellH - 0.10 * S, 0);
    bellPivot.add(clapperBall);

    const belfryLantern = makeMesh('belfry_interior_lantern', new THREE.SphereGeometry(0.22 * S, 10, 8), matGlow, false);
    belfryLantern.position.set(0, belfryTopY - 0.12 * S, 0);
    animGroup.add(belfryLantern);

    // 7. Upper Cornice, Corner Finials, Octagonal Drum & Sculpted Dome
    const upperCornice = markNamedPart(makeMesh('belfry_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.upperCorniceW, L.upperCorniceH, L.upperCorniceW, 0.06 * S, 2, 2.5)), matStoneDark));
    upperCornice.position.set(0, belfryTopY + L.upperCorniceH * 0.5 - 0.04 * S, 0);
    animGroup.add(upperCornice);

    const drumBaseY = belfryTopY + L.upperCorniceH - 0.06 * S;
    const cornerFinGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.14 * S], [0.10 * S, 0.36 * S],
        [0.14 * S, 0.48 * S], [0.06 * S, 0.64 * S], [0, 0.72 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cf = makeMesh(`belfry_corner_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerFinGeo, matBrass);
            cf.position.set(sx * (L.upperCorniceW * 0.43), drumBaseY - 0.02 * S, sz * (L.upperCorniceW * 0.43));
            animGroup.add(cf);
        }
    }
    cornerFinGeo.dispose();

    const drumPairs = [
        [0, 0], [L.rDrum * 1.06, 0], [L.rDrum * 1.06, 0.12 * S],
        [L.rDrum, 0.14 * S], [L.rDrum * 0.98, L.drumH - 0.12 * S],
        [L.rDrum * 1.08, L.drumH - 0.08 * S], [L.rDrum * 1.08, L.drumH], [0, L.drumH]
    ];
    const drumMesh = markNamedPart(makeMesh('dome_drum_base', makeLatheProfile(drumPairs, lodSeg(16, 12)), matStone));
    drumMesh.position.set(0, drumBaseY, 0);
    animGroup.add(drumMesh);

    const domeBaseY = drumBaseY + L.drumH - 0.04 * S;
    const evalDomeRadius = (t) => {
        if (domeStyle === 'onion_spire') {
            if (t < 0.35) return L.rDome * (0.90 + 0.24 * Math.sin((t / 0.35) * Math.PI * 0.5));
            const u = (t - 0.35) / 0.65;
            return L.rDome * Math.max(0.12, 1.14 * Math.pow(1 - u, 1.45) + 0.10 * Math.sin(u * Math.PI));
        }
        if (domeStyle === 'classic_hemisphere') {
            return L.rDome * Math.max(0.14, Math.sqrt(Math.max(0, 1 - t * t * 0.94)));
        }
        return L.rDome * Math.max(0.18, Math.pow(Math.cos(t * Math.PI * 0.47), 0.78) * (1 + 0.06 * Math.sin(t * Math.PI)));
    };

    const domePairs = [[0, 0]];
    const domeSamples = 12;
    for (let di = 0; di <= domeSamples; di++) {
        const t = di / domeSamples;
        domePairs.push([evalDomeRadius(t), t * L.domeH]);
    }
    domePairs.push([0, L.domeH + 0.02 * S]);
    const domeMesh = markNamedPart(makeMesh('tower_main_dome', makeLatheProfile(domePairs, lodSeg(20, 14)), matDome));
    domeMesh.position.set(0, domeBaseY, 0);
    animGroup.add(domeMesh);

    // 8 Raised Brass Dome Ribs hugging the outer dome curve
    const ribCount = 8;
    for (let ri = 0; ri < ribCount; ri++) {
        const ang = (ri / ribCount) * Math.PI * 2;
        const pts = [];
        for (let si = 0; si <= 8; si++) {
            const t = 0.02 + (si / 8) * 0.94;
            const rr = evalDomeRadius(t) + 0.028 * S;
            pts.push([Math.cos(ang) * rr, domeBaseY + t * L.domeH, Math.sin(ang) * rr]);
        }
        const ribGeo = makeTaperedTube(pts, [0.055 * S, 0.050 * S, 0.036 * S], 10, 6);
        animGroup.add(makeMesh(`dome_brass_rib_${ri + 1}`, ribGeo, matBrass));
        ribGeo.dispose();
    }

    // 8. Lantern Cupola & Finial Spire
    let spireBaseY = domeBaseY + L.domeH - 0.04 * S;
    if (hasLanternCupola) {
        const lBase = makeMesh('cupola_base_ring', makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.12, 0.14 * S], [0, 0.14 * S]
        ], lodSeg(14, 10)), matStoneDark);
        lBase.position.set(0, spireBaseY, 0);
        animGroup.add(lBase);

        const lCore = markNamedPart(makeMesh('cupola_lantern_core', makeLatheProfile([
            [0, 0.10 * S], [L.rLantern * 0.68, 0.10 * S], [L.rLantern * 0.68, L.lanternH - 0.06 * S], [0, L.lanternH - 0.06 * S]
        ], lodSeg(12, 8)), matGlow, false));
        lCore.position.set(0, spireBaseY, 0);
        animGroup.add(lCore);

        const lColGeo = makeRoundedBox(0.08 * S, L.lanternH, 0.08 * S, 0.015 * S, 1, 2.5);
        for (let ci = 0; ci < 6; ci++) {
            const ca = (ci / 6) * Math.PI * 2;
            const col = makeMesh(`cupola_pillar_${ci + 1}`, lColGeo, matStone);
            col.position.set(Math.cos(ca) * L.rLantern * 0.94, spireBaseY + L.lanternH * 0.5, Math.sin(ca) * L.rLantern * 0.94);
            animGroup.add(col);
        }
        lColGeo.dispose();

        const lCap = markNamedPart(makeMesh('cupola_mini_dome', makeLatheProfile([
            [0, 0], [L.rLantern * 1.24, 0], [L.rLantern * 1.08, 0.16 * S],
            [L.rLantern * 0.64, 0.42 * S], [L.rLantern * 0.22, 0.60 * S], [0, 0.66 * S]
        ], lodSeg(14, 10)), matDome));
        lCap.position.set(0, spireBaseY + L.lanternH - 0.04 * S, 0);
        animGroup.add(lCap);
        spireBaseY += L.lanternH + 0.58 * S;
    } else {
        const crownRing = makeMesh('dome_crown_collar', makeLatheProfile([
            [0, 0], [L.rDome * 0.34, 0], [L.rDome * 0.30, 0.20 * S], [0, 0.20 * S]
        ], lodSeg(14, 10)), matBrass);
        crownRing.position.set(0, spireBaseY, 0);
        animGroup.add(crownRing);
        spireBaseY += 0.16 * S;
    }

    const finialMesh = markNamedPart(makeMesh('dome_spire_finial', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.10 * S, 0.16 * S], [0.18 * S, 0.30 * S],
        [0.08 * S, 0.46 * S], [0.04 * S, L.finialH * 0.85], [0, L.finialH]
    ], lodSeg(12, 8)), matBrass));
    finialMesh.position.set(0, spireBaseY, 0);
    animGroup.add(finialMesh);

    // 9. Hero Asymmetric Accents: Side Stair Turret (-X), Wrought-Iron Wall Lantern & Banner (+X)
    if (hasSideTurretAndLantern) {
        const turretX = -(L.shaftW * 0.5 + L.rTurret * 0.46);
        const turretZ = -L.shaftW * 0.18;
        const turretBody = markNamedPart(makeMesh('side_stair_turret', makeLatheProfile([
            [0, 0], [L.rTurret * 1.08, 0], [L.rTurret * 1.02, 0.24 * S],
            [L.rTurret * 0.96, L.turretH - 0.16 * S], [L.rTurret * 1.08, L.turretH - 0.08 * S],
            [L.rTurret * 1.08, L.turretH], [0, L.turretH]
        ], lodSeg(12, 8)), matStone));
        turretBody.position.set(turretX, wallBaseY, turretZ);
        animGroup.add(turretBody);

        const turretRoof = markNamedPart(makeMesh('side_turret_cone_roof', makeLatheProfile([
            [0, 0], [L.rTurret * 1.24, 0], [L.rTurret * 0.84, 0.52 * S],
            [L.rTurret * 0.36, 1.02 * S], [0, 1.38 * S]
        ], lodSeg(12, 8)), matDome));
        turretRoof.position.set(turretX, wallBaseY + L.turretH - 0.04 * S, turretZ);
        animGroup.add(turretRoof);

        const slitGeo = makeRoundedBox(0.12 * S, 0.46 * S, 0.16 * S, 0.02 * S, 1, 2.5);
        for (let si = 0; si < 2; si++) {
            const slit = makeMesh(`side_turret_slit_${si + 1}`, slitGeo, matGlow, false);
            slit.position.set(turretX - L.rTurret * 0.94, wallBaseY + 1.15 * S + si * 1.25 * S, turretZ + 0.12 * S);
            animGroup.add(slit);
        }
        slitGeo.dispose();

        // Wrought-iron wall lantern on front-left (+X, +Z)
        const lanX = L.shaftW * 0.36;
        const lanY = wallBaseY + 2.18 * S;
        const lanWallZ = shaftHalfAtY(lanY);
        makeStrutBetween('wall_lantern_arm', [lanX, lanY, lanWallZ - 0.04 * S], [lanX, lanY, lanWallZ + 0.56 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('wall_lantern_brace', [lanX, lanY - 0.34 * S, lanWallZ - 0.04 * S], [lanX, lanY, lanWallZ + 0.38 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('wall_lantern_chain', [lanX, lanY, lanWallZ + 0.50 * S], [lanX, lanY - 0.18 * S, lanWallZ + 0.50 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('wall_lantern_cap', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.06 * S, 0.14 * S], [0, 0.16 * S]], 8), matIron);
        lanCap.position.set(lanX, lanY - 0.24 * S, lanWallZ + 0.50 * S);
        const lanGlow = markNamedPart(makeMesh('wall_lantern_core', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanGlow.position.set(lanX, lanY - 0.38 * S, lanWallZ + 0.50 * S);
        animGroup.add(lanCap, lanGlow);

        // Hanging heraldic banner on +X flank
        const banY = wallBaseY + L.shaftH * 0.48;
        const banX = shaftHalfAtY(banY) + 0.14 * S;
        makeStrutBetween('side_banner_rod', [banX, banY, -0.46 * S], [banX, banY, 0.46 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('side_banner_mount_f', [banX - 0.18 * S, banY, 0.34 * S], [banX, banY, 0.34 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('side_banner_mount_b', [banX - 0.18 * S, banY, -0.34 * S], [banX, banY, -0.34 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const banGeo = makeSubdividedSheet(0.76 * S, 1.48 * S, 0.03 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const banMesh = markNamedPart(makeMesh('side_heraldic_banner', banGeo, matBanner));
        banMesh.position.set(banX, banY - 0.02 * S, 0);
        banMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(banMesh);
    }

    // 10. Mandatory Building Sockets & Analytical Colliders
    const roofTopY = spireBaseY + L.finialH;
    addSocket('front_entry', animGroup, [0, L.stepH + L.plinthH, L.plinthW * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.05 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [shaftHalfAtY(wallBaseY + 2.0 * S) + 0.06 * S, wallBaseY + 2.0 * S, 0.65 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tower_plinth', type: 'box', parentNode: animGroup,
        center: [0, (L.stepH + L.plinthH) * 0.5, 0],
        halfExtents: [L.stepW * 0.5, (L.stepH + L.plinthH) * 0.5, L.stepW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_shaft', type: 'box', parentNode: animGroup,
        center: [0, wallBaseY + (L.shaftH + L.deckH + L.belfryH + L.upperCorniceH) * 0.5, 0],
        halfExtents: [L.deckW * 0.5, (L.shaftH + L.deckH + L.belfryH + L.upperCorniceH) * 0.5, L.deckW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_dome', type: 'box', parentNode: animGroup,
        center: [0, drumBaseY + (roofTopY - drumBaseY) * 0.5, 0],
        halfExtents: [L.rDome, (roofTopY - drumBaseY) * 0.5, L.rDome],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}