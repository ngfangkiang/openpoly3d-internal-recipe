// Asset: modular_slate_roof_dormer | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked pitched slate roof module with projecting dormer, articulated twin casement windows, and swappable roof hood styles.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Sockets: snap_left, snap_right, window_sill

export const meta = {
    id: 'modular_slate_roof_dormer',
    name: 'Modular Slate Roof Dormer',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_casement', 'tiling_roof'],
    sceneTags: ['roof', 'dormer', 'slate', 'modular', 'window', 'architecture', 'cottage', 'manor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_heritage', options: ['slate_heritage', 'moss_cottage', 'manor_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofHeight: { type: 'number', group: 'proportion', default: 2.3, min: 2.0, max: 2.6, step: 0.15 },
        dormerRoofStyle: { type: 'select', group: 'structure', default: 'gable', options: ['gable', 'hipped', 'arched_eyebrow'] },
        hasWindowBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Gable Dormer',
            values: { colorway: 'slate_heritage', accentColor: '', roofHeight: 2.3, dormerRoofStyle: 'gable', hasWindowBox: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Hipped Dormer',
            values: { colorway: 'slate_heritage', accentColor: '', roofHeight: 2.0, dormerRoofStyle: 'hipped', hasWindowBox: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Manor Open Dormer',
            values: { colorway: 'manor_copper', accentColor: '', roofHeight: 2.6, dormerRoofStyle: 'gable', hasWindowBox: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Attic Night',
            values: { colorway: 'slate_heritage', accentColor: '#FF9E2C', roofHeight: 2.3, dormerRoofStyle: 'gable', hasWindowBox: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Moss Eyebrow Dormer',
            values: { colorway: 'moss_cottage', accentColor: '#FFB74D', roofHeight: 2.45, dormerRoofStyle: 'arched_eyebrow', hasWindowBox: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_slate_roof_straight',
        'modular_slate_roof_corner_outer',
        'modular_slate_roof_chimney',
        'modular_half_timber_wall_window'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_heritage', 'moss_cottage', 'manor_copper'], 'slate_heritage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofHeight = clamp(options.roofHeight, 2.0, 2.6, 2.3);
    const dormerRoofStyle = pick(options.dormerRoofStyle, ['gable', 'hipped', 'arched_eyebrow'], 'gable');
    const hasWindowBox = options.hasWindowBox !== undefined ? Boolean(options.hasWindowBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofHeight, dormerRoofStyle, hasWindowBox, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        slate_heritage: {
            slate: '#4C5666',
            slateAlt: '#3D4654',
            plaster: '#E8DFD1',
            wood: '#8C5E38',
            woodDark: '#5C3C22',
            copper: '#5A8B7C',
            iron: '#363C45',
            brass: '#D4A24C',
            glass: '#9AD4EE',
            glow: '#FF9E2C',
            foliage: '#4C9345',
            blossom: '#E86A7A'
        },
        moss_cottage: {
            slate: '#515E57',
            slateAlt: '#3F4B45',
            plaster: '#EFE6D5',
            wood: '#9A6B40',
            woodDark: '#674325',
            copper: '#6F8F72',
            iron: '#353A3F',
            brass: '#CFA052',
            glass: '#A4D9E6',
            glow: '#FFB74D',
            foliage: '#58A547',
            blossom: '#F4C95D'
        },
        manor_copper: {
            slate: '#3F4552',
            slateAlt: '#303642',
            plaster: '#DCD6CE',
            wood: '#6E4A30',
            woodDark: '#472E1E',
            copper: '#B8744B',
            iron: '#2E333B',
            brass: '#DFB054',
            glass: '#8AC8E8',
            glow: '#FFAE42',
            foliage: '#3D7E4A',
            blossom: '#D94F62'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_heritage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roofD = 1.72;
    const eaveY = 0.34;
    const dy = roofHeight - eaveY;
    const slopeLen = Math.hypot(dy, roofD);
    const slopeAngle = Math.atan2(dy, roofD);
    const dormerFrontZ = 0.56;
    const roofAtDormerFront = eaveY + ((roofD * 0.5 - dormerFrontZ) / roofD) * dy;
    const winH = clamp(roofHeight * 0.38, 0.78, 0.94, 0.86);
    const dormerSillY = roofAtDormerFront + 0.08;
    const dormerTopY = dormerSillY + winH + 0.06;
    const uDormerTop = clamp((dormerTopY - eaveY) / dy, 0.35, 0.88, 0.65);
    const dormerBackZ = clamp(roofD * 0.5 - uDormerTop * roofD - 0.14, -roofD * 0.5 + 0.16, 0.0, -0.34);

    const L = strictLayout({
        roofW: 2.0,
        roofD,
        roofH: roofHeight,
        eaveY,
        deckThick: 0.12,
        slopeLen,
        slopeAngle,
        dormerW: 0.94,
        dormerFrontZ,
        dormerBackZ,
        dormerSillY,
        dormerTopY,
        winW: 0.78,
        winH,
        winInnerW: 0.64,
        winInnerH: winH - 0.12,
        gableRise: 0.36,
        sillTopY: dormerSillY + 0.032,
        rGutter: 0.055,
        rFinial: 0.044,
        rVent: 0.075
    });

    const evalRoofY = (z) => L.eaveY + ((L.roofD * 0.5 - z) / L.roofD) * (L.roofH - L.eaveY);

    const matSlate = makeMat('mat_dormer_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.87, metalness: 0.03, microKind: 'roof_tiles', aoYRange: [0, L.roofH]
    });
    const matSlateAlt = makeMat('mat_dormer_slate_alt', 'stone_mineral', {
        color: pal.slateAlt, roughness: 0.89, metalness: 0.02, microKind: 'roof_tiles', aoYRange: [0, L.roofH]
    });
    const matPlaster = makeMat('mat_dormer_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.roofH]
    });
    const matWood = makeMat('mat_dormer_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, aoYRange: [0, L.roofH]
    });
    const matWoodDark = makeMat('mat_dormer_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, aoYRange: [0, L.roofH]
    });
    const matCopper = makeMat('mat_dormer_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoYRange: [0, L.roofH]
    });
    const matIron = makeMat('mat_dormer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dormer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_dormer_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_dormer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFoliage = makeMat('mat_dormer_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02
    });
    const matBlossom = makeMat('mat_dormer_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.62, metalness: 0.02
    });

    const matCrestDecal = makeCanvasDecal('mat_dormer_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#38414E';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2E5C6';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.66, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.34, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#38414E';
        ctx2d.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IV', w * 0.5, h * 0.52, w * 0.44);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_heritage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dormer_slate) matByName.mat_dormer_slate.color.set(p.slate);
        if (matByName.mat_dormer_slate_alt) matByName.mat_dormer_slate_alt.color.set(p.slateAlt);
        if (matByName.mat_dormer_plaster) matByName.mat_dormer_plaster.color.set(p.plaster);
        if (matByName.mat_dormer_wood) matByName.mat_dormer_wood.color.set(p.wood);
        if (matByName.mat_dormer_wood_dark) matByName.mat_dormer_wood_dark.color.set(p.woodDark);
        if (matByName.mat_dormer_copper) matByName.mat_dormer_copper.color.set(p.copper);
        if (matByName.mat_dormer_brass) matByName.mat_dormer_brass.color.set(p.brass);
        if (matByName.mat_dormer_foliage) matByName.mat_dormer_foliage.color.set(p.foliage);
        if (matByName.mat_dormer_blossom) matByName.mat_dormer_blossom.color.set(p.blossom);
        if (matByName.mat_dormer_glow) {
            matByName.mat_dormer_glow.color.set(g);
            setDayEmissive(matByName.mat_dormer_glow, g, 0.08);
            setNightEmissive(matByName.mat_dormer_glow, g, 1.35);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;

    // 1. Primary 2.000m Grid-Locked Attic Base, Rear Wall & Pitched Slate Roof Deck
    const atticGroup = makeGroup('attic_base_group');
    animGroup.add(atticGroup);

    const basePlinth = markNamedPart(makeMesh(
        'roof_base_plinth',
        makeRoundedBox(L.roofW, L.eaveY, L.roofD - 0.12, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    basePlinth.position.set(0, L.eaveY * 0.5, -0.02);
    atticGroup.add(basePlinth);

    const eaveFascia = markNamedPart(makeMesh(
        'roof_eave_fascia',
        makeRoundedBox(L.roofW, 0.14, 0.10, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    eaveFascia.position.set(0, L.eaveY - 0.06, L.roofD * 0.5 - 0.04);
    atticGroup.add(eaveFascia);

    const rearWallH = L.roofH - L.eaveY - 0.04;
    const rearWall = markNamedPart(makeMesh(
        'attic_rear_wall',
        makeRoundedBox(L.roofW, rearWallH, 0.18, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    rearWall.position.set(0, L.eaveY + rearWallH * 0.5, -L.roofD * 0.5 + 0.11);
    atticGroup.add(rearWall);

    const rearBeam = makeMesh(
        'attic_rear_collar_beam',
        makeRoundedBox(L.roofW - 0.012, 0.12, 0.06, 0.010, 1, smooth),
        matWoodDark
    );
    rearBeam.position.set(0, L.eaveY + rearWallH * 0.52, -L.roofD * 0.5 + 0.01);
    atticGroup.add(rearBeam);

    const rafterGeo = makeRoundedBox(0.09, rearWallH - 0.06, 0.055, 0.008, 1, smooth);
    for (const [idx, rx] of [-0.66, 0, 0.66].entries()) {
        const post = makeMesh(`attic_rear_post_${idx + 1}`, rafterGeo, matWood);
        post.position.set(rx, L.eaveY + rearWallH * 0.5, -L.roofD * 0.5 + 0.012);
        atticGroup.add(post);
    }
    rafterGeo.dispose();

    const slopeGroup = makeGroup('main_roof_slope_group');
    slopeGroup.position.set(0, (L.eaveY + L.roofH) * 0.5, 0);
    slopeGroup.rotation.x = L.slopeAngle;
    animGroup.add(slopeGroup);

    const roofDeck = markNamedPart(makeMesh(
        'roof_main_deck',
        makeRoundedBox(L.roofW, L.deckThick, L.slopeLen + 0.06, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matSlateAlt
    ));
    roofDeck.position.set(0, 0, 0);
    slopeGroup.add(roofDeck);

    // Shingled slate courses (strictly inboard |x| <= 0.996m)
    const courseCount = 7;
    const coursePitch = L.slopeLen / courseCount;
    const courseGeo = makeRoundedBox(L.roofW - 0.008, 0.036, coursePitch + 0.05, 0.008, 1, smooth);
    for (let i = 0; i < courseCount; i++) {
        const zLocal = L.slopeLen * 0.5 - (i + 0.5) * coursePitch;
        const courseMat = i % 2 === 0 ? matSlate : matSlateAlt;
        const course = makeMesh(`roof_slate_course_${i + 1}`, courseGeo, courseMat);
        course.position.set(0, L.deckThick * 0.5 + 0.016, zLocal);
        course.rotation.x = -0.055;
        slopeGroup.add(course);
    }
    courseGeo.dispose();

    // Accent individual slate tiles flanking the dormer for anti-tiling silhouette break
    const accentSlateGeo = makeRoundedBox(0.22, 0.026, coursePitch * 0.82, 0.007, 1, 2.4);
    const accentCoords = [
        [-0.78, 0.52], [0.76, 0.34], [-0.72, -0.06],
        [0.74, -0.28], [-0.68, -0.62], [0.78, -0.72]
    ];
    for (let i = 0; i < accentCoords.length; i++) {
        const [ax, az] = accentCoords[i];
        const tile = makeMesh(`roof_slate_accent_${i + 1}`, accentSlateGeo, i % 2 === 0 ? matSlate : matSlateAlt);
        tile.position.set(ax, L.deckThick * 0.5 + 0.036, az);
        tile.rotation.set(-0.06 + (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
        slopeGroup.add(tile);
    }
    accentSlateGeo.dispose();

    // Copper ridge roll (full 2.000m mating width)
    const ridgeCap = markNamedPart(makeMesh(
        'roof_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, 0.11, 0.16, 0.032, { segments: 2, smoothness: smooth, flatAxes: ['x'] })),
        matCopper
    ));
    ridgeCap.position.set(0, L.roofH + 0.06, -L.roofD * 0.5 + 0.04);
    animGroup.add(ridgeCap);

    // Front eave rain gutter + iron brackets (inboard |x| <= 0.996m)
    const gutterGeo = makeBeveledExtrude(
        [[-L.rGutter, 0.025], [-L.rGutter * 0.72, -L.rGutter], [L.rGutter * 0.72, -L.rGutter], [L.rGutter, 0.025], [L.rGutter * 0.74, 0.025], [L.rGutter * 0.52, -L.rGutter * 0.68], [-L.rGutter * 0.52, -L.rGutter * 0.68], [-L.rGutter * 0.74, 0.025]],
        L.roofW - 0.008, 0.004, { axis: 'x', cornerRadius: 0.004 }
    );
    const rainGutter = markNamedPart(makeMesh('roof_eave_gutter', gutterGeo, matCopper));
    rainGutter.position.set(0, L.eaveY - 0.01, L.roofD * 0.5 + L.rGutter * 0.85);
    animGroup.add(rainGutter);
    gutterGeo.dispose();

    const gBrkGeo = makeRoundedBox(0.032, 0.075, 0.09, 0.006, 1, 2.5);
    for (const [bi, bx] of [-0.74, 0, 0.74].entries()) {
        const brk = makeMesh(`gutter_bracket_${bi + 1}`, gBrkGeo, matIron);
        brk.position.set(bx, L.eaveY - 0.055, L.roofD * 0.5 + 0.02);
        animGroup.add(brk);
    }
    gBrkGeo.dispose();

    // Subtle hero asymmetry: copper roof vent cowl on left slope
    const ventGroup = makeGroup('roof_vent_assembly');
    const ventZ = -0.34;
    const ventY = evalRoofY(ventZ) + 0.04;
    ventGroup.position.set(-0.74, ventY, ventZ);
    animGroup.add(ventGroup);
    const ventBase = makeMesh('roof_vent_flange', makeRoundedBox(0.20, 0.05, 0.22, 0.010, 1, 2.4), matCopper);
    ventBase.rotation.x = L.slopeAngle;
    ventGroup.add(ventBase);
    const ventPipe = makeMesh('roof_vent_pipe', new THREE.CylinderGeometry(L.rVent * 0.72, L.rVent * 0.82, 0.20, 10), matCopper);
    ventPipe.position.set(0, 0.11, 0);
    ventGroup.add(ventPipe);
    const ventCap = makeMesh('roof_vent_cap', new THREE.ConeGeometry(L.rVent * 1.25, 0.09, 10), matCopper);
    ventCap.position.set(0, 0.23, 0);
    ventGroup.add(ventCap);

    // 2. Projecting Dormer Structure (Cheek Walls, Copper Valley Flashing, Recessed Window Box)
    const dormerGroup = makeGroup('dormer_structure_group');
    animGroup.add(dormerGroup);

    const cheekThick = 0.085;
    const cheekBotFront = evalRoofY(L.dormerFrontZ) - 0.05;
    const cheekBotBack = evalRoofY(L.dormerBackZ) - 0.05;
    const cheekGeo = makeBeveledExtrude([
        [L.dormerFrontZ - 0.01, cheekBotFront],
        [L.dormerFrontZ - 0.01, L.dormerTopY + 0.02],
        [L.dormerBackZ, L.dormerTopY + 0.02],
        [L.dormerBackZ, cheekBotBack]
    ], cheekThick, 0.008, { axis: 'x', cornerRadius: 0.008 });

    const flashLen = Math.hypot(L.dormerFrontZ - L.dormerBackZ, cheekBotBack - cheekBotFront) + 0.06;
    const flashGeo = makeRoundedBox(0.055, 0.045, flashLen, 0.008, 1, 2.5);
    const cornerPostGeo = makeRoundedBox(0.085, L.dormerTopY - L.dormerSillY + 0.10, 0.085, 0.012, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`dormer_cheek_${tag}`, cheekGeo, matPlaster));
        cheek.position.set(sgn * (L.dormerW * 0.5 - cheekThick * 0.5), 0, 0);
        dormerGroup.add(cheek);

        const cornerPost = makeMesh(`dormer_corner_post_${tag}`, cornerPostGeo, matWood);
        cornerPost.position.set(sgn * (L.dormerW * 0.5 - 0.02), (L.dormerSillY + L.dormerTopY) * 0.5 - 0.02, L.dormerFrontZ - 0.01);
        dormerGroup.add(cornerPost);

        const flash = makeMesh(`dormer_valley_flashing_${tag}`, flashGeo, matCopper);
        flash.position.set(sgn * (L.dormerW * 0.5 + 0.018), (cheekBotFront + cheekBotBack) * 0.5 + 0.09, (L.dormerFrontZ + L.dormerBackZ) * 0.5);
        flash.rotation.x = L.slopeAngle;
        dormerGroup.add(flash);
    }
    cheekGeo.dispose();
    flashGeo.dispose();
    cornerPostGeo.dispose();

    // Recessed window vestibule (recessDepth = 0.22m >= 0.18m)
    const winCenterY = L.dormerSillY + L.winH * 0.5;
    const windowBox = markNamedPart(makeMesh(
        'dormer_window_recess',
        makeRecessedPanel(L.winW, L.winH, 0.28, 0.068, 0.22, 0.010),
        matWoodDark
    ));
    windowBox.position.set(0, winCenterY, L.dormerFrontZ - 0.13);
    windowBox.userData.aoOccluder = false;
    dormerGroup.add(windowBox);

    // Warm backlit interior attic pane recessed deep inside vestibule
    const interiorGlowPane = markNamedPart(makeMesh(
        'dormer_interior_glow',
        makeRoundedBox(L.winInnerW - 0.02, L.winInnerH - 0.02, 0.024, 0.004, 1, 2.2),
        matGlow,
        false
    ));
    interiorGlowPane.position.set(0, winCenterY, L.dormerFrontZ - 0.21);
    dormerGroup.add(interiorGlowPane);

    // Window sill + corbel brackets
    const windowSill = markNamedPart(makeMesh(
        'dormer_window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.08, 0.064, 0.18, 0.012, 1, smooth)),
        matWood
    ));
    windowSill.position.set(0, L.dormerSillY, L.dormerFrontZ + 0.03);
    dormerGroup.add(windowSill);

    const corbelGeo = makeBeveledExtrude([[0, 0], [0.11, 0], [0.04, -0.11], [0, -0.11]], 0.056, 0.008, { axis: 'x', cornerRadius: 0.008 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`dormer_sill_corbel_${tag}`, corbelGeo, matWoodDark);
        corbel.position.set(sgn * 0.34, L.dormerSillY - 0.025, L.dormerFrontZ - 0.02);
        dormerGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 3. Articulated Twin Outward-Opening Casement Windows (door_l_pivot, door_r_pivot)
    const leafW = L.winInnerW * 0.5 - 0.006;
    const leafH = L.winInnerH - 0.016;
    const stileW = 0.042;
    const sashD = 0.036;
    const muntinGeoV = makeRoundedBox(0.018, leafH - stileW * 1.6, 0.018, 0.004, 1, 2.4);
    const muntinGeoH = makeRoundedBox(leafW - stileW * 1.6, 0.018, 0.018, 0.004, 1, 2.4);
    const paneGeo = makeRoundedBox(leafW - stileW * 1.5, leafH - stileW * 1.5, 0.008, 0.002, 1, 2.0);
    const hingeGeo = makeRoundedBox(0.052, 0.026, 0.044, 0.005, 1, 2.6);
    const latchGeo = makeRoundedBox(0.022, 0.072, 0.026, 0.006, 1, 2.6);

    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const hingeX = isLeft ? -L.winInnerW * 0.5 : L.winInnerW * 0.5;
        const dirX = isLeft ? 1 : -1;
        const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
        const limitsY = isLeft ? [-110, 0] : [0, 110];
        const openRad = isLeft ? -openAmount * 1.35 : openAmount * 1.35;

        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, winCenterY, L.dormerFrontZ + 0.012], {
            role: 'casement_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: limitsY },
            defaultOpenRatio: openAmount
        }));
        const sashOff = makeOffsetGroup(pivot, `casement_${side}_offset`, { rot: [0, openRad, 0] });

        const cx = dirX * leafW * 0.5;
        const topRail = makeMesh(`casement_${side}_top_rail`, makeRoundedBox(leafW, stileW, sashD, 0.007, 1, smooth), matWood);
        topRail.position.set(cx, leafH * 0.5 - stileW * 0.5, 0);
        const botRail = makeMesh(`casement_${side}_bot_rail`, makeRoundedBox(leafW, stileW, sashD, 0.007, 1, smooth), matWood);
        botRail.position.set(cx, -leafH * 0.5 + stileW * 0.5, 0);
        const outerStile = makeMesh(`casement_${side}_outer_stile`, makeRoundedBox(stileW, leafH - stileW * 2, sashD, 0.007, 1, smooth), matWood);
        outerStile.position.set(dirX * stileW * 0.5, 0, 0);
        const innerStile = makeMesh(`casement_${side}_inner_stile`, makeRoundedBox(stileW, leafH - stileW * 2, sashD, 0.007, 1, smooth), matWood);
        innerStile.position.set(dirX * (leafW - stileW * 0.5), 0, 0);

        const muntinV = makeMesh(`casement_${side}_muntin_v`, muntinGeoV, matWoodDark);
        muntinV.position.set(cx, 0, 0.008);
        const muntinH = makeMesh(`casement_${side}_muntin_h`, muntinGeoH, matWoodDark);
        muntinH.position.set(cx, 0, 0.008);
        const glassPane = makeMesh(`casement_${side}_glass`, paneGeo, matGlass, false);
        glassPane.position.set(cx, 0, -0.004);

        const latch = makeMesh(`casement_${side}_latch`, latchGeo, matBrass);
        latch.position.set(dirX * (leafW - stileW * 0.45), -0.04, sashD * 0.5 + 0.010);

        sashOff.add(topRail, botRail, outerStile, innerStile, muntinV, muntinH, glassPane, latch);

        for (const [hi, hy] of [-leafH * 0.30, leafH * 0.30].entries()) {
            const strap = makeMesh(`casement_${side}_hinge_${hi + 1}`, hingeGeo, matIron);
            strap.position.set(dirX * 0.022, hy, 0.004);
            sashOff.add(strap);
        }
    }
    muntinGeoV.dispose();
    muntinGeoH.dispose();
    paneGeo.dispose();
    hingeGeo.dispose();
    latchGeo.dispose();

    // 4. Swappable Dormer Roof Hood (gable | hipped | arched_eyebrow)
    const hoodGroup = makeGroup('dormer_roof_hood_group');
    animGroup.add(hoodGroup);
    const hoodLen = L.dormerFrontZ - L.dormerBackZ + 0.24;
    const hoodCenterZ = (L.dormerFrontZ + L.dormerBackZ) * 0.5 + 0.06;

    if (dormerRoofStyle === 'gable') {
        const halfSpan = L.dormerW * 0.5 + 0.13;
        const slopeW = Math.hypot(halfSpan, L.gableRise) + 0.04;
        const gableAng = Math.atan2(L.gableRise, halfSpan);
        const slopeGeo = makeRoundedBox(slopeW, 0.072, hoodLen, 0.012, 1, smooth);
        const bargeGeo = makeRoundedBox(slopeW + 0.02, 0.088, 0.055, 0.010, 1, smooth);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const dSlope = markNamedPart(makeMesh(`dormer_gable_slope_${tag}`, slopeGeo, matSlate));
            dSlope.position.set(sgn * halfSpan * 0.5, L.dormerTopY + L.gableRise * 0.5 + 0.015, hoodCenterZ);
            dSlope.rotation.z = -sgn * gableAng;
            hoodGroup.add(dSlope);

            const barge = makeMesh(`dormer_bargeboard_${tag}`, bargeGeo, matWood);
            barge.position.set(sgn * halfSpan * 0.5, L.dormerTopY + L.gableRise * 0.5 + 0.006, L.dormerFrontZ + 0.13);
            barge.rotation.z = -sgn * gableAng;
            hoodGroup.add(barge);
        }
        slopeGeo.dispose();
        bargeGeo.dispose();

        const tympGeo = makeBeveledExtrude(
            [[-L.dormerW * 0.5, 0], [L.dormerW * 0.5, 0], [0, L.gableRise]],
            0.09, 0.010, { axis: 'z', cornerRadius: 0.010 }
        );
        const tympanum = markNamedPart(makeMesh('dormer_gable_tympanum', tympGeo, matPlaster));
        tympanum.position.set(0, L.dormerTopY, L.dormerFrontZ + 0.01);
        hoodGroup.add(tympanum);
        tympGeo.dispose();

        const crestBoss = makeMesh('dormer_gable_crest_boss', new THREE.CylinderGeometry(0.088, 0.094, 0.032, 14), matWoodDark);
        crestBoss.rotation.x = Math.PI * 0.5;
        crestBoss.position.set(0, L.dormerTopY + L.gableRise * 0.42, L.dormerFrontZ + 0.062);
        hoodGroup.add(crestBoss);
        mountSurfaceDecal('dormer_crest_medallion', crestBoss, matCrestDecal, [0.155, 0.155], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const dRidge = markNamedPart(makeMesh(
            'dormer_gable_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.075, hoodLen + 0.04, 0.022, 1, smooth)),
            matCopper
        ));
        dRidge.position.set(0, L.dormerTopY + L.gableRise + 0.035, hoodCenterZ);
        hoodGroup.add(dRidge);

        const finialPost = makeMesh('dormer_finial_post', new THREE.CylinderGeometry(0.018, 0.032, 0.24, 8), matCopper);
        finialPost.position.set(0, L.dormerTopY + L.gableRise + 0.14, L.dormerFrontZ + 0.12);
        const finialOrb = makeMesh('dormer_finial_orb', new THREE.SphereGeometry(L.rFinial, 10, 8), matBrass);
        finialOrb.position.set(0, L.dormerTopY + L.gableRise + 0.24, L.dormerFrontZ + 0.12);
        hoodGroup.add(finialPost, finialOrb);
    } else if (dormerRoofStyle === 'hipped') {
        const hipCap = markNamedPart(makeMesh(
            'dormer_hipped_roof',
            makeRoundedBox(L.dormerW + 0.22, L.gableRise * 0.88, hoodLen, 0.024, { segments: 2, smoothness: smooth, taper: 0.36 }),
            matSlate
        ));
        hipCap.position.set(0, L.dormerTopY + L.gableRise * 0.44, hoodCenterZ);
        hoodGroup.add(hipCap);

        const hipSoffit = makeMesh('dormer_hipped_soffit', makeRoundedBox(L.dormerW + 0.18, 0.056, hoodLen - 0.02, 0.010, 1, smooth), matWood);
        hipSoffit.position.set(0, L.dormerTopY + 0.012, hoodCenterZ);
        hoodGroup.add(hipSoffit);

        const hipRidge = markNamedPart(makeMesh('dormer_hipped_ridge', makeRoundedBox(0.11, 0.068, hoodLen * 0.56, 0.020, 1, smooth), matCopper));
        hipRidge.position.set(0, L.dormerTopY + L.gableRise * 0.88 + 0.01, hoodCenterZ - 0.08);
        hoodGroup.add(hipRidge);

        const hipFinial = makeMesh('dormer_hipped_finial', new THREE.SphereGeometry(L.rFinial * 1.15, 10, 8), matCopper);
        hipFinial.position.set(0, L.dormerTopY + L.gableRise * 0.88 + 0.07, hoodCenterZ + hoodLen * 0.20);
        hoodGroup.add(hipFinial);
    } else {
        const archPts = [];
        const halfW = L.dormerW * 0.5 + 0.11;
        const archH = L.gableRise * 0.92;
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const ang = (i / segs) * Math.PI;
            archPts.push([Math.cos(ang) * halfW, Math.sin(ang) * archH]);
        }
        const archGeo = makeBeveledExtrude(archPts, hoodLen, 0.014, { axis: 'z', cornerRadius: 0.012 });
        const archHood = markNamedPart(makeMesh('dormer_arched_hood', archGeo, matCopper));
        archHood.position.set(0, L.dormerTopY, hoodCenterZ);
        hoodGroup.add(archHood);
        archGeo.dispose();

        const seamGeo = makeRoundedBox(0.036, 0.042, hoodLen + 0.02, 0.008, 1, 2.5);
        for (const [si, angDeg] of [-48, 0, 48].entries()) {
            const rad = (angDeg * Math.PI) / 180;
            const seam = makeMesh(`dormer_arch_seam_${si + 1}`, seamGeo, matWoodDark);
            seam.position.set(Math.sin(rad) * (halfW - 0.02), L.dormerTopY + Math.cos(rad) * archH + 0.012, hoodCenterZ);
            seam.rotation.z = -rad;
            hoodGroup.add(seam);
        }
        seamGeo.dispose();

        const keystone = markNamedPart(makeMesh(
            'dormer_arch_keystone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.075, 0.012, 1, smooth)),
            matBrass
        ));
        keystone.position.set(0, L.dormerTopY + archH - 0.02, L.dormerFrontZ + 0.13);
        hoodGroup.add(keystone);
    }

    // 5. Optional Planter Window Box (Structure Knob)
    if (hasWindowBox) {
        const boxGroup = makeGroup('dormer_window_box_group');
        boxGroup.position.set(0, L.dormerSillY - 0.11, L.dormerFrontZ + 0.12);
        animGroup.add(boxGroup);

        const planter = markNamedPart(makeMesh(
            'window_box_planter',
            makeRoundedBox(L.winW + 0.04, 0.14, 0.16, 0.014, { segments: 1, smoothness: smooth, taper: 1.12 }),
            matWood
        ));
        boxGroup.add(planter);

        const planterRim = makeMesh('window_box_rim', makeRoundedBox(L.winW + 0.08, 0.034, 0.19, 0.008, 1, smooth), matWoodDark);
        planterRim.position.set(0, 0.072, 0);
        boxGroup.add(planterRim);

        const soilMound = makeMesh('window_box_soil', makeRoundedBox(L.winW - 0.04, 0.04, 0.12, 0.012, 1, 2.2), matWoodDark);
        soilMound.position.set(0, 0.074, 0);
        boxGroup.add(soilMound);

        const foliageGeo = makeSmoothBlob(0.088, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.1, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.95, seed: 19 });
        const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(0.030, 0));
        for (const [fi, fx] of [-0.24, 0, 0.24].entries()) {
            const bush = makeMesh(`window_box_foliage_${fi + 1}`, foliageGeo, matFoliage);
            bush.position.set(fx, 0.115 + (fi === 1 ? 0.015 : 0), 0.01);
            bush.rotation.y = (fi - 1) * 0.4;
            boxGroup.add(bush);

            const flower = makeMesh(`window_box_blossom_${fi + 1}`, blossomGeo, matBlossom);
            flower.position.set(fx + (fi === 1 ? 0.04 : -0.02), 0.165, 0.048);
            boxGroup.add(flower);
        }
        foliageGeo.dispose();
        blossomGeo.dispose();

        const ironStrapGeo = makeRoundedBox(0.030, 0.16, 0.024, 0.005, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`window_box_strap_${sgn > 0 ? 'l' : 'r'}`, ironStrapGeo, matIron);
            strap.position.set(sgn * 0.28, 0, 0.082);
            boxGroup.add(strap);
        }
        ironStrapGeo.dispose();
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillTopY, L.dormerFrontZ + 0.08], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider(atticGroup, { name: 'col_attic_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_roof_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.eaveY + L.roofH) * 0.5, 0],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, L.deckThick * 0.65, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_dormer_projection',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.dormerSillY + L.dormerTopY + L.gableRise) * 0.5, (L.dormerFrontZ + L.dormerBackZ) * 0.5 + 0.04],
        halfExtents: [L.dormerW * 0.55, (L.dormerTopY + L.gableRise - L.dormerSillY) * 0.5, (L.dormerFrontZ - L.dormerBackZ) * 0.5 + 0.08],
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