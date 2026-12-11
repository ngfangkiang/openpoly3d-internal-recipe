// Asset: atlantis_marble_pillar | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped sea-worn marble plinth + Attic base + fluted entasis shaft + Ionic/Doric/Ruin crown + spiral kelp & coral reef diorama.

export const meta = {
    id: 'atlantis_marble_pillar',
    name: 'Atlantis Marble Pillar',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_ruin', 'glowing_runes', 'equippable_sockets'],
    sceneTags: ['atlantis', 'pillar', 'column', 'marble', 'underwater', 'ruin', 'greco_roman', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_aqua', options: ['pearl_aqua', 'abyssal_jade', 'coral_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.2, max: 5.6, step: 0.4 },
        capitalStyle: { type: 'select', group: 'structure', default: 'ionic_crystal', options: ['ionic_crystal', 'doric_crown', 'broken_ruin'] },
        hasCoralAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pearl Aqua Ionic', values: { colorway: 'pearl_aqua', accentColor: '', pillarHeight: 4.4, capitalStyle: 'ionic_crystal', hasCoralAndVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Doric Column', values: { colorway: 'pearl_aqua', accentColor: '', pillarHeight: 3.2, capitalStyle: 'doric_crown', hasCoralAndVines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Spire', values: { colorway: 'coral_gilt', accentColor: '', pillarHeight: 5.6, capitalStyle: 'ionic_crystal', hasCoralAndVines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Depths', values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', pillarHeight: 4.6, capitalStyle: 'ionic_crystal', hasCoralAndVines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunken Broken Ruin', values: { colorway: 'abyssal_jade', accentColor: '#38F2C6', pillarHeight: 3.8, capitalStyle: 'broken_ruin', hasCoralAndVines: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['atlantis_trident_altar', 'sunken_marble_archway', 'bioluminescent_coral_reef', 'atlantean_rune_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_aqua', 'abyssal_jade', 'coral_gilt'], 'pearl_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.2, 5.6, 4.4);
    const capitalStyle = pick(options.capitalStyle, ['ionic_crystal', 'doric_crown', 'broken_ruin'], 'ionic_crystal');
    const hasCoralAndVines = options.hasCoralAndVines !== undefined ? Boolean(options.hasCoralAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, capitalStyle, hasCoralAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pearl_aqua: {
            marble: '#E9EFEF', marbleTrim: '#C9D8DB', plinthStone: '#5B6D7A',
            bronze: '#C99B49', coral: '#E86B6B', kelp: '#2D7D6E', glow: '#00E5FF', crystal: '#7BE8FF'
        },
        abyssal_jade: {
            marble: '#CFE2DC', marbleTrim: '#9BB9B2', plinthStone: '#44585D',
            bronze: '#6FA38D', coral: '#F0835A', kelp: '#225F58', glow: '#38F2C6', crystal: '#84FFE0'
        },
        coral_gilt: {
            marble: '#F2E7DC', marbleTrim: '#D7C4B4', plinthStone: '#6E6663',
            bronze: '#D8A64A', coral: '#E25E74', kelp: '#3B7A62', glow: '#FFB84D', crystal: '#FFE199'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const effectiveShaftH = capitalStyle === 'broken_ruin' ? pillarHeight * 0.64 : pillarHeight;
    const L = strictLayout({
        S,
        plinthW: 2.12 * S, plinthH: 0.24 * S, plinthD: 2.12 * S,
        stepMidW: 1.66 * S, stepMidH: 0.24 * S, stepMidD: 1.66 * S,
        pedW: 1.24 * S, pedH: 0.54 * S, pedD: 1.24 * S,
        atticH: 0.36 * S,
        shaftH: effectiveShaftH * S,
        rShaftBot: 0.44 * S, rShaftMid: 0.43 * S, rShaftTop: 0.37 * S,
        abacusW: 1.24 * S, abacusH: 0.16 * S, abacusD: 1.24 * S,
        capitalH: 0.46 * S,
        rVolute: 0.22 * S,
        rCrystal: 0.18 * S, crystalH: 0.56 * S,
        fluteCount: 8
    });

    const matMarble = makeMat('mat_marble_primary', 'primary_surface', {
        color: pal.marble, roughness: 0.54, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool', aoBottom: 0.72, aoTop: 1.0
    });
    const matMarbleTrim = makeMat('mat_marble_trim', 'secondary_trim', {
        color: pal.marbleTrim, roughness: 0.64, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle', aoMode: 'cool'
    });
    const matPlinthStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinthStone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoMode: 'cool', aoBottom: 0.62
    });
    const matBronze = makeMat('mat_orichalcum_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matCoral = makeMat('mat_coral_accent', 'organic_skin', {
        color: pal.coral, roughness: 0.68, metalness: 0.02,
        weathering: 'none', aoMode: 'warm'
    });
    const matKelp = makeMat('mat_kelp_vine', 'cloth_accent', {
        color: pal.kelp, roughness: 0.76, metalness: 0.02,
        microKind: 'bark', weathering: 'none', aoMode: 'cool'
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_crystal_shell', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_marble_primary) matByName.mat_marble_primary.color.set(p.marble);
        if (matByName.mat_marble_trim) matByName.mat_marble_trim.color.set(p.marbleTrim);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinthStone);
        if (matByName.mat_orichalcum_bronze) matByName.mat_orichalcum_bronze.color.set(p.bronze);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_kelp_vine) matByName.mat_kelp_vine.color.set(p.kelp);
        if (matByName.mat_crystal_shell) matByName.mat_crystal_shell.color.set(p.crystal);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.28);
            setNightEmissive(matByName.mat_rune_glow, g, 1.55);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'atlantis_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4)),
        matPlinthStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const stepMidY = L.plinthH - 0.02 * S;
    const stepMid = markNamedPart(makeMesh(
        'atlantis_plinth_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepMidW, L.stepMidH, L.stepMidD, 0.06 * S, 2, 2.45)),
        matMarbleTrim
    ));
    stepMid.position.set(0, stepMidY + L.stepMidH * 0.5, 0);
    animGroup.add(stepMid);

    const pedBaseY = stepMidY + L.stepMidH - 0.02 * S;
    const pedestal = markNamedPart(makeMesh(
        'atlantis_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, 2.5, 0.94)),
        matMarble
    ));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.pedH + 0.04 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const bolsterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.07 * S, 0.26 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.pedW * 0.45);
            const bz = sz * (L.pedD * 0.45);
            const b = makeMesh(`pedestal_bolster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matMarbleTrim);
            b.position.set(bx, pedBaseY + L.pedH * 0.5, bz);
            const bc = makeMesh(`pedestal_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolsterCapGeo, matBronze);
            bc.position.set(bx, pedBaseY + L.pedH + 0.03 * S, bz);
            animGroup.add(b, bc);
        }
    }
    bolsterGeo.dispose();
    bolsterCapGeo.dispose();

    const plaqueMat = makeCanvasDecal('mat_atlantis_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.plinthStone, primaryColor: pal.bronze, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.34, h * 0.42);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.54, w * 0.66, h * 0.42);
        ctx2d.moveTo(w * 0.34, h * 0.42);
        ctx2d.lineTo(w * 0.34, h * 0.28);
        ctx2d.moveTo(w * 0.66, h * 0.42);
        ctx2d.lineTo(w * 0.66, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const plaqueFrameGeo = makeRecessedPanel(0.54 * S, 0.38 * S, 0.12 * S, 0.05 * S, 0.05 * S, 0.014 * S);
    const pedMidY = pedBaseY + L.pedH * 0.5;
    const pedWallZ = L.pedD * 0.5 * 0.97;
    for (const [tag, sz, ry, face] of [['front', 1, 0, '+z'], ['back', -1, Math.PI, '-z']]) {
        const pf = makeMesh(`pedestal_plaque_${tag}`, plaqueFrameGeo, matBronze);
        pf.position.set(0, pedMidY, sz * (pedWallZ + 0.045 * S));
        pf.rotation.y = ry;
        animGroup.add(pf);
        mountSurfaceDecal(`pedestal_glyph_${tag}`, pf, plaqueMat, [0.40 * S, 0.26 * S], {
            face, insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    plaqueFrameGeo.dispose();

    const atticBaseY = pedBaseY + L.pedH - 0.02 * S;
    const atticGeo = makeLatheProfile([
        [0, 0],
        [0.58 * S, 0],
        [0.60 * S, 0.07 * S],
        [0.56 * S, 0.13 * S],
        [0.48 * S, 0.18 * S],
        [0.52 * S, 0.25 * S],
        [0.49 * S, 0.31 * S],
        [0.45 * S, L.atticH],
        [0, L.atticH]
    ], 24);
    const atticBase = markNamedPart(makeMesh('column_attic_base', atticGeo, matMarbleTrim));
    atticBase.position.set(0, atticBaseY, 0);
    animGroup.add(atticBase);

    const bronzeCollarGeo = makeLatheProfile([
        [0, 0],
        [0.49 * S, 0],
        [0.51 * S, 0.04 * S],
        [0.49 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 24);
    const baseCollar = markNamedPart(makeMesh('column_base_collar', bronzeCollarGeo, matBronze));
    baseCollar.position.set(0, atticBaseY + L.atticH - 0.05 * S, 0);
    animGroup.add(baseCollar);
    bronzeCollarGeo.dispose();

    const rivetGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBronze);
        rv.position.set(Math.cos(ang) * 0.50 * S, atticBaseY + L.atticH - 0.01 * S, Math.sin(ang) * 0.50 * S);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const evalShaftRadius = (yLocal) => {
        const t = Math.max(0, Math.min(1, yLocal / L.shaftH));
        const entasis = Math.sin(t * Math.PI) * 0.022 * S;
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t + entasis;
    };

    const shaftBaseY = atticBaseY + L.atticH - 0.02 * S;
    const shaftPairs = [[0, 0]];
    const shaftSteps = 10;
    for (let i = 0; i <= shaftSteps; i++) {
        const yL = (i / shaftSteps) * L.shaftH;
        shaftPairs.push([evalShaftRadius(yL), yL]);
    }
    shaftPairs.push([0, L.shaftH]);
    const shaftCore = markNamedPart(makeMesh('pillar_shaft_core', makeLatheProfile(shaftPairs, 24), matMarble));
    shaftCore.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftCore);

    const flutePts = [];
    const fluteRads = [];
    for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const yL = 0.06 * S + u * (L.shaftH - 0.12 * S);
        const rHere = evalShaftRadius(yL);
        flutePts.push([0, yL, rHere + 0.008 * S]);
        fluteRads.push(0.056 * S * (1 - 0.14 * u));
    }
    const fluteGeo = makeTaperedTube(flutePts, fluteRads, 10, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] });
    for (let i = 0; i < L.fluteCount; i++) {
        const ang = (i / L.fluteCount) * Math.PI * 2 + Math.PI / L.fluteCount;
        const rib = makeMesh(`shaft_flute_rib_${i + 1}`, fluteGeo, matMarbleTrim);
        rib.position.set(0, shaftBaseY, 0);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    fluteGeo.dispose();

    const bandHeights = [L.shaftH * 0.28, L.shaftH * 0.72];
    for (const [bi, bh] of bandHeights.entries()) {
        const rBand = evalShaftRadius(bh);
        const ringGeo = makeLatheProfile([
            [0, 0],
            [rBand + 0.048 * S, 0],
            [rBand + 0.062 * S, 0.045 * S],
            [rBand + 0.048 * S, 0.09 * S],
            [0, 0.09 * S]
        ], 24);
        const ring = makeMesh(`shaft_bronze_ring_${bi + 1}`, ringGeo, matBronze);
        ring.position.set(0, shaftBaseY + bh - 0.045 * S, 0);
        animGroup.add(ring);
    }

    const runeBarH = Math.max(0.42 * S, (bandHeights[1] - bandHeights[0]) * 0.66);
    const runeMidY = shaftBaseY + (bandHeights[0] + bandHeights[1]) * 0.5;
    const rRune = evalShaftRadius((bandHeights[0] + bandHeights[1]) * 0.5);
    const runeFrameGeo = makeRoundedBox(0.11 * S, runeBarH + 0.06 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const runeCoreGeo = makeRoundedBox(0.052 * S, runeBarH, 0.058 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const rx = Math.sin(ang) * (rRune + 0.016 * S);
        const rz = Math.cos(ang) * (rRune + 0.016 * S);
        const rf = makeMesh(`shaft_rune_frame_${i + 1}`, runeFrameGeo, matBronze);
        rf.position.set(rx, runeMidY, rz);
        rf.rotation.y = ang;
        const rc = makeMesh(`shaft_rune_glow_${i + 1}`, runeCoreGeo, matGlow, false);
        rc.position.set(Math.sin(ang) * (rRune + 0.022 * S), runeMidY, Math.cos(ang) * (rRune + 0.022 * S));
        rc.rotation.y = ang;
        animGroup.add(rf, rc);
    }
    runeFrameGeo.dispose();
    runeCoreGeo.dispose();

    const shaftTopY = shaftBaseY + L.shaftH;
    let topMountY = shaftTopY;

    if (capitalStyle === 'ionic_crystal') {
        const neckY = shaftTopY - 0.03 * S;
        const echinusGeo = makeLatheProfile([
            [0, 0],
            [L.rShaftTop + 0.05 * S, 0],
            [L.rShaftTop + 0.08 * S, 0.06 * S],
            [L.rShaftTop + 0.05 * S, 0.12 * S],
            [L.rShaftTop + 0.16 * S, 0.28 * S],
            [L.rShaftTop + 0.22 * S, 0.36 * S],
            [0, 0.36 * S]
        ], 24);
        const echinus = markNamedPart(makeMesh('capital_echinus', echinusGeo, matMarbleTrim));
        echinus.position.set(0, neckY, 0);
        animGroup.add(echinus);

        const bolster = makeMesh(
            'capital_volute_bolster',
            bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.24 * S, 0.78 * S, 0.06 * S, 2, 2.4)),
            matMarble
        );
        bolster.position.set(0, neckY + 0.30 * S, 0);
        animGroup.add(bolster);

        const spiralPts = [];
        const spiralRads = [];
        for (let k = 0; k <= 14; k++) {
            const u = k / 14;
            const theta = u * Math.PI * 2.4;
            const rad = L.rVolute * (1 - 0.72 * u);
            spiralPts.push([Math.cos(theta) * rad, Math.sin(theta) * rad, 0]);
            spiralRads.push((0.052 - 0.022 * u) * S);
        }
        const scrollGeo = makeTaperedTube(spiralPts, spiralRads, 18, 8, { profile: 'round', normalHint: [0, 0, 1] });
        const bossGeo = makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleZ: 0.7 });
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sc = makeMesh(`volute_scroll_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, scrollGeo, matMarble);
                sc.position.set(sx * 0.52 * S, neckY + 0.24 * S, sz * 0.38 * S);
                if (sx < 0) sc.rotation.y = Math.PI;
                const bs = makeMesh(`volute_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBronze);
                bs.position.set(sx * 0.52 * S, neckY + 0.24 * S, sz * 0.42 * S);
                animGroup.add(sc, bs);
            }
        }
        scrollGeo.dispose();
        bossGeo.dispose();

        const abacusY = neckY + 0.42 * S + L.abacusH * 0.5;
        const abacus = markNamedPart(makeMesh(
            'capital_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusD, 0.04 * S, 2, 2.5)),
            matMarbleTrim
        ));
        abacus.position.set(0, abacusY, 0);
        animGroup.add(abacus);

        const cradleBaseY = abacusY + L.abacusH * 0.5 - 0.01 * S;
        const cradleBase = markNamedPart(makeMesh(
            'crown_cradle_base',
            makeLatheProfile([
                [0, 0],
                [0.42 * S, 0],
                [0.36 * S, 0.09 * S],
                [0.24 * S, 0.14 * S],
                [0, 0.14 * S]
            ], 16),
            matBronze
        ));
        cradleBase.position.set(0, cradleBaseY, 0);
        animGroup.add(cradleBase);

        const prongGeo = makeTaperedTube([
            [0.22 * S, 0.02 * S, 0],
            [0.34 * S, 0.20 * S, 0],
            [0.28 * S, 0.44 * S, 0],
            [0.18 * S, 0.56 * S, 0]
        ], [0.042 * S, 0.036 * S, 0.028 * S, 0.016 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const pr = makeMesh(`crown_trident_prong_${i + 1}`, prongGeo, matBronze);
            pr.position.set(0, cradleBaseY + 0.04 * S, 0);
            pr.rotation.y = ang;
            animGroup.add(pr);
        }
        prongGeo.dispose();

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rCrystal * 0.55, L.crystalH * 0.18],
            [L.rCrystal, L.crystalH * 0.54],
            [L.rCrystal * 0.62, L.crystalH * 0.84],
            [0, L.crystalH]
        ], 6)));
        const crystalCore = markNamedPart(makeMesh('atlantis_crystal_core', crystalGeo, matGlow, false));
        crystalCore.position.set(0, cradleBaseY + 0.10 * S, 0);
        crystalCore.scale.set(0.68, 0.82, 0.68);
        const crystalShell = markNamedPart(makeMesh('atlantis_crystal_shell', crystalGeo, matCrystal, false));
        crystalShell.position.set(0, cradleBaseY + 0.08 * S, 0);
        animGroup.add(crystalCore, crystalShell);
        crystalGeo.dispose();

        topMountY = cradleBaseY + 0.08 * S + L.crystalH;
    } else if (capitalStyle === 'doric_crown') {
        const neckY = shaftTopY - 0.03 * S;
        const doricEchinus = markNamedPart(makeMesh(
            'doric_echinus_cushion',
            makeLatheProfile([
                [0, 0],
                [L.rShaftTop + 0.04 * S, 0],
                [L.rShaftTop + 0.08 * S, 0.08 * S],
                [L.rShaftTop + 0.20 * S, 0.24 * S],
                [L.rShaftTop + 0.28 * S, 0.34 * S],
                [0, 0.34 * S]
            ], 24),
            matMarbleTrim
        ));
        doricEchinus.position.set(0, neckY, 0);
        animGroup.add(doricEchinus);

        const abacusY = neckY + 0.32 * S + L.abacusH * 0.5;
        const abacus = markNamedPart(makeMesh(
            'doric_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 1.06, L.abacusH * 1.15, L.abacusD * 1.06, 0.04 * S, 2, 2.5)),
            matMarble
        ));
        abacus.position.set(0, abacusY, 0);
        animGroup.add(abacus);

        const crownPlinthY = abacusY + L.abacusH * 0.57 + 0.07 * S;
        const crownPlinth = markNamedPart(makeMesh(
            'doric_crown_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.14 * S, 0.92 * S, 0.03 * S, 2, 2.5)),
            matBronze
        ));
        crownPlinth.position.set(0, crownPlinthY, 0);
        animGroup.add(crownPlinth);

        const topMedallionMat = makeCanvasDecal('mat_doric_medallion', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.plinthStone, primaryColor: pal.bronze, accentColor: glowHex
            });
        }, {
            width: 512, height: 512, roughness: 0.34, metalness: 0.26, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.0, nightUseAccent: true
        });
        mountSurfaceDecal('doric_top_medallion', crownPlinth, topMedallionMat, [0.68 * S, 0.68 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        topMountY = crownPlinthY + 0.07 * S;
    } else {
        const fracGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rShaftTop * 1.02, {
            wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.8, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 41
        })));
        const fractureCap = markNamedPart(makeMesh('ruin_fracture_cap', fracGeo, matMarbleTrim));
        fractureCap.position.set(0, shaftTopY + 0.04 * S, 0);
        fractureCap.rotation.z = 0.22;
        animGroup.add(fractureCap);

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.14 * S, 0.12 * S],
            [0.11 * S, 0.34 * S],
            [0, 0.48 * S]
        ], 6)));
        const runeShard = markNamedPart(makeMesh('ruin_core_shard', shardGeo, matGlow, false));
        runeShard.position.set(-0.04 * S, shaftTopY + 0.06 * S, 0.04 * S);
        runeShard.rotation.set(0.14, 0.4, -0.18);
        animGroup.add(runeShard);
        shardGeo.dispose();

        const fallenDrum = markNamedPart(makeMesh(
            'ruin_fallen_drum',
            makeLatheProfile([
                [0, 0],
                [0.34 * S, 0],
                [0.35 * S, 0.12 * S],
                [0.33 * S, 0.52 * S],
                [0, 0.52 * S]
            ], 16),
            matMarble
        ));
        fallenDrum.position.set(0.62 * S, L.plinthH + 0.28 * S, 0.56 * S);
        fallenDrum.rotation.set(Math.PI * 0.44, 0.52, -0.18);
        animGroup.add(fallenDrum);

        const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
            wSeg: 8, hSeg: 6, amp: 0.20, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 73
        })));
        for (const [ri, rx, rz, ry] of [
            [1, 0.72 * S, 0.14 * S, 0.4],
            [2, 0.28 * S, 0.74 * S, 1.3],
            [3, -0.68 * S, -0.58 * S, 2.2]
        ]) {
            const rb = makeMesh(`ruin_rubble_${ri}`, rubbleGeo, matMarbleTrim);
            rb.position.set(rx, L.plinthH + 0.08 * S, rz);
            rb.rotation.y = ry;
            animGroup.add(rb);
        }
        rubbleGeo.dispose();

        topMountY = shaftTopY + 0.46 * S;
    }

    if (hasCoralAndVines) {
        const vineY0 = shaftBaseY + 0.08 * S;
        const vineY1 = shaftBaseY + L.shaftH * 0.84;
        const kelpGeo = wrapRibbonOnSurface(
            (y) => evalShaftRadius(y - shaftBaseY) + 0.022 * S,
            vineY0, vineY1,
            { turns: 1.55, samples: 34, width: 0.11 * S, thickness: 0.032 * S, embed: 0.008 * S, startDeg: 28, profile: 'strap' }
        );
        const kelpVine = markNamedPart(makeMesh('atlantis_kelp_vine', kelpGeo, matKelp));
        animGroup.add(kelpVine);

        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.06 * S, 0.34 * S, 0.04 * S], r: [0.11 * S, 0.07 * S] },
            { op: 'add', a: [0.02 * S, 0.14 * S, 0.02 * S], b: [-0.18 * S, 0.42 * S, 0.10 * S], r: [0.08 * S, 0.055 * S] },
            { op: 'add', a: [0.04 * S, 0.18 * S, 0], b: [0.22 * S, 0.38 * S, -0.08 * S], r: [0.08 * S, 0.05 * S] },
            { op: 'sub', pos: [0.04 * S, 0.24 * S, 0.09 * S], r: 0.04 * S }
        ], { resolution: 18, blend: 0.08 * S, noiseAmp: 0.015 * S, seed: 19 });

        const coralA = markNamedPart(makeMesh('plinth_coral_cluster_l', coralGeo, matCoral));
        coralA.position.set(-0.68 * S, L.plinthH - 0.02 * S, 0.64 * S);
        coralA.rotation.y = 0.45 + (rand() - 0.5) * 0.12;
        animGroup.add(coralA);

        const coralB = makeMesh('plinth_coral_cluster_b', coralGeo, matCoral);
        coralB.position.set(0.64 * S, L.plinthH - 0.02 * S, -0.66 * S);
        coralB.rotation.y = -2.1;
        coralB.scale.set(0.82, 0.78, 0.82);
        animGroup.add(coralB);
        coralGeo.dispose();

        const bulbGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });
        for (const [bi, bx, by, bz] of [
            [1, -0.80 * S, L.plinthH + 0.38 * S, 0.72 * S],
            [2, -0.52 * S, L.plinthH + 0.34 * S, 0.58 * S],
            [3, 0.72 * S, L.plinthH + 0.28 * S, -0.72 * S]
        ]) {
            const bulb = makeMesh(`coral_glow_bulb_${bi}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, by, bz);
            animGroup.add(bulb);
        }
        bulbGeo.dispose();

        const amphoraGeo = makeLatheProfile([
            [0, 0],
            [0.09 * S, 0],
            [0.17 * S, 0.16 * S],
            [0.15 * S, 0.32 * S],
            [0.07 * S, 0.42 * S],
            [0.10 * S, 0.48 * S],
            [0.06 * S, 0.48 * S],
            [0, 0.44 * S]
        ], 14);
        const amphora = markNamedPart(makeMesh('sunken_amphora_prop', amphoraGeo, matBronze));
        amphora.position.set(0.70 * S, L.plinthH + 0.08 * S, 0.62 * S);
        amphora.rotation.set(0.32, -0.55, -0.42);
        animGroup.add(amphora);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, topMountY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, shaftBaseY + L.shaftH * 0.5, evalShaftRadius(L.shaftH * 0.5) + 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinthBase, stepMid, pedestal], {
        name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(shaftCore, {
        name: 'col_pillar_shaft', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}