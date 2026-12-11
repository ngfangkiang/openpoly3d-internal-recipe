// Asset: pirate_crows_nest | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Pirate ship masthead lookout basket with timber plinth, ratlines, brass lantern, swivel spyglass & skinned pennant.
// Archetype: #15 nature_structure | Rig: static_diorama | PBR: vinyl_chibi maritime diorama

export const meta = {
    id: 'pirate_crows_nest',
    name: 'Pirate Crow\'s Nest',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lookout_platform', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['pirate', 'nautical', 'crows_nest', 'mast', 'lookout', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'crimson_corsair', 'royal_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        hasSpyglassAndLantern: { type: 'boolean', group: 'structure', default: true },
        hasJollyFlag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Lookout', values: { colorway: 'weathered_oak', accentColor: '', mastHeight: 4.8, hasSpyglassAndLantern: true, hasJollyFlag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sloop Masthead', values: { colorway: 'weathered_oak', accentColor: '', mastHeight: 3.8, hasSpyglassAndLantern: false, hasJollyFlag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Galleon Mainmast', values: { colorway: 'crimson_corsair', accentColor: '', mastHeight: 5.8, hasSpyglassAndLantern: true, hasJollyFlag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Harbor Night Watch', values: { colorway: 'royal_navy', accentColor: '#FF9E2C', mastHeight: 4.8, hasSpyglassAndLantern: true, hasJollyFlag: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Pennant Mast', values: { colorway: 'crimson_corsair', accentColor: '#FF3B6B', mastHeight: 5.3, hasSpyglassAndLantern: false, hasJollyFlag: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_ship_cannon', 'harbor_dock_pier', 'wooden_rum_barrel', 'treasure_chest_pirate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, mountPivotAtLocal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'crimson_corsair', 'royal_navy'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 3.8, 5.8, 4.8);
    const hasSpyglassAndLantern = options.hasSpyglassAndLantern !== undefined ? Boolean(options.hasSpyglassAndLantern) : true;
    const hasJollyFlag = options.hasJollyFlag !== undefined ? Boolean(options.hasJollyFlag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasSpyglassAndLantern, hasJollyFlag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: { wood: '#9C6B3F', darkWood: '#6E4726', trim: '#7A5434', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', rope: '#C8A977', glow: '#FF9E2C' },
        crimson_corsair: { wood: '#8B5836', darkWood: '#52301C', trim: '#6B3D24', iron: '#323740', brass: '#E0AE52', cloth: '#A82636', rope: '#C4A16C', glow: '#FF9E2C' },
        royal_navy: { wood: '#8F6A4A', darkWood: '#59422E', trim: '#465466', iron: '#38424F', brass: '#DFB256', cloth: '#2F6FD6', rope: '#D1BA8E', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.35 * S,
        plinthH: 0.24 * S,
        plinthD: 2.35 * S,
        mastTotalH: mastHeight * S,
        rMastBase: 0.25 * S,
        rMastMid: 0.19 * S,
        rMastTop: 0.12 * S,
        nestFloorY: (mastHeight * 0.62) * S,
        nestH: 0.96 * S,
        rNestBot: 0.78 * S,
        rNestTop: 0.94 * S,
        staveCount: 12,
        flagY: (mastHeight * 0.90) * S,
        flagW: 1.28 * S,
        flagH: 0.54 * S,
        hasSpyglassAndLantern,
        hasJollyFlag
    });

    const matWood = makeMat('mat_nest_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_nest_wood_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_nest_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.03
    });
    const matRope = makeMat('mat_nest_rope', 'secondary_trim', {
        color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matFlag = makeMat('mat_nest_flag', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_nest_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_nest_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_nest_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_nest_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_wood) matByName.mat_nest_wood.color.set(p.wood);
        if (matByName.mat_nest_wood_dark) matByName.mat_nest_wood_dark.color.set(p.darkWood);
        if (matByName.mat_nest_trim) matByName.mat_nest_trim.color.set(p.trim);
        if (matByName.mat_nest_flag) matByName.mat_nest_flag.color.set(p.cloth);
        if (matByName.mat_nest_iron) matByName.mat_nest_iron.color.set(p.iron);
        if (matByName.mat_nest_brass) matByName.mat_nest_brass.color.set(p.brass);
        if (matByName.mat_nest_lantern_glow) {
            matByName.mat_nest_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_nest_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_nest_lantern_glow, g, 1.65);
        }
    });

    const ringPts = (rad, yVal, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, yVal, Math.sin(a) * rad]);
        }
        return pts;
    };

    const evalMastR = (yVal) => {
        const t = clamp(yVal / L.mastTotalH, 0, 1, 0);
        if (t < 0.62) {
            const u = t / 0.62;
            return L.rMastBase + (L.rMastMid - L.rMastBase) * u;
        }
        const u = (t - 0.62) / 0.38;
        return L.rMastMid + (L.rMastTop - L.rMastMid) * u;
    };

    // 1. Deck Plinth & Mast Step Collar
    const plinth = markNamedPart(makeMesh('deck_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45, 0.96), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckInset = makeMesh('deck_plank_cap', makeRoundedBox(L.plinthW - 0.14 * S, 0.04 * S, L.plinthD - 0.14 * S, 0.015 * S, 1, 2.5), matWood);
    deckInset.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(deckInset);
    const deckTopY = L.plinthH + 0.03 * S;

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cb = makeMesh(`deck_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
            cb.position.set(sx * (L.plinthW * 0.44), L.plinthH - 0.02 * S, sz * (L.plinthD * 0.44));
            animGroup.add(cb);
        }
    }
    cornerGeo.dispose();

    const stepCollarGeo = makeLatheProfile([
        [0, 0], [L.rMastBase + 0.18 * S, 0], [L.rMastBase + 0.16 * S, 0.12 * S],
        [L.rMastBase + 0.09 * S, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(12, 8));
    const stepCollar = markNamedPart(makeMesh('mast_step_collar', stepCollarGeo, matWoodDark));
    stepCollar.position.set(0, deckTopY - 0.02 * S, 0);
    animGroup.add(stepCollar);

    const stepBand = makeMesh('mast_step_iron_band', makeTaperedTube(ringPts(L.rMastBase + 0.145 * S, deckTopY + 0.11 * S, 16), 0.028 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.8 }), matIron);
    animGroup.add(stepBand);

    // Asymmetric deck clutter (clamped strictly inside plinth bounds)
    const rKeg = 0.22 * S;
    const kegH = 0.52 * S;
    const kegX = -0.62 * S, kegZ = 0.56 * S;
    const kegGeo = makeLatheProfile([
        [0, 0], [rKeg * 0.82, 0], [rKeg, kegH * 0.35], [rKeg, kegH * 0.65],
        [rKeg * 0.82, kegH], [rKeg * 0.74, kegH], [rKeg * 0.74, kegH - 0.03 * S], [0, kegH - 0.03 * S]
    ], lodSeg(12, 8));
    const deckKeg = markNamedPart(makeMesh('deck_rum_keg', kegGeo, matWood));
    deckKeg.position.set(kegX, deckTopY - 0.01 * S, kegZ);
    animGroup.add(deckKeg);
    for (const [hi, hy] of [[1, 0.14], [2, 0.86]]) {
        const hoop = makeMesh(`keg_hoop_${hi}`, makeTaperedTube(ringPts(rKeg * 0.94, deckTopY + kegH * hy, 14), 0.014 * S, 18, 6, { closed: true, profile: 'strap', aspect: 1.6 }), matIron);
        hoop.position.set(kegX, 0, kegZ);
        animGroup.add(hoop);
    }

    const deckCoilX = 0.58 * S, deckCoilZ = -0.54 * S;
    for (let c = 0; c < 3; c++) {
        const coil = makeMesh(`deck_rope_coil_${c + 1}`, makeTaperedTube(ringPts((0.26 - c * 0.045) * S, deckTopY + 0.03 * S + c * 0.048 * S, 16), 0.034 * S, 22, 6, { closed: true }), matRope);
        coil.position.set(deckCoilX, 0, deckCoilZ);
        animGroup.add(coil);
    }

    // 2. Main Tapered Ship Mast & Hoops
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMastBase, 0],
        [L.rMastBase * 0.96, L.mastTotalH * 0.18],
        [L.rMastMid, L.nestFloorY],
        [L.rMastMid * 0.88, L.nestFloorY + L.nestH * 0.65],
        [L.rMastTop, L.mastTotalH - 0.08 * S],
        [L.rMastTop * 0.82, L.mastTotalH],
        [0, L.mastTotalH]
    ], lodSeg(14, 10));
    const mastMesh = markNamedPart(makeMesh('main_ship_mast', mastGeo, matWood));
    mastMesh.position.set(0, deckTopY - 0.06 * S, 0);
    animGroup.add(mastMesh);

    const rivetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0, 0.022 * S]], 8);
    for (const [hi, frac] of [[1, 0.24], [2, 0.44], [3, 0.84]]) {
        const hy = L.mastTotalH * frac;
        const rHoop = evalMastR(hy) + 0.014 * S;
        const hoop = makeMesh(`mast_iron_hoop_${hi}`, makeTaperedTube(ringPts(rHoop, hy, 16), 0.022 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.9 }), matIron);
        animGroup.add(hoop);
    }

    const lashGeo = wrapRibbonOnSurface((y) => evalMastR(y), L.nestFloorY - 0.48 * S, L.nestFloorY - 0.20 * S, {
        turns: 5, samples: 48, thickness: 0.028 * S, width: 0.036 * S, embed: 0.008 * S, profile: 'round'
    });
    const mastLashing = makeMesh('mast_rope_lashing', lashGeo, matRope);
    animGroup.add(mastLashing);

    // 3. Crosstrees & Diagonal Support Knee Struts
    const crossTreeY = L.nestFloorY - 0.14 * S;
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rNestBot * 1.88, 0.15 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    const crossBeamX = markNamedPart(makeMesh('crosstree_beam_x', crossBeamGeo, matWoodDark));
    crossBeamX.position.set(0, crossTreeY, 0);
    animGroup.add(crossBeamX);

    const crossBeamZ = makeMesh('crosstree_beam_z', crossBeamGeo, matWoodDark);
    crossBeamZ.position.set(0, crossTreeY - 0.012 * S, 0);
    crossBeamZ.rotation.y = Math.PI * 0.5;
    animGroup.add(crossBeamZ);
    crossBeamGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rA = evalMastR(L.nestFloorY - 0.72 * S) - 0.02 * S;
        const rB = L.rNestBot * 0.84;
        makeStrutBetween(
            `nest_knee_strut_${k + 1}`,
            [Math.cos(ang) * rA, L.nestFloorY - 0.72 * S, Math.sin(ang) * rA],
            [Math.cos(ang) * rB, L.nestFloorY - 0.06 * S, Math.sin(ang) * rB],
            [0.052 * S, 0.044 * S], matWoodDark, { parent: animGroup, embed: 0.035 * S }
        );
    }

    // 4. Ratline Rope Ladder (Left -X side from deck up to crow's nest rim)
    const ladderBotX = -L.plinthW * 0.36;
    const ladderTopX = -L.rNestBot * 0.90;
    const ladderHalfSpanZ = 0.24 * S;
    const ladderTopY = L.nestFloorY + 0.06 * S;
    for (const [si, sz] of [[1, -ladderHalfSpanZ], [2, ladderHalfSpanZ]]) {
        const shroudGeo = makeTaperedTube([
            [ladderBotX, deckTopY - 0.02 * S, sz],
            [(ladderBotX + ladderTopX) * 0.5 - 0.04 * S, (deckTopY + ladderTopY) * 0.5, sz * 0.96],
            [ladderTopX, ladderTopY, sz * 0.86]
        ], 0.024 * S, 14, 6);
        animGroup.add(makeMesh(`ratline_shroud_${si}`, shroudGeo, matRope));
    }
    const rungCount = Math.max(5, Math.round(L.nestFloorY / (0.48 * S)));
    for (let r = 1; r <= rungCount; r++) {
        const t = r / (rungCount + 1);
        const rx = ladderBotX + (ladderTopX - ladderBotX) * t - Math.sin(t * Math.PI) * 0.035 * S;
        const ry = deckTopY + (ladderTopY - deckTopY) * t;
        const halfZ = ladderHalfSpanZ * (1 - 0.14 * t);
        makeStrutBetween(
            `ratline_rung_${r}`,
            [rx, ry, -halfZ], [rx, ry, halfZ],
            0.020 * S, matTrim, { parent: animGroup, embed: 0.018 * S }
        );
    }

    // 5. Hollow Crow's Nest Lookout Basket (Floor + 12 Flared Staves + Iron Hoops + Handrail)
    const nestFloorGeo = makeLatheProfile([
        [0, 0], [L.rNestBot + 0.04 * S, 0], [L.rNestBot + 0.06 * S, 0.06 * S],
        [L.rNestBot + 0.02 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(16, 12));
    const nestFloor = markNamedPart(makeMesh('crows_nest_floor', nestFloorGeo, matWoodDark));
    nestFloor.position.set(0, L.nestFloorY - 0.06 * S, 0);
    animGroup.add(nestFloor);
    const nestFloorTopY = L.nestFloorY + 0.06 * S;

    const staveTilt = Math.atan2(L.rNestTop - L.rNestBot, L.nestH);
    const staveLen = Math.hypot(L.rNestTop - L.rNestBot, L.nestH);
    const staveW = (2 * Math.PI * ((L.rNestBot + L.rNestTop) * 0.5) / L.staveCount) * 0.88;
    const staveGeo = makeRoundedBox(staveW, staveLen, 0.085 * S, 0.018 * S, 1, 2.5, 1.08);
    const rNestMid = (L.rNestBot + L.rNestTop) * 0.5;
    for (let i = 0; i < L.staveCount; i++) {
        const ang = (i / L.staveCount) * Math.PI * 2;
        const stave = makeMesh(`nest_stave_${i + 1}`, staveGeo, i % 3 === 0 ? matTrim : matWood);
        stave.position.set(Math.sin(ang) * rNestMid, L.nestFloorY + L.nestH * 0.5, Math.cos(ang) * rNestMid);
        stave.rotation.set(0, ang, 0);
        stave.rotateX(staveTilt + (rand() - 0.5) * 0.03);
        stave.rotateZ((rand() - 0.5) * 0.025);
        animGroup.add(stave);
    }
    staveGeo.dispose();

    for (const [hi, frac] of [[1, 0.22], [2, 0.78]]) {
        const hy = L.nestFloorY + L.nestH * frac;
        const rHoop = L.rNestBot + (L.rNestTop - L.rNestBot) * frac + 0.056 * S;
        const hoop = markNamedPart(makeMesh(`nest_iron_hoop_${hi}`, makeTaperedTube(ringPts(rHoop, hy, 24), 0.024 * S, 32, 6, { closed: true, profile: 'strap', aspect: 2.1 }), matIron));
        animGroup.add(hoop);
        for (let rv = 0; rv < 6; rv++) {
            const ra = (rv / 6) * Math.PI * 2 + (hi === 1 ? 0 : Math.PI / 6);
            const rMesh = makeMesh(`nest_hoop_rivet_${hi}_${rv + 1}`, rivetGeo, matBrass, false);
            rMesh.position.set(Math.sin(ra) * (rHoop + 0.012 * S), hy, Math.cos(ra) * (rHoop + 0.012 * S));
            rMesh.rotation.set(0, ra, 0);
            rMesh.rotateX(Math.PI * 0.5);
            animGroup.add(rMesh);
        }
    }
    rivetGeo.dispose();

    const handrailY = L.nestFloorY + L.nestH + 0.03 * S;
    const handrail = markNamedPart(makeMesh('crows_nest_handrail', makeTaperedTube(ringPts(L.rNestTop + 0.01 * S, handrailY, 24), 0.058 * S, 32, 8, { closed: true }), matWoodDark));
    animGroup.add(handrail);

    // 6. Front 512px Maritime Compass Emblem Plaque
    const plaqueW = 0.56 * S, plaqueH = 0.56 * S;
    const plaqueY = L.nestFloorY + L.nestH * 0.52;
    const plaqueZ = L.rNestBot + (L.rNestTop - L.rNestBot) * 0.52 + 0.08 * S;
    const plaqueMesh = markNamedPart(makeMesh('nest_compass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.08 * S, 0.025 * S, 2, 2.4)), matWoodDark));
    plaqueMesh.position.set(0, plaqueY, plaqueZ);
    plaqueMesh.rotation.x = staveTilt;
    animGroup.add(plaqueMesh);

    const compassMat = makeCanvasDecal('mat_nest_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#2B3745', primaryColor: '#E6B84C', accentColor: '#C93B4B' });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('nest_compass_emblem', plaqueMesh, compassMat, [plaqueW * 0.84, plaqueH * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Interior lookout gear (visible from top_down)
    const intCrate = makeMesh('nest_interior_crate', makeRoundedBox(0.32 * S, 0.26 * S, 0.28 * S, 0.02 * S, 1, 2.5), matTrim);
    intCrate.position.set(0.36 * S, nestFloorTopY + 0.12 * S, -0.32 * S);
    intCrate.rotation.y = 0.42;
    animGroup.add(intCrate);

    const intCoil = makeMesh('nest_interior_rope', makeTaperedTube(ringPts(0.15 * S, nestFloorTopY + 0.025 * S, 12), 0.026 * S, 16, 6, { closed: true }), matRope);
    intCoil.position.set(-0.40 * S, 0, -0.26 * S);
    animGroup.add(intCoil);

    // 7. Optional Hero Asymmetric Accents: Hanging Brass Lantern + Swivel Spyglass
    if (L.hasSpyglassAndLantern) {
        // Hanging Brass Harbor Lantern on front-right (+X, +Z)
        const lanAng = Math.PI * 0.26;
        const lanBaseX = Math.sin(lanAng) * (L.rNestTop - 0.02 * S);
        const lanBaseZ = Math.cos(lanAng) * (L.rNestTop - 0.02 * S);
        const lanOutX = Math.sin(lanAng) * (L.rNestTop + 0.42 * S);
        const lanOutZ = Math.cos(lanAng) * (L.rNestTop + 0.42 * S);
        const hookY = handrailY + 0.34 * S;

        const armGeo = makeTaperedTube([
            [lanBaseX, handrailY - 0.12 * S, lanBaseZ],
            [lanBaseX, handrailY + 0.28 * S, lanBaseZ],
            [(lanBaseX + lanOutX) * 0.5, hookY + 0.06 * S, (lanBaseZ + lanOutZ) * 0.5],
            [lanOutX, hookY, lanOutZ]
        ], 0.026 * S, 16, 6);
        animGroup.add(makeMesh('lantern_crane_bracket', armGeo, matIron));

        const lanTopY = hookY - 0.14 * S;
        makeStrutBetween('lantern_chain_link', [lanOutX, hookY, lanOutZ], [lanOutX, lanTopY, lanOutZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const rLantern = 0.13 * S;
        const lanH = 0.34 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.15, 0], [rLantern * 0.85, 0.07 * S], [rLantern * 0.35, 0.11 * S], [0, 0.12 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('harbor_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanOutX, lanTopY - 0.10 * S, lanOutZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.72, 0], [rLantern * 1.05, 0.05 * S], [rLantern * 0.92, 0.08 * S], [0, 0.08 * S]
        ], 10);
        const lanBase = makeMesh('harbor_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanOutX, lanTopY - 0.10 * S - lanH, lanOutZ);
        animGroup.add(lanBase);

        const lanCoreGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.42, 0.03 * S], [rLantern * 0.50, lanH * 0.48], [rLantern * 0.22, lanH * 0.80], [0, lanH * 0.88]
        ], 10);
        const lanCore = markNamedPart(makeMesh('harbor_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanOutX, lanTopY - 0.06 * S - lanH, lanOutZ);
        animGroup.add(lanCore);

        const lanGlassGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.82, 0], [rLantern * 0.88, lanH * 0.5], [rLantern * 0.82, lanH * 0.86], [0, lanH * 0.86]
        ], 12);
        const lanGlass = makeMesh('harbor_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanOutX, lanTopY - 0.06 * S - lanH, lanOutZ);
        animGroup.add(lanGlass);

        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = lanOutX + Math.cos(ca) * (rLantern * 0.95);
            const cz = lanOutZ + Math.sin(ca) * (rLantern * 0.95);
            makeStrutBetween(`lantern_cage_${c + 1}`, [cx, lanTopY - 0.08 * S, cz], [cx, lanTopY - 0.06 * S - lanH, cz], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        // Swivel Brass Spyglass on front-left (-X, +Z) handrail
        const spyAng = -Math.PI * 0.24;
        const spyX = Math.sin(spyAng) * L.rNestTop;
        const spyZ = Math.cos(spyAng) * L.rNestTop;
        const spyMountY = handrailY + 0.16 * S;
        makeStrutBetween('spyglass_yoke_post', [spyX, handrailY - 0.02 * S, spyZ], [spyX, spyMountY, spyZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const spyGeo = makeLatheProfile([
            [0, -0.26 * S], [0.032 * S, -0.26 * S], [0.036 * S, -0.10 * S],
            [0.048 * S, -0.09 * S], [0.052 * S, 0.12 * S],
            [0.066 * S, 0.13 * S], [0.072 * S, 0.34 * S], [0.062 * S, 0.36 * S], [0, 0.36 * S]
        ], 12);
        spyGeo.rotateX(Math.PI * 0.5);
        const spyglass = markNamedPart(makeMesh('brass_spyglass', spyGeo, matBrass));
        spyglass.position.set(spyX, spyMountY + 0.03 * S, spyZ);
        spyglass.rotation.set(0.16, spyAng, 0);
        animGroup.add(spyglass);
    }

    // 8. Topmast Finial & Optional Skinned Pirate Pennant
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rMastTop * 1.15, 0], [L.rMastTop * 1.38, 0.08 * S],
        [L.rMastTop * 1.15, 0.17 * S], [0.035 * S, 0.25 * S], [0, 0.27 * S]
    ], 12);
    const mastFinial = markNamedPart(makeMesh('mast_brass_finial', finialGeo, matBrass));
    mastFinial.position.set(0, deckTopY - 0.06 * S + L.mastTotalH - 0.02 * S, 0);
    animGroup.add(mastFinial);

    if (L.hasJollyFlag) {
        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [evalMastR(L.flagY) - 0.015 * S, L.flagY, 0], {
            role: 'flag_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
        });

        const flagGeo = makeSubdividedSheet(L.flagH, L.flagW, 0.022 * S, {
            segX: 4, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.38,
            curveZ: 0.16 * S, pleatAmp: 0.045 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('pirate_pennant_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
            for (const bone of flagRig.bones) {
                registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-24, 24], z: [-14, 14] } });
            }
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, deckTopY - 0.06 * S + L.mastTotalH + 0.25 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, nestFloorTopY, L.rMastMid + 0.34 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_nest_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_nest_mast', type: 'capsule', parentNode: animGroup,
        center: [0, deckTopY + L.mastTotalH * 0.5, 0], radius: L.rMastBase, height: L.mastTotalH, axis: 'y', layer: 'architecture'
    });
    addCollider({
        name: 'col_nest_basket', type: 'box', parentNode: animGroup,
        center: [0, L.nestFloorY + L.nestH * 0.5, 0], halfExtents: [L.rNestTop, L.nestH * 0.55, L.rNestTop], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}