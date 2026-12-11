// Asset: compact_leather_keytool | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Compact artisan leather EDC key organizer & fold-out multi-tool with optional walnut display plinth.
export const meta = {
    id: 'compact_leather_keytool',
    name: 'Compact Leather Keytool',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'edc_keytool'],
    sceneTags: ['edc', 'leather', 'keytool', 'brass', 'artisan', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_brass', options: ['saddle_brass', 'obsidian_steel', 'forest_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toolCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Saddle Tan & Brass', values: { colorway: 'saddle_brass', accentColor: '', toolCount: 3, openAmount: 0.55, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Folded EDC', values: { colorway: 'obsidian_steel', accentColor: '', toolCount: 2, openAmount: 0.15, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full 5-Tool Master', values: { colorway: 'saddle_brass', accentColor: '#FF9E2C', toolCount: 5, openAmount: 0.85, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Tritium Edition', values: { colorway: 'obsidian_steel', accentColor: '#00E5FF', toolCount: 4, openAmount: 0.65, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forest Copper Open', values: { colorway: 'forest_copper', accentColor: '#FF9E2C', toolCount: 4, openAmount: 0.95, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['artisan_leather_cardholder', 'brass_edc_flashlight', 'titanium_pocket_prybar', 'walnut_valet_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_brass', 'obsidian_steel', 'forest_copper'], 'saddle_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toolCount = clampInt(options.toolCount, 2, 5, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, toolCount, openAmount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saddle_brass: {
            leather: '#7C4B2A', leatherEdge: '#4F2D17', stitch: '#E8D6B9',
            hardware: '#D4A24C', steel: '#B8C4D0', darkIron: '#3A414A',
            plinth: '#6E4726', velvet: '#2E2622', glow: '#FF9E2C'
        },
        obsidian_steel: {
            leather: '#2C313A', leatherEdge: '#1C2026', stitch: '#8A94A3',
            hardware: '#B8C4D0', steel: '#D0D8E2', darkIron: '#252A32',
            plinth: '#2A2E36', velvet: '#1A1E24', glow: '#00E5FF'
        },
        forest_copper: {
            leather: '#2F5642', leatherEdge: '#1D3729', stitch: '#E2C9A2',
            hardware: '#C77A4A', steel: '#B8C4D0', darkIron: '#333A40',
            plinth: '#5C3C24', velvet: '#1E2A24', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const channelGap = (0.048 + toolCount * 0.022) * S;
    const cheekThick = 0.036 * S;
    const totalDepth = channelGap + cheekThick * 2;
    const plinthH = hasPedestal ? 0.145 * S : 0;
    const cradleLift = hasPedestal ? 0.135 * S : 0.018 * S;
    const bodyH = 0.245 * S;
    const bodyL = 0.82 * S;

    const L = strictLayout({
        S,
        toolCount,
        openAmount,
        plinthW: 0.92 * S,
        plinthH,
        plinthD: 0.56 * S,
        bodyL,
        bodyH,
        cheekThick,
        channelGap,
        totalDepth,
        bodyY: plinthH + cradleLift + bodyH * 0.5,
        pivotX: bodyL * 0.34,
        spineX: -bodyL * 0.38,
        rPost: 0.056 * S,
        rScrew: 0.046 * S,
        rRing: 0.072 * S,
        rVial: 0.018 * S,
        rWasher: 0.048 * S
    });

    const matLeather = makeMat('mat_keytool_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', normalScale: 0.85
    });
    const matLeatherEdge = makeMat('mat_keytool_edge', 'secondary_trim', {
        color: pal.leatherEdge, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matStitch = makeMat('mat_keytool_stitch', 'cloth_accent', {
        color: pal.stitch, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_keytool_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_keytool_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_keytool_dark_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPlinth = makeMat('mat_keytool_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_keytool_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_keytool_vial_glass', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_keytool_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_keytool_leather) matByName.mat_keytool_leather.color.set(p.leather);
        if (matByName.mat_keytool_edge) matByName.mat_keytool_edge.color.set(p.leatherEdge);
        if (matByName.mat_keytool_stitch) matByName.mat_keytool_stitch.color.set(p.stitch);
        if (matByName.mat_keytool_brass) matByName.mat_keytool_brass.color.set(p.hardware);
        if (matByName.mat_keytool_steel) matByName.mat_keytool_steel.color.set(p.steel);
        if (matByName.mat_keytool_dark_iron) matByName.mat_keytool_dark_iron.color.set(p.darkIron);
        if (matByName.mat_keytool_plinth) matByName.mat_keytool_plinth.color.set(p.plinth);
        if (matByName.mat_keytool_velvet) matByName.mat_keytool_velvet.color.set(p.velvet);
        if (matByName.mat_keytool_tritium) {
            matByName.mat_keytool_tritium.color.set(g);
            setDayEmissive(matByName.mat_keytool_tritium, g, 0.40);
            setNightEmissive(matByName.mat_keytool_tritium, g, 1.65);
        }
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.35);

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'keytool_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, smoothVal),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.020 * S, 0);
        animGroup.add(plinth);

        const velvetTray = makeMesh(
            'keytool_plinth_velvet_tray',
            makeRecessedPanel(L.plinthW * 0.84, 0.030 * S, L.plinthD * 0.78, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
            matVelvet
        );
        velvetTray.position.set(0, L.plinthH + 0.022 * S, 0);
        animGroup.add(velvetTray);

        const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, smoothVal);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`keytool_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'keytool_plaque_bezel',
            makeRoundedBox(0.38 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, smoothVal),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_keytool_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#191614';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.hardware;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('EDC-01 LEATHER KEYTOOL', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('FULL-GRAIN  •  SOLID BRASS', w * 0.5, h * 0.72, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('keytool_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh(
            'keytool_plinth_rear_plate',
            makeRoundedBox(0.26 * S, 0.064 * S, 0.022 * S, 0.008 * S, 2, smoothVal),
            matDarkIron
        );
        mountOnBounds(rearPlate, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);

        const cradleTopY = L.bodyY - L.bodyH * 0.5 + 0.022 * S;
        const cradleBotY = L.plinthH + 0.008 * S;
        for (const sx of [-1, 1]) {
            const cx = sx * (L.bodyL * 0.24);
            const post = makeStrutBetween(
                `keytool_cradle_post_${sx > 0 ? 'l' : 'r'}`,
                [cx, cradleBotY, 0],
                [cx, cradleTopY, 0],
                [0.024 * S, 0.018 * S],
                matBrass,
                { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
            );
            const yoke = makeMesh(
                `keytool_cradle_yoke_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.055 * S, 0.036 * S, L.totalDepth + 0.032 * S, 0.010 * S, 2, smoothVal),
                matBrass
            );
            yoke.position.set(cx, cradleTopY - 0.008 * S, 0);
            const collar = makeMesh(
                `keytool_cradle_collar_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.088 * S, 0.026 * S, 0.088 * S, 0.008 * S, 2, smoothVal),
                matDarkIron
            );
            collar.position.set(cx, cradleBotY + 0.018 * S, 0);
            animGroup.add(yoke, collar);
            void post;
        }
    }

    const bodyPivot = markNamedPart(mountPivotAtLocal('keytool_body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'hero_body', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-15, 15] }
    }));

    const halfW = L.bodyL * 0.5;
    const halfH = L.bodyH * 0.5;
    const pillPts = [];
    const arcSegs = 8;
    for (let i = 0; i <= arcSegs; i++) {
        const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        pillPts.push([halfW - halfH + Math.cos(a) * halfH, Math.sin(a) * halfH]);
    }
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        pillPts.push([-(halfW - halfH) + Math.cos(a) * halfH, Math.sin(a) * halfH]);
    }

    const cheekGeo = makeBeveledExtrude(pillPts, L.cheekThick, 0.012 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    });
    const frontCheekZ = L.channelGap * 0.5 + L.cheekThick * 0.5;
    const frontCheek = markNamedPart(makeMesh('keytool_leather_front', cheekGeo, matLeather));
    frontCheek.position.set(0, 0, frontCheekZ);
    const rearCheek = markNamedPart(makeMesh('keytool_leather_rear', cheekGeo, matLeather));
    rearCheek.position.set(0, 0, -frontCheekZ);
    bodyPivot.add(frontCheek, rearCheek);
    cheekGeo.dispose();

    const recessW = L.bodyL * 0.62;
    const recessH = L.bodyH * 0.64;
    const frontRecess = makeMesh(
        'keytool_leather_recess_f',
        makeRecessedPanel(recessW, recessH, 0.022 * S, 0.020 * S, 0.012 * S, 0.005 * S),
        matLeatherEdge
    );
    frontRecess.position.set(-0.02 * S, 0, frontCheekZ + L.cheekThick * 0.5 - 0.004 * S);
    const rearRecess = makeMesh(
        'keytool_leather_recess_b',
        makeRecessedPanel(recessW, recessH, 0.022 * S, 0.020 * S, 0.012 * S, 0.005 * S),
        matLeatherEdge
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(-0.02 * S, 0, -(frontCheekZ + L.cheekThick * 0.5 - 0.004 * S));
    bodyPivot.add(frontRecess, rearRecess);

    const matMonogram = makeCanvasDecal('mat_keytool_monogram', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 46px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('R.D. CRAFT', w * 0.5, h * 0.42, w - 64);
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('NO. 042  •  SERIES I', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 192, transparent: true, alphaTest: 0.15, roughness: 0.34, metalness: 0.45 });
    mountSurfaceDecal('keytool_monogram_stamp', frontCheek, matMonogram, [0.34 * S, 0.11 * S], {
        face: '+z', offsetUV: [-0.02 * S, 0], surfaceOffset: 0.0045 * S, parent: bodyPivot
    });

    const wrapPts = [];
    const wrapSegs = 12;
    const wrapRadiusZ = frontCheekZ;
    for (let i = 0; i <= wrapSegs; i++) {
        const a = -Math.PI * 0.5 + (i / wrapSegs) * Math.PI;
        wrapPts.push([
            -halfW + halfH * 0.36 - Math.cos(a) * (0.068 * S),
            0,
            Math.sin(a) * wrapRadiusZ
        ]);
    }
    const spineWrapGeo = makeTaperedTube(wrapPts, 0.022 * S, 16, 10, {
        profile: 'strap', aspect: 5.2, widthHint: [0, 1, 0], capEnds: true
    });
    const spineWrap = markNamedPart(makeMesh('keytool_leather_spine_wrap', spineWrapGeo, matLeather));
    bodyPivot.add(spineWrap);

    const stitchGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    for (const sz of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (let i = 0; i < 4; i++) {
                const sxPos = -0.24 * S + i * 0.135 * S;
                const stitch = makeMesh(
                    `keytool_stitch_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'd'}_${i + 1}`,
                    stitchGeo,
                    matStitch,
                    false
                );
                stitch.position.set(sxPos, sy * (halfH * 0.78), sz * (frontCheekZ + L.cheekThick * 0.5 + 0.005 * S));
                bodyPivot.add(stitch);
            }
        }
    }
    stitchGeo.dispose();

    const linerGeo = makeRoundedBox(L.bodyL * 0.84, L.bodyH * 0.86, 0.010 * S, 0.004 * S, 2, 2.5);
    const linerF = makeMesh('keytool_liner_front', linerGeo, matSteel);
    linerF.position.set(0, 0, L.channelGap * 0.5 - 0.002 * S);
    const linerB = makeMesh('keytool_liner_rear', linerGeo, matSteel);
    linerB.position.set(0, 0, -(L.channelGap * 0.5 - 0.002 * S));
    bodyPivot.add(linerF, linerB);
    linerGeo.dispose();

    const clipPts = [
        [L.pivotX - 0.04 * S, 0, -(frontCheekZ + L.cheekThick * 0.5 + 0.004 * S)],
        [L.pivotX - 0.08 * S, 0, -(frontCheekZ + L.cheekThick * 0.5 + 0.044 * S)],
        [-0.08 * S, 0, -(frontCheekZ + L.cheekThick * 0.5 + 0.042 * S)],
        [-0.24 * S, 0, -(frontCheekZ + L.cheekThick * 0.5 + 0.020 * S)],
        [-0.29 * S, 0, -(frontCheekZ + L.cheekThick * 0.5 + 0.040 * S)]
    ];
    const clipGeo = makeTaperedTube(clipPts, [0.022 * S, 0.020 * S, 0.017 * S, 0.016 * S, 0.018 * S], 18, 8, {
        profile: 'strap', aspect: 2.2, widthHint: [0, 1, 0], capEnds: true
    });
    const pocketClip = markNamedPart(makeMesh('keytool_rear_pocket_clip', clipGeo, matDarkIron));
    bodyPivot.add(pocketClip);

    const clipScrewGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0.014 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const sy of [-1, 1]) {
        const sc = makeMesh(`keytool_clip_screw_${sy > 0 ? 't' : 'b'}`, clipScrewGeo, matSteel);
        sc.rotation.x = -Math.PI * 0.5;
        sc.position.set(L.pivotX - 0.05 * S, sy * 0.036 * S, -(frontCheekZ + L.cheekThick * 0.5 + 0.002 * S));
        bodyPivot.add(sc);
    }
    clipScrewGeo.dispose();

    const postHalfZ = frontCheekZ + L.cheekThick * 0.5 + 0.016 * S;
    const pivotPostGeo = makeLatheProfile([
        [0, -postHalfZ],
        [L.rScrew, -postHalfZ],
        [L.rPost, -postHalfZ + 0.014 * S],
        [L.rPost * 0.78, -postHalfZ + 0.026 * S],
        [L.rPost * 0.78, postHalfZ - 0.026 * S],
        [L.rPost, postHalfZ - 0.014 * S],
        [L.rScrew, postHalfZ],
        [0, postHalfZ]
    ], 18);
    const pivotPost = markNamedPart(makeMesh('keytool_brass_pivot_post', pivotPostGeo, matBrass));
    pivotPost.rotation.x = Math.PI * 0.5;
    pivotPost.position.set(L.pivotX, 0, 0);
    bodyPivot.add(pivotPost);
    pivotPostGeo.dispose();

    const screwSlot = makeMesh('keytool_pivot_screw_slot', makeRoundedBox(L.rScrew * 1.35, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.4), matDarkIron);
    screwSlot.position.set(L.pivotX, 0, postHalfZ + 0.002 * S);
    const rearNutHex = makeMesh('keytool_pivot_rear_hex', bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, 0], [0.012 * S, 0.021 * S], [-0.012 * S, 0.021 * S],
        [-0.024 * S, 0], [-0.012 * S, -0.021 * S], [0.012 * S, -0.021 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 })), matDarkIron);
    rearNutHex.position.set(L.pivotX, 0, -(postHalfZ + 0.002 * S));
    bodyPivot.add(screwSlot, rearNutHex);

    const spinePostGeo = makeLatheProfile([
        [0, -postHalfZ * 0.94],
        [L.rScrew * 0.78, -postHalfZ * 0.94],
        [L.rPost * 0.80, -postHalfZ * 0.82],
        [L.rPost * 0.62, -postHalfZ * 0.72],
        [L.rPost * 0.62, postHalfZ * 0.72],
        [L.rPost * 0.80, postHalfZ * 0.82],
        [L.rScrew * 0.78, postHalfZ * 0.94],
        [0, postHalfZ * 0.94]
    ], 16);
    const spinePost = makeMesh('keytool_spine_tension_post', spinePostGeo, matBrass);
    spinePost.rotation.x = Math.PI * 0.5;
    spinePost.position.set(L.spineX, 0, 0);
    bodyPivot.add(spinePost);
    spinePostGeo.dispose();

    const dRingPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.5 + (i / 10) * Math.PI;
        dRingPts.push([
            -halfW - 0.015 * S - Math.cos(a) * (L.rRing * 1.25),
            Math.sin(a) * L.rRing,
            0
        ]);
    }
    const dRingGeo = makeTaperedTube(dRingPts, 0.014 * S, 16, 10, {
        profile: 'round', capEnds: true
    });
    const dRing = markNamedPart(makeMesh('keytool_lanyard_dring', dRingGeo, matBrass));
    bodyPivot.add(dRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [-halfW - 0.012 * S, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cageGeo = makeRoundedBox(0.036 * S, 0.115 * S, 0.044 * S, 0.008 * S, 2, 2.5);
    const vialCage = makeMesh('keytool_tritium_cage', cageGeo, matDarkIron);
    const vialCoreGeo = makeLatheProfile([
        [0, -0.040 * S], [L.rVial * 0.62, -0.036 * S], [L.rVial * 0.62, 0.036 * S], [0, 0.040 * S]
    ], 12);
    const vialCore = makeMesh('keytool_tritium_core', vialCoreGeo, matGlow, false);
    const vialGlassGeo = makeLatheProfile([
        [0, -0.046 * S], [L.rVial, -0.042 * S], [L.rVial, 0.042 * S], [0, 0.046 * S]
    ], 12);
    const vialGlass = makeMesh('keytool_tritium_glass', vialGlassGeo, matGlass, false);
    vialCore.position.set(-0.010 * S, 0, 0);
    vialGlass.position.set(-0.010 * S, 0, 0);
    corePivot.add(vialCage, vialCore, vialGlass);
    cageGeo.dispose();
    vialCoreGeo.dispose();
    vialGlassGeo.dispose();

    const TOOL_PROFILES = [
        {
            name: 'yale_key',
            mat: matBrass,
            pts: [
                [0.055 * S, 0.044 * S], [-0.045 * S, 0.044 * S], [-0.065 * S, 0.030 * S],
                [-0.44 * S, 0.030 * S], [-0.47 * S, 0.005 * S], [-0.43 * S, -0.028 * S],
                [-0.38 * S, -0.010 * S], [-0.33 * S, -0.032 * S], [-0.27 * S, -0.014 * S],
                [-0.21 * S, -0.034 * S], [-0.15 * S, -0.012 * S], [-0.095 * S, -0.030 * S],
                [-0.045 * S, -0.044 * S], [0.055 * S, -0.044 * S]
            ]
        },
        {
            name: 'bottle_opener_pry',
            mat: matSteel,
            pts: [
                [0.056 * S, 0.048 * S], [-0.08 * S, 0.048 * S], [-0.16 * S, 0.056 * S],
                [-0.42 * S, 0.046 * S], [-0.50 * S, 0.022 * S], [-0.50 * S, -0.016 * S],
                [-0.36 * S, -0.022 * S], [-0.30 * S, -0.052 * S], [-0.22 * S, -0.046 * S],
                [-0.23 * S, -0.014 * S], [-0.14 * S, -0.018 * S], [-0.12 * S, -0.048 * S],
                [0.056 * S, -0.048 * S]
            ]
        },
        {
            name: 'hex_wrench_file',
            mat: matSteel,
            pts: [
                [0.054 * S, 0.046 * S], [-0.45 * S, 0.042 * S], [-0.48 * S, 0.018 * S],
                [-0.46 * S, -0.028 * S], [-0.36 * S, -0.034 * S], [-0.33 * S, -0.006 * S],
                [-0.25 * S, -0.006 * S], [-0.22 * S, -0.036 * S], [-0.12 * S, -0.038 * S],
                [-0.09 * S, -0.012 * S], [-0.04 * S, -0.046 * S], [0.054 * S, -0.046 * S]
            ]
        },
        {
            name: 'security_key',
            mat: matBrass,
            pts: [
                [0.055 * S, 0.044 * S], [-0.42 * S, 0.034 * S], [-0.48 * S, 0.004 * S],
                [-0.43 * S, -0.026 * S], [-0.32 * S, -0.026 * S], [-0.28 * S, -0.012 * S],
                [-0.18 * S, -0.028 * S], [-0.06 * S, -0.044 * S], [0.055 * S, -0.044 * S]
            ]
        },
        {
            name: 'package_hook',
            mat: matDarkIron,
            pts: [
                [0.054 * S, 0.045 * S], [-0.30 * S, 0.044 * S], [-0.44 * S, 0.024 * S],
                [-0.46 * S, -0.014 * S], [-0.38 * S, -0.048 * S], [-0.32 * S, -0.016 * S],
                [-0.22 * S, -0.032 * S], [-0.05 * S, -0.045 * S], [0.054 * S, -0.045 * S]
            ]
        }
    ];

    const washerGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rWasher, -0.004 * S], [L.rWasher, 0.004 * S], [0, 0.004 * S]
    ], 14);

    for (let i = 0; i < toolCount; i++) {
        const spec = TOOL_PROFILES[i % TOOL_PROFILES.length];
        const fracZ = toolCount === 1 ? 0 : (i / (toolCount - 1)) - 0.5;
        const zSlot = fracZ * (L.channelGap - 0.026 * S);

        const toolPivot = markNamedPart(mountPivotAtLocal(`tool_${i + 1}_pivot`, bodyPivot, [L.pivotX, 0, zSlot], {
            role: 'hinged_blade', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-10, 165] }, defaultOpenRatio: openAmount
        }));

        const maxFanDeg = 28 + (i / Math.max(1, toolCount - 1)) * 112;
        const fanAngleRad = -(openAmount * maxFanDeg) * (Math.PI / 180);
        const toolOffset = makeOffsetGroup(toolPivot, `tool_${i + 1}_offset`, { rot: [0, 0, fanAngleRad] });

        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spec.pts, 0.014 * S, 0.003 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        }));
        const bladeMesh = makeMesh(`keytool_blade_${i + 1}_${spec.name}`, bladeGeo, spec.mat);
        toolOffset.add(bladeMesh);

        const washer = makeMesh(`keytool_washer_${i + 1}`, washerGeo, matDarkIron, false);
        washer.rotation.x = Math.PI * 0.5;
        washer.position.set(0, 0, 0.009 * S);
        toolOffset.add(washer);
    }
    washerGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.bodyY + 0.52 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('lanyard_ring', bodyPivot, [-halfW - L.rRing * 1.25, 0, 0], [0, -Math.PI * 0.5, 0], { provides: 'prop_small' });

    addAutoCollider(bodyPivot, { name: 'col_keytool_body', type: 'box', parentNode: bodyPivot, layer: 'prop' });
    if (hasPedestal) {
        addAutoCollider(animGroup, { name: 'col_keytool_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}