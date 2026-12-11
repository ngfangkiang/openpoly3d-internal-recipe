// Asset: modular_vine_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Vine Wall
export const meta = {
    id: 'modular_vine_wall',
    name: 'Modular Vine Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'climbable_vine_surface'],
    sceneTags: ['vine', 'wall', 'modular', 'ivy', 'ruin', 'garden', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'ancient_granite', 'terracotta_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        vineDensity: { type: 'select', group: 'structure', default: 'lush', options: ['light', 'lush', 'overgrown'] },
        hasTrellisArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lush Mossy Wall', values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 3.0, vineDensity: 'lush', hasTrellisArch: true, nightMode: false } },
        compact_min: { label: 'Low Bare Granite', values: { colorway: 'ancient_granite', accentColor: '', wallHeight: 2.4, vineDensity: 'light', hasTrellisArch: false, nightMode: false } },
        grand_max: { label: 'Tall Overgrown Wall', values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 3.6, vineDensity: 'overgrown', hasTrellisArch: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Glow Vines', values: { colorway: 'ancient_granite', accentColor: '#7CE8FF', wallHeight: 3.0, vineDensity: 'overgrown', hasTrellisArch: true, nightMode: true } },
        alt_silhouette: { label: 'Terracotta Courtyard', values: { colorway: 'terracotta_garden', accentColor: '#FF9E2C', wallHeight: 2.8, vineDensity: 'lush', hasTrellisArch: false, nightMode: false } }
    },
    relatedAssets: ['modular_vine_corner_pillar', 'modular_vine_arch_gate', 'overgrown_stone_planter', 'hanging_ivy_lantern_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'ancient_granite', 'terracotta_garden'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const vineDensity = pick(options.vineDensity, ['light', 'lush', 'overgrown'], 'lush');
    const hasTrellisArch = options.hasTrellisArch !== undefined ? Boolean(options.hasTrellisArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, vineDensity, hasTrellisArch, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_limestone: {
            stone: '#7E867B', trim: '#5B645A', bark: '#5C432C', trellis: '#7D5836',
            leafDark: '#2E6F40', leafBright: '#56A846', iron: '#3A414A', blossom: '#FFE066'
        },
        ancient_granite: {
            stone: '#69727E', trim: '#4B535F', bark: '#4B3A2D', trellis: '#5E4735',
            leafDark: '#265E42', leafBright: '#479459', iron: '#313740', blossom: '#7CE8FF'
        },
        terracotta_garden: {
            stone: '#B88464', trim: '#8C5E44', bark: '#68472D', trellis: '#8B5E38',
            leafDark: '#36753E', leafBright: '#6BB84D', iron: '#3D3A38', blossom: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.44,
        dadoCapH: 0.055,
        corniceH: 0.20,
        copingH: 0.048,
        nicheW: 1.06,
        nicheH: Math.max(1.22, wallHeight - 1.12),
        nicheD: 0.09,
        nicheRecess: 0.055,
        pilasterW: 0.15,
        pilasterX: 0.65,
        smooth: roleProfile.smoothness || 2.45
    });

    const shaftBotY = L.dadoH + L.dadoCapH;
    const shaftTopY = L.wallH - L.corniceH;
    const shaftH = shaftTopY - shaftBotY;
    const nicheCenterY = shaftBotY + shaftH * 0.5;
    const densityTier = vineDensity === 'light' ? 1 : (vineDensity === 'lush' ? 2 : 3);

    const matStone = makeMat('mat_vine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_vine_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matBark = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matTrellis = makeMat('mat_vine_trellis', 'wood_natural', {
        color: pal.trellis, roughness: 0.70, metalness: 0.03
    });
    const matLeafDark = makeMat('mat_vine_leaf_dark', 'primary_surface', {
        color: pal.leafDark, roughness: 0.56, metalness: 0.02, aoAxis: 'y'
    });
    const matLeafBright = makeMat('mat_vine_leaf_bright', 'cloth_accent', {
        color: pal.leafBright, roughness: 0.48, metalness: 0.02, aoAxis: 'y'
    });
    const matIron = makeMat('mat_vine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBlossom = makeMat('mat_vine_blossom', 'emissive_core', {
        color: blossomHex, roughness: 0.16, metalness: 0.05,
        emissive: blossomHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: blossomHex, dayEmissiveIntensity: 0.18,
        nightEmissive: blossomHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_vine_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.strokeStyle = '#3E463F';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#6FA85B';
        ctx.lineWidth = w * 0.035;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const lx = cx + Math.cos(ang) * rOuter * 0.55;
            const ly = cy + Math.sin(ang) * rOuter * 0.55;
            ctx.beginPath();
            ctx.ellipse(lx, ly, rOuter * 0.28, rOuter * 0.11, ang, 0, Math.PI * 2);
            ctx.fillStyle = i % 2 === 0 ? '#4B8B46' : '#74B85A';
            ctx.fill();
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx.fillStyle = '#D4A24C';
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const b = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_vine_stone) matByName.mat_vine_stone.color.set(p.stone);
        if (matByName.mat_vine_trim) matByName.mat_vine_trim.color.set(p.trim);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.bark);
        if (matByName.mat_vine_trellis) matByName.mat_vine_trellis.color.set(p.trellis);
        if (matByName.mat_vine_leaf_dark) matByName.mat_vine_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_vine_leaf_bright) matByName.mat_vine_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_vine_iron) matByName.mat_vine_iron.color.set(p.iron);
        if (matByName.mat_vine_blossom) {
            matByName.mat_vine_blossom.color.set(b);
            setDayEmissive(matByName.mat_vine_blossom, b, 0.18);
            setNightEmissive(matByName.mat_vine_blossom, b, 1.55);
        }
    });

    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.dadoCapH, L.wallD + 0.064, 0.010, { segments: 1, smoothness: L.smooth })),
        matTrim
    );
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    coreShaft.position.set(0, shaftBotY + shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const corniceLowerH = L.corniceH - L.copingH;
    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, corniceLowerH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCap.position.set(0, shaftTopY + corniceLowerH * 0.5, 0);
    animGroup.add(corniceCap);

    const copingCrest = makeMesh(
        'wall_coping_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.copingH, L.wallD + 0.036, 0.010, { segments: 1, smoothness: L.smooth })),
        matStone
    );
    copingCrest.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingCrest);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, shaftH - 0.016, L.wallD + 0.056, 0.014, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * L.pilasterX, shaftBotY + shaftH * 0.5, 0);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const nicheFront = markNamedPart(makeMesh(
        'wall_niche_front',
        makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.075, L.nicheRecess, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    nicheFront.position.set(0, nicheCenterY, L.wallD * 0.5 + 0.030);
    animGroup.add(nicheFront);

    const nicheBack = markNamedPart(makeMesh(
        'wall_niche_back',
        makeRecessedPanel(L.nicheW * 0.92, L.nicheH * 0.92, L.nicheD, 0.075, L.nicheRecess, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    nicheBack.position.set(0, nicheCenterY, -(L.wallD * 0.5 + 0.030));
    animGroup.add(nicheBack);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.11], [0.10, 0.11], [0.068, -0.11], [-0.068, -0.11]],
        0.065, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const frontKeystone = markNamedPart(makeMesh('wall_keystone_front', keystoneGeo, matStone));
    frontKeystone.position.set(0, nicheCenterY + L.nicheH * 0.5 - 0.02, L.wallD * 0.5 + 0.068);
    animGroup.add(frontKeystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('wall_crest_decal', nicheBack, matCrestDecal, [0.34, 0.34], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, insideRecess: true, recessDepth: L.nicheRecess, parent: animGroup
    });

    const ashlarSpecs = [
        [-0.84, shaftBotY + shaftH * 0.24, L.wallD * 0.5 + 0.012, 0.18, 0.13],
        [0.83, shaftBotY + shaftH * 0.62, L.wallD * 0.5 + 0.012, 0.19, 0.12],
        [-0.82, shaftBotY + shaftH * 0.78, L.wallD * 0.5 + 0.012, 0.17, 0.11],
        [0.84, shaftBotY + shaftH * 0.28, -(L.wallD * 0.5 + 0.012), 0.18, 0.13],
        [-0.83, shaftBotY + shaftH * 0.56, -(L.wallD * 0.5 + 0.012), 0.19, 0.12],
        [0.82, shaftBotY + shaftH * 0.80, -(L.wallD * 0.5 + 0.012), 0.16, 0.11]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.036, 0.008, 1, 2.4), i % 2 === 0 ? matTrim : matStone);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    const rRing = 0.048;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.010, 6, 12);
    const bracketGeo = makeRoundedBox(0.052, 0.095, 0.042, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brk = makeMesh(`wall_ring_mount_${tag}`, bracketGeo, matIron);
        brk.position.set(sgn * L.pilasterX, shaftBotY + shaftH * 0.48, L.wallD * 0.5 + 0.036);
        const rng = makeMesh(`wall_iron_ring_${tag}`, ringGeo, matIron);
        rng.position.set(sgn * L.pilasterX, shaftBotY + shaftH * 0.48 - 0.035, L.wallD * 0.5 + 0.064);
        animGroup.add(brk, rng);
    }
    ringGeo.dispose();
    bracketGeo.dispose();

    if (hasTrellisArch) {
        const trellisGroupW = L.nicheW - 0.18;
        const trellisGroupH = L.nicheH - 0.18;
        const trellisBaseZ = L.wallD * 0.5 + 0.038;
        const vBarGeo = makeRoundedBox(0.028, trellisGroupH, 0.022, 0.005, 1, 2.4);
        for (let vi = 0; vi < 4; vi++) {
            const vx = -trellisGroupW * 0.42 + (vi / 3) * (trellisGroupW * 0.84);
            const vBar = makeMesh(`trellis_vbar_${vi + 1}`, vBarGeo, matTrellis);
            vBar.position.set(vx, nicheCenterY, trellisBaseZ);
            animGroup.add(vBar);
        }
        vBarGeo.dispose();

        const hCount = Math.max(3, Math.round(trellisGroupH / 0.36));
        const hBarGeo = makeRoundedBox(trellisGroupW, 0.026, 0.020, 0.005, 1, 2.4);
        for (let hi = 0; hi < hCount; hi++) {
            const hy = nicheCenterY - trellisGroupH * 0.38 + (hi / (hCount - 1)) * (trellisGroupH * 0.76);
            const hBar = makeMesh(`trellis_hbar_${hi + 1}`, hBarGeo, matTrellis);
            hBar.position.set(0, hy, trellisBaseZ + 0.020);
            animGroup.add(hBar);
        }
        hBarGeo.dispose();

        const ironClipGeo = makeRoundedBox(0.044, 0.044, 0.034, 0.006, 1, 2.6);
        for (const [ci, cx] of [[1, -trellisGroupW * 0.42], [2, trellisGroupW * 0.42]]) {
            const clip = makeMesh(`trellis_clip_${ci}`, ironClipGeo, matIron);
            clip.position.set(cx, nicheCenterY + trellisGroupH * 0.38, trellisBaseZ + 0.018);
            animGroup.add(clip);
        }
        ironClipGeo.dispose();
    }

    const mossSpecs = [
        [-0.48, L.wallH - 0.008, 0.05, 0.36, 0.055, 0.18],
        [0.42, L.wallH - 0.008, -0.04, 0.32, 0.050, 0.17],
        [-0.76, L.dadoH + L.dadoCapH + 0.010, L.wallD * 0.5 + 0.018, 0.24, 0.045, 0.09]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, sx, sy, sz] = mossSpecs[i];
        const mossGeo = makeSmoothBlob(0.5, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 });
        const moss = makeMesh(`wall_moss_pad_${i + 1}`, mossGeo, i % 2 === 0 ? matLeafDark : matLeafBright);
        moss.position.set(mx, my, mz);
        animGroup.add(moss);
    }

    const frontZ = L.wallD * 0.5 + 0.058;
    const backZ = -(L.wallD * 0.5 + 0.052);
    const vinePaths = [
        {
            name: 'vine_trunk_main_l',
            rBase: 0.036,
            rTip: 0.013,
            pts: [
                [-0.82, 0.02, frontZ - 0.015],
                [-0.68, L.wallH * 0.24, frontZ + 0.015],
                [-0.36, L.wallH * 0.48, frontZ + 0.028],
                [-0.54, L.wallH * 0.74, frontZ + 0.022],
                [-0.22, L.wallH * 0.94, frontZ + 0.008],
                [-0.14, L.wallH + 0.022, 0.02],
                [-0.26, L.wallH * 0.86, backZ - 0.012],
                [-0.44, L.wallH * 0.56, backZ - 0.008]
            ]
        },
        {
            name: 'vine_trunk_main_r',
            rBase: 0.032,
            rTip: 0.012,
            pts: [
                [0.78, 0.02, frontZ - 0.012],
                [0.58, L.wallH * 0.28, frontZ + 0.022],
                [0.24, L.wallH * 0.56, frontZ + 0.030],
                [0.48, L.wallH * 0.82, frontZ + 0.018],
                [0.36, L.wallH + 0.020, -0.02],
                [0.54, L.wallH * 0.78, backZ - 0.012],
                [0.70, L.wallH * 0.42, backZ - 0.006]
            ]
        }
    ];

    if (densityTier >= 2) {
        vinePaths.push(
            {
                name: 'vine_branch_cross',
                rBase: 0.024,
                rTip: 0.010,
                pts: [
                    [-0.40, L.wallH * 0.46, frontZ + 0.022],
                    [-0.08, L.wallH * 0.62, frontZ + 0.036],
                    [0.26, L.wallH * 0.58, frontZ + 0.032],
                    [0.64, L.wallH * 0.68, frontZ + 0.018]
                ]
            },
            {
                name: 'vine_branch_back_sweep',
                rBase: 0.026,
                rTip: 0.011,
                pts: [
                    [0.62, 0.02, backZ + 0.010],
                    [0.38, L.wallH * 0.30, backZ - 0.015],
                    [0.02, L.wallH * 0.52, backZ - 0.022],
                    [-0.36, L.wallH * 0.72, backZ - 0.016]
                ]
            }
        );
    }

    if (densityTier >= 3) {
        vinePaths.push(
            {
                name: 'vine_overgrown_drape_l',
                rBase: 0.022,
                rTip: 0.009,
                pts: [
                    [-0.66, L.wallH + 0.016, 0.04],
                    [-0.78, L.wallH * 0.86, frontZ + 0.026],
                    [-0.62, L.wallH * 0.64, frontZ + 0.036],
                    [-0.74, L.wallH * 0.40, frontZ + 0.028]
                ]
            },
            {
                name: 'vine_overgrown_drape_r',
                rBase: 0.022,
                rTip: 0.009,
                pts: [
                    [0.14, L.wallH + 0.018, 0.06],
                    [0.06, L.wallH * 0.82, frontZ + 0.038],
                    [0.18, L.wallH * 0.44, frontZ + 0.034],
                    [0.04, L.wallH * 0.18, frontZ + 0.024]
                ]
            }
        );
    }

    for (let i = 0; i < vinePaths.length; i++) {
        const vp = vinePaths[i];
        const vineGeo = makeTaperedTube(vp.pts, [vp.rBase, (vp.rBase + vp.rTip) * 0.55, vp.rTip], 18, 7, { profile: 'round', capEnds: true });
        const vineMesh = markNamedPart(makeMesh(vp.name, vineGeo, matBark));
        animGroup.add(vineMesh);
    }

    const leafClusterCount = densityTier === 1 ? 8 : (densityTier === 2 ? 15 : 22);
    const leafAnchors = [
        [-0.66, L.wallH * 0.26, frontZ + 0.024, 0.19],
        [-0.38, L.wallH * 0.50, frontZ + 0.034, 0.22],
        [-0.50, L.wallH * 0.76, frontZ + 0.028, 0.20],
        [-0.18, L.wallH + 0.036, 0.05, 0.24],
        [0.54, L.wallH * 0.30, frontZ + 0.028, 0.20],
        [0.24, L.wallH * 0.58, frontZ + 0.036, 0.22],
        [0.44, L.wallH * 0.84, frontZ + 0.026, 0.21],
        [-0.28, L.wallH * 0.82, backZ - 0.020, 0.20],
        [0.52, L.wallH * 0.74, backZ - 0.018, 0.21],
        [-0.08, L.wallH * 0.64, frontZ + 0.040, 0.19],
        [0.64, L.wallH * 0.68, frontZ + 0.026, 0.18],
        [0.36, L.wallH + 0.032, -0.02, 0.22],
        [0.02, L.wallH * 0.52, backZ - 0.026, 0.20],
        [0.38, L.wallH * 0.32, backZ - 0.020, 0.18],
        [-0.42, L.wallH * 0.58, backZ - 0.018, 0.19],
        [-0.76, L.wallH * 0.84, frontZ + 0.032, 0.21],
        [-0.62, L.wallH * 0.62, frontZ + 0.040, 0.20],
        [-0.72, L.wallH * 0.42, frontZ + 0.034, 0.18],
        [0.06, L.wallH * 0.80, frontZ + 0.042, 0.22],
        [0.18, L.wallH * 0.44, frontZ + 0.038, 0.20],
        [0.04, L.wallH * 0.20, frontZ + 0.030, 0.19],
        [-0.36, L.wallH * 0.72, backZ - 0.022, 0.19]
    ];

    for (let i = 0; i < leafClusterCount; i++) {
        const [lx, ly, lz, rLeaf] = leafAnchors[i];
        const isTop = Math.abs(ly - L.wallH) < 0.15;
        const leafGeo = makeSmoothBlob(rLeaf, {
            wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.8,
            scaleX: 1.15, scaleY: isTop ? 0.58 : 0.85, scaleZ: isTop ? 0.92 : 0.48,
            seed: 101 + i * 13
        });
        const leaf = makeMesh(`vine_leaf_cluster_${i + 1}`, leafGeo, i % 3 === 0 ? matLeafBright : matLeafDark);
        leaf.position.set(lx, ly, lz);
        leaf.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.30);
        animGroup.add(leaf);
    }

    const blossomCount = densityTier === 1 ? 4 : (densityTier === 2 ? 7 : 10);
    const rBlossom = 0.036;
    const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(rBlossom, 0));
    const blossomAnchors = [
        [-0.34, L.wallH * 0.52, frontZ + 0.068],
        [0.26, L.wallH * 0.60, frontZ + 0.068],
        [-0.48, L.wallH * 0.78, frontZ + 0.060],
        [0.44, L.wallH * 0.84, frontZ + 0.060],
        [-0.18, L.wallH + 0.065, 0.06],
        [0.54, L.wallH * 0.32, frontZ + 0.060],
        [-0.06, L.wallH * 0.64, frontZ + 0.072],
        [0.06, L.wallH * 0.82, frontZ + 0.074],
        [-0.64, L.wallH * 0.62, frontZ + 0.070],
        [0.02, L.wallH * 0.54, backZ - 0.056]
    ];
    for (let i = 0; i < blossomCount; i++) {
        const [bx, by, bz] = blossomAnchors[i];
        const bud = makeMesh(`vine_blossom_${i + 1}`, blossomGeo, matBlossom, false);
        bud.position.set(bx, by, bz);
        bud.rotation.set(rand() * 0.6, rand() * 0.8, rand() * 0.6);
        animGroup.add(bud);
    }
    blossomGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, nicheCenterY + 0.18, L.wallD * 0.5 + 0.075], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_vine_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}