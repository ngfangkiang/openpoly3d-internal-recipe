// Asset: jaguar_temple_pillar | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi battered limestone temple pillar with carved roaring jaguar head relief, recessed hieroglyph tablets, stepped crown, and optional ceremonial fire brazier + jungle vines.

export const meta = {
    id: 'jaguar_temple_pillar',
    name: 'Jaguar Temple Pillar',
    pack: 'mesoamerican_ruins',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_pillar', 'night_glow', 'equippable_sockets'],
    sceneTags: ['pillar', 'temple', 'jaguar', 'mesoamerican', 'ruins', 'mayan', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_limestone', options: ['sun_limestone', 'jade_moss', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.2, step: 0.3 },
        hasBrazierAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sun Limestone Pillar', values: { colorway: 'sun_limestone', accentColor: '', pillarHeight: 4.2, hasBrazierAndVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Short Obelisk', values: { colorway: 'sun_limestone', accentColor: '', pillarHeight: 3.4, hasBrazierAndVines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Sun Monolith', values: { colorway: 'obsidian_gold', accentColor: '', pillarHeight: 5.2, hasBrazierAndVines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Jade Sentinel', values: { colorway: 'jade_moss', accentColor: '#00E5FF', pillarHeight: 4.5, hasBrazierAndVines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Shrine Column', values: { colorway: 'jade_moss', accentColor: '#FF9E2C', pillarHeight: 4.8, hasBrazierAndVines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mayan_stepped_altar', 'feathered_serpent_arch', 'jungle_cenote_shrine', 'ceremonial_jade_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeCreatureHeadLoft,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_limestone', 'jade_moss', 'obsidian_gold'], 'sun_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.4, 5.2, 4.2);
    const hasBrazierAndVines = options.hasBrazierAndVines !== undefined ? Boolean(options.hasBrazierAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasBrazierAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_limestone: {
            stone: '#C9B596', stoneDark: '#8E7B60', jade: '#2E8E72',
            gold: '#D4A24C', moss: '#4C8F43', vine: '#3A6B35', glow: '#FF9E2C'
        },
        jade_moss: {
            stone: '#9BA398', stoneDark: '#636B63', jade: '#26A682',
            gold: '#C99B49', moss: '#459B49', vine: '#2F6334', glow: '#00E5FF'
        },
        obsidian_gold: {
            stone: '#484D58', stoneDark: '#2E323B', jade: '#1F8A70',
            gold: '#E2B254', moss: '#3B7842', vine: '#2A5430', glow: '#FF7A29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseStackH = 0.78;
    const capStackH = 0.44;
    const shaftRawH = Math.max(1.8, pillarHeight - baseStackH - capStackH);

    const L = strictLayout({
        S,
        plinthW: 2.18 * S, plinthH: 0.24 * S, plinthD: 2.18 * S,
        tier1W: 1.70 * S, tier1H: 0.34 * S, tier1D: 1.70 * S,
        tier2W: 1.38 * S, tier2H: 0.26 * S, tier2D: 1.38 * S,
        shaftW: 1.04 * S, shaftH: shaftRawH * S, shaftD: 1.04 * S,
        shaftTaper: 0.90,
        corbelW: 1.24 * S, corbelH: 0.24 * S, corbelD: 1.24 * S,
        abacusW: 1.56 * S, abacusH: 0.22 * S, abacusD: 1.56 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_pillar_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
    });
    const matJade = makeMat('mat_pillar_jade', 'secondary_trim', {
        color: pal.jade, roughness: 0.36, metalness: 0.08
    });
    const matGold = makeMat('mat_pillar_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_pillar_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matVine = makeMat('mat_pillar_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matGlow = makeMat('mat_pillar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCavity = makeMat('mat_pillar_cavity', 'stone_mineral', {
        color: '#252220', roughness: 0.92, metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_stone_dark) matByName.mat_pillar_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pillar_jade) matByName.mat_pillar_jade.color.set(p.jade);
        if (matByName.mat_pillar_gold) matByName.mat_pillar_gold.color.set(p.gold);
        if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
        if (matByName.mat_pillar_vine) matByName.mat_pillar_vine.color.set(p.vine);
        if (matByName.mat_pillar_glow) {
            matByName.mat_pillar_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_glow, g, 0.28);
            setNightEmissive(matByName.mat_pillar_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Mesoamerican Plinth & Base ----
    const plinth = markNamedPart(makeMesh('pillar_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, L.smooth), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier1BaseY = L.plinthH - 0.02 * S;
    const tier1 = markNamedPart(makeMesh('pillar_step_tier1', makeRoundedBox(L.tier1W, L.tier1H, L.tier1D, 0.06 * S, 2, L.smooth, 0.92), matStone));
    tier1.position.set(0, tier1BaseY + L.tier1H * 0.5, 0);
    animGroup.add(tier1);

    const tier2BaseY = tier1BaseY + L.tier1H - 0.02 * S;
    const tier2 = markNamedPart(makeMesh('pillar_step_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.05 * S, 2, L.smooth, 0.94), matStoneDark));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(tier2);

    const baseBand = makeMesh('pillar_base_gold_band', bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W + 0.05 * S, 0.07 * S, L.tier2D + 0.05 * S, 0.02 * S, 2, 2.5)), matGold);
    baseBand.position.set(0, tier2BaseY + L.tier2H * 0.52, 0);
    animGroup.add(baseBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.84));
    const buttressOff = L.tier1W * 0.46;
    for (const [idx, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
        const b = makeMesh(`base_corner_buttress_${idx}`, buttressGeo, matStoneDark);
        b.position.set(sx * buttressOff, tier1BaseY + 0.21 * S, sz * buttressOff);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    // ---- 2. Main Battered Temple Shaft & Collars ----
    const shaftBaseY = tier2BaseY + L.tier2H - 0.03 * S;
    const shaft = markNamedPart(makeMesh('pillar_shaft_core', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.07 * S, 2, L.smooth, L.shaftTaper), matStone));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const evalShaftHalfW = (yWorld) => {
        const u = clamp((yWorld - shaftBaseY) / L.shaftH, 0, 1, 0.5);
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * u);
    };
    const shaftSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    for (const [ci, frac, hCol, matCol] of [
        [0, 0.10, 0.11 * S, matStoneDark],
        [1, 0.48, 0.10 * S, matJade],
        [2, 0.90, 0.12 * S, matStoneDark]
    ]) {
        const cy = shaftBaseY + L.shaftH * frac;
        const wCol = evalShaftHalfW(cy) * 2 + 0.10 * S;
        const collar = makeMesh(`shaft_collar_${ci}`, bakeConvexEdgeHighlight(makeRoundedBox(wCol, hCol, wCol, 0.03 * S, 2, 2.5)), matCol);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.shaftH * 0.96, 0.16 * S, 0.03 * S, 1, 2.6));
    const midHalfW = evalShaftHalfW(shaftBaseY + L.shaftH * 0.5);
    for (const [pi, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
        const pil = makeMesh(`shaft_corner_pilaster_${pi}`, pilasterGeo, matStoneDark);
        pil.position.set(sx * (midHalfW - 0.02 * S), shaftBaseY + L.shaftH * 0.5, sz * (midHalfW - 0.02 * S));
        pil.rotation.set(sz * shaftSlope, 0, -sx * shaftSlope);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    // ---- 3. Recessed Hieroglyph Tablets (All 4 Faces for 360-Degree Detail) ----
    const glyphMat = makeCanvasDecal('mat_mayan_glyphs', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark, primaryColor: pal.gold, accentColor: pal.jade
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.016);
        ctx2d.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.52, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const sideTabW = 0.62 * S;
    const sideTabH = Math.min(1.36 * S, L.shaftH * 0.54);
    const sideTabD = 0.14 * S;
    const sideTabGeo = makeRecessedPanel(sideTabW, sideTabH, sideTabD, 0.07 * S, 0.06 * S, 0.018 * S);
    const sideTabY = shaftBaseY + L.shaftH * 0.50;
    const sideWallAtBot = evalShaftHalfW(sideTabY - sideTabH * 0.5);
    const sideOffset = sideWallAtBot + sideTabD * 0.5 - 0.02 * S;

    for (const [tag, px, pz, ry] of [
        ['back', 0, -sideOffset, Math.PI],
        ['left', sideOffset, 0, Math.PI * 0.5],
        ['right', -sideOffset, 0, -Math.PI * 0.5]
    ]) {
        const tab = markNamedPart(makeMesh(`glyph_tablet_${tag}`, sideTabGeo, matStoneDark));
        tab.position.set(px, sideTabY, pz);
        tab.rotation.set(0, ry, 0);
        tab.rotateX(-shaftSlope);
        animGroup.add(tab);
        mountSurfaceDecal(`glyph_decal_${tag}`, tab, glyphMat, [sideTabW * 0.72, sideTabH * 0.78], {
            face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    sideTabGeo.dispose();

    const frontNicheW = 0.66 * S;
    const frontNicheH = Math.min(0.92 * S, L.shaftH * 0.34);
    const frontNicheD = 0.15 * S;
    const frontNicheY = shaftBaseY + L.shaftH * 0.28;
    const frontWallAtBot = evalShaftHalfW(frontNicheY - frontNicheH * 0.5);
    const frontNiche = markNamedPart(makeMesh('front_glyph_niche', makeRecessedPanel(frontNicheW, frontNicheH, frontNicheD, 0.07 * S, 0.065 * S, 0.018 * S), matStoneDark));
    frontNiche.position.set(0, frontNicheY, frontWallAtBot + frontNicheD * 0.5 - 0.02 * S);
    frontNiche.rotation.x = -shaftSlope;
    animGroup.add(frontNiche);

    mountSurfaceDecal('front_calendar_decal', frontNiche, glyphMat, [frontNicheW * 0.74, frontNicheH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const runeBar = makeMesh('front_rune_inlay', makeRoundedBox(0.36 * S, 0.055 * S, 0.04 * S, 0.014 * S, 1, 2.5), matGlow, false);
    runeBar.position.set(0, frontNicheY - frontNicheH * 0.48 - 0.06 * S, evalShaftHalfW(frontNicheY - frontNicheH * 0.5) + 0.025 * S);
    animGroup.add(runeBar);

    // ---- 4. Hero Sculpted Roaring Jaguar Head Relief (Upper Front +Z) ----
    const jagCenterY = shaftBaseY + L.shaftH * 0.72;
    const jagWallZ = evalShaftHalfW(jagCenterY);

    const jagBackplate = markNamedPart(makeMesh('jaguar_headdress_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.86 * S, 0.22 * S, 0.06 * S, 2, 2.4, 1.08)), matStoneDark));
    jagBackplate.position.set(0, jagCenterY + 0.04 * S, jagWallZ + 0.04 * S);
    animGroup.add(jagBackplate);

    const plumeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.08 * S, 0.025 * S, 2, 2.4, 0.65));
    for (let k = -3; k <= 3; k++) {
        const ang = k * 0.24;
        const plume = makeMesh(`jaguar_crown_plume_${k + 3}`, plumeGeo, k % 2 === 0 ? matGold : matJade);
        plume.position.set(Math.sin(ang) * 0.44 * S, jagCenterY + 0.34 * S + Math.cos(ang) * 0.24 * S, jagWallZ + 0.08 * S);
        plume.rotation.z = -ang;
        animGroup.add(plume);
    }
    plumeGeo.dispose();

    const headSpec = {
        headProfile: 'feline',
        headLen: 0.66 * S, craniumW: 0.72 * S, craniumH: 0.54 * S,
        snoutW: 0.44 * S, snoutH: 0.30 * S, snoutDrop: 0.03 * S,
        browRidge: 0.16, orbitIndent: 0.08, cheekboneFlare: 0.22,
        tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(14, 10)
    };
    const jagCranium = markNamedPart(makeMesh('jaguar_head_cranium', makeCreatureHeadLoft(headSpec), matStone));
    jagCranium.position.set(0, jagCenterY + 0.04 * S, jagWallZ + 0.06 * S);
    animGroup.add(jagCranium);

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.14 * S, 0.045 * S, 2, 2.35, 0.72));
    const earInnerGeo = makeRoundedBox(0.09 * S, 0.11 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.16 * S, 0.03 * S, 2, 2.4));
    const eyeGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.75 });
    const spoolGeo = makeLatheProfile([
        [0, -0.04 * S], [0.11 * S, -0.04 * S], [0.12 * S, 0], [0.11 * S, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(14, 10));
    const spoolGemGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55 });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ear = makeMesh(`jaguar_ear_${side}`, earGeo, matStone);
        ear.position.set(sgn * 0.28 * S, jagCenterY + 0.29 * S, jagWallZ + 0.24 * S);
        ear.rotation.set(-0.14, sgn * 0.18, -sgn * 0.34);
        animGroup.add(ear);

        const earIn = makeMesh(`jaguar_ear_inner_${side}`, earInnerGeo, matStoneDark);
        earIn.position.set(sgn * 0.28 * S, jagCenterY + 0.28 * S, jagWallZ + 0.30 * S);
        earIn.rotation.set(-0.14, sgn * 0.18, -sgn * 0.34);
        animGroup.add(earIn);

        const brow = makeMesh(`jaguar_brow_${side}`, browGeo, matStoneDark);
        brow.position.set(sgn * 0.18 * S, jagCenterY + 0.18 * S, jagWallZ + 0.44 * S);
        brow.rotation.set(0.16, sgn * 0.26, -sgn * 0.28);
        animGroup.add(brow);

        const eye = markNamedPart(makeMesh(`jaguar_eye_${side}`, eyeGeo, matGlow, false));
        eye.position.set(sgn * 0.17 * S, jagCenterY + 0.10 * S, jagWallZ + 0.46 * S);
        eye.rotation.y = sgn * 0.28;
        animGroup.add(eye);

        const spool = makeMesh(`jaguar_ear_spool_${side}`, spoolGeo, matGold);
        spool.position.set(sgn * 0.42 * S, jagCenterY - 0.02 * S, jagWallZ + 0.22 * S);
        spool.rotation.x = Math.PI * 0.5;
        spool.rotation.z = -sgn * 0.22;
        animGroup.add(spool);

        const spoolGem = makeMesh(`jaguar_spool_gem_${side}`, spoolGemGeo, matJade);
        spoolGem.position.set(sgn * 0.43 * S, jagCenterY - 0.02 * S, jagWallZ + 0.26 * S);
        animGroup.add(spoolGem);
    }
    earGeo.dispose(); earInnerGeo.dispose(); browGeo.dispose(); eyeGeo.dispose(); spoolGeo.dispose(); spoolGemGeo.dispose();

    const noseBridge = makeMesh('jaguar_nose_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.16 * S, 0.03 * S, 2, 2.4)), matGold);
    noseBridge.position.set(0, jagCenterY + 0.08 * S, jagWallZ + 0.50 * S);
    noseBridge.rotation.x = 0.22;
    animGroup.add(noseBridge);

    const noseTip = makeMesh('jaguar_nose_pad', makeRoundedBox(0.15 * S, 0.10 * S, 0.10 * S, 0.035 * S, 2, 2.35, 0.78), matJade);
    noseTip.position.set(0, jagCenterY - 0.01 * S, jagWallZ + 0.59 * S);
    animGroup.add(noseTip);

    const mouthCav = makeMesh('jaguar_mouth_cavity', makeRoundedBox(0.32 * S, 0.17 * S, 0.22 * S, 0.03 * S, 1, 2.5), matCavity);
    mouthCav.position.set(0, jagCenterY - 0.14 * S, jagWallZ + 0.41 * S);
    animGroup.add(mouthCav);

    const lowerJaw = markNamedPart(makeMesh('jaguar_lower_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.34 * S, 0.04 * S, 2, 2.4, 0.86)), matStone));
    lowerJaw.position.set(0, jagCenterY - 0.24 * S, jagWallZ + 0.40 * S);
    lowerJaw.rotation.x = 0.22;
    animGroup.add(lowerJaw);

    const tonguePts = [
        [0, jagCenterY - 0.17 * S, jagWallZ + 0.38 * S],
        [0, jagCenterY - 0.22 * S, jagWallZ + 0.54 * S],
        [0, jagCenterY - 0.34 * S, jagWallZ + 0.62 * S]
    ];
    const tongue = makeMesh('jaguar_stone_tongue', makeTaperedTube(tonguePts, [0.065 * S, 0.06 * S, 0.035 * S], 8, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] }), matJade);
    animGroup.add(tongue);

    const fangGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0.005 * S], [0.022 * S, 0.075 * S], [0.006 * S, 0.125 * S], [0, 0.132 * S]
    ], lodSeg(10, 8));
    for (const [fi, sx, sy, rotX] of [
        ['ul', 1, 1, Math.PI], ['ur', -1, 1, Math.PI],
        ['ll', 1, -1, 0], ['lr', -1, -1, 0]
    ]) {
        const fang = makeMesh(`jaguar_fang_${fi}`, fangGeo, matGold);
        fang.position.set(sx * 0.12 * S, jagCenterY + (sy > 0 ? -0.07 * S : -0.21 * S), jagWallZ + 0.51 * S);
        fang.rotation.x = rotX + (sy > 0 ? -0.10 : 0.14);
        animGroup.add(fang);
    }
    fangGeo.dispose();

    // ---- 5. Stepped Capital & Top Sun-Medallion ----
    const corbelBaseY = shaftBaseY + L.shaftH - 0.03 * S;
    const corbel = markNamedPart(makeMesh('capital_corbel_low', makeRoundedBox(L.corbelW, L.corbelH, L.corbelD, 0.05 * S, 2, L.smooth, 1.12), matStoneDark));
    corbel.position.set(0, corbelBaseY + L.corbelH * 0.5, 0);
    animGroup.add(corbel);

    const abacusBaseY = corbelBaseY + L.corbelH - 0.02 * S;
    const abacus = markNamedPart(makeMesh('capital_abacus_top', makeRoundedBox(L.abacusW, L.abacusH, L.abacusD, 0.055 * S, 2, L.smooth), matStone));
    abacus.position.set(0, abacusBaseY + L.abacusH * 0.5, 0);
    animGroup.add(abacus);

    const capTrim = makeMesh('capital_gold_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW + 0.04 * S, 0.065 * S, L.abacusD + 0.04 * S, 0.02 * S, 2, 2.5)), matGold);
    capTrim.position.set(0, abacusBaseY + L.abacusH * 0.5, 0);
    animGroup.add(capTrim);

    const capTopY = abacusBaseY + L.abacusH;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.035 * S, 2, 2.45, 0.78));
    const merlonOff = L.abacusW * 0.5 - 0.16 * S;
    for (const [mi, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
        const m = makeMesh(`crown_merlon_${mi}`, merlonGeo, matStoneDark);
        m.position.set(sx * merlonOff, capTopY + 0.09 * S, sz * merlonOff);
        animGroup.add(m);
    }
    merlonGeo.dispose();

    const topCompassMat = makeCanvasDecal('mat_pillar_top_sun', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.stoneDark, primaryColor: pal.gold, accentColor: pal.jade
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.18 });
    mountSurfaceDecal('capital_top_sun_decal', abacus, topCompassMat, [L.abacusW * 0.68, L.abacusD * 0.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 6. Structure Knob: Ceremonial Fire Brazier + Hero Asymmetric Jungle Vines & Offering ----
    let roofMountY = capTopY;
    if (hasBrazierAndVines) {
        const brazierBase = markNamedPart(makeMesh('brazier_pedestal', makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.34 * S, 0.08 * S], [0.22 * S, 0.14 * S],
            [0.24 * S, 0.24 * S], [0.46 * S, 0.36 * S], [0.50 * S, 0.46 * S],
            [0.44 * S, 0.48 * S], [0.38 * S, 0.34 * S], [0, 0.30 * S]
        ], lodSeg(16, 12)), matStoneDark));
        brazierBase.position.set(0, capTopY - 0.02 * S, 0);
        animGroup.add(brazierBase);

        const brazierRim = makeMesh('brazier_gold_rim', makeLatheProfile([
            [0, 0], [0.48 * S, 0], [0.52 * S, 0.03 * S], [0.49 * S, 0.07 * S],
            [0.42 * S, 0.07 * S], [0.41 * S, 0.02 * S], [0, 0.02 * S]
        ], lodSeg(16, 12)), matGold);
        brazierRim.position.set(0, capTopY + 0.42 * S, 0);
        animGroup.add(brazierRim);

        const embers = markNamedPart(makeMesh('brazier_embers', makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.12, scaleY: 0.52, scaleZ: 1.12 }), matGlow, false));
        embers.position.set(0, capTopY + 0.42 * S, 0);
        animGroup.add(embers);

        const flameGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.04 * S], [0.13 * S, 0.14 * S], [0.08 * S, 0.28 * S], [0.02 * S, 0.40 * S], [0, 0.44 * S]
        ], lodSeg(10, 8));
        for (const [fi, fx, fz, fScale, tiltZ] of [
            [0, 0, 0, 1.0, 0.04],
            [1, 0.11 * S, 0.07 * S, 0.68, -0.18],
            [2, -0.10 * S, -0.06 * S, 0.62, 0.16]
        ]) {
            const fl = makeMesh(`brazier_flame_${fi}`, flameGeo, matGlow, false);
            fl.position.set(fx, capTopY + 0.44 * S, fz);
            fl.scale.set(fScale, fScale, fScale);
            fl.rotation.z = tiltZ;
            animGroup.add(fl);
        }
        flameGeo.dispose();
        roofMountY = capTopY + 0.88 * S;

        // Asymmetric climbing jungle vines hugging the outer shaft surface
        const rVine = 0.042 * S;
        const vinePtsA = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const vy = shaftBaseY + 0.08 * S + t * (L.shaftH * 0.84);
            const hw = evalShaftHalfW(vy) + rVine * 0.65;
            const ang = -0.35 + t * 2.45;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const m = Math.max(Math.abs(ca), Math.abs(sa));
            vinePtsA.push([(ca / m) * hw, vy, (sa / m) * hw]);
        }
        const vineMain = markNamedPart(makeMesh('jungle_vine_main', makeTaperedTube(vinePtsA, [rVine * 1.25, rVine, rVine * 0.72], lodSeg(20, 14), 8), matVine));
        animGroup.add(vineMain);

        const vinePtsB = [
            [evalShaftHalfW(shaftBaseY + L.shaftH * 0.25) + 0.03 * S, shaftBaseY + L.shaftH * 0.25, -0.22 * S],
            [evalShaftHalfW(shaftBaseY + L.shaftH * 0.42) + 0.03 * S, shaftBaseY + L.shaftH * 0.42, -0.34 * S],
            [evalShaftHalfW(shaftBaseY + L.shaftH * 0.62) + 0.03 * S, shaftBaseY + L.shaftH * 0.62, -0.16 * S]
        ];
        const vineSub = makeMesh('jungle_vine_branch', makeTaperedTube(vinePtsB, [rVine * 0.9, rVine * 0.75, rVine * 0.45], 10, 7), matVine);
        animGroup.add(vineSub);

        // Chunky vinyl_chibi moss puffs clamped strictly inside plinth & corbel bounds
        const mossGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.66, scaleZ: 1.15 });
        const maxPlinthOff = L.plinthW * 0.5 - 0.26 * S;
        const mossSpots = [
            [-maxPlinthOff, L.plinthH + 0.06 * S, maxPlinthOff * 0.85, 1.05],
            [-maxPlinthOff * 0.75, L.plinthH + 0.06 * S, -maxPlinthOff * 0.88, 0.95],
            [maxPlinthOff * 0.88, L.plinthH + 0.06 * S, -maxPlinthOff * 0.72, 1.12],
            [L.tier1W * 0.42, tier1BaseY + L.tier1H + 0.04 * S, -L.tier1D * 0.36, 0.82],
            [-L.abacusW * 0.36, capTopY + 0.05 * S, L.abacusD * 0.32, 0.78]
        ];
        for (const [mi, [mx, my, mz, mSc]] of mossSpots.entries()) {
            const moss = makeMesh(`moss_puff_${mi}`, mossGeo, matMoss);
            moss.position.set(mx, my, mz);
            moss.scale.set(mSc, mSc, mSc);
            moss.rotation.y = (rand() - 0.5) * 0.8;
            animGroup.add(moss);
        }
        mossGeo.dispose();

        // Asymmetric front-right offering bowl & glowing jade orb (clamped inside plinth)
        const offerX = L.plinthW * 0.5 - 0.30 * S;
        const offerZ = L.plinthD * 0.5 - 0.30 * S;
        const offerBowl = markNamedPart(makeMesh('side_offering_bowl', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.20 * S, 0.10 * S], [0.18 * S, 0.15 * S], [0.13 * S, 0.15 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]
        ], lodSeg(14, 10)), matStoneDark));
        offerBowl.position.set(offerX, L.plinthH - 0.015 * S, offerZ);
        animGroup.add(offerBowl);

        const offerOrb = makeMesh('jade_orb_offering', makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matJade);
        offerOrb.position.set(offerX, L.plinthH + 0.13 * S, offerZ);
        animGroup.add(offerOrb);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, jagCenterY - 0.16 * S, jagWallZ + 0.58 * S], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });

    addAutoCollider([plinth, tier1, tier2], { name: 'col_pillar_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, corbel, abacus], { name: 'col_pillar_column', type: 'box', parentNode: animGroup, layer: 'architecture' });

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