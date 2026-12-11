// Asset: tote_shopping_bag_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tote_shopping_bag_icon',
    name: 'Tote Shopping Bag Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'ecommerce_icon', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'shopping', 'tote', 'bag', 'ecommerce', 'retail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boutique_coral', options: ['boutique_coral', 'saas_cobalt', 'emerald_market', 'luxe_onyx'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bagDepth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.03 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasBadgeAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Boutique Coral Tote', values: { colorway: 'boutique_coral', accentColor: '', bagDepth: 0.30, hasPedestal: true, hasBadgeAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Cobalt Tote', values: { colorway: 'saas_cobalt', accentColor: '', bagDepth: 0.22, hasPedestal: false, hasBadgeAndTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Luxe Onyx Tote', values: { colorway: 'luxe_onyx', accentColor: '#FF9E2C', bagDepth: 0.40, hasPedestal: true, hasBadgeAndTag: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Checkout Icon', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', bagDepth: 0.32, hasPedestal: true, hasBadgeAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Market Bag', values: { colorway: 'emerald_market', accentColor: '', bagDepth: 0.28, hasPedestal: false, hasBadgeAndTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['credit_card_chip_icon', 'delivery_parcel_box_icon', 'price_tag_badge_icon', 'shopping_cart_ui_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boutique_coral', 'saas_cobalt', 'emerald_market', 'luxe_onyx'], 'boutique_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bagDepth = clamp(options.bagDepth, 0.22, 0.40, 0.30);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasBadgeAndTag = options.hasBadgeAndTag !== undefined ? Boolean(options.hasBadgeAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bagDepth, hasPedestal, hasBadgeAndTag, nightMode, scale: S });

    const PALETTES = {
        boutique_coral: { body: '#E85D68', trim: '#FFF6E5', metal: '#D4A24C', plinth: '#262B35', tissue: '#FBE8E2', glow: '#FF9E2C' },
        saas_cobalt: { body: '#2F6FD6', trim: '#DCE8FA', metal: '#B8C4D0', plinth: '#212733', tissue: '#EEF5FB', glow: '#00E5FF' },
        emerald_market: { body: '#3B8C5A', trim: '#F2E5C9', metal: '#D4A24C', plinth: '#252E2A', tissue: '#FFF6E5', glow: '#56E39F' },
        luxe_onyx: { body: '#323842', trim: '#5A3A22', metal: '#D4A24C', plinth: '#1E2128', tissue: '#F5E9D3', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.boutique_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.94 * S,
        plinthH: 0.14 * S,
        plinthD: Math.max(0.56, bagDepth + 0.26) * S,
        footH: 0.028 * S,
        bagW: 0.78 * S,
        bagH: 0.70 * S,
        bagD: bagDepth * S,
        bagTaper: 1.12,
        bagBaseY: (hasPedestal ? 0.14 : 0) * S + 0.022 * S,
        handleArchH: 0.28 * S,
        handleSpanX: 0.22 * S
    });

    const bagTopY = L.bagBaseY + L.bagH;
    const bagMidY = L.bagBaseY + L.bagH * 0.5;
    const halfWAt = (t) => L.bagW * 0.5 * (1 + (L.bagTaper - 1) * t);
    const halfDAt = (t) => L.bagD * 0.5 * (1 + (L.bagTaper - 1) * t);

    const matBody = makeMat('mat_tote_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'leather', hdrClearcoat: 0.30
    });
    const matTrim = makeMat('mat_tote_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_tote_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_tote_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTissue = makeMat('mat_tote_tissue', 'cloth_accent', {
        color: pal.tissue, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlass = makeMat('mat_tote_glass', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tote_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boutique_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tote_body) matByName.mat_tote_body.color.set(p.body);
        if (matByName.mat_tote_trim) matByName.mat_tote_trim.color.set(p.trim);
        if (matByName.mat_tote_metal) matByName.mat_tote_metal.color.set(p.metal);
        if (matByName.mat_tote_plinth) matByName.mat_tote_plinth.color.set(p.plinth);
        if (matByName.mat_tote_tissue) matByName.mat_tote_tissue.color.set(p.tissue);
        if (matByName.mat_tote_glow) {
            matByName.mat_tote_glow.color.set(g);
            setDayEmissive(matByName.mat_tote_glow, g, 0.35);
            setNightEmissive(matByName.mat_tote_glow, g, 1.50);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('tote_showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthInlay = makeMesh('tote_plinth_inlay', makeRoundedBox(L.plinthW * 0.86, 0.016 * S, L.plinthD * 0.82, 0.010 * S, 2, 2.55), matMetal);
        plinthInlay.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(plinthInlay);

        const padGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`tote_plinth_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matMetal);
                pad.position.set(sx * (L.plinthW * 0.41), 0.011 * S, sz * (L.plinthD * 0.38));
                animGroup.add(pad);
            }
        }
        padGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('tote_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_tote_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CHECKOUT', 42, h * 0.44, w - 120);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(42, h * 0.72, w * 0.46, 14);
            ctx2d.beginPath();
            ctx2d.arc(w - 58, h * 0.5, 20, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
        mountSurfaceDecal('tote_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.012 * S], [0.036 * S, L.footH], [0, L.footH]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`tote_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.bagW * 0.36), L.bagBaseY - 0.022 * S, sz * (L.bagD * 0.34));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const toteBody = markNamedPart(makeMesh('tote_body', makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.062 * S, {
        segments: 3, smoothness: 2.55, taper: L.bagTaper, taperAnchor: 'bottom'
    }), matBody));
    toteBody.position.set(0, bagMidY, 0);
    animGroup.add(toteBody);

    const baseBoot = markNamedPart(makeMesh('tote_base_boot', makeRoundedBox(L.bagW + 0.018 * S, 0.098 * S, L.bagD + 0.018 * S, 0.034 * S, 3, 2.55), matTrim));
    baseBoot.position.set(0, L.bagBaseY + 0.046 * S, 0);
    animGroup.add(baseBoot);

    const topCuffW = halfWAt(1.0) * 2 + 0.024 * S;
    const topCuffD = halfDAt(1.0) * 2 + 0.024 * S;
    const topCuff = markNamedPart(makeMesh('tote_top_cuff', makeRoundedBox(topCuffW, 0.068 * S, topCuffD, 0.024 * S, 3, 2.55), matTrim));
    topCuff.position.set(0, bagTopY - 0.022 * S, 0);
    animGroup.add(topCuff);

    const topCavity = markNamedPart(makeMesh('tote_top_cavity', makeRecessedPanel(topCuffW * 0.86, 0.048 * S, topCuffD * 0.70, 0.026 * S, 0.034 * S, 0.007 * S, { upAxis: '+y' }), matPlinth));
    topCavity.position.set(0, bagTopY - 0.006 * S, 0);
    animGroup.add(topCavity);

    const frontBayY = L.bagBaseY + L.bagH * 0.54;
    const frontBayZ = halfDAt(0.74) - 0.002 * S;
    const frontBay = markNamedPart(makeMesh('tote_front_bay', makeRecessedPanel(L.bagW * 0.54, L.bagH * 0.40, 0.056 * S, 0.026 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' }), matTrim));
    frontBay.position.set(0, frontBayY, frontBayZ);
    animGroup.add(frontBay);

    const frontCrest = markNamedPart(makeMesh('tote_front_crest', makeRoundedBox(L.bagW * 0.38, L.bagH * 0.24, 0.028 * S, 0.012 * S, 2, 2.6), matBody));
    frontCrest.position.set(0, frontBayY, frontBayZ + 0.018 * S);
    animGroup.add(frontCrest);

    const matCrestDecal = makeCanvasDecal('mat_tote_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 16;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.36, 48, Math.PI, 0, false);
        ctx2d.stroke();
        ctx2d.strokeRect(w * 0.30, h * 0.38, w * 0.40, h * 0.42);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHOP', w * 0.5, h * 0.60, w * 0.34);
    }, { width: 512, height: 256, alphaTest: 0.2, roughness: 0.32, metalness: 0.08 });
    mountSurfaceDecal('tote_front_crest_decal', frontCrest, matCrestDecal, [L.bagW * 0.32, L.bagH * 0.19], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const claspY = bagTopY - 0.088 * S;
    const claspZ = halfDAt(0.88) + 0.014 * S;
    const claspTab = markNamedPart(makeMesh('tote_clasp_tab', makeRoundedBox(0.11 * S, 0.12 * S, 0.036 * S, 0.014 * S, 2, 2.55), matTrim));
    claspTab.position.set(0, claspY, claspZ);
    const claspBuckle = makeMesh('tote_clasp_buckle', makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.6), matMetal);
    claspBuckle.position.set(0, claspY - 0.018 * S, claspZ + 0.014 * S);
    const claspLed = makeMesh('tote_clasp_led', makeRoundedBox(0.036 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4), matGlow, false);
    claspLed.position.set(0, claspY - 0.018 * S, claspZ + 0.024 * S);
    animGroup.add(claspTab, claspBuckle, claspLed);

    const rearY = L.bagBaseY + L.bagH * 0.56;
    const rearZ = -(halfDAt(0.74) - 0.002 * S);
    const rearPocket = markNamedPart(makeMesh('tote_rear_pocket', makeRecessedPanel(L.bagW * 0.58, L.bagH * 0.34, 0.052 * S, 0.024 * S, 0.016 * S, 0.007 * S, { upAxis: '-z' }), matTrim));
    rearPocket.position.set(0, rearY, rearZ);
    const rearZipTrack = makeMesh('tote_rear_zipper_track', makeRoundedBox(L.bagW * 0.46, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.5), matMetal);
    rearZipTrack.position.set(0, rearY + L.bagH * 0.11, rearZ - 0.018 * S);
    const rearZipPull = makeMesh('tote_rear_zipper_pull', makeRoundedBox(0.022 * S, 0.048 * S, 0.012 * S, 0.005 * S, 2, 2.5), matMetal);
    rearZipPull.position.set(L.bagW * 0.14, rearY + L.bagH * 0.08, rearZ - 0.028 * S);
    rearZipPull.rotation.z = 0.18 + (rand() - 0.5) * 0.08;
    const rearPatch = makeMesh('tote_rear_patch', makeRoundedBox(0.18 * S, 0.072 * S, 0.020 * S, 0.008 * S, 2, 2.55), matBody);
    rearPatch.position.set(0, L.bagBaseY + L.bagH * 0.24, -(halfDAt(0.24) + 0.006 * S));
    animGroup.add(rearPocket, rearZipTrack, rearZipPull, rearPatch);

    const gussetY = L.bagBaseY + L.bagH * 0.52;
    const snapGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideX = halfWAt(0.78) - 0.002 * S;
        const gusset = makeMesh(`tote_gusset_${tag}`, makeRecessedPanel(0.052 * S, L.bagH * 0.64, L.bagD * 0.58, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matTrim);
        gusset.position.set(sx * sideX, gussetY, 0);
        const snapTab = makeMesh(`tote_gusset_tab_${tag}`, makeRoundedBox(0.026 * S, 0.072 * S, 0.068 * S, 0.009 * S, 2, 2.55), matBody);
        snapTab.position.set(sx * (halfWAt(0.84) + 0.010 * S), bagTopY - 0.11 * S, 0);
        const snapBtn = makeMesh(`tote_gusset_snap_${tag}`, snapGeo, matMetal);
        snapBtn.position.set(sx * (halfWAt(0.84) + 0.022 * S), bagTopY - 0.11 * S, 0);
        animGroup.add(gusset, snapTab, snapBtn);
    }
    snapGeo.dispose();

    const handleZ = halfDAt(0.96) + 0.004 * S;
    const handlePts = [
        [-L.handleSpanX, bagTopY - 0.040 * S, 0],
        [-L.handleSpanX * 1.04, bagTopY + L.handleArchH * 0.45, 0],
        [-L.handleSpanX * 0.62, bagTopY + L.handleArchH * 0.94, 0],
        [0, bagTopY + L.handleArchH, 0],
        [L.handleSpanX * 0.62, bagTopY + L.handleArchH * 0.94, 0],
        [L.handleSpanX * 1.04, bagTopY + L.handleArchH * 0.45, 0],
        [L.handleSpanX, bagTopY - 0.040 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.024 * S, 24, 10, {
        profile: 'strap', widthHint: [0, 0, 1], aspect: 0.52, capEnds: true
    });
    const grommetGeo = new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 16);
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const anchorGeo = makeRoundedBox(0.062 * S, 0.088 * S, 0.024 * S, 0.010 * S, 2, 2.55);

    for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        const handleMesh = markNamedPart(makeMesh(`tote_handle_${faceTag}`, handleGeo, matTrim));
        handleMesh.position.set(0, 0, sz * handleZ);
        animGroup.add(handleMesh);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const anchor = makeMesh(`tote_handle_anchor_${faceTag}_${sideTag}`, anchorGeo, matBody);
            anchor.position.set(sx * L.handleSpanX, bagTopY - 0.056 * S, sz * (handleZ + 0.006 * S));
            const grommet = makeMesh(`tote_handle_grommet_${faceTag}_${sideTag}`, grommetGeo, matMetal);
            grommet.position.set(sx * L.handleSpanX, bagTopY - 0.024 * S, sz * (handleZ + 0.012 * S));
            const rivet = makeMesh(`tote_handle_rivet_${faceTag}_${sideTag}`, rivetGeo, matMetal);
            rivet.position.set(sx * L.handleSpanX, bagTopY - 0.076 * S, sz * (handleZ + 0.018 * S));
            animGroup.add(anchor, grommet, rivet);
        }
    }
    handleGeo.dispose();
    grommetGeo.dispose();
    rivetGeo.dispose();
    anchorGeo.dispose();

    if (hasBadgeAndTag) {
        const tissueA = makeMesh('tote_tissue_sheet_l', makeSubdividedSheet(0.32 * S, 0.22 * S, 0.010 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.25, bottomWidthRatio: 0.72, curveZ: 0.03 * S, pleatAmp: 0.014 * S, pleatCount: 3, centered: true
        }), matTissue);
        tissueA.position.set(-0.11 * S, bagTopY + 0.045 * S, -0.02 * S);
        tissueA.rotation.set(-0.12, 0.16, 0.14);
        tissueA.receiveShadow = false;

        const tissueB = makeMesh('tote_tissue_sheet_r', makeSubdividedSheet(0.28 * S, 0.20 * S, 0.010 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.20, bottomWidthRatio: 0.70, curveZ: -0.025 * S, pleatAmp: 0.012 * S, pleatCount: 3, centered: true
        }), matTissue);
        tissueB.position.set(0.10 * S, bagTopY + 0.038 * S, 0.015 * S);
        tissueB.rotation.set(0.10, -0.18, -0.16);
        tissueB.receiveShadow = false;

        const giftBox = makeMesh('tote_peek_parcel', makeRoundedBox(0.20 * S, 0.16 * S, 0.14 * S, 0.014 * S, 2, 2.5), matMetal);
        giftBox.position.set(-0.02 * S, bagTopY + 0.020 * S, 0.005 * S);
        giftBox.rotation.set(0.06, 0.24, -0.08);
        animGroup.add(tissueA, tissueB, giftBox);

        const tagAnchorX = -L.handleSpanX - 0.04 * S;
        const tagAnchorY = bagTopY - 0.03 * S;
        const tagAnchorZ = handleZ + 0.022 * S;
        const cordGeo = makeTaperedTube([
            [tagAnchorX + 0.04 * S, tagAnchorY + 0.01 * S, tagAnchorZ - 0.01 * S],
            [tagAnchorX - 0.04 * S, tagAnchorY - 0.03 * S, tagAnchorZ + 0.016 * S],
            [tagAnchorX - 0.09 * S, tagAnchorY - 0.09 * S, tagAnchorZ + 0.024 * S]
        ], 0.006 * S, 10, 6);
        const tagCord = makeMesh('tote_price_tag_cord', cordGeo, matMetal);
        cordGeo.dispose();

        const tagPts = [
            [-0.068 * S, -0.095 * S], [0.068 * S, -0.095 * S], [0.068 * S, 0.055 * S],
            [0.032 * S, 0.095 * S], [-0.032 * S, 0.095 * S], [-0.068 * S, 0.055 * S]
        ];
        const tagMesh = markNamedPart(makeMesh('tote_price_tag', makeBeveledExtrude(tagPts, 0.018 * S, 0.005 * S, {
            cornerRadius: 0.008 * S, bevelSegments: 2
        }), matTrim));
        tagMesh.position.set(tagAnchorX - 0.11 * S, tagAnchorY - 0.16 * S, tagAnchorZ + 0.026 * S);
        tagMesh.rotation.set(0.08, -0.26, -0.18);

        const matTagDecal = makeCanvasDecal('mat_tote_tag_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.body;
            ctx2d.fillRect(20, 24, w - 40, 82);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SALE', w * 0.5, 66, w - 64);
            ctx2d.fillStyle = '#252A34';
            for (let i = 0; i < 9; i++) {
                const bw = (i % 2 === 0) ? 14 : 8;
                ctx2d.fillRect(36 + i * 22, 134, bw, 88);
            }
        }, { width: 256, height: 256, roughness: 0.60, metalness: 0.04 });
        mountSurfaceDecal('tote_price_tag_face', tagMesh, matTagDecal, [0.105 * S, 0.145 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
        animGroup.add(tagCord, tagMesh);

        const badgePos = [halfWAt(0.95) + 0.06 * S, bagTopY + 0.05 * S, handleZ + 0.05 * S];
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, badgePos, {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
        }));
        const badgeRim = makeMesh('tote_notif_badge_rim', makeRoundedBox(0.19 * S, 0.19 * S, 0.056 * S, 0.072 * S, 3, 2.6), matMetal);
        badgeRim.userData.allowFloat = true;
        const badgeCore = makeMesh('tote_notif_badge_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 0))), matGlow, false);
        badgeCore.position.set(0, 0, 0.022 * S);
        badgeCore.userData.allowFloat = true;
        const badgeLens = makeMesh('tote_notif_badge_lens', new THREE.SphereGeometry(0.088 * S, 16, 12), matGlass, false);
        badgeLens.scale.set(1, 1, 0.48);
        badgeLens.userData.allowFloat = true;
        corePivot.add(badgeRim, badgeCore, badgeLens);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bagMidY + 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rOrbit = Math.max(L.bagW, L.bagH) * 0.68;
        const ringGeo = new THREE.TorusGeometry(rOrbit, 0.016 * S, 8, 28);
        const orbitRing = makeMesh('tote_orbit_ring', ringGeo, matMetal);
        orbitRing.rotation.set(0.58, 0, -0.28);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
        for (const sgn of [-1, 1]) {
            const spark = makeMesh(`tote_orbit_spark_${sgn > 0 ? 'l' : 'r'}`, sparkGeo, matGlow, false);
            spark.position.set(sgn * rOrbit * 0.94, sgn * 0.14 * S, sgn * 0.18 * S);
            spark.userData.allowFloat = true;
            ringPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, bagTopY + L.handleArchH + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_tote_bag_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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