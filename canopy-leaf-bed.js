// Asset: canopy_leaf_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'canopy_leaf_bed',
    name: 'Canopy Leaf Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'resting_bed', 'openable_drawer', 'canopy_shelter'],
    sceneTags: ['bed', 'canopy', 'leaf', 'botanical', 'furniture', 'interior', 'wood', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'botanical_oak', options: ['botanical_oak', 'moonlit_willow', 'autumn_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedWidth: { type: 'number', group: 'proportion', default: 1.55, min: 1.20, max: 1.85, step: 0.15 },
        hasCanopyArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Botanical Oak Canopy', values: { colorway: 'botanical_oak', accentColor: '', bedWidth: 1.55, hasCanopyArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Willow Single', values: { colorway: 'moonlit_willow', accentColor: '', bedWidth: 1.20, hasCanopyArch: true, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Maple Suite', values: { colorway: 'autumn_maple', accentColor: '', bedWidth: 1.85, hasCanopyArch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Moonlit Fairy Canopy', values: { colorway: 'moonlit_willow', accentColor: '#FF9E2C', bedWidth: 1.70, hasCanopyArch: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Leaf Platform Bed', values: { colorway: 'botanical_oak', accentColor: '#00E5FF', bedWidth: 1.55, hasCanopyArch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['botanical_vine_nightstand', 'mushroom_cap_stool', 'woven_rattan_wardrobe', 'dewdrop_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['botanical_oak', 'moonlit_willow', 'autumn_maple'], 'botanical_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedWidth = clamp(options.bedWidth, 1.20, 1.85, 1.55);
    const hasCanopyArch = options.hasCanopyArch !== undefined ? Boolean(options.hasCanopyArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedWidth, hasCanopyArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        botanical_oak: {
            wood: '#8F5F36', woodDark: '#5E3B1E', leafMain: '#3B8C5A', leafAccent: '#6BBF59',
            linen: '#FFF6E5', quilt: '#4C7A5B', curtain: '#F3EBDD', brass: '#D4A24C', glow: '#FF9E2C'
        },
        moonlit_willow: {
            wood: '#6A5B52', woodDark: '#423833', leafMain: '#2E6F6E', leafAccent: '#6EC5B8',
            linen: '#EEF5FB', quilt: '#3D5A80', curtain: '#DCE8F2', brass: '#C4CFD9', glow: '#00E5FF'
        },
        autumn_maple: {
            wood: '#7A4228', woodDark: '#4D2615', leafMain: '#C45335', leafAccent: '#E59A38',
            linen: '#FFF3E0', quilt: '#9E3D36', curtain: '#F7E7D5', brass: '#DDA84B', glow: '#FFB74D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.botanical_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: bedWidth * S,
        bedL: 2.06 * S,
        legH: 0.14 * S,
        frameBotY: 0.12 * S,
        frameH: 0.21 * S,
        frameTopY: 0.33 * S,
        mattressW: (bedWidth - 0.11) * S,
        mattressL: 1.92 * S,
        mattressH: 0.17 * S,
        mattressTopY: 0.48 * S,
        headboardH: 1.14 * S,
        footboardH: 0.56 * S,
        canopyH: 2.06 * S,
        rPost: 0.036 * S,
        rFoot: 0.044 * S,
        drawerW: Math.min(bedWidth * 0.58, 0.96) * S,
        drawerH: 0.145 * S,
        drawerD: 0.62 * S,
        drawerStroke: 0.38 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'bark' });
    const matLeafMain = makeMat('mat_canopy_leaf', 'primary_surface', { color: pal.leafMain, roughness: 0.54, metalness: 0.03, microKind: 'cloth' });
    const matLeafAccent = makeMat('mat_leaf_accent', 'cloth_accent', { color: pal.leafAccent, roughness: 0.46, metalness: 0.04 });
    const matLinen = makeMat('mat_bed_linen', 'cloth_accent', { color: pal.linen, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matQuilt = makeMat('mat_bed_quilt', 'primary_surface', { color: pal.quilt, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matCurtain = makeMat('mat_curtain_sheer', 'cloth_accent', { color: pal.curtain, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF7E6', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false });
    const matGlow = makeMat('mat_fairy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bed_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#4A2E17';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.42, w * 0.5, h * 0.74);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.42, w * 0.5, h * 0.20);
        ctx2d.fillStyle = '#6BBF59';
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.25);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SYLVAN CRAFT', w * 0.5, h * 0.89, w - 44);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.botanical_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_canopy_leaf) matByName.mat_canopy_leaf.color.set(p.leafMain);
        if (matByName.mat_leaf_accent) matByName.mat_leaf_accent.color.set(p.leafAccent);
        if (matByName.mat_bed_linen) matByName.mat_bed_linen.color.set(p.linen);
        if (matByName.mat_bed_quilt) matByName.mat_bed_quilt.color.set(p.quilt);
        if (matByName.mat_curtain_sheer) matByName.mat_curtain_sheer.color.set(p.curtain);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_fairy_glow) {
            matByName.mat_fairy_glow.color.set(g);
            setDayEmissive(matByName.mat_fairy_glow, g, 0.28);
            setNightEmissive(matByName.mat_fairy_glow, g, 1.55);
        }
    });

    const halfW = L.bedW * 0.5;
    const halfL = L.bedL * 0.5;

    // 1. Primary Bed Frame Cavity & Floor Legs
    const frameMesh = markNamedPart(makeMesh(
        'bed_frame_base',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bedW, L.frameH, L.bedL, 0.055 * S, 0.055 * S, 0.012 * S, { upAxis: '+y' })),
        matWood
    ));
    frameMesh.position.set(0, L.frameBotY + L.frameH * 0.5, 0);
    animGroup.add(frameMesh);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const trimRail = makeMesh(
            `bed_side_trim_${tag}`,
            makeRoundedBox(0.022 * S, 0.036 * S, L.bedL - 0.14 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        trimRail.position.set(sx * (halfW + 0.006 * S), L.frameBotY + L.frameH * 0.45, 0);
        animGroup.add(trimRail);
    }

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.68, 0],
        [L.rFoot * 0.92, 0.035 * S],
        [L.rFoot * 0.78, 0.08 * S],
        [L.rFoot, L.legH + 0.015 * S],
        [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.71, 0],
        [L.rFoot * 0.95, 0.038 * S],
        [L.rFoot * 0.84, 0.055 * S],
        [0, 0.055 * S]
    ], 12);

    const postX = halfW - 0.055 * S;
    const postZFront = halfL - 0.055 * S;
    const postZBack = -halfL + 0.055 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX;
            const pz = sz > 0 ? postZFront : postZBack;
            const foot = markNamedPart(makeMesh(`bed_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(px, 0, pz);
            const fer = makeMesh(`bed_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(px, 0, pz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    // 2. Sculpted Headboard (-Z) with Back 3/4 Wainscoting & Maker Crest Plaque
    const hbPanelH = L.headboardH - L.frameTopY;
    const hbCenterY = L.frameTopY + hbPanelH * 0.5 - 0.02 * S;
    const hbCore = markNamedPart(makeMesh(
        'bed_headboard_panel',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bedW - 0.10 * S, hbPanelH, 0.068 * S, 0.065 * S, 0.020 * S, 0.010 * S, { upAxis: '+z' })),
        matWood
    ));
    hbCore.position.set(0, hbCenterY, postZBack);
    animGroup.add(hbCore);

    const hbBackPanel = makeMesh(
        'bed_headboard_back_wainscot',
        makeRecessedPanel(L.bedW - 0.16 * S, hbPanelH - 0.10 * S, 0.026 * S, 0.048 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    );
    hbBackPanel.rotation.y = Math.PI;
    hbBackPanel.position.set(0, hbCenterY, postZBack - 0.036 * S);
    animGroup.add(hbBackPanel);

    const plaqueFrame = makeMesh(
        'bed_back_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.018 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, hbBackPanel, '-z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('bed_back_crest_decal', plaqueFrame, matCrestDecal, [0.20 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const hbArchPoints = [
        [-postX, L.headboardH - 0.04 * S, postZBack],
        [-postX * 0.52, L.headboardH + 0.11 * S, postZBack],
        [0, L.headboardH + 0.17 * S, postZBack],
        [postX * 0.52, L.headboardH + 0.11 * S, postZBack],
        [postX, L.headboardH - 0.04 * S, postZBack]
    ];
    const hbCrownArch = makeMesh(
        'bed_headboard_arch',
        makeTaperedTube(hbArchPoints, [0.030 * S, 0.038 * S, 0.044 * S, 0.038 * S, 0.030 * S], 18, 10),
        matWoodDark
    );
    animGroup.add(hbCrownArch);

    // Sculpted leaf silhouette helper points
    const leafShapePts = [
        [0, 0],
        [0.095 * S, 0.06 * S],
        [0.145 * S, 0.19 * S],
        [0.115 * S, 0.34 * S],
        [0.045 * S, 0.44 * S],
        [0, 0.49 * S],
        [-0.045 * S, 0.44 * S],
        [-0.115 * S, 0.34 * S],
        [-0.145 * S, 0.19 * S],
        [-0.095 * S, 0.06 * S]
    ];
    const smallLeafGeo = makeBeveledExtrude(leafShapePts, 0.022 * S, 0.006 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S
    });

    for (let i = -1; i <= 1; i++) {
        const crestLeaf = makeMesh(`headboard_crest_leaf_${i + 2}`, smallLeafGeo, i === 0 ? matLeafAccent : matLeafMain);
        crestLeaf.scale.setScalar(i === 0 ? 0.56 : 0.44);
        crestLeaf.position.set(i * 0.10 * S, L.headboardH + (i === 0 ? 0.14 : 0.11) * S, postZBack + 0.015 * S);
        crestLeaf.rotation.set(0.12, 0, -i * 0.46);
        animGroup.add(crestLeaf);
    }

    // 3. Low Curved Footboard (+Z)
    const fbH = L.footboardH - L.frameTopY;
    const fbMesh = markNamedPart(makeMesh(
        'bed_footboard_panel',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bedW - 0.10 * S, fbH, 0.056 * S, 0.045 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' })),
        matWood
    ));
    fbMesh.position.set(0, L.frameTopY + fbH * 0.5 - 0.015 * S, postZFront);
    animGroup.add(fbMesh);

    const fbRail = makeMesh(
        'bed_footboard_cap',
        makeRoundedBox(L.bedW - 0.06 * S, 0.040 * S, 0.072 * S, 0.012 * S, 2, L.smooth),
        matWoodDark
    );
    fbRail.position.set(0, L.footboardH - 0.01 * S, postZFront);
    animGroup.add(fbRail);

    // 4. Plush Mattress, Quilted Duvet, Pillows & Asymmetric Leaf Cushion
    const mattressMesh = markNamedPart(makeMesh(
        'bed_mattress',
        makeRoundedBox(L.mattressW, L.mattressH, L.mattressL, 0.062 * S, 3, 2.25),
        matLinen
    ));
    mattressMesh.position.set(0, L.mattressTopY - L.mattressH * 0.5, 0);
    animGroup.add(mattressMesh);

    const quiltL = L.mattressL * 0.68;
    const quiltMesh = markNamedPart(makeMesh(
        'bed_quilt_duvet',
        makeRoundedBox(L.mattressW + 0.045 * S, L.mattressH * 0.56, quiltL, 0.048 * S, 3, 2.2),
        matQuilt
    ));
    quiltMesh.position.set(0, L.mattressTopY - 0.016 * S, L.mattressL * 0.5 - quiltL * 0.5 + 0.015 * S);
    animGroup.add(quiltMesh);

    const quiltFold = makeMesh(
        'bed_quilt_cuff',
        makeRoundedBox(L.mattressW + 0.052 * S, 0.052 * S, 0.16 * S, 0.022 * S, 2, 2.25),
        matLinen
    );
    quiltFold.position.set(0, L.mattressTopY + 0.024 * S, L.mattressL * 0.5 - quiltL + 0.06 * S);
    animGroup.add(quiltFold);

    const throwBlanket = makeMesh(
        'bed_throw_blanket',
        makeRoundedBox(L.mattressW * 0.42, 0.036 * S, 0.48 * S, 0.016 * S, 2, 2.25),
        matLeafAccent
    );
    throwBlanket.position.set(L.mattressW * 0.24, L.mattressTopY + 0.042 * S, L.mattressL * 0.30);
    throwBlanket.rotation.y = -0.08;
    animGroup.add(throwBlanket);

    const pillowW = Math.min(L.mattressW * 0.42, 0.58 * S);
    const pillowGeo = makeRoundedBox(pillowW, 0.13 * S, 0.36 * S, 0.052 * S, 3, 2.2);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pillow = markNamedPart(makeMesh(`bed_pillow_${tag}`, pillowGeo, matLinen));
        pillow.position.set(sx * (pillowW * 0.54), L.mattressTopY + 0.065 * S, -L.mattressL * 0.34);
        pillow.rotation.set(0.32, sx * 0.06, sx * -0.04);
        animGroup.add(pillow);
    }
    pillowGeo.dispose();

    const leafCushion = makeMesh('bed_accent_leaf_cushion', smallLeafGeo, matLeafMain);
    leafCushion.scale.set(0.82, 0.72, 2.2);
    leafCushion.position.set(-0.14 * S, L.mattressTopY + 0.04 * S, -L.mattressL * 0.16);
    leafCushion.rotation.set(-0.28, 0.22, -0.14);
    animGroup.add(leafCushion);

    // 5. Articulated Under-Bed Storage Drawer (+Z Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_underbed_pivot',
        animGroup,
        [0, L.frameBotY + L.drawerH * 0.5 + 0.018 * S, halfL - 0.02 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_underbed_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bed_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFace = makeMesh(
        'bed_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
        matWoodDark
    );
    drawerFace.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'bed_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0.008 * S, 0.028 * S);

    const foldedLinen = makeMesh(
        'bed_drawer_folded_linen',
        makeRoundedBox(L.drawerW * 0.58, L.drawerH * 0.45, L.drawerD * 0.62, 0.016 * S, 2, 2.2),
        matLinen
    );
    foldedLinen.position.set(0, -0.018 * S, -L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFace, drawerPull, foldedLinen);

    // Helper for fairy lantern pods (shared between canopy mode and headboard sconces)
    const lanternCapGeo = makeLatheProfile([
        [0, 0.055 * S], [0.036 * S, 0.042 * S], [0.048 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const lanternGlassGeo = makeLatheProfile([
        [0, -0.065 * S], [0.034 * S, -0.048 * S], [0.046 * S, -0.012 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const lanternCoreGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);

    // 6. Canopy Leaf Architecture vs Open Platform Bed Finials
    if (hasCanopyArch) {
        const ringY = L.canopyH - 0.14 * S;
        const crownY = L.canopyH + 0.16 * S;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const px = sx * postX;
                const pz = sz > 0 ? postZFront : postZBack;
                const postPts = [
                    [px, L.frameBotY + 0.02 * S, pz],
                    [px + sx * 0.022 * S, L.canopyH * 0.38, pz + sz * 0.016 * S],
                    [px + sx * 0.030 * S, L.canopyH * 0.72, pz + sz * 0.020 * S],
                    [px - sx * 0.02 * S, ringY, pz - sz * 0.02 * S]
                ];
                const post = markNamedPart(makeMesh(
                    `canopy_post_${tag}`,
                    makeTaperedTube(postPts, [L.rPost * 1.15, L.rPost * 0.96, L.rPost * 0.84, L.rPost * 0.74], 16, 10),
                    matWoodDark
                ));
                animGroup.add(post);

                // Overhead diagonal vine ribs curving into central canopy hub
                const ribPts = [
                    [px - sx * 0.02 * S, ringY, pz - sz * 0.02 * S],
                    [px * 0.56, L.canopyH + 0.06 * S, pz * 0.56],
                    [0, crownY, 0]
                ];
                const rib = makeMesh(
                    `canopy_arch_rib_${tag}`,
                    makeTaperedTube(ribPts, [0.026 * S, 0.022 * S, 0.018 * S], 12, 8),
                    matWoodDark
                );
                animGroup.add(rib);

                // Draped sheer canopy corner curtains
                const drapeH = ringY - L.frameTopY - 0.04 * S;
                const drapeGeo = makeSubdividedSheet(0.36 * S, drapeH, 0.010 * S, {
                    segX: 8, segY: 10, topWidthRatio: 0.72, bottomWidthRatio: 1.15,
                    wrapCurvX: 1.4, pleatAmp: 0.018 * S, pleatCount: 4, centered: false
                });
                const drape = makeMesh(`canopy_curtain_${tag}`, drapeGeo, matCurtain);
                drape.receiveShadow = false;
                drape.position.set(px - sx * 0.06 * S, ringY - 0.02 * S, pz - sz * 0.06 * S);
                drape.rotation.y = Math.atan2(-px, -pz);
                animGroup.add(drape);

                // Brass curtain tie-back collar
                const tieRing = makeMesh(`canopy_tie_ring_${tag}`, new THREE.TorusGeometry(0.056 * S, 0.010 * S, 8, 16), matBrass);
                tieRing.position.set(px - sx * 0.015 * S, L.mattressTopY + 0.44 * S, pz - sz * 0.015 * S);
                tieRing.rotation.x = Math.PI * 0.5;
                animGroup.add(tieRing);

                // Hanging botanical fairy lantern at each inner canopy corner
                const lanX = px - sx * 0.14 * S;
                const lanZ = pz - sz * 0.14 * S;
                const lanY = ringY - 0.26 * S;
                makeStrutBetween(`lantern_cord_${tag}`, [lanX, ringY + 0.02 * S, lanZ], [lanX, lanY + 0.04 * S, lanZ], 0.005 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
                const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
                cap.position.set(lanX, lanY, lanZ);
                const glass = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
                glass.position.set(lanX, lanY, lanZ);
                const core = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
                core.position.set(lanX, lanY - 0.022 * S, lanZ);
                animGroup.add(cap, glass, core);
            }
        }

        // Upper perimeter vine rails
        for (const sx of [-1, 1]) {
            makeStrutBetween(`canopy_rail_side_${sx > 0 ? 'l' : 'r'}`, [sx * (postX - 0.02 * S), ringY, postZBack + 0.02 * S], [sx * (postX - 0.02 * S), ringY, postZFront - 0.02 * S], 0.022 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
        }
        for (const sz of [-1, 1]) {
            const rz = sz > 0 ? postZFront - 0.02 * S : postZBack + 0.02 * S;
            makeStrutBetween(`canopy_rail_end_${sz > 0 ? 'f' : 'b'}`, [-postX + 0.02 * S, ringY, rz], [postX - 0.02 * S, ringY, rz], 0.022 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
        }

        // Central botanical crown boss
        const crownHub = makeMesh('canopy_crown_hub', makeRoundedBox(0.18 * S, 0.07 * S, 0.18 * S, 0.026 * S, 2, 2.3), matBrass);
        crownHub.position.set(0, crownY, 0);
        animGroup.add(crownHub);

        // Two shingled tiers of sculpted broad canopy leaves
        const bigLeafPts = [
            [0, 0],
            [0.20 * S, 0.12 * S],
            [0.32 * S, 0.36 * S],
            [0.25 * S, 0.66 * S],
            [0.10 * S, 0.86 * S],
            [0, 0.96 * S],
            [-0.10 * S, 0.86 * S],
            [-0.25 * S, 0.66 * S],
            [-0.32 * S, 0.36 * S],
            [-0.20 * S, 0.12 * S]
        ];
        const bigLeafGeo = makeBeveledExtrude(bigLeafPts, 0.024 * S, 0.008 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.018 * S
        });

        const outerCount = 10;
        for (let i = 0; i < outerCount; i++) {
            const ang = (i / outerCount) * Math.PI * 2;
            const leaf = markNamedPart(makeMesh(`canopy_leaf_outer_${i + 1}`, bigLeafGeo, i % 2 === 0 ? matLeafMain : matLeafAccent));
            const rSpanX = halfW * 0.24;
            const rSpanZ = halfL * 0.24;
            const lx = Math.sin(ang) * rSpanX;
            const lz = Math.cos(ang) * rSpanZ;
            const tierY = crownY - 0.03 * S + (i % 2) * 0.018 * S;
            leaf.position.set(lx, tierY, lz);
            leaf.rotation.order = 'YXZ';
            leaf.rotation.set(1.22 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.06);
            leaf.scale.set(0.95, 1.05 + (Math.abs(Math.cos(ang)) * 0.18), 1.0);
            animGroup.add(leaf);
        }

        const innerCount = 6;
        for (let i = 0; i < innerCount; i++) {
            const ang = (i / innerCount) * Math.PI * 2 + 0.32;
            const leaf = makeMesh(`canopy_leaf_inner_${i + 1}`, bigLeafGeo, i % 2 === 0 ? matLeafAccent : matLeafMain);
            leaf.position.set(Math.sin(ang) * 0.08 * S, crownY + 0.035 * S + (i % 2) * 0.016 * S, Math.cos(ang) * 0.08 * S);
            leaf.rotation.order = 'YXZ';
            leaf.rotation.set(1.06 + (rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.05);
            leaf.scale.set(0.68, 0.76, 1.0);
            animGroup.add(leaf);
        }
        bigLeafGeo.dispose();
    } else {
        // Low-post botanical platform bed finials + bedside headboard sconces
        const finialGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.15, 0], [L.rPost * 1.15, 0.08 * S],
            [L.rPost * 0.72, 0.12 * S], [L.rPost * 1.08, 0.19 * S], [0, 0.26 * S]
        ], 12);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const postBack = markNamedPart(makeMesh(`bed_post_back_${tag}`, makeRoundedBox(L.rPost * 2.1, L.headboardH - L.frameBotY, L.rPost * 2.1, 0.012 * S, 2, 2.4), matWoodDark));
            postBack.position.set(sx * postX, (L.headboardH + L.frameBotY) * 0.5, postZBack);
            const finBack = makeMesh(`bed_finial_back_${tag}`, finialGeo, matBrass);
            finBack.position.set(sx * postX, L.headboardH - 0.01 * S, postZBack);

            const postFront = makeMesh(`bed_post_front_${tag}`, makeRoundedBox(L.rPost * 2.0, L.footboardH - L.frameBotY, L.rPost * 2.0, 0.012 * S, 2, 2.4), matWoodDark);
            postFront.position.set(sx * postX, (L.footboardH + L.frameBotY) * 0.5, postZFront);
            const finFront = makeMesh(`bed_finial_front_${tag}`, finialGeo, matBrass);
            finFront.position.set(sx * postX, L.footboardH - 0.01 * S, postZFront);

            // Headboard bedside lantern sconce so nightMode stays luminous
            const sconceX = sx * (postX + 0.09 * S);
            const sconceY = L.headboardH - 0.18 * S;
            makeStrutBetween(`sconce_arm_${tag}`, [sx * postX, sconceY + 0.06 * S, postZBack], [sconceX, sconceY + 0.06 * S, postZBack + 0.06 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
            const cap = makeMesh(`sconce_cap_${tag}`, lanternCapGeo, matBrass);
            cap.position.set(sconceX, sconceY, postZBack + 0.06 * S);
            const glass = makeMesh(`sconce_glass_${tag}`, lanternGlassGeo, matGlass, false);
            glass.position.set(sconceX, sconceY, postZBack + 0.06 * S);
            const core = makeMesh(`sconce_core_${tag}`, lanternCoreGeo, matGlow, false);
            core.position.set(sconceX, sconceY - 0.022 * S, postZBack + 0.06 * S);
            animGroup.add(postBack, finBack, postFront, finFront, cap, glass, core);
        }
        finialGeo.dispose();
    }

    smallLeafGeo.dispose();
    lanternCapGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();

    // 7. Standard Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.12 * S], [0, 0, 0], {
        accepts: ['character_rider', 'pickup', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.5], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.footboardH, postZFront], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([frameMesh, mattressMesh, hbCore, fbMesh], {
        name: 'col_bed_body', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider(drawerOff, {
        name: 'col_bed_drawer', type: 'box', parentNode: drawerOff, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}