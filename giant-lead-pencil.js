// Asset: giant_lead_pencil | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi giant #2 hexagonal lead pencil on a grounded studio plinth with sharpener cradle & kinetic orbit ring.
export const meta = {
    id: 'giant_lead_pencil',
    name: 'Giant Lead Pencil',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_prop', 'orbital_icon'],
    sceneTags: ['pencil', 'stationery', 'education', 'science_edu', 'showcase', 'giant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'drafting_cobalt', 'studio_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pencilLength: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.05 },
        hasSharpenerBase: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic No. 2 Hero',
            values: { colorway: 'classic_yellow', accentColor: '', pencilLength: 1.20, hasSharpenerBase: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Drafting Stub',
            values: { colorway: 'drafting_cobalt', accentColor: '', pencilLength: 0.95, hasSharpenerBase: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Monument',
            values: { colorway: 'studio_crimson', accentColor: '', pencilLength: 1.45, hasSharpenerBase: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Edition',
            values: { colorway: 'drafting_cobalt', accentColor: '#00E5FF', pencilLength: 1.25, hasSharpenerBase: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Floating Orbit',
            values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', pencilLength: 1.15, hasSharpenerBase: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_brass_compass', 'retro_wooden_abacus', 'studio_protractor_plinth', 'chalkboard_easel_mini'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'drafting_cobalt', 'studio_crimson'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pencilLength = clamp(options.pencilLength, 0.95, 1.45, 1.20);
    const hasSharpenerBase = options.hasSharpenerBase !== undefined ? Boolean(options.hasSharpenerBase) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, pencilLength, hasSharpenerBase, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        classic_yellow: {
            paint: '#F2B632',
            ferrule: '#D4A24C',
            eraser: '#E88B98',
            sharpener: '#3B6EA5',
            plinth: '#262B34',
            wood: '#DFB686',
            graphite: '#2B3038',
            glow: '#FF9E2C',
            gradeLabel: 'HB  NO. 2'
        },
        drafting_cobalt: {
            paint: '#2F6FD6',
            ferrule: '#B8C4D0',
            eraser: '#EEF2F7',
            sharpener: '#2E3642',
            plinth: '#21262E',
            wood: '#E2BC8E',
            graphite: '#252A32',
            glow: '#00E5FF',
            gradeLabel: '2H  DRAFT'
        },
        studio_crimson: {
            paint: '#C93B4B',
            ferrule: '#D8AD5C',
            eraser: '#F09C8C',
            sharpener: '#3B424D',
            plinth: '#2A2322',
            wood: '#D9AE7C',
            graphite: '#282C33',
            glow: '#FF3B6B',
            gradeLabel: '2B  STUDIO'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const totalLen = pencilLength * S;
    const rBarrel = 0.088 * S;
    const rFerrule = rBarrel * 0.94;
    const rEraser = rBarrel * 0.83;
    const rLead = 0.024 * S;
    const eraserH = 0.115 * S;
    const ferruleH = 0.145 * S;
    const coneH = 0.215 * S;
    const leadH = 0.075 * S;
    const barrelH = Math.max(0.38 * S, totalLen - eraserH - ferruleH - coneH - leadH);
    const plinthH = 0.135 * S;
    const footH = 0.024 * S;
    const tiltRad = 0.21;
    const clampYLocal = -barrelH * 0.22;
    const clampWorldY = footH + plinthH + 0.28 * S;
    const tipLocalY = barrelH * 0.5 + coneH + leadH - 0.024 * S;
    const tipWorldX = -Math.sin(tiltRad) * (tipLocalY - clampYLocal);
    const tipWorldY = clampWorldY + Math.cos(tiltRad) * (tipLocalY - clampYLocal);

    const L = strictLayout({
        S,
        plinthW: (hasSharpenerBase ? 0.84 : 0.62) * S,
        plinthH,
        plinthD: (hasSharpenerBase ? 0.56 : 0.48) * S,
        footH,
        totalLen,
        rBarrel,
        rFerrule,
        rEraser,
        rLead,
        eraserH,
        ferruleH,
        barrelH,
        coneH,
        leadH,
        tiltRad,
        clampYLocal,
        clampWorldY,
        tipLocalY,
        tipWorldX,
        tipWorldY,
        rOrbit: 0.29 * S,
        ringWorldY: clampWorldY + 0.26 * S,
        rTube: 0.036 * S
    });

    const matPaint = makeMat('mat_pencil_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.65
    });
    const matWood = makeMat('mat_pencil_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matFerrule = makeMat('mat_pencil_ferrule', 'metal_hardware', {
        color: pal.ferrule, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_pencil_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matEraser = makeMat('mat_pencil_eraser', 'secondary_trim', {
        color: pal.eraser, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGraphite = makeMat('mat_pencil_graphite', 'stone_mineral', {
        color: pal.graphite, roughness: 0.20, metalness: 0.52, hdrMetalness: 0.82
    });
    const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSharpener = makeMat('mat_sharpener_body', 'primary_surface', {
        color: pal.sharpener, roughness: 0.38, metalness: 0.16, hdrClearcoat: 0.45
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pencil_paint) matByName.mat_pencil_paint.color.set(p.paint);
        if (matByName.mat_pencil_ferrule) matByName.mat_pencil_ferrule.color.set(p.ferrule);
        if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
        if (matByName.mat_sharpener_body) matByName.mat_sharpener_body.color.set(p.sharpener);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.32);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
    });

    // ---- 1. Grounded Studio Plinth & Back/Front Details ----
    const plinthY = L.footH + L.plinthH * 0.5;
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, 2.55),
        matPlinth
    ));
    plinth.position.set(0, plinthY, 0);
    animGroup.add(plinth);

    const topDeck = makeMesh(
        'showcase_plinth_deck',
        makeRecessedPanel(L.plinthW * 0.86, 0.024 * S, L.plinthD * 0.80, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' }),
        matSteel
    );
    topDeck.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
    animGroup.add(topDeck);

    const footGeo = makeRoundedBox(0.105 * S, L.footH + 0.012 * S, 0.105 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFerrule);
            foot.position.set(sx * (L.plinthW * 0.39), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rearVent = makeMesh(
        'plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.46, L.plinthH * 0.56, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S),
        matSteel
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, plinthY, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearVent);

    const rivetGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 6);
    for (const sx of [-1, 1]) {
        const rearRivet = makeMesh(`plinth_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matFerrule);
        rearRivet.rotation.x = Math.PI * 0.5;
        rearRivet.position.set(sx * (L.plinthW * 0.30), plinthY, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearRivet);
    }
    rivetGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'plinth_spec_plaque',
        makeRoundedBox(0.32 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.55),
        matFerrule
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_pencil_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F6F2E8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.gradeLabel, 34, h * 0.44, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('GRAPHITE STUDIO SPEC', 34, h * 0.76, w - 68);
        for (let i = 0; i < 8; i++) {
            const tx = w - 150 + i * 16;
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#7A8699';
            ctx2d.fillRect(tx, 26, 4, i % 2 === 0 ? 28 : 16);
        }
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_spec_face', plaqueHousing, matPlaqueDecal, [0.275 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Sculpted Pedestal Cradle Arm (Solid Bridge to Pencil) ----
    const riserH = L.clampWorldY - (L.footH + L.plinthH) + 0.05 * S;
    const riserBaseY = L.footH + L.plinthH - 0.015 * S;
    const riserCol = markNamedPart(makeMesh(
        'cradle_riser_column',
        makeRoundedBox(0.088 * S, riserH, 0.088 * S, 0.022 * S, 2, 2.5),
        matSteel
    ));
    riserCol.position.set(0, riserBaseY + riserH * 0.5, -0.02 * S);
    animGroup.add(riserCol);

    const riserCollar = makeMesh(
        'cradle_base_collar',
        makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.022 * S],
            [0.072 * S, 0.048 * S], [0.052 * S, 0.056 * S], [0, 0.056 * S]
        ], 16),
        matFerrule
    );
    riserCollar.position.set(0, L.footH + L.plinthH - 0.006 * S, -0.02 * S);
    animGroup.add(riserCollar);

    // ---- 3. Hero Giant Lead Pencil Assembly (Tilted via Offset Group) ----
    const pencilOffset = makeOffsetGroup(animGroup, 'pencil_offset', {
        rot: [0, 0, L.tiltRad],
        pos: [0, L.clampWorldY, 0]
    });

    const clampYoke = markNamedPart(makeMesh(
        'cradle_clamp_yoke',
        makeRoundedBox(L.rBarrel * 2.28, 0.085 * S, L.rBarrel * 2.28, 0.024 * S, 2, 2.5),
        matFerrule
    ));
    clampYoke.position.set(0, 0, 0);
    pencilOffset.add(clampYoke);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S],
        [0.028 * S, 0.026 * S], [0.028 * S, 0.044 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    for (const sz of [-1, 1]) {
        const thumbKnob = makeMesh(`cradle_clamp_knob_${sz > 0 ? 'f' : 'b'}`, knobGeo, matSteel);
        thumbKnob.rotation.x = sz * Math.PI * 0.5;
        thumbKnob.position.set(0, 0, sz * (L.rBarrel * 1.06));
        pencilOffset.add(thumbKnob);
    }
    knobGeo.dispose();

    const barrelCenterLocalY = -L.clampYLocal;
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        hexPts.push([Math.cos(a) * L.rBarrel, Math.sin(a) * L.rBarrel]);
    }
    const barrelGeo = makeBeveledExtrude(hexPts, L.barrelH, 0.009 * S, {
        axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 3
    });
    const barrelMesh = markNamedPart(makeMesh('pencil_hex_barrel', barrelGeo, matPaint));
    barrelMesh.position.set(0, barrelCenterLocalY, 0);
    pencilOffset.add(barrelMesh);

    const matBarrelStamp = makeCanvasDecal('mat_pencil_barrel_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B2214';
        ctx2d.fillRect(14, h * 0.16, w - 28, 6);
        ctx2d.fillRect(14, h * 0.80, w - 28, 6);
        ctx2d.fillStyle = '#3A2C16';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`★  ${pal.gradeLabel}  ★`, w * 0.5, h * 0.50, w - 36);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.48, transparent: true });

    const barrelStampMesh = mountSurfaceDecal('pencil_barrel_stamp_decal', barrelMesh, matBarrelStamp, [0.068 * S, L.barrelH * 0.52], {
        face: '+z', surfaceOffset: 0.0045 * S, rollDeg: 90, offsetUV: [0, 0.05 * S], parent: pencilOffset
    });
    if (barrelStampMesh) markNamedPart(barrelStampMesh);

    // Ribbed Brass Ferrule (bottom of barrel)
    const barrelBotY = barrelCenterLocalY - L.barrelH * 0.5;
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule * 0.96, 0],
        [L.rFerrule * 1.00, 0.014 * S],
        [L.rFerrule * 1.06, 0.026 * S],
        [L.rFerrule * 1.00, 0.038 * S],
        [L.rFerrule * 0.96, 0.052 * S],
        [L.rFerrule * 1.05, 0.068 * S],
        [L.rFerrule * 1.05, 0.084 * S],
        [L.rFerrule * 0.96, 0.098 * S],
        [L.rFerrule * 1.06, 0.114 * S],
        [L.rFerrule * 1.01, 0.130 * S],
        [L.rFerrule * 0.98, L.ferruleH + 0.014 * S],
        [0, L.ferruleH + 0.014 * S]
    ], 24);
    const ferruleMesh = markNamedPart(makeMesh('pencil_brass_ferrule', ferruleGeo, matFerrule));
    ferruleMesh.position.set(0, barrelBotY - L.ferruleH + 0.004 * S, 0);
    pencilOffset.add(ferruleMesh);

    const crimpGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        const crimp = makeMesh(`ferrule_crimp_${i}`, crimpGeo, matSteel);
        crimp.position.set(
            Math.cos(a) * (L.rFerrule * 0.98),
            barrelBotY - L.ferruleH * 0.28,
            Math.sin(a) * (L.rFerrule * 0.98)
        );
        pencilOffset.add(crimp);
    }
    crimpGeo.dispose();

    // Sculpted Pink Rubber Eraser (protruding below ferrule)
    const eraserGeo = makeLatheProfile([
        [0, 0],
        [L.rEraser * 0.62, 0.004 * S],
        [L.rEraser * 0.88, 0.018 * S],
        [L.rEraser * 0.99, 0.042 * S],
        [L.rEraser * 1.00, L.eraserH + 0.018 * S],
        [0, L.eraserH + 0.018 * S]
    ], 24);
    const eraserMesh = markNamedPart(makeMesh('pencil_rubber_eraser', eraserGeo, matEraser));
    eraserMesh.position.set(0, barrelBotY - L.ferruleH - L.eraserH + 0.006 * S, 0);
    pencilOffset.add(eraserMesh);

    // Shaved Cedar Wood Cone & Scalloped Hex Transition Collars
    const barrelTopY = barrelCenterLocalY + L.barrelH * 0.5;
    const coneGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.91, 0],
        [L.rBarrel * 0.87, 0.025 * S],
        [L.rLead * 1.06, L.coneH],
        [0, L.coneH]
    ], 24);
    const woodConeMesh = markNamedPart(makeMesh('pencil_shaved_wood_cone', coneGeo, matWood));
    woodConeMesh.position.set(0, barrelTopY - 0.012 * S, 0);
    pencilOffset.add(woodConeMesh);

    const scallopGeo = makeRoundedBox(L.rBarrel * 0.72, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        const rMid = L.rBarrel * 0.84;
        const scallop = makeMesh(`pencil_collar_scallop_${i}`, scallopGeo, matPaint);
        scallop.position.set(Math.cos(a) * rMid, barrelTopY + 0.004 * S, Math.sin(a) * rMid);
        scallop.rotation.y = -a + Math.PI * 0.5;
        pencilOffset.add(scallop);
    }
    scallopGeo.dispose();

    // Sharpened Graphite Lead Tip
    const leadGeo = makeLatheProfile([
        [0, 0],
        [L.rLead * 1.04, 0],
        [L.rLead * 0.62, L.leadH * 0.48],
        [0.005 * S, L.leadH * 0.94],
        [0, L.leadH]
    ], 18);
    const leadTipMesh = markNamedPart(makeMesh('pencil_graphite_tip', leadGeo, matGraphite));
    leadTipMesh.position.set(0, barrelTopY + L.coneH - 0.024 * S, 0);
    pencilOffset.add(leadTipMesh);

    // ---- 4. Floating Inspiration Spark Core (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.tipWorldX, L.tipWorldY + 0.095 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
    }));
    const sparkMesh = makeMesh(
        'pencil_inspiration_spark',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))),
        matGlow,
        false
    );
    sparkMesh.userData.allowFloat = true;
    corePivot.add(sparkMesh);

    // ---- 5. Structure Knob 1: Giant Sharpener Block, Wood Shaving & Spare Lead Tube ----
    if (hasSharpenerBase) {
        const sharpW = 0.21 * S;
        const sharpH = 0.145 * S;
        const sharpD = 0.18 * S;
        const sharpX = 0.24 * S;
        const sharpY = L.footH + L.plinthH + sharpH * 0.5 - 0.012 * S;
        const sharpZ = 0.03 * S;

        const sharpBody = markNamedPart(makeMesh(
            'sharpener_housing',
            makeRoundedBox(sharpW, sharpH, sharpD, 0.024 * S, 3, 2.55),
            matSharpener
        ));
        sharpBody.position.set(sharpX, sharpY, sharpZ);
        sharpBody.rotation.y = -0.22;
        animGroup.add(sharpBody);

        const bladeRecess = makeMesh(
            'sharpener_blade_bay',
            makeRecessedPanel(sharpW * 0.68, 0.026 * S, sharpD * 0.62, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
            matPlinth
        );
        bladeRecess.position.set(sharpX, sharpY + sharpH * 0.5 - 0.004 * S, sharpZ);
        bladeRecess.rotation.y = -0.22;
        animGroup.add(bladeRecess);

        const bladePlate = makeMesh(
            'sharpener_steel_blade',
            makeRoundedBox(sharpW * 0.54, 0.012 * S, sharpD * 0.44, 0.003 * S, 2, 2.4),
            matSteel
        );
        bladePlate.position.set(sharpX, sharpY + sharpH * 0.5 + 0.002 * S, sharpZ);
        bladePlate.rotation.y = -0.22;
        animGroup.add(bladePlate);

        const bladeScrew = makeMesh(
            'sharpener_blade_screw',
            new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 8),
            matFerrule
        );
        bladeScrew.position.set(sharpX + 0.02 * S, sharpY + sharpH * 0.5 + 0.008 * S, sharpZ + 0.01 * S);
        animGroup.add(bladeScrew);

        const ledBar = makeMesh(
            'sharpener_status_led',
            makeRoundedBox(0.072 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4),
            matGlow,
            false
        );
        ledBar.position.set(sharpX - 0.01 * S, sharpY - 0.025 * S, sharpZ + sharpD * 0.5 + 0.002 * S);
        ledBar.rotation.y = -0.22;
        animGroup.add(ledBar);

        const shavingPts = [
            [sharpX - 0.04 * S, sharpY + sharpH * 0.46, sharpZ + 0.02 * S],
            [sharpX - 0.08 * S, sharpY + sharpH * 0.56, sharpZ + 0.09 * S],
            [sharpX - 0.04 * S, L.footH + L.plinthH + 0.045 * S, sharpZ + 0.14 * S],
            [sharpX + 0.05 * S, L.footH + L.plinthH + 0.022 * S, sharpZ + 0.15 * S],
            [sharpX + 0.11 * S, L.footH + L.plinthH + 0.048 * S, sharpZ + 0.11 * S]
        ];
        const shavingGeo = makeTaperedTube(shavingPts, [0.016 * S, 0.024 * S, 0.028 * S, 0.022 * S, 0.012 * S], 18, 8, {
            profile: 'ribbon', aspect: 0.24, widthHint: [0, 1, 0]
        });
        const shavingMesh = markNamedPart(makeMesh('sharpener_wood_shaving', shavingGeo, matWood));
        animGroup.add(shavingMesh);

        const tubeX = -0.27 * S;
        const tubeZ = -0.09 * S;
        const tubeH = 0.24 * S;
        const tubeBaseY = L.footH + L.plinthH - 0.010 * S;
        const leadTube = markNamedPart(makeMesh(
            'spare_lead_tube',
            makeLatheProfile([
                [0, 0], [L.rTube, 0], [L.rTube, tubeH], [L.rTube * 0.85, tubeH + 0.01 * S], [0, tubeH + 0.01 * S]
            ], 16),
            matGraphite
        ));
        leadTube.position.set(tubeX, tubeBaseY, tubeZ);
        animGroup.add(leadTube);

        const tubeCap = makeMesh(
            'spare_lead_tube_cap',
            makeLatheProfile([
                [0, 0], [L.rTube * 1.12, 0], [L.rTube * 1.12, 0.042 * S], [L.rTube * 0.92, 0.052 * S], [0, 0.052 * S]
            ], 16),
            matFerrule
        );
        tubeCap.position.set(tubeX, tubeBaseY + tubeH - 0.008 * S, tubeZ);
        animGroup.add(tubeCap);
    }

    // ---- 6. Structure Knob 2: Kinetic Orbital Showcase Ring (`ring_1_pivot`) ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringWorldY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 28);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matFerrule);
        ringMesh.rotation.set(0.52, 0, -0.26);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        for (const sx of [-1, 1]) {
            const pip = makeMesh(`showcase_orbit_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
            pip.position.set(sx * L.rOrbit * 0.96, sx * L.rOrbit * 0.25, 0);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [L.tipWorldX, L.tipWorldY + 0.20 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pencilOffset, { name: 'col_pencil_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}