// Asset: log_cabin_wall_segment | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, flat X mating faces, continuous world-height AO)
// Rig: static_diorama | 3-Tier Facade (River-Stone Plinth -> Stacked Logs & Window -> Eave/Rafter Cornice)

export const meta = {
    id: 'log_cabin_wall_segment',
    name: 'Log Cabin Wall Segment',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['cabin', 'log', 'wood', 'wall', 'modular', 'cottage', 'timber', 'rustic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_hearth', options: ['pine_hearth', 'cedar_lodge', 'frost_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        logCourses: { type: 'number', group: 'proportion', default: 10, min: 8, max: 12, step: 1 },
        hasWindowAndLantern: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'eave_beam', options: ['eave_beam', 'dentil_rafter', 'flat_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Pine Hearth Window Wall',
            values: { colorway: 'pine_hearth', accentColor: '', wallHeight: 3.0, logCourses: 10, hasWindowAndLantern: true, topTrimStyle: 'eave_beam', nightMode: false }
        },
        compact_min: {
            label: 'Low Solid Timber Wall',
            values: { colorway: 'pine_hearth', accentColor: '', wallHeight: 2.6, logCourses: 8, hasWindowAndLantern: false, topTrimStyle: 'flat_cap', nightMode: false }
        },
        grand_max: {
            label: 'Tall Cedar Rafter Wall',
            values: { colorway: 'cedar_lodge', accentColor: '', wallHeight: 3.4, logCourses: 12, hasWindowAndLantern: true, topTrimStyle: 'dentil_rafter', nightMode: false }
        },
        night_or_state: {
            label: 'Warm Lit Cabin Night',
            values: { colorway: 'pine_hearth', accentColor: '#FF9E2C', wallHeight: 3.0, logCourses: 10, hasWindowAndLantern: true, topTrimStyle: 'dentil_rafter', nightMode: true }
        },
        alt_silhouette: {
            label: 'Frosted Solid Log Wall',
            values: { colorway: 'frost_timber', accentColor: '#7FD8FF', wallHeight: 3.2, logCourses: 11, hasWindowAndLantern: false, topTrimStyle: 'eave_beam', nightMode: false }
        }
    },
    relatedAssets: [
        'log_cabin_doorway_segment',
        'log_cabin_corner_pillar',
        'log_cabin_pitched_roof',
        'rustic_campfire_hearth'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_hearth', 'cedar_lodge', 'frost_timber'], 'pine_hearth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const logCourses = clampInt(options.logCourses, 8, 12, 10);
    const hasWindowAndLantern = options.hasWindowAndLantern !== undefined ? Boolean(options.hasWindowAndLantern) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['eave_beam', 'dentil_rafter', 'flat_cap'], 'eave_beam');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, logCourses, hasWindowAndLantern, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pine_hearth: {
            log: '#9C6B3F', trim: '#6E4726', stone: '#7A828E', stoneAlt: '#636B77',
            chinking: '#DFD4BE', iron: '#3A414A', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        cedar_lodge: {
            log: '#8A4E2F', trim: '#59301C', stone: '#7C746B', stoneAlt: '#615A52',
            chinking: '#E3D7C2', iron: '#343941', brass: '#D8A852', glass: '#95D6F0', glow: '#FFB14A'
        },
        frost_timber: {
            log: '#7D6A5A', trim: '#53463C', stone: '#8B97A6', stoneAlt: '#6D7988',
            chinking: '#EBF2F8', iron: '#38414C', brass: '#C7A96B', glass: '#A7E2FF', glow: '#7FD8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_hearth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.44;
    const sillH = 0.055;
    const corniceH = 0.20;
    const yBase = dadoH + sillH;
    const yTop = wallHeight - corniceH;
    const logSpanH = yTop - yBase;
    const courseH = logSpanH / logCourses;
    const winH = clamp(logSpanH * 0.44, 0.84, 1.04, 0.94);
    const winCenterY = yBase + logSpanH * 0.50;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH,
        sillH,
        corniceH,
        yBase,
        yTop,
        logSpanH,
        courseH,
        logH: courseH * 0.88,
        winW: 0.86,
        winH,
        winCenterY,
        winBotY: winCenterY - winH * 0.5,
        winTopY: winCenterY + winH * 0.5,
        insetW: 1.994,
        smooth: roleProfile.smoothness || 2.35
    });

    const matLog = makeMat('mat_cabin_log', 'wood_natural', {
        color: pal.log, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', normalScale: 0.55,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrimWood = makeMat('mat_cabin_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.45,
        aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.6,
        aoYRange: [0, L.wallH]
    });
    const matStoneAlt = makeMat('mat_cabin_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.55,
        aoYRange: [0, L.wallH]
    });
    const matChinking = makeMat('mat_cabin_chinking', 'stone_mineral', {
        color: pal.chinking, roughness: 0.90, metalness: 0.0,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.74, depthWrite: false,
        emissive: nightMode ? glowHex : '#000000',
        emissiveIntensity: nightMode ? 1.10 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_cabin_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_hearth;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_stone_alt) matByName.mat_cabin_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_cabin_chinking) matByName.mat_cabin_chinking.color.set(p.chinking);
        if (matByName.mat_cabin_iron) matByName.mat_cabin_iron.color.set(p.iron);
        if (matByName.mat_cabin_brass) matByName.mat_cabin_brass.color.set(p.brass);
        if (matByName.mat_cabin_glass) {
            matByName.mat_cabin_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_cabin_glass, '#000000', 0.0);
            setNightEmissive(matByName.mat_cabin_glass, gHex, 1.10);
        }
        if (matByName.mat_cabin_lantern_glow) {
            matByName.mat_cabin_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_cabin_lantern_glow, gHex, 0.35);
            setNightEmissive(matByName.mat_cabin_lantern_glow, gHex, 1.65);
        }
    });

    // --- TIER 1: River-Stone Foundation Plinth ---
    const plinth = markNamedPart(makeMesh(
        'wall_stone_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinth);

    const plinthSill = markNamedPart(makeMesh(
        'wall_plinth_sill',
        makeRoundedBox(L.insetW, L.sillH, L.wallD + 0.085, 0.012, { segments: 2, smoothness: 2.4 }),
        matTrimWood
    ));
    plinthSill.position.set(0, L.dadoH + L.sillH * 0.5, 0);
    animGroup.add(plinthSill);

    const stoneSpec = [
        [-0.68, 0.14, 1, 0.30, 0.15], [-0.18, 0.28, 1, 0.28, 0.14], [0.36, 0.15, 1, 0.32, 0.15],
        [0.72, 0.30, 1, 0.24, 0.13], [-0.56, 0.27, -1, 0.30, 0.14], [0.06, 0.15, -1, 0.34, 0.15],
        [0.64, 0.28, -1, 0.28, 0.14]
    ];
    for (let i = 0; i < stoneSpec.length; i++) {
        const [sx, sy, szDir, sw, sh] = stoneSpec[i];
        const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, 0.036, 0.012, 1, 2.3));
        const st = makeMesh(`plinth_stone_${i + 1}`, sGeo, i % 2 === 0 ? matStoneAlt : matStone);
        st.position.set(sx, sy, szDir * ((L.wallD + 0.06) * 0.5 + 0.008));
        st.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(st);
        sGeo.dispose();
    }

    // --- TIER 2: Stacked Horizontal Logs + Chinking ---
    const logR = Math.min(L.logH * 0.44, L.wallD * 0.38);
    const fullLogGeo = makeRoundedBox(L.wallW, L.logH, L.wallD, logR, { segments: 2, smoothness: 2.2, flatAxes: ['x'] });
    const sideW = (L.wallW - L.winW) * 0.5;
    const halfLogGeo = makeRoundedBox(sideW, L.logH, L.wallD, logR, { segments: 2, smoothness: 2.2, flatAxes: ['x'] });
    const fullChinkGeo = makeRoundedBox(L.insetW, L.courseH * 0.28, L.wallD - 0.058, 0.006, 1, 2.5);
    const halfChinkGeo = makeRoundedBox(sideW - 0.006, L.courseH * 0.28, L.wallD - 0.058, 0.006, 1, 2.5);

    let firstLogMesh = null;
    for (let i = 0; i < logCourses; i++) {
        const cy = L.yBase + (i + 0.5) * L.courseH;
        const inWindowBand = hasWindowAndLantern && (cy + L.logH * 0.45 > L.winBotY) && (cy - L.logH * 0.45 < L.winTopY);

        if (inWindowBand) {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const hl = makeMesh(`log_course_${i + 1}_${tag}`, halfLogGeo, matLog);
                hl.position.set(sgn * (L.wallW * 0.5 - sideW * 0.5), cy, 0);
                animGroup.add(hl);
            }
        } else {
            const fl = makeMesh(`log_course_${i + 1}`, fullLogGeo, matLog);
            fl.position.set(0, cy, 0);
            if (!firstLogMesh) firstLogMesh = markNamedPart(fl);
            animGroup.add(fl);
        }

        if (i < logCourses - 1) {
            const seamY = L.yBase + (i + 1) * L.courseH;
            const seamInWin = hasWindowAndLantern && seamY > L.winBotY + 0.02 && seamY < L.winTopY - 0.02;
            if (seamInWin) {
                for (const sgn of [-1, 1]) {
                    const tag = sgn > 0 ? 'l' : 'r';
                    const hc = makeMesh(`chinking_seam_${i + 1}_${tag}`, halfChinkGeo, matChinking);
                    hc.position.set(sgn * (L.wallW * 0.5 - sideW * 0.5), seamY, 0);
                    animGroup.add(hc);
                }
            } else {
                const fc = makeMesh(`chinking_seam_${i + 1}`, fullChinkGeo, matChinking);
                fc.position.set(0, seamY, 0);
                animGroup.add(fc);
            }
        }
    }
    fullLogGeo.dispose();
    halfLogGeo.dispose();
    fullChinkGeo.dispose();
    halfChinkGeo.dispose();

    // Inboard Vertical Timber Tie-Cleats & Wrought-Iron Bolts (Both Faces)
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.logSpanH - 0.02, L.wallD + 0.036, 0.012, 1, 2.5));
    const boltGeo = makeRoundedBox(0.032, 0.032, 0.022, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = markNamedPart(makeMesh(`timber_tie_cleat_${tag}`, cleatGeo, matTrimWood));
        cleat.position.set(sgn * 0.89, L.yBase + L.logSpanH * 0.5, 0);
        animGroup.add(cleat);

        for (const [bi, frac] of [[1, 0.22], [2, 0.78]]) {
            const by = L.yBase + L.logSpanH * frac;
            for (const fz of [-1, 1]) {
                const fTag = fz > 0 ? 'f' : 'b';
                const bolt = makeMesh(`cleat_bolt_${tag}_${bi}_${fTag}`, boltGeo, matIron);
                bolt.position.set(sgn * 0.89, by, fz * ((L.wallD + 0.036) * 0.5 + 0.008));
                animGroup.add(bolt);
            }
        }
    }
    cleatGeo.dispose();
    boltGeo.dispose();

    // --- STRUCTURE BRANCH: Recessed Cabin Window & Lantern vs. Solid Timber Brace & Plaque ---
    if (hasWindowAndLantern) {
        const casingGeo = makeRecessedPanel(L.winW + 0.05, L.winH + 0.05, 0.15, 0.062, 0.11, 0.010, { omitBack: true });
        const casingFront = markNamedPart(makeMesh('window_casing_front', casingGeo, matTrimWood));
        casingFront.position.set(0, L.winCenterY, 0.10);
        animGroup.add(casingFront);

        const casingBack = markNamedPart(makeMesh('window_casing_back', casingGeo, matTrimWood));
        casingBack.position.set(0, L.winCenterY, -0.10);
        casingBack.rotation.y = Math.PI;
        animGroup.add(casingBack);
        casingGeo.dispose();

        const winGlass = markNamedPart(makeMesh('window_glass_pane', makeRoundedBox(L.winW - 0.06, L.winH - 0.06, 0.022, 0.004, 1, 2.6), matGlass, false));
        winGlass.position.set(0, L.winCenterY, 0);
        animGroup.add(winGlass);

        // Stepped Z depths on crossing mullions prevent coplanar Z-fighting
        const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.038, L.winH - 0.06, 0.048, 0.006, 1, 2.5), matTrimWood);
        mullionV.position.set(0, L.winCenterY, 0);
        const mullionH = makeMesh('window_mullion_h', makeRoundedBox(L.winW - 0.06, 0.038, 0.036, 0.006, 1, 2.5), matTrimWood);
        mullionH.position.set(0, L.winCenterY, 0);
        animGroup.add(mullionV, mullionH);

        const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.064, 0.12, 0.012, 1, 2.5));
        const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.16, 0.088, L.wallD + 0.075, 0.014, 1, 2.5));
        for (const fz of [-1, 1]) {
            const fTag = fz > 0 ? 'front' : 'back';
            const sill = makeMesh(`window_sill_${fTag}`, sillGeo, matTrimWood);
            sill.position.set(0, L.winBotY - 0.025, fz * (L.wallD * 0.5 + 0.042));
            animGroup.add(sill);
        }
        const lintel = markNamedPart(makeMesh('window_lintel', lintelGeo, matTrimWood));
        lintel.position.set(0, L.winTopY + 0.038, 0);
        animGroup.add(lintel);
        sillGeo.dispose();
        lintelGeo.dispose();

        // Decorative Front Shutters & Wrought-Iron Strap Hinges
        const shutterW = 0.24;
        const shutterH = L.winH - 0.04;
        const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, 0.038, 0.008, 1, 2.4));
        const hingeGeo = makeRoundedBox(shutterW * 0.78, 0.036, 0.048, 0.005, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.winW * 0.5 + shutterW * 0.5 + 0.035);
            const sz = L.wallD * 0.5 + 0.024;
            const shutter = markNamedPart(makeMesh(`window_shutter_${tag}`, shutterGeo, matTrimWood));
            shutter.position.set(sx, L.winCenterY, sz);
            animGroup.add(shutter);

            for (const [hi, hyOff] of [[1, -shutterH * 0.30], [2, shutterH * 0.30]]) {
                const hinge = makeMesh(`shutter_hinge_${tag}_${hi}`, hingeGeo, matIron);
                hinge.position.set(sx - sgn * 0.02, L.winCenterY + hyOff, sz + 0.004);
                animGroup.add(hinge);
            }
        }
        shutterGeo.dispose();
        hingeGeo.dispose();

        // Asymmetric Hero Accent: Front Right Wrought-Iron Cabin Lantern
        const lx = -0.68;
        const ly = Math.min(L.winTopY + 0.14, L.yTop - 0.24);
        const lzWall = L.wallD * 0.5;
        const lzLantern = lzWall + 0.16;

        const lanternPlate = markNamedPart(makeMesh('lantern_wall_plate', makeRoundedBox(0.08, 0.18, 0.026, 0.008, 1, 2.5), matIron));
        lanternPlate.position.set(lx, ly + 0.06, lzWall + 0.01);
        const lanternArm = makeStrutBetween('lantern_bracket_arm', [lx, ly + 0.11, lzWall + 0.005], [lx, ly + 0.11, lzLantern], 0.014, matIron, { embed: 0.015, parent: animGroup });
        const lanternBrace = makeStrutBetween('lantern_bracket_brace', [lx, ly + 0.01, lzWall + 0.005], [lx, ly + 0.11, lzLantern - 0.04], 0.010, matIron, { embed: 0.015, parent: animGroup });
        const lanternCap = makeMesh('lantern_hood_cap', makeFaceted(new THREE.ConeGeometry(0.088, 0.075, 6)), matIron);
        lanternCap.position.set(lx, ly + 0.045, lzLantern);
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.082, 0.11, 0.082, 0.016, 1, 2.3), matLanternGlow, false));
        lanternCore.position.set(lx, ly - 0.045, lzLantern);
        const lanternBase = makeMesh('lantern_base_cup', makeRoundedBox(0.098, 0.032, 0.098, 0.008, 1, 2.5), matBrass);
        lanternBase.position.set(lx, ly - 0.11, lzLantern);
        animGroup.add(lanternPlate, lanternArm, lanternBrace, lanternCap, lanternCore, lanternBase);
    } else {
        // Solid Log Wall Variant: Structural Timber Buck-Brace, Carved Crest Plaque & Rear Timber Rail
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.logSpanH - 0.04, 0.064, 0.012, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bp = markNamedPart(makeMesh(`solid_brace_post_${tag}`, postGeo, matTrimWood));
            bp.position.set(sgn * 0.48, L.yBase + L.logSpanH * 0.5, L.wallD * 0.5 + 0.018);
            animGroup.add(bp);
        }
        postGeo.dispose();

        makeStrutBetween(
            'solid_brace_diag',
            [-0.46, L.yBase + 0.16, L.wallD * 0.5 + 0.022],
            [0.46, L.yTop - 0.16, L.wallD * 0.5 + 0.022],
            0.032,
            matTrimWood,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        const plaqueHost = markNamedPart(makeMesh('cabin_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.42, 0.046, 0.016, 1, 2.4)), matTrimWood));
        plaqueHost.position.set(0, L.winCenterY, L.wallD * 0.5 + 0.036);
        animGroup.add(plaqueHost);

        const decalMat = makeCanvasDecal('mat_cabin_crest_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 10;
            ctx.strokeRect(20, 20, w - 40, h - 40);
            ctx.fillStyle = '#3B6E47';
            ctx.beginPath();
            ctx.moveTo(w * 0.5, 44);
            ctx.lineTo(w * 0.74, 128);
            ctx.lineTo(w * 0.26, 128);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(w * 0.5, 92);
            ctx.lineTo(w * 0.78, 178);
            ctx.lineTo(w * 0.22, 178);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#5A3A22';
            ctx.fillRect(w * 0.44, 178, w * 0.12, 34);
            ctx.fillStyle = '#F5E7CE';
            ctx.font = 'bold 24px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('PINE LODGE', w * 0.5, 232, w - 56);
        }, { width: 256, height: 256, roughness: 0.70, metalness: 0.04, transparent: true });
        mountSurfaceDecal('cabin_crest_decal', plaqueHost, decalMat, [0.34, 0.34], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Rear Interior Timber Shelf Rail (Back-3/4 Polish)
        const rearRail = markNamedPart(makeMesh('back_timber_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.09, 0.08, 0.012, 1, 2.4)), matTrimWood));
        rearRail.position.set(0, L.yBase + L.logSpanH * 0.56, -(L.wallD * 0.5 + 0.025));
        animGroup.add(rearRail);
        const pegGeo = makeRoundedBox(0.036, 0.036, 0.055, 0.008, 1, 2.4);
        for (let pi = 0; pi < 3; pi++) {
            const peg = makeMesh(`back_rail_peg_${pi + 1}`, pegGeo, matBrass);
            peg.position.set(-0.42 + pi * 0.42, L.yBase + L.logSpanH * 0.56, -(L.wallD * 0.5 + 0.072));
            animGroup.add(peg);
        }
        pegGeo.dispose();
    }

    // --- TIER 3: Top Wall Plate & Configurable Eave / Rafter Cornice ---
    const topPlate = markNamedPart(makeMesh(
        'wall_top_plate',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
        matTrimWood
    ));
    topPlate.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(topPlate);

    if (topTrimStyle === 'eave_beam') {
        const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.insetW, 0.085, 0.068, 0.012, 1, 2.4));
        for (const fz of [-1, 1]) {
            const fTag = fz > 0 ? 'front' : 'back';
            const fascia = makeMesh(`eave_fascia_${fTag}`, fasciaGeo, matLog);
            fascia.position.set(0, L.wallH - 0.055, fz * ((L.wallD + 0.06) * 0.5 + 0.024));
            animGroup.add(fascia);
        }
        fasciaGeo.dispose();

        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.wallD + 0.18, 0.014, 1, 2.4));
        for (let ci = 0; ci < 3; ci++) {
            const corbel = makeMesh(`eave_corbel_${ci + 1}`, corbelGeo, matTrimWood);
            corbel.position.set(-0.62 + ci * 0.62, L.yTop - 0.035, 0);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'dentil_rafter') {
        const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.11, L.wallD + 0.24, 0.014, 1, 2.4));
        for (let ri = 0; ri < 5; ri++) {
            const rx = -0.76 + ri * 0.38;
            const rafter = makeMesh(`cornice_rafter_tail_${ri + 1}`, rafterGeo, matLog);
            rafter.position.set(rx, L.wallH - 0.062, 0);
            animGroup.add(rafter);
        }
        rafterGeo.dispose();

        const capBeam = markNamedPart(makeMesh('cornice_rafter_cap', makeRoundedBox(L.insetW, 0.044, L.wallD + 0.10, 0.010, 1, 2.5), matTrimWood));
        capBeam.position.set(0, L.wallH - 0.022, 0);
        animGroup.add(capBeam);
    } else {
        const flatCap = markNamedPart(makeMesh('cornice_flat_cap', makeRoundedBox(L.insetW, 0.042, L.wallD + 0.08, 0.010, 1, 2.5), matLog));
        flatCap.position.set(0, L.wallH - 0.021, 0);
        animGroup.add(flatCap);

        const tieGeo = makeRoundedBox(0.14, 0.056, L.wallD + 0.092, 0.008, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tie = makeMesh(`cornice_iron_tie_${tag}`, tieGeo, matIron);
            tie.position.set(sgn * 0.80, L.wallH - 0.08, 0);
            animGroup.add(tie);
        }
        tieGeo.dispose();
    }

    // --- SOCKETS & COLLIDER ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    if (hasWindowAndLantern) {
        addSocket('window_sill', animGroup, [0, L.winBotY + 0.012, L.wallD * 0.5 + 0.065], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('wall_mount', animGroup, [0.66, Math.min(L.winTopY + 0.10, L.yTop - 0.28), L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_cabin_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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