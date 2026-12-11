// Asset: wood_sandals | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Artisan pair of carved wooden geta/clog sandals with interchangeable strap styles and optional boutique display plinth.

export const meta = {
    id: 'wood_sandals',
    name: 'Artisan Wood Sandals',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display'],
    sceneTags: ['footwear', 'sandals', 'wood', 'geta', 'artisan', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_crimson', options: ['hinoki_crimson', 'walnut_indigo', 'ebony_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        soleHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.08, max: 0.22, step: 0.02 },
        strapStyle: { type: 'select', group: 'structure', default: 'thong_v', options: ['thong_v', 'wide_band'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hinoki Crimson Geta',
            values: { colorway: 'hinoki_crimson', accentColor: '', soleHeight: 0.14, strapStyle: 'thong_v', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low-Profile Floor Pair',
            values: { colorway: 'walnut_indigo', accentColor: '', soleHeight: 0.08, strapStyle: 'wide_band', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Ceremonial Geta',
            values: { colorway: 'ebony_gold', accentColor: '', soleHeight: 0.22, strapStyle: 'thong_v', hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Boutique Night Display',
            values: { colorway: 'hinoki_crimson', accentColor: '#FF9E2C', soleHeight: 0.16, strapStyle: 'thong_v', hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Walnut Wide-Strap Clogs',
            values: { colorway: 'walnut_indigo', accentColor: '#D4A24C', soleHeight: 0.12, strapStyle: 'wide_band', hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['bamboo_bath_stool', 'lacquer_shoe_rack', 'woven_straw_hat', 'artisan_wood_comb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_crimson', 'walnut_indigo', 'ebony_gold'], 'hinoki_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const soleHeight = clamp(options.soleHeight, 0.08, 0.22, 0.14);
    const strapStyle = pick(options.strapStyle, ['thong_v', 'wide_band'], 'thong_v');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, soleHeight, strapStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        hinoki_crimson: {
            wood: '#C89B67',
            woodDark: '#8A5C34',
            insole: '#DFC597',
            strap: '#B8333E',
            brass: '#D4A24C',
            plinth: '#262930',
            velvet: '#3B282A',
            rubber: '#2B2E34',
            glow: '#FF9E2C'
        },
        walnut_indigo: {
            wood: '#7E5434',
            woodDark: '#4F321E',
            insole: '#B99264',
            strap: '#2B4C7E',
            brass: '#CFA254',
            plinth: '#222730',
            velvet: '#232C3B',
            rubber: '#262A30',
            glow: '#58C4FF'
        },
        ebony_gold: {
            wood: '#3A322E',
            woodDark: '#231D1A',
            insole: '#6C5540',
            strap: '#C69238',
            brass: '#E2B659',
            plinth: '#1D1E22',
            velvet: '#2E2620',
            rubber: '#1E2024',
            glow: '#FFB74D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 1.12 * S,
        plinthH: 0.15 * S,
        plinthD: 0.94 * S,
        footH: 0.024 * S,
        velvetH: 0.022 * S,
        sandalL: 0.72 * S,
        sandalW: 0.29 * S,
        deckH: 0.048 * S,
        insoleH: 0.014 * S,
        treadH: 0.016 * S,
        toothH: soleHeight * S,
        toothW: 0.24 * S,
        toothD: 0.064 * S,
        pairSpacingX: 0.23 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_wood_body', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood', hdrClearcoat: 0.22
    });
    const matWoodDark = makeMat('mat_wood_trim', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matInsole = makeMat('mat_insole_mat', 'wood_natural', {
        color: pal.insole, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
    });
    const matStrap = makeMat('mat_strap_fabric', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rubber_tread', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_plinth_base', 'primary_surface', {
        color: pal.plinth, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.52
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_glow_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeelCrest = makeCanvasDecal('mat_heel_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx2d.fillStyle = '#2B1F16';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F5E4C3';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.55, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5E4C3';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('木', cx, cy + 2, rOuter * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14171E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F4EFE6';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARTISAN WOOD SANDALS', 34, h * 0.38, w - 110);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 20px sans-serif';
        ctx2d.fillText('HAND-CARVED · HINOKI SERIES', 34, h * 0.72, w - 110);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w - 42, h * 0.5, 11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wood_body) matByName.mat_wood_body.color.set(p.wood);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.woodDark);
        if (matByName.mat_insole_mat) matByName.mat_insole_mat.color.set(p.insole);
        if (matByName.mat_strap_fabric) matByName.mat_strap_fabric.color.set(p.strap);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_rubber_tread) matByName.mat_rubber_tread.color.set(p.rubber);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_glow_accent) {
            matByName.mat_glow_accent.color.set(g);
            setDayEmissive(matByName.mat_glow_accent, g, 0.20);
            setNightEmissive(matByName.mat_glow_accent, g, 1.45);
        }
        if (matByName.mat_plaque_decal) {
            setDayEmissive(matByName.mat_plaque_decal, g, 0.22);
            setNightEmissive(matByName.mat_plaque_decal, g, 1.25);
        }
    });

    let deckRestY = 0;
    if (hasPedestal) {
        const plinthBaseY = L.footH - 0.004 * S + L.plinthH * 0.5;
        const plinthTopY = L.footH - 0.004 * S + L.plinthH;
        const plinthBase = markNamedPart(makeMesh(
            'showcase_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.55),
            matPlinth
        ));
        plinthBase.position.set(0, plinthBaseY, 0);
        animGroup.add(plinthBase);

        const footGeo = makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.010 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rimTrim = makeMesh(
            'showcase_plinth_rim',
            makeRoundedBox(L.plinthW + 0.018 * S, 0.022 * S, L.plinthD + 0.018 * S, 0.010 * S, 2, 2.5),
            matBrass
        );
        rimTrim.position.set(0, plinthTopY - 0.024 * S, 0);
        animGroup.add(rimTrim);

        const glowStrip = makeMesh(
            'showcase_glow_strip',
            makeRoundedBox(L.plinthW + 0.008 * S, 0.010 * S, L.plinthD + 0.008 * S, 0.004 * S, 2, 2.4),
            matGlow,
            false
        );
        glowStrip.position.set(0, plinthTopY - 0.044 * S, 0);
        animGroup.add(glowStrip);

        const velvetPad = markNamedPart(makeMesh(
            'showcase_velvet_pad',
            makeRoundedBox(L.plinthW - 0.10 * S, L.velvetH, L.plinthD - 0.10 * S, 0.012 * S, 2, 2.4),
            matVelvet
        ));
        velvetPad.position.set(0, plinthTopY + L.velvetH * 0.5 - 0.006 * S, 0);
        animGroup.add(velvetPad);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.40 * S, 0.096 * S, 0.036 * S, 0.010 * S, 2, 2.55),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, -0.008 * S, 0], animGroup);
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.35 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh(
            'showcase_rear_plate',
            makeRecessedPanel(0.46 * S, 0.082 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.006 * S),
            matWoodDark
        );
        rearPlate.rotation.y = Math.PI;
        mountOnBounds(rearPlate, plinthBase, '-z', 0.008 * S, [0, 0, 0], animGroup);

        deckRestY = plinthTopY + L.velvetH - 0.006 * S;
        addAutoCollider(plinthBase, { name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    const halfL = L.sandalL * 0.5;
    const halfW = L.sandalW * 0.5;
    const deckPts = [
        [-halfW * 0.78, -halfL],
        [halfW * 0.78, -halfL],
        [halfW * 0.92, -halfL * 0.62],
        [halfW * 0.88, -halfL * 0.10],
        [halfW * 1.00, halfL * 0.44],
        [halfW * 0.84, halfL * 0.90],
        [halfW * 0.36, halfL],
        [-halfW * 0.36, halfL],
        [-halfW * 0.84, halfL * 0.90],
        [-halfW * 1.00, halfL * 0.44],
        [-halfW * 0.88, -halfL * 0.10],
        [-halfW * 0.92, -halfL * 0.62]
    ];
    const insolePts = deckPts.map(([px, pz]) => [px * 0.84, pz * 0.89]);

    const deckGeo = makeBeveledExtrude(deckPts, L.deckH, 0.010 * S, { axis: 'y', bevelSegments: 3, cornerRadius: 0.032 * S });
    const insoleGeo = makeBeveledExtrude(insolePts, L.insoleH, 0.004 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.024 * S });
    const deckBotY = L.treadH - 0.006 * S + L.toothH;
    const deckCenterY = deckBotY + L.deckH * 0.5;
    const deckTopY = deckBotY + L.deckH;
    const toothMeshH = L.toothH + 0.022 * S;
    const toothCenterY = L.treadH - 0.006 * S + toothMeshH * 0.5;

    const toothGeo = makeRoundedBox(L.toothW, toothMeshH, L.toothD, 0.012 * S, 2, L.smooth, 0.90);
    const treadGeo = makeRoundedBox(L.toothW - 0.012 * S, L.treadH, L.toothD - 0.010 * S, 0.006 * S, 2, 2.2);
    const braceGeo = makeRoundedBox(0.056 * S, 0.024 * S, L.sandalL * 0.48, 0.008 * S, 2, 2.3);
    const rRivet = 0.011 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const rGrommet = 0.016 * S;
    const grommetGeo = new THREE.TorusGeometry(rGrommet, 0.006 * S, 8, 14);
    const badgeGeo = makeRoundedBox(0.088 * S, 0.010 * S, 0.088 * S, 0.004 * S, 2, 2.5);

    const sandalsCfg = [
        { tag: 'l', x: L.pairSpacingX, z: 0.038 * S, yaw: 0.12 + (rand() - 0.5) * 0.04 },
        { tag: 'r', x: -L.pairSpacingX, z: -0.038 * S, yaw: -0.15 + (rand() - 0.5) * 0.04 }
    ];

    for (const cfg of sandalsCfg) {
        const t = cfg.tag;
        const sandalPivot = markNamedPart(mountPivotAtLocal(`sandal_${t}_pivot`, animGroup, [cfg.x, deckRestY, cfg.z], {
            role: 'product_item', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
        }));
        const sandalHost = makeOffsetGroup(sandalPivot, `sandal_${t}_offset`, [0, cfg.yaw, 0], [0, 0, 0]);

        const deck = markNamedPart(makeMesh(`sandal_deck_${t}`, deckGeo, matWood));
        deck.position.set(0, deckCenterY, 0);
        sandalHost.add(deck);

        const insole = makeMesh(`sandal_insole_${t}`, insoleGeo, matInsole);
        insole.position.set(0, deckTopY + 0.003 * S, 0);
        sandalHost.add(insole);

        const heelBadge = makeMesh(`sandal_heel_badge_${t}`, badgeGeo, matBrass);
        heelBadge.position.set(0, deckTopY + L.insoleH * 0.5 + 0.004 * S, -halfL * 0.56);
        sandalHost.add(heelBadge);
        mountSurfaceDecal(`sandal_heel_crest_${t}`, heelBadge, matHeelCrest, [0.072 * S, 0.072 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: sandalHost
        });

        for (const [zTag, zPos] of [['f', halfL * 0.44], ['b', -halfL * 0.44]]) {
            const tooth = makeMesh(`sandal_tooth_${zTag}_${t}`, toothGeo, matWoodDark);
            tooth.position.set(0, toothCenterY, zPos);
            sandalHost.add(tooth);

            const tread = makeMesh(`sandal_tread_${zTag}_${t}`, treadGeo, matRubber);
            tread.position.set(0, L.treadH * 0.5, zPos);
            sandalHost.add(tread);
        }

        const underBrace = makeMesh(`sandal_brace_${t}`, braceGeo, matWoodDark);
        underBrace.position.set(0, deckBotY - 0.004 * S, 0);
        sandalHost.add(underBrace);

        if (strapStyle === 'thong_v') {
            const toeOffsetX = (t === 'l' ? -0.016 : 0.016) * S;
            const postPts = [
                [toeOffsetX, deckTopY - 0.018 * S, halfL * 0.56],
                [toeOffsetX, deckTopY + 0.044 * S, halfL * 0.50],
                [toeOffsetX * 0.5, deckTopY + 0.094 * S, halfL * 0.42]
            ];
            const toePost = makeMesh(
                `sandal_toepost_${t}`,
                makeTaperedTube(postPts, [0.022 * S, 0.018 * S, 0.020 * S], 10, 10, { profile: 'round' }),
                matStrap
            );
            sandalHost.add(toePost);

            const ferrule = makeMesh(
                `sandal_ferrule_${t}`,
                new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.016 * S, 10),
                matBrass
            );
            ferrule.position.set(toeOffsetX, deckTopY + 0.012 * S, halfL * 0.55);
            sandalHost.add(ferrule);

            const knot = makeMesh(
                `sandal_knot_${t}`,
                makeSmoothBlob(0.036 * S, { scaleX: 1.38, scaleY: 0.78, scaleZ: 1.08, seed: t === 'l' ? 11 : 23 }),
                matStrap
            );
            knot.position.set(toeOffsetX * 0.4, deckTopY + 0.098 * S, halfL * 0.40);
            sandalHost.add(knot);

            for (const [sName, sx] of [['in', -1], ['out', 1]]) {
                const strapPts = [
                    [toeOffsetX * 0.4 + sx * 0.012 * S, deckTopY + 0.096 * S, halfL * 0.39],
                    [sx * halfW * 0.54, deckTopY + 0.122 * S, halfL * 0.16],
                    [sx * halfW * 0.84, deckTopY + 0.082 * S, -halfL * 0.04],
                    [sx * halfW * 0.82, deckTopY - 0.018 * S, -halfL * 0.14]
                ];
                const vStrap = makeMesh(
                    `sandal_vstrap_${sName}_${t}`,
                    makeTaperedTube(strapPts, [0.024 * S, 0.032 * S, 0.030 * S, 0.024 * S], 14, 10, {
                        profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0]
                    }),
                    matStrap
                );
                sandalHost.add(vStrap);

                const grommet = makeMesh(`sandal_grommet_${sName}_${t}`, grommetGeo, matBrass);
                grommet.rotation.x = Math.PI * 0.5;
                grommet.position.set(sx * halfW * 0.82, deckTopY + 0.008 * S, -halfL * 0.13);
                sandalHost.add(grommet);
            }
        } else {
            const bandConfigs = [
                { bTag: 'f', zPos: halfL * 0.34, archH: 0.108 * S, widthR: 0.042 * S },
                { bTag: 'b', zPos: -halfL * 0.04, archH: 0.128 * S, widthR: 0.048 * S }
            ];
            for (const bc of bandConfigs) {
                const archPts = [
                    [-halfW * 0.90, deckTopY - 0.018 * S, bc.zPos],
                    [-halfW * 0.88, deckTopY + bc.archH * 0.72, bc.zPos],
                    [0, deckTopY + bc.archH, bc.zPos + 0.008 * S],
                    [halfW * 0.88, deckTopY + bc.archH * 0.72, bc.zPos],
                    [halfW * 0.90, deckTopY - 0.018 * S, bc.zPos]
                ];
                const bandMesh = makeMesh(
                    `sandal_band_${bc.bTag}_${t}`,
                    makeTaperedTube(archPts, [bc.widthR * 0.88, bc.widthR, bc.widthR * 1.05, bc.widthR, bc.widthR * 0.88], 16, 10, {
                        profile: 'strap', aspect: 0.24, widthHint: [0, 0, 1]
                    }),
                    matStrap
                );
                sandalHost.add(bandMesh);

                const outerSide = t === 'l' ? 1 : -1;
                const buckle = makeMesh(
                    `sandal_buckle_${bc.bTag}_${t}`,
                    makeRoundedBox(0.022 * S, 0.044 * S, 0.056 * S, 0.006 * S, 2, 2.4),
                    matBrass
                );
                buckle.position.set(outerSide * halfW * 0.92, deckTopY + bc.archH * 0.36, bc.zPos);
                sandalHost.add(buckle);

                const rivet = makeMesh(`sandal_rivet_${bc.bTag}_${t}`, rivetGeo, matBrass);
                rivet.position.set(-outerSide * halfW * 0.92, deckTopY + 0.010 * S, bc.zPos);
                sandalHost.add(rivet);
            }

            const centerKeeper = makeMesh(
                `sandal_keeper_${t}`,
                makeRoundedBox(0.036 * S, 0.016 * S, halfL * 0.42, 0.006 * S, 2, 2.3),
                matWoodDark
            );
            centerKeeper.position.set(0, deckTopY + 0.120 * S, halfL * 0.15);
            sandalHost.add(centerKeeper);
        }

        addAutoCollider(sandalHost, { name: `col_sandal_${t}`, type: 'box', parentNode: sandalPivot, layer: 'prop' });
    }

    deckGeo.dispose();
    insoleGeo.dispose();
    toothGeo.dispose();
    treadGeo.dispose();
    braceGeo.dispose();
    rivetGeo.dispose();
    grommetGeo.dispose();
    badgeGeo.dispose();

    const labelY = deckRestY + deckTopY + 0.24 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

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