// Asset: ostrich_feather_duster | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'ostrich_feather_duster',
    name: 'Artisan Ostrich Feather Duster',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool'],
    sceneTags: ['homeware', 'cleaning', 'duster', 'ostrich_feather', 'artisan_wood', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'natural_ebony', options: ['natural_ebony', 'ivory_cream', 'sage_blush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        plumeTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ebony Plume Showcase',
            values: { colorway: 'natural_ebony', accentColor: '', handleLength: 0.48, plumeTiers: 3, hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivory Handheld',
            values: { colorway: 'ivory_cream', accentColor: '', handleLength: 0.36, plumeTiers: 2, hasDisplayStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Boutique Plume',
            values: { colorway: 'natural_ebony', accentColor: '', handleLength: 0.64, plumeTiers: 4, hasDisplayStand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Boutique Display',
            values: { colorway: 'sage_blush', accentColor: '#FF9E2C', handleLength: 0.48, plumeTiers: 3, hasDisplayStand: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Long Reach Ivory Duster',
            values: { colorway: 'ivory_cream', accentColor: '#FFD27D', handleLength: 0.56, plumeTiers: 4, hasDisplayStand: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_brass_dustpan', 'walnut_clothes_brush', 'ceramic_essential_diffuser', 'vintage_linen_steamer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeFeatherGeo,
        makeSkinnedTube, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['natural_ebony', 'ivory_cream', 'sage_blush'], 'natural_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.36, 0.64, 0.48);
    const plumeTiers = clampInt(options.plumeTiers, 2, 4, 3);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, plumeTiers, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        natural_ebony: {
            wood: '#7C5130',
            woodDark: '#4D301C',
            leather: '#5A3622',
            brass: '#D4A24C',
            plumePrimary: '#363338',
            plumeSecondary: '#585258',
            plumeTip: '#EFE6D8',
            plinth: '#3A281E',
            glow: '#FF9E2C'
        },
        ivory_cream: {
            wood: '#B07D4B',
            woodDark: '#7C542F',
            leather: '#8C5936',
            brass: '#DFB664',
            plumePrimary: '#EDE4D5',
            plumeSecondary: '#DFD2BD',
            plumeTip: '#FFF9F0',
            plinth: '#4A392C',
            glow: '#FFD27D'
        },
        sage_blush: {
            wood: '#A68E74',
            woodDark: '#6B5A49',
            leather: '#6D4B52',
            brass: '#D8A48F',
            plumePrimary: '#C9989B',
            plumeSecondary: '#98A89A',
            plumeTip: '#F7ECE6',
            plinth: '#35383B',
            glow: '#FFB37B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.natural_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthFootH = 0.018 * S;
    const plinthH = 0.095 * S;
    const plinthTopY = plinthFootH + plinthH;
    const handleBaseY = hasDisplayStand ? plinthTopY + 0.022 * S : 0.020 * S;
    const handleH = handleLength * S;
    const handleTopY = handleBaseY + handleH;
    const cuffH = 0.115 * S;
    const cuffBotY = handleTopY - 0.040 * S;
    const cuffTopY = cuffBotY + cuffH;
    const plumeHubY = cuffTopY - 0.015 * S;

    const L = strictLayout({
        S,
        plinthW: 0.44 * S,
        plinthD: 0.36 * S,
        plinthH,
        plinthFootH,
        plinthTopY,
        handleBaseY,
        handleH,
        handleTopY,
        cuffBotY,
        cuffTopY,
        cuffH,
        plumeHubY,
        rPommel: 0.036 * S,
        rHandleWaist: 0.021 * S,
        rHandleSwell: 0.028 * S,
        rCuffBot: 0.031 * S,
        rCuffTop: 0.044 * S,
        rPlumeCore: 0.072 * S,
        rEyelet: 0.016 * S,
        rRivet: 0.0085 * S,
        plumeTiers,
        hasDisplayStand
    });

    const matWood = makeMat('mat_duster_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.04, microKind: 'wood', hdrClearcoat: 0.35
    });
    const matWoodDark = makeMat('mat_duster_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matLeather = makeMat('mat_duster_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_duster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlumePrimary = makeMat('mat_plume_primary', 'primary_surface', {
        color: pal.plumePrimary, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPlumeSecondary = makeMat('mat_plume_secondary', 'cloth_accent', {
        color: pal.plumeSecondary, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPlumeTip = makeMat('mat_plume_tip', 'cloth_accent', {
        color: pal.plumeTip, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.natural_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duster_wood) matByName.mat_duster_wood.color.set(p.wood);
        if (matByName.mat_duster_plinth) matByName.mat_duster_plinth.color.set(p.plinth);
        if (matByName.mat_duster_leather) matByName.mat_duster_leather.color.set(p.leather);
        if (matByName.mat_duster_brass) matByName.mat_duster_brass.color.set(p.brass);
        if (matByName.mat_plume_primary) matByName.mat_plume_primary.color.set(p.plumePrimary);
        if (matByName.mat_plume_secondary) matByName.mat_plume_secondary.color.set(p.plumeSecondary);
        if (matByName.mat_plume_tip) matByName.mat_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.22);
            setNightEmissive(matByName.mat_stand_glow, g, 1.45);
        }
        if (matByName.mat_duster_plaque_decal) {
            setDayEmissive(matByName.mat_duster_plaque_decal, g, 0.16);
            setNightEmissive(matByName.mat_duster_plaque_decal, g, 1.15);
        }
    });

    // ---- 1. Optional Boutique Display Stand ----
    if (L.hasDisplayStand) {
        const plinth = markNamedPart(makeMesh(
            'display_stand_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness),
            matWoodDark
        ));
        plinth.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.068 * S, L.plinthFootH + 0.012 * S, 0.068 * S, 0.010 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.38), (L.plinthFootH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const topInlay = makeMesh(
            'stand_top_brass_plate',
            makeRoundedBox(L.plinthW * 0.84, 0.016 * S, L.plinthD * 0.80, 0.006 * S, 2, 2.5),
            matBrass
        );
        topInlay.position.set(0, L.plinthTopY + 0.002 * S, 0);
        animGroup.add(topInlay);

        const glowStrip = makeMesh(
            'stand_ambient_led_ring',
            new THREE.TorusGeometry(0.115 * S, 0.006 * S, 8, 28),
            matGlow,
            false
        );
        glowStrip.rotation.x = Math.PI * 0.5;
        glowStrip.position.set(0, L.plinthTopY + 0.011 * S, 0);
        animGroup.add(glowStrip);

        const cupGeo = makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.092 * S, 0.016 * S],
            [0.066 * S, 0.028 * S],
            [0.052 * S, 0.056 * S],
            [0.058 * S, 0.088 * S],
            [0.044 * S, 0.092 * S],
            [0.038 * S, 0.026 * S],
            [0, 0.026 * S]
        ], 20);
        const cradleCup = markNamedPart(makeMesh('stand_brass_cradle_cup', cupGeo, matBrass));
        cradleCup.position.set(0, L.plinthTopY - 0.004 * S, 0);
        animGroup.add(cradleCup);

        const finPts = [
            [-0.018 * S, 0],
            [0.018 * S, 0],
            [0.012 * S, 0.064 * S],
            [-0.004 * S, 0.072 * S],
            [-0.018 * S, 0.054 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.12);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const rib = makeMesh(`stand_cradle_rib_${i}`, finGeo, matBrass);
            rib.position.set(Math.sin(a) * 0.056 * S, L.plinthTopY + 0.006 * S, Math.cos(a) * 0.056 * S);
            rib.rotation.y = a;
            animGroup.add(rib);
        }
        finGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'stand_plaque_housing',
            makeRoundedBox(0.24 * S, 0.064 * S, 0.028 * S, 0.007 * S, 2, 2.5),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_duster_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E1612';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F6ECDC';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OSTRICH PLUME', w * 0.5, h * 0.37, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText('ARTISAN DUSTER NO. 04', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.21 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBadge = makeMesh(
            'stand_rear_hallmark',
            makeRoundedBox(0.14 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.5),
            matBrass
        );
        mountOnBounds(rearBadge, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);
    }

    // ---- 2. Sculpted Turned Wooden Handle & Brass Pommel ----
    const handlePts = [
        [0, 0],
        [L.rPommel * 0.72, 0],
        [L.rPommel, 0.030 * S],
        [L.rPommel * 0.94, 0.068 * S],
        [L.rHandleWaist, L.handleH * 0.28],
        [L.rHandleSwell, L.handleH * 0.56],
        [L.rHandleSwell * 0.92, L.handleH * 0.78],
        [L.rHandleWaist * 1.12, L.handleH * 0.92],
        [L.rCuffBot * 0.88, L.handleH],
        [0, L.handleH]
    ];
    const handleMesh = markNamedPart(makeMesh('duster_wood_handle', makeLatheProfile(handlePts, 20), matWood));
    handleMesh.position.set(0, L.handleBaseY, 0);
    animGroup.add(handleMesh);

    const pommelCapPts = [
        [0, -0.020 * S],
        [L.rPommel * 0.68, -0.018 * S],
        [L.rPommel * 0.96, 0.002 * S],
        [L.rPommel * 1.04, 0.022 * S],
        [L.rPommel * 0.88, 0.032 * S],
        [0, 0.032 * S]
    ];
    const pommelCap = markNamedPart(makeMesh('duster_pommel_cap', makeLatheProfile(pommelCapPts, 18), matBrass));
    pommelCap.position.set(0, L.handleBaseY, 0);
    animGroup.add(pommelCap);

    const ringGeo = new THREE.TorusGeometry(L.rHandleSwell * 1.02, 0.0055 * S, 8, 20);
    for (const [idx, frac] of [0.24, 0.72].entries()) {
        const accentRing = makeMesh(`handle_brass_ring_${idx}`, ringGeo, matBrass);
        accentRing.rotation.x = Math.PI * 0.5;
        accentRing.position.set(0, L.handleBaseY + L.handleH * frac, 0);
        animGroup.add(accentRing);
    }
    ringGeo.dispose();

    // Brass pommel eyelet + skinned leather hanging lanyard
    const eyeletY = L.handleBaseY + 0.038 * S;
    const eyelet = markNamedPart(makeMesh('pommel_brass_eyelet', new THREE.TorusGeometry(L.rEyelet, 0.0045 * S, 8, 16), matBrass));
    eyelet.position.set(L.rPommel * 0.96, eyeletY, 0);
    eyelet.rotation.y = Math.PI * 0.15;
    animGroup.add(eyelet);

    const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [L.rPommel * 0.96 + L.rEyelet * 0.72, eyeletY, 0], {
        role: 'tassel_chain', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-30, 30] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.7 }
    }));
    const lanyardPts = [
        [0, 0, 0],
        [0.032 * S, -0.012 * S, 0.016 * S],
        [0.056 * S, -0.042 * S, 0.022 * S],
        [0.046 * S, -0.078 * S, 0.008 * S],
        [0.026 * S, -0.092 * S, -0.006 * S]
    ];
    makeSkinnedTube('pommel_leather_lanyard', lanyardPts, [0.0055 * S, 0.0055 * S, 0.006 * S, 0.0065 * S, 0.005 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
        profile: 'strap', aspect: 0.55, radialSeg: 8, tubularSeg: 14, ignoreGroundAlign: true
    });

    // ---- 3. Hand-Stitched Leather Binding Cuff & Brass Ferrules ----
    const cuffPts = [
        [0, 0],
        [L.rCuffBot, 0],
        [L.rCuffBot * 1.06, L.cuffH * 0.25],
        [L.rCuffTop * 0.92, L.cuffH * 0.65],
        [L.rCuffTop, L.cuffH],
        [0, L.cuffH]
    ];
    const leatherCuff = markNamedPart(makeMesh('duster_leather_cuff', makeLatheProfile(cuffPts, 20), matLeather));
    leatherCuff.position.set(0, L.cuffBotY, 0);
    animGroup.add(leatherCuff);

    const lowerFerrule = makeMesh('cuff_brass_ferrule_bot', makeLatheProfile([
        [0, 0],
        [L.rCuffBot * 1.08, 0],
        [L.rCuffBot * 1.12, 0.018 * S],
        [L.rCuffBot * 1.04, 0.024 * S],
        [0, 0.024 * S]
    ], 20), matBrass);
    lowerFerrule.position.set(0, L.cuffBotY - 0.006 * S, 0);
    animGroup.add(lowerFerrule);

    const upperFerrule = makeMesh('cuff_brass_ferrule_top', makeLatheProfile([
        [0, 0],
        [L.rCuffTop * 1.04, 0],
        [L.rCuffTop * 1.10, 0.016 * S],
        [L.rCuffTop * 1.02, 0.026 * S],
        [0, 0.026 * S]
    ], 20), matBrass);
    upperFerrule.position.set(0, L.cuffTopY - 0.018 * S, 0);
    animGroup.add(upperFerrule);

    const spiralGeo = wrapRibbonOnSurface(
        (y, t) => L.rCuffBot + (L.rCuffTop - L.rCuffBot) * t + 0.002 * S,
        0.020 * S,
        L.cuffH - 0.022 * S,
        { turns: 2.5, samples: 40, thickness: 0.0045 * S, width: 0.011 * S, embed: 0.001 * S, profile: 'strap' }
    );
    const spiralWrap = makeMesh('cuff_leather_lacing', spiralGeo, matBrass);
    spiralWrap.position.set(0, L.cuffBotY, 0);
    animGroup.add(spiralWrap);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetY = L.cuffBotY + L.cuffH * 0.52;
    const rivetRad = (L.rCuffBot + L.rCuffTop) * 0.5 + 0.001 * S;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rivet = makeMesh(`cuff_brass_rivet_${i}`, rivetGeo, matBrass);
        rivet.position.set(Math.sin(a) * rivetRad, rivetY, Math.cos(a) * rivetRad);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // ---- 4. Multi-Tier Sculpted Ostrich Plume Crown ----
    const plumePivot = markNamedPart(mountPivotAtLocal('plume_crown_pivot', animGroup, [0, L.plumeHubY, 0], {
        role: 'plume_sway', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 2.0, swayHz: 0.6 }
    }));

    const plumeCore = markNamedPart(makeMesh(
        'plume_down_core',
        makeSmoothBlob(L.rPlumeCore, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 1.32, scaleZ: 1.0, seed: 41 }),
        matPlumePrimary
    ));
    plumeCore.position.set(0, 0.055 * S, 0);
    plumePivot.add(plumeCore);

    const tierConfigs = [
        { count: 12, len: 0.27 * S, width: 0.084 * S, pitchDeg: 18, droop: 0.085 * S, yOff: 0.008 * S, rRing: 0.028 * S, mat: matPlumePrimary },
        { count: 11, len: 0.30 * S, width: 0.088 * S, pitchDeg: 38, droop: 0.072 * S, yOff: 0.026 * S, rRing: 0.024 * S, mat: matPlumeSecondary },
        { count: 9, len: 0.28 * S, width: 0.082 * S, pitchDeg: 58, droop: 0.056 * S, yOff: 0.044 * S, rRing: 0.018 * S, mat: matPlumePrimary },
        { count: 7, len: 0.24 * S, width: 0.074 * S, pitchDeg: 72, droop: 0.040 * S, yOff: 0.060 * S, rRing: 0.012 * S, mat: matPlumeTip }
    ];

    const activeTierCount = L.plumeTiers;
    let maxPlumeReachY = 0.28 * S;

    for (let tIdx = 0; tIdx < activeTierCount; tIdx++) {
        const cfg = tierConfigs[tIdx];
        const geoL = makeFeatherGeo(cfg.len, cfg.width, 0.014 * S, {
            segL: 5, ringPts: 6, droop: cfg.droop, curveX: 0.016 * S, side: 'l', style: 'plume_phoenix'
        });
        const geoR = makeFeatherGeo(cfg.len, cfg.width, 0.014 * S, {
            segL: 5, ringPts: 6, droop: cfg.droop, curveX: 0.016 * S, side: 'r', style: 'plume_phoenix'
        });
        const phaseOffset = tIdx * 0.48;
        for (let i = 0; i < cfg.count; i++) {
            const az = (i / cfg.count) * Math.PI * 2 + phaseOffset + (rand() - 0.5) * 0.14;
            const pitchRad = THREE.MathUtils.degToRad(cfg.pitchDeg + (rand() - 0.5) * 7.0);
            const useTipAccent = (i % 3 === 0) && tIdx >= 1;
            const fMat = useTipAccent ? matPlumeTip : cfg.mat;
            const fGeo = (i % 2 === 0) ? geoL : geoR;
            const feather = makeMesh(`ostrich_plume_t${tIdx}_f${i}`, fGeo, fMat);
            feather.position.set(Math.sin(az) * cfg.rRing, cfg.yOff, Math.cos(az) * cfg.rRing);
            feather.rotation.order = 'YXZ';
            feather.rotation.set(-pitchRad, az, (rand() - 0.5) * 0.22);
            plumePivot.add(feather);
        }
        geoL.dispose();
        geoR.dispose();
        const estY = cfg.yOff + Math.sin(THREE.MathUtils.degToRad(cfg.pitchDeg)) * cfg.len;
        if (estY > maxPlumeReachY) maxPlumeReachY = estY;
    }

    // Center apical crown plumes for lush top-down closure
    const crownGeo = makeFeatherGeo(0.22 * S, 0.068 * S, 0.013 * S, {
        segL: 5, ringPts: 6, droop: 0.032 * S, curveX: 0.012 * S, side: 'l', style: 'plume_phoenix'
    });
    for (let i = 0; i < 5; i++) {
        const az = (i / 5) * Math.PI * 2 + 0.25;
        const pitchRad = THREE.MathUtils.degToRad(78 + (rand() - 0.5) * 5.0);
        const tuft = makeMesh(`ostrich_crown_tuft_${i}`, crownGeo, i % 2 === 0 ? matPlumeTip : matPlumeSecondary);
        tuft.position.set(Math.sin(az) * 0.008 * S, 0.068 * S, Math.cos(az) * 0.008 * S);
        tuft.rotation.order = 'YXZ';
        tuft.rotation.set(-pitchRad, az, (rand() - 0.5) * 0.18);
        plumePivot.add(tuft);
    }
    crownGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Collider ----
    const topLabelY = L.plumeHubY + maxPlumeReachY + 0.08 * S;
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.handleBaseY + L.handleH * 0.48, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_duster_main', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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