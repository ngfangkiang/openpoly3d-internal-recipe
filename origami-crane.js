// Asset: origami_crane | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural folded washi-paper crane (tsuru) with articulated wings, optional lacquered plinth, and orbiting origami stars.

export const meta = {
    id: 'origami_crane',
    name: 'Origami Paper Crane',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'origami_sculpture', 'kinetic_wings'],
    sceneTags: ['origami', 'crane', 'paper', 'sculpture', 'japanese', 'abstract', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'washi_crimson', options: ['washi_crimson', 'indigo_gold', 'jade_ivory', 'sakura_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.24, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitStars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Washi Crimson Crane', values: { colorway: 'washi_crimson', accentColor: '', wingSpan: 1.0, hasPedestal: true, hasOrbitStars: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tabletop Jade Crane', values: { colorway: 'jade_ivory', accentColor: '', wingSpan: 0.82, hasPedestal: false, hasOrbitStars: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Indigo Tsuru', values: { colorway: 'indigo_gold', accentColor: '', wingSpan: 1.22, hasPedestal: true, hasOrbitStars: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Lantern Crane', values: { colorway: 'indigo_gold', accentColor: '#FF9E2C', wingSpan: 1.06, hasPedestal: true, hasOrbitStars: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sakura Gallery Edition', values: { colorway: 'sakura_pearl', accentColor: '#FF3B6B', wingSpan: 1.14, hasPedestal: true, hasOrbitStars: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['origami_paper_lotus', 'origami_paper_dragon', 'origami_star_lantern', 'lacquer_bonsai_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['washi_crimson', 'indigo_gold', 'jade_ivory', 'sakura_pearl'], 'washi_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.80, 1.24, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitStars = options.hasOrbitStars !== undefined ? Boolean(options.hasOrbitStars) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasPedestal, hasOrbitStars, nightMode, scale: S });

    const PALETTES = {
        washi_crimson: { outer: '#C93B4B', inner: '#FFF6E5', brass: '#D4A24C', plinth: '#2B221E', felt: '#1E1A18', glow: '#FF9E2C', seal: '#C93B4B' },
        indigo_gold: { outer: '#2B4C7E', inner: '#F4EBD9', brass: '#DFB054', plinth: '#1E2430', felt: '#171C24', glow: '#00E5FF', seal: '#D4A24C' },
        jade_ivory: { outer: '#3B8C5A', inner: '#F7F3E8', brass: '#CFA052', plinth: '#2A2620', felt: '#1C2420', glow: '#7FFFD4', seal: '#C93B4B' },
        sakura_pearl: { outer: '#F2B8C6', inner: '#FFF8F2', brass: '#D8A95B', plinth: '#33262A', felt: '#241C20', glow: '#FF3B6B', seal: '#B83350' }
    };
    const pal = PALETTES[colorway] || PALETTES.washi_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        wingSpan,
        hasPedestal,
        hasOrbitStars,
        plinthW: 0.66 * S,
        plinthH: 0.12 * S,
        plinthD: 0.54 * S,
        stemH: 0.24 * S,
        craneY: (hasPedestal ? 0.44 : 0.16) * S,
        bodyLen: 0.50 * S,
        bodyW: 0.24 * S,
        bodyH: 0.18 * S,
        halfSpan: 0.52 * wingSpan * S,
        wingChord: 0.30 * S,
        wingThick: 0.026 * S,
        neckLen: 0.36 * S,
        tailLen: 0.40 * S,
        rOrbit: 0.48 * S,
        rEye: 0.011 * S
    });

    const matOuter = makeMat('mat_paper_outer', 'primary_surface', {
        color: pal.outer, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matInner = makeMat('mat_paper_inner', 'cloth_accent', {
        color: pal.inner, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_plinth_lacquer', 'wood_natural', {
        color: pal.plinth, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.55, microKind: 'wood'
    });
    const matFelt = makeMat('mat_felt_pad', 'secondary_trim', {
        color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matEye = makeMat('mat_eye_gloss', 'glass_clear', {
        color: '#181C24', roughness: 0.10, metalness: 0.18
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.washi_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_paper_outer) matByName.mat_paper_outer.color.set(p.outer);
        if (matByName.mat_paper_inner) matByName.mat_paper_inner.color.set(p.inner);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_plinth_lacquer) matByName.mat_plinth_lacquer.color.set(p.plinth);
        if (matByName.mat_felt_pad) matByName.mat_felt_pad.color.set(p.felt);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
        }
    });

    const diamondProfile = [
        [0, 1.0], [0.85, 0.22], [1.0, -0.05], [0.62, -0.78],
        [0, -1.0], [-0.62, -0.78], [-1.0, -0.05], [-0.85, 0.22]
    ];
    const crispDiamond4 = [[0, 1.0], [1.0, 0.0], [0, -1.0], [-1.0, 0.0]];

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'crane_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinth);

        const feltInlay = makeMesh(
            'crane_plinth_felt_tray',
            makeRecessedPanel(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.80, 0.030 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
            matFelt
        );
        feltInlay.position.set(0, L.plinthH + 0.018 * S, 0);
        animGroup.add(feltInlay);

        const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`crane_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * L.plinthW * 0.39, 0.014 * S, sz * L.plinthD * 0.37);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'crane_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.078 * S, 0.032 * S, 0.009 * S, 2, 2.55),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_crane_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181412';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(64, h * 0.5);
            ctx2d.lineTo(94, h * 0.28);
            ctx2d.lineTo(124, h * 0.5);
            ctx2d.lineTo(94, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TSURU // 01', 152, h * 0.42, w - 180);
            ctx2d.fillStyle = pal.brass;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('ORIGAMI EDITION', 152, h * 0.72, w - 180);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('crane_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBadge = makeMesh(
            'crane_plinth_rear_plate',
            makeRecessedPanel(0.22 * S, 0.058 * S, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S),
            matBrass
        );
        rearBadge.rotation.y = Math.PI;
        rearBadge.position.set(0, L.plinthH * 0.5 + 0.018 * S, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(rearBadge);

        const stemBaseY = L.plinthH + 0.012 * S;
        const stemTopY = L.craneY - L.bodyH * 0.36;
        const stemPts = [
            [0, 0],
            [0.068 * S, 0],
            [0.062 * S, 0.022 * S],
            [0.036 * S, 0.040 * S],
            [0.016 * S, 0.058 * S],
            [0.013 * S, Math.max(0.08 * S, stemTopY - stemBaseY - 0.03 * S)],
            [0.028 * S, Math.max(0.10 * S, stemTopY - stemBaseY)],
            [0, Math.max(0.10 * S, stemTopY - stemBaseY)]
        ];
        const stemMesh = markNamedPart(makeMesh('crane_brass_stem', makeLatheProfile(stemPts, 16), matBrass));
        stemMesh.position.set(0, stemBaseY, 0);
        animGroup.add(stemMesh);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.craneY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.7 }
    }));

    const bodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        [[0, 0.01 * S, -L.bodyLen * 0.54], [0, 0.015 * S, -L.bodyLen * 0.22], [0, 0.01 * S, 0.02 * S], [0, 0.005 * S, L.bodyLen * 0.26], [0, 0.02 * S, L.bodyLen * 0.54]],
        [
            { t: 0.00, profile: diamondProfile, scaleX: L.bodyW * 0.14, scaleY: L.bodyH * 0.16 },
            { t: 0.25, profile: diamondProfile, scaleX: L.bodyW * 0.44, scaleY: L.bodyH * 0.46 },
            { t: 0.52, profile: diamondProfile, scaleX: L.bodyW * 0.54, scaleY: L.bodyH * 0.54 },
            { t: 0.78, profile: diamondProfile, scaleX: L.bodyW * 0.42, scaleY: L.bodyH * 0.48 },
            { t: 1.00, profile: diamondProfile, scaleX: L.bodyW * 0.16, scaleY: L.bodyH * 0.18 }
        ],
        { tubularSeg: 12, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    )), 0.14, 0.35);
    const bodyCore = markNamedPart(makeMesh('crane_body_core', bodyGeo, matOuter));
    corePivot.add(bodyCore);

    const dorsalDiamondPts = [
        [0, L.bodyLen * 0.34],
        [L.bodyW * 0.38, 0],
        [0, -L.bodyLen * 0.34],
        [-L.bodyW * 0.38, 0]
    ];
    const dorsalGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(dorsalDiamondPts, 0.022 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 })
    ), 0.16, 0.32);
    const dorsalCap = markNamedPart(makeMesh('crane_body_dorsal_diamond', dorsalGeo, matInner));
    dorsalCap.position.set(0, L.bodyH * 0.50, 0);
    corePivot.add(dorsalCap);

    const lanternGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)), 0.12, 0.30);
    const lanternCore = markNamedPart(makeMesh('crane_body_lantern_core', lanternGeo, matGlow, false));
    lanternCore.scale.set(0.85, 0.55, 1.35);
    lanternCore.position.set(0, L.bodyH * 0.56, 0);
    corePivot.add(lanternCore);

    const keelPts = [
        [-L.bodyLen * 0.36, 0],
        [0, -0.048 * S],
        [L.bodyLen * 0.36, 0],
        [0, 0.024 * S]
    ];
    const keelGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(keelPts, 0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 })
    ), 0.14, 0.35);
    const keelMesh = makeMesh('crane_body_keel', keelGeo, matInner);
    keelMesh.position.set(0, -L.bodyH * 0.44, 0);
    corePivot.add(keelMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.012 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const collarMesh = makeMesh('crane_body_collar_ring', collarGeo, matBrass);
    collarMesh.position.set(0, -L.bodyH * 0.56, 0);
    corePivot.add(collarMesh);

    const flankPleatPts = [
        [-L.bodyLen * 0.34, 0.012 * S],
        [0.02 * S, -0.056 * S],
        [L.bodyLen * 0.34, 0.018 * S],
        [0.02 * S, 0.044 * S]
    ];
    const flankGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(flankPleatPts, 0.018 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 })
    ), 0.14, 0.35);
    const gussetPts = [
        [-0.095 * S, 0],
        [0.105 * S, 0],
        [0.01 * S, 0.068 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(gussetPts, 0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 })
    ), 0.15, 0.32);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pleat = makeMesh(`crane_flank_pleat_${tag}`, flankGeo, matInner);
        pleat.position.set(sgn * (L.bodyW * 0.46), -0.028 * S, 0);
        pleat.rotation.z = sgn * 0.24;
        corePivot.add(pleat);

        const gusset = makeMesh(`crane_shoulder_gusset_${tag}`, gussetGeo, matOuter);
        gusset.position.set(sgn * (L.bodyW * 0.44), 0.036 * S, 0.01 * S);
        gusset.rotation.z = -sgn * 0.42;
        corePivot.add(gusset);
    }
    flankGeo.dispose();
    gussetGeo.dispose();

    const neckPath = [
        [0, 0.00 * S, L.bodyLen * 0.36],
        [0, 0.11 * S, L.bodyLen * 0.56],
        [0, 0.24 * S, L.bodyLen * 0.68],
        [0, 0.35 * S, L.bodyLen * 0.72]
    ];
    const neckGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        neckPath,
        [
            { t: 0.00, profile: crispDiamond4, scaleX: 0.064 * S, scaleY: 0.072 * S },
            { t: 0.35, profile: crispDiamond4, scaleX: 0.044 * S, scaleY: 0.052 * S },
            { t: 0.72, profile: crispDiamond4, scaleX: 0.028 * S, scaleY: 0.034 * S },
            { t: 1.00, profile: crispDiamond4, scaleX: 0.020 * S, scaleY: 0.024 * S }
        ],
        { tubularSeg: 10, radialSeg: 4, normalHint: [1, 0, 0] }
    )), 0.16, 0.32);
    const neckMain = markNamedPart(makeMesh('crane_neck_main', neckGeo, matOuter));
    corePivot.add(neckMain);

    const neckInnerPath = [
        [0, -0.018 * S, L.bodyLen * 0.40],
        [0, 0.095 * S, L.bodyLen * 0.60],
        [0, 0.225 * S, L.bodyLen * 0.71],
        [0, 0.335 * S, L.bodyLen * 0.74]
    ];
    const neckInnerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        neckInnerPath,
        [
            { t: 0.00, profile: crispDiamond4, scaleX: 0.034 * S, scaleY: 0.022 * S },
            { t: 0.50, profile: crispDiamond4, scaleX: 0.024 * S, scaleY: 0.016 * S },
            { t: 1.00, profile: crispDiamond4, scaleX: 0.014 * S, scaleY: 0.010 * S }
        ],
        { tubularSeg: 8, radialSeg: 4, normalHint: [1, 0, 0] }
    )), 0.14, 0.34);
    corePivot.add(makeMesh('crane_neck_inner_fold', neckInnerGeo, matInner));

    const neckTrimGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude([[0, 0.046 * S], [0.048 * S, 0], [0, -0.034 * S], [-0.048 * S, 0]], 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 })
    ), 0.12, 0.35);
    const neckTrim = makeMesh('crane_neck_collar_trim', neckTrimGeo, matBrass);
    neckTrim.position.set(0, 0.04 * S, L.bodyLen * 0.48);
    neckTrim.rotation.x = -0.58;
    corePivot.add(neckTrim);

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', corePivot, [0, 0.345 * S, L.bodyLen * 0.715], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 24], y: [-35, 35] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_offset', { rot: [0.22, 0, 0], pos: [0, 0, 0] });

    const headCrownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        [[0, 0.01 * S, -0.028 * S], [0, 0.022 * S, 0.025 * S], [0, 0.010 * S, 0.072 * S]],
        [
            { t: 0.0, profile: crispDiamond4, scaleX: 0.024 * S, scaleY: 0.026 * S },
            { t: 0.5, profile: crispDiamond4, scaleX: 0.030 * S, scaleY: 0.032 * S },
            { t: 1.0, profile: crispDiamond4, scaleX: 0.018 * S, scaleY: 0.020 * S }
        ],
        { tubularSeg: 6, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    )), 0.16, 0.32);
    headOffset.add(markNamedPart(makeMesh('crane_head_crown', headCrownGeo, matOuter)));

    const beakGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        [[0, 0.010 * S, 0.056 * S], [0, -0.008 * S, 0.125 * S], [0, -0.024 * S, 0.178 * S]],
        [
            { t: 0.0, profile: crispDiamond4, scaleX: 0.018 * S, scaleY: 0.020 * S },
            { t: 0.55, profile: crispDiamond4, scaleX: 0.010 * S, scaleY: 0.012 * S },
            { t: 1.0, profile: crispDiamond4, scaleX: 0.003 * S, scaleY: 0.004 * S }
        ],
        { tubularSeg: 6, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    )), 0.16, 0.32);
    headOffset.add(markNamedPart(makeMesh('crane_head_beak', beakGeo, matInner)));

    const crestGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude([[-0.032 * S, 0], [0.042 * S, 0.006 * S], [-0.005 * S, 0.024 * S]], 0.010 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 })
    ), 0.14, 0.32);
    const crestMesh = makeMesh('crane_head_crest_foil', crestGeo, matBrass);
    crestMesh.position.set(0, 0.038 * S, 0.022 * S);
    headOffset.add(crestMesh);

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    for (const sgn of [1, -1]) {
        const eye = makeMesh(`crane_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
        eye.position.set(sgn * 0.022 * S, 0.018 * S, 0.034 * S);
        headOffset.add(eye);
    }
    eyeGeo.dispose();

    const tailPath = [
        [0, 0.00 * S, -L.bodyLen * 0.36],
        [0, 0.12 * S, -L.bodyLen * 0.58],
        [0, 0.27 * S, -L.bodyLen * 0.78],
        [0, 0.41 * S, -L.bodyLen * 0.94]
    ];
    const tailGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        tailPath,
        [
            { t: 0.00, profile: crispDiamond4, scaleX: 0.062 * S, scaleY: 0.068 * S },
            { t: 0.38, profile: crispDiamond4, scaleX: 0.040 * S, scaleY: 0.046 * S },
            { t: 0.74, profile: crispDiamond4, scaleX: 0.020 * S, scaleY: 0.024 * S },
            { t: 1.00, profile: crispDiamond4, scaleX: 0.005 * S, scaleY: 0.006 * S }
        ],
        { tubularSeg: 10, radialSeg: 4, normalHint: [1, 0, 0] }
    )), 0.16, 0.32);
    corePivot.add(markNamedPart(makeMesh('crane_tail_main', tailGeo, matOuter)));

    const tailInnerPath = [
        [0, -0.016 * S, -L.bodyLen * 0.40],
        [0, 0.105 * S, -L.bodyLen * 0.61],
        [0, 0.255 * S, -L.bodyLen * 0.80]
    ];
    const tailInnerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        tailInnerPath,
        [
            { t: 0.0, profile: crispDiamond4, scaleX: 0.032 * S, scaleY: 0.020 * S },
            { t: 0.5, profile: crispDiamond4, scaleX: 0.020 * S, scaleY: 0.014 * S },
            { t: 1.0, profile: crispDiamond4, scaleX: 0.009 * S, scaleY: 0.007 * S }
        ],
        { tubularSeg: 8, radialSeg: 4, normalHint: [1, 0, 0] }
    )), 0.14, 0.34);
    corePivot.add(makeMesh('crane_tail_inner_fold', tailInnerGeo, matInner));

    const tailFoilGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
        [[0, 0.31 * S, -L.bodyLen * 0.82], [0, 0.415 * S, -L.bodyLen * 0.945]],
        [
            { t: 0.0, profile: crispDiamond4, scaleX: 0.018 * S, scaleY: 0.021 * S },
            { t: 1.0, profile: crispDiamond4, scaleX: 0.006 * S, scaleY: 0.007 * S }
        ],
        { tubularSeg: 4, radialSeg: 4, normalHint: [1, 0, 0] }
    )), 0.14, 0.32);
    corePivot.add(makeMesh('crane_tail_tip_foil', tailFoilGeo, matBrass));

    const wingProfile = [[0.92, 0.0], [0.18, 1.0], [-1.0, 0.08], [0.05, -0.85]];
    const matSeal = makeCanvasDecal('mat_origami_seal_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.seal;
        ctx2d.fillRect(42, 42, w - 84, h - 84);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 124px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('鶴', w * 0.5, h * 0.53, w - 110);
    }, { width: 256, height: 256, transparent: true, roughness: 0.58, metalness: 0.06 });

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, corePivot, [sgn * L.bodyW * 0.34, 0.032 * S, 0.01 * S], {
            role: 'wing_flap', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-28, 36] } : { z: [-36, 28] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, 0, sgn * 0.24], pos: [0, 0, 0] });

        const wMainPath = [
            [-sgn * 0.025 * S, 0.00 * S, 0.00 * S],
            [sgn * L.halfSpan * 0.34, 0.055 * S, -0.02 * S],
            [sgn * L.halfSpan * 0.68, 0.072 * S, -0.06 * S]
        ];
        const wMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
            wMainPath,
            [
                { t: 0.0, profile: wingProfile, scaleX: L.wingChord * 0.60, scaleY: L.wingThick * 0.95 },
                { t: 0.5, profile: wingProfile, scaleX: L.wingChord * 0.52, scaleY: L.wingThick * 0.72 },
                { t: 1.0, profile: wingProfile, scaleX: L.wingChord * 0.34, scaleY: L.wingThick * 0.46 }
            ],
            { tubularSeg: 8, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        )), 0.16, 0.30);
        const wingMainMesh = markNamedPart(makeMesh(`crane_wing_main_${tag}`, wMainGeo, matOuter));
        wingOffset.add(wingMainMesh);

        const wUnderPath = [
            [sgn * 0.015 * S, -0.014 * S, 0.00 * S],
            [sgn * L.halfSpan * 0.34, 0.036 * S, -0.02 * S],
            [sgn * L.halfSpan * 0.64, 0.054 * S, -0.056 * S]
        ];
        const wUnderGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
            wUnderPath,
            [
                { t: 0.0, profile: wingProfile, scaleX: L.wingChord * 0.48, scaleY: L.wingThick * 0.42 },
                { t: 0.5, profile: wingProfile, scaleX: L.wingChord * 0.40, scaleY: L.wingThick * 0.34 },
                { t: 1.0, profile: wingProfile, scaleX: L.wingChord * 0.24, scaleY: L.wingThick * 0.24 }
            ],
            { tubularSeg: 6, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        )), 0.14, 0.34);
        wingOffset.add(makeMesh(`crane_wing_under_${tag}`, wUnderGeo, matInner));

        const wTipPath = [
            [sgn * L.halfSpan * 0.63, 0.068 * S, -0.056 * S],
            [sgn * L.halfSpan * 0.85, 0.058 * S, -0.095 * S],
            [sgn * L.halfSpan * 1.04, 0.034 * S, -0.138 * S]
        ];
        const wTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
            wTipPath,
            [
                { t: 0.0, profile: wingProfile, scaleX: L.wingChord * 0.36, scaleY: L.wingThick * 0.48 },
                { t: 0.55, profile: wingProfile, scaleX: L.wingChord * 0.20, scaleY: L.wingThick * 0.32 },
                { t: 1.0, profile: wingProfile, scaleX: 0.012 * S, scaleY: 0.006 * S }
            ],
            { tubularSeg: 6, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        )), 0.16, 0.30);
        wingOffset.add(markNamedPart(makeMesh(`crane_wing_tip_${tag}`, wTipGeo, matOuter)));

        const ribPath = [
            [sgn * 0.01 * S, 0.020 * S, 0.022 * S],
            [sgn * L.halfSpan * 0.48, 0.078 * S, -0.025 * S],
            [sgn * L.halfSpan * 0.92, 0.055 * S, -0.105 * S]
        ];
        const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
            ribPath,
            [
                { t: 0.0, profile: crispDiamond4, scaleX: 0.012 * S, scaleY: 0.009 * S },
                { t: 0.5, profile: crispDiamond4, scaleX: 0.010 * S, scaleY: 0.008 * S },
                { t: 1.0, profile: crispDiamond4, scaleX: 0.005 * S, scaleY: 0.005 * S }
            ],
            { tubularSeg: 6, radialSeg: 4, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
        )), 0.12, 0.35);
        wingOffset.add(makeMesh(`crane_wing_crease_rib_${tag}`, ribGeo, matBrass));

        if (sgn > 0) {
            mountSurfaceDecal('crane_wing_seal_decal', wingMainMesh, matSeal, [0.072 * S, 0.072 * S], {
                face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, 0.01 * S],
                conformToSurface: 'auto', parent: wingOffset
            });
        }
    }

    if (L.hasOrbitStars) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.craneY + 0.08 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.009 * S, 8, 36);
        const haloMesh = makeMesh('crane_orbit_halo', ringGeo, matBrass);
        haloMesh.rotation.set(Math.PI * 0.42, 0, 0.24);
        ringPivot.add(haloMesh);
        ringGeo.dispose();

        const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.16, 0.30);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + 0.35;
            const starMat = i % 2 === 0 ? matGlow : matInner;
            const star = makeMesh(`crane_orbit_star_${i + 1}`, starGeo, starMat, i % 2 !== 0);
            star.position.set(
                Math.cos(ang) * L.rOrbit,
                Math.sin(ang) * L.rOrbit * 0.26,
                Math.sin(ang) * L.rOrbit * 0.94
            );
            star.rotation.set(0.4 * i, ang, 0.3 * i);
            star.userData.allowFloat = true;
            ringPivot.add(star);
        }
        starGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.craneY + 0.54 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_origami_crane_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}