// Asset: wooden_geta_clogs | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Traditional Japanese wooden geta clogs pair (ni-maiba / tengu ippon-ba) with woven tatami insoles,
// sculpted brocade hanao straps, brass eyelets, yakiin heel seal, and optional lacquered display plinth.

export const meta = {
    id: 'wooden_geta_clogs',
    name: 'Wooden Geta Clogs',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'artisan_footwear'],
    sceneTags: ['geta', 'clogs', 'wooden', 'japanese', 'footwear', 'artisan', 'craft', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_crimson', options: ['hinoki_crimson', 'urushi_indigo', 'smoked_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothHeight: { type: 'number', group: 'proportion', default: 0.11, min: 0.07, max: 0.17, step: 0.02 },
        toothStyle: { type: 'select', group: 'structure', default: 'twin_ha', options: ['twin_ha', 'single_tengu'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Crimson Pair', values: { colorway: 'hinoki_crimson', accentColor: '', toothHeight: 0.11, toothStyle: 'twin_ha', hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Bare Geta Pair', values: { colorway: 'smoked_gold', accentColor: '', toothHeight: 0.07, toothStyle: 'twin_ha', hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Taka-Geta Display', values: { colorway: 'urushi_indigo', accentColor: '', toothHeight: 0.17, toothStyle: 'twin_ha', hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Gallery Showcase', values: { colorway: 'urushi_indigo', accentColor: '#FF9E2C', toothHeight: 0.13, toothStyle: 'twin_ha', hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tengu Single-Tooth Geta', values: { colorway: 'hinoki_crimson', accentColor: '#E6B84C', toothHeight: 0.15, toothStyle: 'single_tengu', hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lacquered_bento_box', 'bamboo_tea_whisk_set', 'hinoki_bath_bucket', 'ceramic_matcha_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_crimson', 'urushi_indigo', 'smoked_gold'], 'hinoki_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toothHeight = clamp(options.toothHeight, 0.07, 0.17, 0.11);
    const toothStyle = pick(options.toothStyle, ['twin_ha', 'single_tengu'], 'twin_ha');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, toothHeight, toothStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        hinoki_crimson: {
            wood: '#C89B63', woodDark: '#7C532C', tatami: '#CBB882', strap: '#B8323B',
            strapTrim: '#E3B963', plinth: '#262120', brass: '#D4A24C', glow: '#FF9E2C'
        },
        urushi_indigo: {
            wood: '#4B2420', woodDark: '#2D1513', tatami: '#BFAE78', strap: '#264478',
            strapTrim: '#D6B86C', plinth: '#1E212B', brass: '#DFB054', glow: '#FF9E2C'
        },
        smoked_gold: {
            wood: '#7A5434', woodDark: '#4D321E', tatami: '#C5B07A', strap: '#3A5F47',
            strapTrim: '#E2B652', plinth: '#2A2520', brass: '#D8A84E', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        daiW: 0.25 * S,
        daiH: 0.056 * S,
        daiL: 0.56 * S,
        toothH: toothHeight * S,
        rubberH: 0.012 * S,
        haW: 0.22 * S,
        haThick: (toothStyle === 'single_tengu' ? 0.068 : 0.048) * S,
        pairHalfGap: 0.185 * S,
        plinthW: 0.88 * S,
        plinthH: 0.11 * S,
        plinthD: 0.78 * S,
        plinthFootH: 0.024 * S
    });

    const isLacquer = colorway === 'urushi_indigo';
    const matWood = makeMat('mat_geta_wood', 'wood_natural', {
        color: pal.wood, roughness: isLacquer ? 0.44 : 0.70, metalness: 0.03,
        hdrClearcoat: isLacquer ? 0.55 : 0.10, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_geta_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matTatami = makeMat('mat_geta_tatami', 'secondary_trim', {
        color: pal.tatami, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matStrap = makeMat('mat_geta_hanao', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matStrapTrim = makeMat('mat_geta_hanao_trim', 'cloth_accent', {
        color: pal.strapTrim, roughness: 0.66, metalness: 0.12, microKind: 'cloth'
    });
    const matRubber = makeMat('mat_geta_rubber', 'secondary_trim', {
        color: '#2A2C30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_geta_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_geta_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.52, microKind: 'wood'
    });
    const matGlow = makeMat('mat_geta_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_geta_wood) matByName.mat_geta_wood.color.set(p.wood);
        if (matByName.mat_geta_wood_dark) matByName.mat_geta_wood_dark.color.set(p.woodDark);
        if (matByName.mat_geta_tatami) matByName.mat_geta_tatami.color.set(p.tatami);
        if (matByName.mat_geta_hanao) matByName.mat_geta_hanao.color.set(p.strap);
        if (matByName.mat_geta_hanao_trim) matByName.mat_geta_hanao_trim.color.set(p.strapTrim);
        if (matByName.mat_geta_brass) matByName.mat_geta_brass.color.set(p.brass);
        if (matByName.mat_geta_plinth) matByName.mat_geta_plinth.color.set(p.plinth);
        if (matByName.mat_geta_glow) {
            matByName.mat_geta_glow.color.set(g);
            setDayEmissive(matByName.mat_geta_glow, g, 0.22);
            setNightEmissive(matByName.mat_geta_glow, g, 1.45);
        }
    });

    const matYakiin = makeCanvasDecal('mat_geta_yakiin_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx2d.strokeStyle = '#4B2E18';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#4B2E18';
        ctx2d.font = 'bold 74px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('匠', cx, cy + 4, r * 1.15);
    }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.0 });

    let displayTopY = 0;
    let plinthMesh = null;

    if (hasPedestal) {
        const footGeo = makeRoundedBox(0.11 * S, L.plinthFootH, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.41), L.plinthFootH * 0.5, sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthBaseY = L.plinthFootH - 0.006 * S;
        const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.45);
        plinthMesh = markNamedPart(makeMesh('geta_showcase_plinth', plinthGeo, matPlinth));
        plinthMesh.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const plinthTopY = plinthBaseY + L.plinthH;
        const matInsetGeo = makeRoundedBox(L.plinthW - 0.09 * S, 0.016 * S, L.plinthD - 0.09 * S, 0.006 * S, 2, 2.3);
        const plinthTatami = markNamedPart(makeMesh('plinth_tatami_pad', matInsetGeo, matTatami));
        plinthTatami.position.set(0, plinthTopY + 0.004 * S, 0);
        animGroup.add(plinthTatami);
        matInsetGeo.dispose();
        displayTopY = plinthTopY + 0.012 * S;

        const glowStripGeo = makeRoundedBox(L.plinthW * 0.74, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
        const glowStrip = makeMesh('plinth_accent_light_bar', glowStripGeo, matGlow, false);
        glowStrip.position.set(0, plinthBaseY + 0.018 * S, L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(glowStrip);
        glowStripGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.056 * S, 0.008 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const brk = makeMesh(`plinth_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
                brk.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), plinthTopY - 0.010 * S, sz * (L.plinthD * 0.5 - 0.018 * S));
                animGroup.add(brk);
            }
        }
        cornerGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('plinth_spec_plaque', makeRoundedBox(0.32 * S, 0.072 * S, 0.036 * S, 0.009 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0.008 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_geta_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181412';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('GETA · 下駄', 36, h * 0.44, w * 0.64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('ARTISAN HINOKI CRAFT', 36, h * 0.76, w * 0.64);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            for (let k = 0; k < 3; k++) {
                ctx2d.beginPath();
                ctx2d.arc(w - 68, h * 0.5, 14 + k * 12, 0, Math.PI * 2);
                ctx2d.stroke();
            }
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('plinth_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const postX = -L.plinthW * 0.37;
        const postZ = -L.plinthD * 0.34;
        const postH = 0.24 * S;
        const postGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.020 * S, 0.018 * S], [0.010 * S, 0.026 * S],
            [0.009 * S, postH], [0.018 * S, postH + 0.014 * S], [0, postH + 0.018 * S]
        ], 12);
        const emblemPost = makeMesh('plinth_emblem_post', postGeo, matBrass);
        emblemPost.position.set(postX, plinthTopY - 0.004 * S, postZ);
        animGroup.add(emblemPost);
        postGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [postX, plinthTopY + postH + 0.082 * S, postZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        }));
        const rMedallion = 0.048 * S;
        const ringGeo = new THREE.TorusGeometry(rMedallion, 0.009 * S, 8, 20);
        corePivot.add(makeMesh('kamon_outer_ring', ringGeo, matBrass));
        ringGeo.dispose();
        const gemGeo = makeLatheProfile([
            [0, -0.022 * S], [0.022 * S, 0], [0, 0.022 * S]
        ], 8);
        corePivot.add(makeMesh('kamon_center_core', gemGeo, matGlow, false));
        gemGeo.dispose();
    }

    const rGrommet = 0.020 * S;
    const rDowel = 0.011 * S;
    const rBead = 0.013 * S;
    const daiBottomY = L.rubberH + L.toothH;
    const daiTopY = daiBottomY + L.daiH;
    const footSurfaceY = daiTopY + 0.008 * S;

    const daiGeo = makeRoundedBox(L.daiW, L.daiH, L.daiL, 0.018 * S, 3, 2.35);
    const tatamiGeo = makeRoundedBox(L.daiW - 0.026 * S, 0.012 * S, L.daiL - 0.036 * S, 0.006 * S, 2, 2.3);
    const toeGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daiW - 0.036 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daiW - 0.044 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    const haGeo = makeRoundedBox(L.haW, L.toothH + 0.018 * S, L.haThick, 0.009 * S, 2, 2.25, 0.90);
    const rubberGeo = makeRoundedBox(L.haW - 0.012 * S, L.rubberH, L.haThick - 0.008 * S, 0.004 * S, 1, 2.3);
    const dowelGeo = makeLatheProfile([
        [0, -0.012 * S], [rDowel, -0.012 * S], [rDowel, 0.014 * S], [0, 0.016 * S]
    ], 8);
    const grommetGeo = new THREE.TorusGeometry(rGrommet, 0.0055 * S, 8, 16);
    const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
    const postGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.014 * S, 0.028 * S], [0.019 * S, 0.058 * S], [0, 0.064 * S]
    ], 12);
    const knotGeo = makeRoundedBox(0.048 * S, 0.028 * S, 0.042 * S, 0.011 * S, 2, 2.4);

    const toothZList = toothStyle === 'single_tengu' ? [0] : [0.135 * S, -0.145 * S];
    const clogConfigs = [
        { tag: 'l', sgn: 1, x: L.pairHalfGap, z: 0.025 * S, yaw: -0.065 },
        { tag: 'r', sgn: -1, x: -L.pairHalfGap, z: -0.028 * S, yaw: 0.095 }
    ];

    for (const cfg of clogConfigs) {
        const clogGroup = markNamedPart(makeGroup(`geta_clog_${cfg.tag}`));
        clogGroup.position.set(cfg.x, hasPedestal ? displayTopY - 0.002 * S : 0, cfg.z);
        clogGroup.rotation.y = cfg.yaw;
        animGroup.add(clogGroup);

        const daiMesh = markNamedPart(makeMesh(`geta_${cfg.tag}_dai`, daiGeo, matWood));
        daiMesh.position.set(0, daiBottomY + L.daiH * 0.5, 0);
        clogGroup.add(daiMesh);

        const tatamiMesh = makeMesh(`geta_${cfg.tag}_tatami_insole`, tatamiGeo, matTatami);
        tatamiMesh.position.set(0, daiTopY + 0.002 * S, 0);
        clogGroup.add(tatamiMesh);

        const toeGuard = makeMesh(`geta_${cfg.tag}_toe_trim`, toeGuardGeo, matWoodDark);
        toeGuard.position.set(0, daiBottomY + L.daiH * 0.48, L.daiL * 0.5 - 0.006 * S);
        clogGroup.add(toeGuard);

        const heelCap = makeMesh(`geta_${cfg.tag}_heel_brass`, heelCapGeo, matBrass);
        heelCap.position.set(0, daiBottomY + L.daiH * 0.46, -L.daiL * 0.5 + 0.005 * S);
        clogGroup.add(heelCap);

        mountSurfaceDecal(`geta_${cfg.tag}_yakiin_seal`, tatamiMesh, matYakiin, [0.082 * S, 0.082 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S,
            offsetUV: [0, 0.165 * S], parent: clogGroup
        });

        for (let ti = 0; ti < toothZList.length; ti++) {
            const tz = toothZList[ti];
            const haMesh = makeMesh(`geta_${cfg.tag}_ha_${ti + 1}`, haGeo, matWoodDark);
            haMesh.position.set(0, L.rubberH + (L.toothH + 0.018 * S) * 0.5 - 0.002 * S, tz);
            clogGroup.add(haMesh);

            const padMesh = makeMesh(`geta_${cfg.tag}_rubber_${ti + 1}`, rubberGeo, matRubber);
            padMesh.position.set(0, L.rubberH * 0.5, tz);
            clogGroup.add(padMesh);

            for (const ds of [-1, 1]) {
                const dowel = makeMesh(`geta_${cfg.tag}_dowel_${ti + 1}_${ds > 0 ? 'l' : 'r'}`, dowelGeo, matBrass);
                dowel.position.set(ds * (L.haW * 0.32), daiBottomY - 0.006 * S, tz);
                clogGroup.add(dowel);
            }
        }

        const toeX = -cfg.sgn * 0.018 * S;
        const toeZ = L.daiL * 0.27;
        const grommetFront = makeMesh(`geta_${cfg.tag}_maetsubo_ring`, grommetGeo, matBrass);
        grommetFront.rotation.x = Math.PI * 0.5;
        grommetFront.position.set(toeX, footSurfaceY + 0.004 * S, toeZ);
        clogGroup.add(grommetFront);

        const toePost = makeMesh(`geta_${cfg.tag}_maetsubo_post`, postGeo, matStrapTrim);
        toePost.position.set(toeX, daiTopY - 0.004 * S, toeZ);
        clogGroup.add(toePost);

        const knotMesh = makeMesh(`geta_${cfg.tag}_hanao_knot`, knotGeo, matStrapTrim);
        knotMesh.position.set(toeX, footSurfaceY + 0.056 * S, toeZ - 0.004 * S);
        knotMesh.rotation.x = 0.22;
        clogGroup.add(knotMesh);

        const sideAnchorZ = -L.daiL * 0.06;
        const sideAnchorX = L.daiW * 0.37;
        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn * cfg.sgn < 0 ? 'in' : 'out';
            const sx = sideSgn * sideAnchorX;

            const sideRing = makeMesh(`geta_${cfg.tag}_yoko_ring_${sideTag}`, grommetGeo, matBrass);
            sideRing.rotation.x = Math.PI * 0.5;
            sideRing.position.set(sx, footSurfaceY + 0.004 * S, sideAnchorZ);
            clogGroup.add(sideRing);

            const strapPts = [
                [toeX + sideSgn * 0.006 * S, footSurfaceY + 0.052 * S, toeZ - 0.004 * S],
                [toeX * 0.5 + sx * 0.42, footSurfaceY + 0.112 * S, toeZ * 0.56 + sideAnchorZ * 0.44],
                [sx * 0.88, footSurfaceY + 0.092 * S, toeZ * 0.16 + sideAnchorZ * 0.84],
                [sx, daiTopY - 0.006 * S, sideAnchorZ]
            ];
            const strapRadii = [0.020 * S, 0.027 * S, 0.025 * S, 0.017 * S];
            const strapGeo = makeTaperedTube(strapPts, strapRadii, 16, 10, {
                profile: 'strap', aspect: 0.46, widthHint: [sideSgn * 0.35, 0.2, 0.9]
            });
            clogGroup.add(makeMesh(`geta_${cfg.tag}_hanao_${sideTag}`, strapGeo, matStrap));
            strapGeo.dispose();

            if (sideTag === 'out') {
                const bead = makeMesh(`geta_${cfg.tag}_charm_bead`, beadGeo, matBrass);
                bead.position.set(sx * 0.78, footSurfaceY + 0.098 * S, toeZ * 0.32 + sideAnchorZ * 0.68);
                clogGroup.add(bead);
            }
        }
    }

    daiGeo.dispose();
    tatamiGeo.dispose();
    toeGuardGeo.dispose();
    heelCapGeo.dispose();
    haGeo.dispose();
    rubberGeo.dispose();
    dowelGeo.dispose();
    grommetGeo.dispose();
    beadGeo.dispose();
    postGeo.dispose();
    knotGeo.dispose();

    const topLabelY = (hasPedestal ? displayTopY : 0) + footSurfaceY + 0.24 * S;
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_geta_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}