// Asset: mansard_roof_dormer | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Parisian Mansard Roof Dormer Module with Articulated Twin French Casements
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Align: locked

export const meta = {
    id: 'mansard_roof_dormer',
    name: 'Mansard Roof Dormer',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'openable_window', 'tiling_roof', 'balconette_sill'],
    sceneTags: ['mansard', 'roof', 'dormer', 'french', 'haussmann', 'modular', 'window', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'paris_slate',
            options: ['paris_slate', 'verdigris_copper', 'terracotta_chateau']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        roofHeight: {
            type: 'number',
            group: 'proportion',
            default: 2.4,
            min: 2.0,
            max: 2.8,
            step: 0.2
        },
        dormerTopStyle: {
            type: 'select',
            group: 'structure',
            default: 'arched_pediment',
            options: ['arched_pediment', 'triangular_gable', 'flat_zinc_cornice']
        },
        hasFlowerBox: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.2,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        }
    },
    presets: {
        default_hero: {
            label: 'Parisian Slate Dormer',
            values: {
                colorway: 'paris_slate',
                accentColor: '',
                roofHeight: 2.4,
                dormerTopStyle: 'arched_pediment',
                hasFlowerBox: true,
                openAmount: 0.2,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Compact Flat Zinc',
            values: {
                colorway: 'paris_slate',
                accentColor: '',
                roofHeight: 2.0,
                dormerTopStyle: 'flat_zinc_cornice',
                hasFlowerBox: false,
                openAmount: 0.0,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Verdigris Open',
            values: {
                colorway: 'verdigris_copper',
                accentColor: '',
                roofHeight: 2.8,
                dormerTopStyle: 'arched_pediment',
                hasFlowerBox: true,
                openAmount: 0.8,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Warm Attic Night',
            values: {
                colorway: 'paris_slate',
                accentColor: '#FFB347',
                roofHeight: 2.6,
                dormerTopStyle: 'triangular_gable',
                hasFlowerBox: true,
                openAmount: 0.4,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Chateau Gable Bare',
            values: {
                colorway: 'terracotta_chateau',
                accentColor: '#E85D75',
                roofHeight: 2.2,
                dormerTopStyle: 'triangular_gable',
                hasFlowerBox: false,
                openAmount: 0.6,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'mansard_roof_corner',
        'mansard_roof_plain_slate',
        'haussmann_balcony_wall',
        'ornate_chimney_stack'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_slate', 'verdigris_copper', 'terracotta_chateau'], 'paris_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofHeight = clamp(options.roofHeight, 2.0, 2.8, 2.4);
    const dormerTopStyle = pick(options.dormerTopStyle, ['arched_pediment', 'triangular_gable', 'flat_zinc_cornice'], 'arched_pediment');
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway,
        accentColor,
        roofHeight,
        dormerTopStyle,
        hasFlowerBox,
        openAmount,
        nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        paris_slate: {
            slate: '#495464',
            stone: '#DDD4C3',
            stoneTrim: '#C7BCAA',
            zinc: '#8B98A6',
            iron: '#2E343D',
            brass: '#D4A24C',
            wood: '#F2ECE1',
            rafter: '#6E4726',
            terracotta: '#B86246',
            foliage: '#3F7D4C',
            blossom: '#D94B64',
            glow: '#FFB347'
        },
        verdigris_copper: {
            slate: '#4F8578',
            stone: '#E4DDD0',
            stoneTrim: '#C9C0B0',
            zinc: '#6FA394',
            iron: '#2A3338',
            brass: '#D9A74A',
            wood: '#EAE2D3',
            rafter: '#5C3B22',
            terracotta: '#AD5A3E',
            foliage: '#38764A',
            blossom: '#F28B50',
            glow: '#FFC266'
        },
        terracotta_chateau: {
            slate: '#9E543E',
            stone: '#E5D5BA',
            stoneTrim: '#CEBA9B',
            zinc: '#7E8690',
            iron: '#33363B',
            brass: '#C9963E',
            wood: '#7A4E2D',
            rafter: '#5A381F',
            terracotta: '#9C4B32',
            foliage: '#46824B',
            blossom: '#E8C547',
            glow: '#FFA63D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        tileW: 2.0,
        roofH: roofHeight,
        totalH: roofHeight + 0.28,
        eaveH: 0.24,
        baseD: 1.56,
        backZ: -0.78,
        frontBaseZ: 0.72,
        frontCurbZ: 0.24,
        curbY: roofHeight * 0.78,
        dormerW: 1.04,
        dormerFrontZ: 0.86,
        dormerSillY: 0.36,
        winW: 0.82,
        winH: Math.max(0.96, roofHeight * 0.78 - 0.56),
        dormerTopY: 0.36 + Math.max(0.96, roofHeight * 0.78 - 0.56) + 0.14,
        cheekThick: 0.11,
        smooth: roleProfile.smoothness || 2.5
    });

    const matSlate = makeMat('mat_mansard_slate', 'stone_mineral', {
        color: pal.slate,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'roof_tiles',
        aoYRange: [0, L.totalH]
    });
    const matStone = makeMat('mat_mansard_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, L.totalH]
    });
    const matStoneTrim = makeMat('mat_mansard_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim,
        roughness: 0.85,
        metalness: 0.03,
        microKind: 'stone',
        aoYRange: [0, L.totalH]
    });
    const matZinc = makeMat('mat_mansard_zinc', 'metal_hardware', {
        color: pal.zinc,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84,
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_mansard_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.58,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mansard_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_mansard_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.68,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matRafter = makeMat('mat_mansard_rafter', 'wood_natural', {
        color: pal.rafter,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matGlass = makeMat('mat_mansard_glass', 'glass_clear', {
        color: '#9CD8F2',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matAtticGlow = makeMat('mat_attic_glow', 'emissive_core', {
        color: '#2B2420',
        roughness: 0.48,
        metalness: 0.02,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTerracotta = makeMat('mat_planter_clay', 'secondary_trim', {
        color: pal.terracotta,
        roughness: 0.80,
        metalness: 0.02
    });
    const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
        color: '#4A3628',
        roughness: 0.92,
        metalness: 0.0
    });
    const matFoliage = makeMat('mat_planter_foliage', 'primary_surface', {
        color: pal.foliage,
        roughness: 0.62,
        metalness: 0.02
    });
    const matBlossom = makeMat('mat_planter_blossom', 'secondary_trim', {
        color: blossomHex,
        roughness: 0.44,
        metalness: 0.02
    });

    const matCartouche = makeCanvasDecal('mat_dormer_cartouche', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#C7BCAA';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E6456';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4B4339';
        ctx.font = `bold ${Math.round(w * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1889', cx, cy + h * 0.02, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_slate;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_mansard_slate) matByName.mat_mansard_slate.color.set(p.slate);
        if (matByName.mat_mansard_stone) matByName.mat_mansard_stone.color.set(p.stone);
        if (matByName.mat_mansard_stone_trim) matByName.mat_mansard_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_mansard_zinc) matByName.mat_mansard_zinc.color.set(p.zinc);
        if (matByName.mat_mansard_iron) matByName.mat_mansard_iron.color.set(p.iron);
        if (matByName.mat_mansard_brass) matByName.mat_mansard_brass.color.set(p.brass);
        if (matByName.mat_mansard_wood) matByName.mat_mansard_wood.color.set(p.wood);
        if (matByName.mat_mansard_rafter) matByName.mat_mansard_rafter.color.set(p.rafter);
        if (matByName.mat_planter_clay) matByName.mat_planter_clay.color.set(p.terracotta);
        if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
        if (matByName.mat_planter_blossom) matByName.mat_planter_blossom.color.set(bHex);
        if (matByName.mat_attic_glow) {
            setDayEmissive(matByName.mat_attic_glow, gHex, 0.12);
            setNightEmissive(matByName.mat_attic_glow, gHex, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Stone Eave Cornice Plinth (Flat X mating faces)
    const eaveLower = markNamedPart(makeMesh(
        'eave_cornice_lower',
        makeRoundedBox(L.tileW, 0.12, L.baseD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    eaveLower.position.set(0, 0.06, 0);
    animGroup.add(eaveLower);

    const eaveUpper = markNamedPart(makeMesh(
        'eave_cornice_corona',
        makeRoundedBox(L.tileW, 0.12, L.baseD + 0.12, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStoneTrim
    ));
    eaveUpper.position.set(0, 0.18, 0.04);
    animGroup.add(eaveUpper);

    // Eave Corbel Dentils (inboard of |x| <= 0.90)
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.10, 0.09, 0.012, 1, 2.4));
    for (const cx of [-0.86, -0.58, -0.30, 0.30, 0.58, 0.86]) {
        const corbel = makeMesh(`eave_corbel_${cx < 0 ? 'l' : 'r'}_${Math.round(Math.abs(cx) * 100)}`, corbelGeo, matStone);
        corbel.position.set(cx, 0.08, L.baseD * 0.5 + 0.03);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 2. Primary Mansard Roof Hull (Split L/R Wings + Upper Center Deck for True Dormer Opening)
    const wingW = (L.tileW - L.dormerW) * 0.5;
    const mansardProfile2D = [
        [L.backZ, L.eaveH],
        [L.frontBaseZ, L.eaveH],
        [L.frontCurbZ, L.curbY],
        [L.backZ, L.roofH]
    ];
    const wingGeo = makeBeveledExtrude(mansardProfile2D, wingW, 0, { axis: 'x', cornerRadius: 0.010 });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`mansard_wing_${tag}`, wingGeo, matSlate));
        wing.position.set(sgn * (L.tileW * 0.5 - wingW * 0.5), 0, 0);
        animGroup.add(wing);
    }
    wingGeo.dispose();

    // Center rear mansard roof backing & upper terrasson above dormer
    const centerRearProfile2D = [
        [L.backZ, L.eaveH],
        [0.14, L.eaveH],
        [0.14, L.curbY],
        [L.frontCurbZ, L.curbY],
        [L.backZ, L.roofH]
    ];
    const centerRoofGeo = makeBeveledExtrude(centerRearProfile2D, L.dormerW + 0.01, 0, { axis: 'x', cornerRadius: 0.008 });
    const centerRoof = markNamedPart(makeMesh('mansard_center_deck', centerRoofGeo, matSlate));
    centerRoof.position.set(0, 0, 0);
    animGroup.add(centerRoof);
    centerRoofGeo.dispose();

    // Continuous 2.000m Zinc Eave Gutter & Curb Flashing Molding (Flat X mating faces)
    const gutter = markNamedPart(makeMesh(
        'eave_zinc_gutter',
        makeRoundedBox(L.tileW, 0.075, 0.11, 0.018, { segments: 2, smoothness: 2.3, flatAxes: ['x'] }),
        matZinc
    ));
    gutter.position.set(0, L.eaveH + 0.035, L.frontBaseZ + 0.07);
    animGroup.add(gutter);

    const curbMolding = markNamedPart(makeMesh(
        'mansard_curb_molding',
        makeRoundedBox(L.tileW, 0.085, 0.11, 0.016, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }),
        matZinc
    ));
    curbMolding.position.set(0, L.curbY + 0.01, L.frontCurbZ + 0.02);
    animGroup.add(curbMolding);

    const rearRidgeCap = markNamedPart(makeMesh(
        'mansard_rear_ridge_cap',
        makeRoundedBox(L.tileW, 0.075, 0.12, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matZinc
    ));
    rearRidgeCap.position.set(0, L.roofH + 0.02, L.backZ + 0.06);
    animGroup.add(rearRidgeCap);

    // Zinc Standing-Seam Ribs on Lower Steep Slope & Upper Terrasson Deck (inboard of |x| <= 0.94)
    const slopeDx = L.frontBaseZ - L.frontCurbZ;
    const slopeDy = L.curbY - L.eaveH;
    const slopeLen = Math.hypot(slopeDx, slopeDy);
    const slopeTiltX = -Math.atan2(slopeDx, slopeDy);
    const slopeMidY = (L.eaveH + L.curbY) * 0.5;
    const slopeMidZ = (L.frontBaseZ + L.frontCurbZ) * 0.5;

    const standingSeamGeo = makeRoundedBox(0.032, slopeLen - 0.04, 0.036, 0.006, 1, 2.5);
    for (const sx of [-0.90, -0.68, 0.68, 0.90]) {
        const seam = makeMesh(`mansard_seam_${sx < 0 ? 'l' : 'r'}_${Math.round(Math.abs(sx) * 100)}`, standingSeamGeo, matZinc);
        seam.position.set(sx, slopeMidY, slopeMidZ + 0.012);
        seam.rotation.x = slopeTiltX;
        animGroup.add(seam);
    }
    standingSeamGeo.dispose();

    // Upper Terrasson Standing Seams (Top-Down Detail)
    const upperDz = L.frontCurbZ - L.backZ;
    const upperDy = L.roofH - L.curbY;
    const upperLen = Math.hypot(upperDz, upperDy);
    const upperPitchX = Math.atan2(upperDy, upperDz);
    const upperSeamGeo = makeRoundedBox(0.030, 0.034, upperLen - 0.08, 0.006, 1, 2.4);
    for (const ux of [-0.90, -0.60, -0.30, 0.0, 0.30, 0.60, 0.90]) {
        const uSeam = makeMesh(`terrasson_seam_${Math.round((ux + 1) * 100)}`, upperSeamGeo, matZinc);
        uSeam.position.set(ux, (L.curbY + L.roofH) * 0.5 + 0.015, (L.frontCurbZ + L.backZ) * 0.5);
        uSeam.rotation.x = upperPitchX;
        animGroup.add(uSeam);
    }
    upperSeamGeo.dispose();

    // Ornate Wrought-Iron Roof Cresting along Curb Line (inboard of |x| <= 0.96)
    const crestBar = markNamedPart(makeMesh(
        'curb_cresting_rail',
        makeRoundedBox(1.92, 0.024, 0.024, 0.006, 1, 2.4),
        matIron
    ));
    crestBar.position.set(0, L.curbY + 0.15, L.frontCurbZ + 0.02);
    animGroup.add(crestBar);

    const crestSpikeGeo = makeLatheProfile([[0, 0], [0.016, 0.01], [0.012, 0.14], [0.022, 0.165], [0, 0.21]], 8);
    for (let i = 0; i < 9; i++) {
        const cx = -0.88 + i * 0.22;
        if (Math.abs(cx) < 0.52 && dormerTopStyle !== 'flat_zinc_cornice') continue;
        const spike = makeMesh(`crest_spike_${i + 1}`, crestSpikeGeo, matIron);
        spike.position.set(cx, L.curbY + 0.04, L.frontCurbZ + 0.02);
        animGroup.add(spike);
    }
    crestSpikeGeo.dispose();

    // 3. Projecting Dormer Structure (Cheeks, Recessed Attic Vestibule, Sill, Lintel)
    const dormerDepth = L.dormerFrontZ - 0.14;
    const dormerMidZ = (L.dormerFrontZ + 0.14) * 0.5;
    const cheekH = L.dormerTopY - L.dormerSillY;

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, cheekH, dormerDepth, 0.014, 1, 2.5));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, cheekH + 0.04, 0.08, 0.014, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`dormer_cheek_${tag}`, cheekGeo, matStone));
        cheek.position.set(sgn * (L.dormerW * 0.5 - L.cheekThick * 0.5), L.dormerSillY + cheekH * 0.5, dormerMidZ);
        animGroup.add(cheek);

        const pilaster = makeMesh(`dormer_pilaster_${tag}`, pilasterGeo, matStoneTrim);
        pilaster.position.set(sgn * (L.dormerW * 0.5 - 0.055), L.dormerSillY + cheekH * 0.5, L.dormerFrontZ + 0.015);
        animGroup.add(pilaster);
    }
    cheekGeo.dispose();
    pilasterGeo.dispose();

    // Dormer Recessed Attic Window Vestibule (Open-State Safe, aoOccluder = false)
    const vestibule = markNamedPart(makeMesh(
        'dormer_window_vestibule',
        makeRecessedPanel(L.winW + 0.04, L.winH + 0.04, 0.30, 0.05, 0.24, 0.010),
        matStoneTrim
    ));
    vestibule.position.set(0, L.dormerSillY + L.winH * 0.5 + 0.02, L.dormerFrontZ - 0.16);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // Warm Glowing Attic Interior Pane inside the Deep Vestibule
    const atticGlowPane = markNamedPart(makeMesh(
        'dormer_attic_backdrop',
        makeRoundedBox(L.winW - 0.04, L.winH - 0.04, 0.024, 0.004, 1, 2.2),
        matAtticGlow,
        false
    ));
    atticGlowPane.position.set(0, L.dormerSillY + L.winH * 0.5 + 0.02, L.dormerFrontZ - 0.24);
    animGroup.add(atticGlowPane);

    // Sculpted Stone Window Sill & Twin Console Brackets
    const dormerSill = markNamedPart(makeMesh(
        'dormer_window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.14, 0.10, 0.36, 0.016, 2, 2.5)),
        matStoneTrim
    ));
    dormerSill.position.set(0, L.dormerSillY - 0.03, L.dormerFrontZ - 0.06);
    animGroup.add(dormerSill);

    const sillBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.06], [0.08, 0.06], [0.08, -0.02], [-0.02, -0.10], [-0.08, -0.10]],
        0.09, 0.010, { axis: 'x', cornerRadius: 0.010 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const br = makeMesh(`sill_console_${tag}`, sillBracketGeo, matStone);
        br.position.set(sgn * (L.dormerW * 0.38), L.dormerSillY - 0.11, L.dormerFrontZ + 0.02);
        animGroup.add(br);
    }
    sillBracketGeo.dispose();

    // Dormer Entablature Lintel Frieze (Host for Architectural Cartouche Decal)
    const dormerLintel = markNamedPart(makeMesh(
        'dormer_lintel_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.12, 0.15, 0.24, 0.014, 2, 2.5)),
        matStoneTrim
    ));
    dormerLintel.position.set(0, L.dormerTopY - 0.04, L.dormerFrontZ - 0.02);
    animGroup.add(dormerLintel);

    mountSurfaceDecal('dormer_date_cartouche', dormerLintel, matCartouche, [0.13, 0.13], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 4. Structure Knob: Dormer Roof Pediment & Crown Silhouette
    const hoodGroup = makeGroup('dormer_pediment_group');
    animGroup.add(hoodGroup);
    const hoodDepth = L.dormerFrontZ - 0.10;
    const hoodMidZ = (L.dormerFrontZ + 0.10) * 0.5;

    if (dormerTopStyle === 'arched_pediment') {
        const archPts = [];
        const archRx = L.dormerW * 0.56;
        const archRy = 0.34;
        for (let i = 0; i <= 14; i++) {
            const ang = (i / 14) * Math.PI;
            archPts.push([Math.cos(ang) * archRx, Math.sin(ang) * archRy]);
        }
        const archHoodGeo = makeBeveledExtrude(archPts, hoodDepth + 0.06, 0.016, { axis: 'z', cornerRadius: 0.010 });
        const archHood = markNamedPart(makeMesh('dormer_arched_hood', archHoodGeo, matZinc));
        archHood.position.set(0, L.dormerTopY + 0.02, hoodMidZ);
        hoodGroup.add(archHood);
        archHoodGeo.dispose();

        const tympPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI;
            tympPts.push([Math.cos(ang) * (archRx - 0.08), Math.sin(ang) * (archRy - 0.07)]);
        }
        const tympGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tympPts, 0.06, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const tympanum = makeMesh('dormer_arch_tympanum', tympGeo, matStone);
        tympanum.position.set(0, L.dormerTopY + 0.02, L.dormerFrontZ + 0.045);
        hoodGroup.add(tympanum);
        tympGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.055, 0.02], [0.032, 0.07], [0.052, 0.13], [0.016, 0.22], [0, 0.26]], 12);
        const finial = markNamedPart(makeMesh('dormer_crown_finial', finialGeo, matBrass));
        finial.position.set(0, L.dormerTopY + archRy + 0.01, L.dormerFrontZ - 0.02);
        hoodGroup.add(finial);
        finialGeo.dispose();

        const voluteGeo = makeLatheProfile([[0, 0], [0.055, 0.0], [0.055, 0.07], [0, 0.07]], 10);
        for (const sgn of [-1, 1]) {
            const vol = makeMesh(`dormer_volute_${sgn < 0 ? 'l' : 'r'}`, voluteGeo, matStoneTrim);
            vol.rotation.x = Math.PI * 0.5;
            vol.position.set(sgn * (L.dormerW * 0.5 + 0.04), L.dormerTopY - 0.04, L.dormerFrontZ - 0.02);
            hoodGroup.add(vol);
        }
        voluteGeo.dispose();
    } else if (dormerTopStyle === 'triangular_gable') {
        const gableHalfW = L.dormerW * 0.58;
        const gableH = 0.42;
        const gablePts = [[-gableHalfW, 0], [gableHalfW, 0], [0, gableH]];
        const gableGeo = makeBeveledExtrude(gablePts, hoodDepth + 0.08, 0.016, { axis: 'z', cornerRadius: 0.012 });
        const gableHood = markNamedPart(makeMesh('dormer_gable_hood', gableGeo, matZinc));
        gableHood.position.set(0, L.dormerTopY + 0.02, hoodMidZ);
        hoodGroup.add(gableHood);
        gableGeo.dispose();

        const innerGablePts = [[-(gableHalfW - 0.10), 0.02], [gableHalfW - 0.10, 0.02], [0, gableH - 0.09]];
        const innerGableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerGablePts, 0.06, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const innerGable = makeMesh('dormer_gable_tympanum', innerGableGeo, matStone);
        innerGable.position.set(0, L.dormerTopY + 0.02, L.dormerFrontZ + 0.05);
        hoodGroup.add(innerGable);
        innerGableGeo.dispose();

        const spikeGeo = makeLatheProfile([[0, 0], [0.042, 0.02], [0.024, 0.10], [0.036, 0.15], [0.010, 0.28], [0, 0.34]], 10);
        const gableFinial = markNamedPart(makeMesh('dormer_gable_finial', spikeGeo, matBrass));
        gableFinial.position.set(0, L.dormerTopY + gableH + 0.01, L.dormerFrontZ + 0.01);
        hoodGroup.add(gableFinial);
        spikeGeo.dispose();
    } else {
        const flatCap = markNamedPart(makeMesh(
            'dormer_flat_zinc_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.22, 0.11, hoodDepth + 0.10, 0.016, 2, 2.5)),
            matZinc
        ));
        flatCap.position.set(0, L.dormerTopY + 0.075, hoodMidZ + 0.02);
        hoodGroup.add(flatCap);

        const urnGeo = makeLatheProfile([[0, 0], [0.052, 0.02], [0.034, 0.06], [0.058, 0.12], [0.030, 0.17], [0, 0.20]], 10);
        for (const sgn of [-1, 1]) {
            const urn = makeMesh(`dormer_corner_urn_${sgn < 0 ? 'l' : 'r'}`, urnGeo, matBrass);
            urn.position.set(sgn * (L.dormerW * 0.46), L.dormerTopY + 0.12, L.dormerFrontZ + 0.02);
            hoodGroup.add(urn);
        }
        urnGeo.dispose();
    }

    // 5. Articulated Twin French Casement Windows (hinge_mechanism)
    const leafW = (L.winW - 0.04) * 0.5;
    const leafH = L.winH - 0.04;
    const leafThick = 0.048;
    const casementZ = L.dormerFrontZ - 0.03;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.winW * 0.5 + 0.02, L.dormerSillY + 0.04, casementZ], {
        role: 'window_casement_l',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.winW * 0.5 - 0.02, L.dormerSillY + 0.04, casementZ], {
        role: 'window_casement_r',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [0, 105] },
        defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.45, 0] });

    const stileGeo = makeRoundedBox(0.046, leafH, leafThick, 0.008, 1, 2.4);
    const railGeo = makeRoundedBox(leafW - 0.06, 0.046, leafThick, 0.008, 1, 2.4);
    const muntinGeo = makeRoundedBox(leafW - 0.07, 0.024, leafThick - 0.012, 0.005, 1, 2.4);
    const glassGeo = makeRoundedBox(leafW - 0.08, leafH - 0.08, 0.010, 0.002, 1, 2.0);
    const hingeGeo = makeRoundedBox(0.028, 0.08, 0.028, 0.006, 1, 2.2);

    for (const sideCfg of [
        { tag: 'l', dir: 1, host: doorLOff },
        { tag: 'r', dir: -1, host: doorROff }
    ]) {
        const { tag, dir, host } = sideCfg;
        const midX = dir * leafW * 0.5;

        const outerStile = markNamedPart(makeMesh(`casement_${tag}_stile_outer`, stileGeo, matWood));
        outerStile.position.set(dir * 0.023, leafH * 0.5, 0);
        const innerStile = makeMesh(`casement_${tag}_stile_inner`, stileGeo, matWood);
        innerStile.position.set(dir * (leafW - 0.023), leafH * 0.5, 0);

        const botRail = makeMesh(`casement_${tag}_rail_bot`, railGeo, matWood);
        botRail.position.set(midX, 0.023, 0);
        const topRail = makeMesh(`casement_${tag}_rail_top`, railGeo, matWood);
        topRail.position.set(midX, leafH - 0.023, 0);

        const muntin1 = makeMesh(`casement_${tag}_muntin_1`, muntinGeo, matWood);
        muntin1.position.set(midX, leafH * 0.34, 0);
        const muntin2 = makeMesh(`casement_${tag}_muntin_2`, muntinGeo, matWood);
        muntin2.position.set(midX, leafH * 0.67, 0);

        const glass = makeMesh(`casement_${tag}_glass`, glassGeo, matGlass, false);
        glass.position.set(midX, leafH * 0.5, 0);

        const handle = makeMesh(`casement_${tag}_handle`, makeRoundedBox(0.022, 0.11, 0.032, 0.006, 1, 2.4), matBrass);
        handle.position.set(dir * (leafW - 0.032), leafH * 0.45, leafThick * 0.5 + 0.012);

        const hingeTop = makeMesh(`casement_${tag}_hinge_top`, hingeGeo, matIron);
        hingeTop.position.set(dir * 0.008, leafH * 0.80, leafThick * 0.5 + 0.004);
        const hingeBot = makeMesh(`casement_${tag}_hinge_bot`, hingeGeo, matIron);
        hingeBot.position.set(dir * 0.008, leafH * 0.20, leafThick * 0.5 + 0.004);

        host.add(outerStile, innerStile, botRail, topRail, muntin1, muntin2, glass, handle, hingeTop, hingeBot);
    }
    stileGeo.dispose();
    railGeo.dispose();
    muntinGeo.dispose();
    glassGeo.dispose();
    hingeGeo.dispose();

    // 6. Structure Knob: Wrought-Iron Balconette & Flowering Planter Box (Below Window Sweep)
    if (hasFlowerBox) {
        const planterW = L.dormerW - 0.14;
        const planterH = 0.17;
        const planterD = 0.20;
        const planterY = L.dormerSillY + 0.015;
        const planterZ = L.dormerFrontZ + 0.11;

        const planterBox = markNamedPart(makeMesh(
            'flowerbox_planter',
            bakeConvexEdgeHighlight(makeRoundedBox(planterW, planterH, planterD, 0.016, 2, 2.4, 1.08)),
            matTerracotta
        ));
        planterBox.position.set(0, planterY - planterH * 0.42, planterZ);
        animGroup.add(planterBox);

        const soilBed = makeMesh(
            'flowerbox_soil',
            makeRoundedBox(planterW - 0.06, 0.04, planterD - 0.06, 0.010, 1, 2.2),
            matSoil
        );
        soilBed.position.set(0, planterY + 0.005, planterZ);
        animGroup.add(soilBed);

        // Wrought-iron French balconette cage wrapping the planter
        const railTop = markNamedPart(makeMesh(
            'balconette_rail_top',
            makeRoundedBox(planterW + 0.10, 0.024, 0.024, 0.006, 1, 2.4),
            matIron
        ));
        railTop.position.set(0, planterY + 0.02, planterZ + planterD * 0.5 + 0.022);
        const railBot = makeMesh(
            'balconette_rail_bot',
            makeRoundedBox(planterW + 0.10, 0.024, 0.024, 0.006, 1, 2.4),
            matIron
        );
        railBot.position.set(0, planterY - planterH + 0.03, planterZ + planterD * 0.5 + 0.022);
        animGroup.add(railTop, railBot);

        const picketGeo = makeRoundedBox(0.018, planterH + 0.02, 0.018, 0.004, 1, 2.2);
        for (let i = 0; i < 7; i++) {
            const px = -planterW * 0.46 + (i / 6) * (planterW * 0.92);
            const picket = makeMesh(`balconette_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, planterY - planterH * 0.40, planterZ + planterD * 0.5 + 0.022);
            animGroup.add(picket);
        }
        picketGeo.dispose();

        const sideArmGeo = makeRoundedBox(0.022, 0.024, planterD + 0.12, 0.005, 1, 2.2);
        for (const sgn of [-1, 1]) {
            const sideArm = makeMesh(`balconette_arm_${sgn < 0 ? 'l' : 'r'}`, sideArmGeo, matIron);
            sideArm.position.set(sgn * (planterW * 0.5 + 0.038), planterY + 0.02, planterZ - 0.02);
            animGroup.add(sideArm);
        }
        sideArmGeo.dispose();

        // Stylized Vinyl Foliage Mounds & Blossom Accents
        const foliageOffsets = [-0.30, -0.11, 0.10, 0.29];
        for (let i = 0; i < foliageOffsets.length; i++) {
            const fx = foliageOffsets[i];
            const bush = makeMesh(
                `flowerbox_foliage_${i + 1}`,
                makeSmoothBlob(0.088 + (i % 2) * 0.014, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.0, seed: 31 + i * 7 }),
                matFoliage
            );
            bush.position.set(fx, planterY + 0.045, planterZ + (rand() - 0.5) * 0.03);
            animGroup.add(bush);

            const blossom = makeMesh(
                `flowerbox_blossom_${i + 1}`,
                makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 71 + i * 11 }),
                matBlossom
            );
            blossom.position.set(fx + (i % 2 === 0 ? 0.03 : -0.03), planterY + 0.095, planterZ + 0.04);
            animGroup.add(blossom);
        }
    }

    // 7. Back-3/4 Architectural Polish: Attic Timber Rafters & Rear Maintenance Hatch
    const rafterH = L.roofH - L.eaveH - 0.10;
    const rafterGeo = makeRoundedBox(0.10, rafterH, 0.08, 0.010, 1, 2.4);
    for (const rx of [-0.72, -0.24, 0.24, 0.72]) {
        const rafter = makeMesh(`attic_rafter_${rx < 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, rafterGeo, matRafter);
        rafter.position.set(rx, L.eaveH + rafterH * 0.5, L.backZ - 0.015);
        animGroup.add(rafter);
    }
    rafterGeo.dispose();

    const purlin = markNamedPart(makeMesh(
        'attic_rear_purlin',
        makeRoundedBox(1.88, 0.10, 0.09, 0.010, 1, 2.4),
        matRafter
    ));
    purlin.position.set(0, L.curbY, L.backZ - 0.02);
    animGroup.add(purlin);

    const rearHatch = markNamedPart(makeMesh(
        'attic_rear_hatch',
        makeRecessedPanel(0.56, 0.68, 0.06, 0.05, 0.03, 0.008, { face: '-z' }),
        matWood
    ));
    rearHatch.position.set(0, L.eaveH + 0.56, L.backZ - 0.025);
    animGroup.add(rearHatch);

    // 8. Standard Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('window_sill', animGroup, [0, L.dormerSillY + 0.02, L.dormerFrontZ + 0.06], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([eaveLower, centerRoof], {
        name: 'col_roof_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([dormerSill, dormerLintel, hoodGroup], {
        name: 'col_dormer_projection',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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