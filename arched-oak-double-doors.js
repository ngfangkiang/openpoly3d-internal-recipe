// Asset: arched_oak_double_doors | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular stone archway with hinged double arched oak doors, wrought-iron strap hardware, and wall lanterns.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Seamless 2m tiling with shared aoYRange & recessed pass-through jambs.

export const meta = {
    id: 'arched_oak_double_doors',
    name: 'Arched Oak Double Doors',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_double_doors', 'tiling_wall', 'architectural_arch'],
    sceneTags: ['door', 'double_doors', 'oak', 'arch', 'medieval', 'modular', 'wall', 'hall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_walnut', 'royal_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_cornice', options: ['corbel_cornice', 'crenellated', 'minimal'] },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oak Hallway Arch',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, topTrimStyle: 'corbel_cornice', hasWallLanterns: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Oak Arch',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.6, topTrimStyle: 'minimal', hasWallLanterns: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Royal Doors',
            values: { colorway: 'royal_mahogany', accentColor: '#D4A24C', wallHeight: 3.4, topTrimStyle: 'corbel_cornice', hasWallLanterns: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Keep Night',
            values: { colorway: 'aged_walnut', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'crenellated', hasWallLanterns: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crenellated Walnut Gate',
            values: { colorway: 'aged_walnut', accentColor: '', wallHeight: 3.2, topTrimStyle: 'crenellated', hasWallLanterns: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['stone_corridor_wall_2m', 'oak_wainscot_hall_pillar', 'wrought_iron_wall_sconce', 'arched_leaded_window_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'aged_walnut', 'royal_mahogany'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['corbel_cornice', 'crenellated', 'minimal'], 'corbel_cornice');
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { stone: '#8B8D8A', trim: '#6A6E72', oak: '#9C6B3F', oakDark: '#6E4726', iron: '#353B44', brass: '#D4A24C', glow: '#FF9E2C' },
        aged_walnut: { stone: '#6E747C', trim: '#4F555E', oak: '#6B4A30', oakDark: '#47301E', iron: '#2C313A', brass: '#B8924A', glow: '#FF9E2C' },
        royal_mahogany: { stone: '#B5A894', trim: '#877B69', oak: '#7B362C', oakDark: '#52221B', iron: '#32353D', brass: '#DFB15B', glow: '#FFBC5C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const brassHex = resolveHex(accentColor, pal.brass);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: topTrimStyle === 'minimal' ? 0.14 : 0.22,
        doorW: 1.24,
        doorInnerW: 1.14,
        springY: 1.56,
        rArch: 0.62,
        rInnerArch: 0.57,
        archApexY: 2.18,
        threshH: 0.042,
        doorThick: 0.072,
        doorZ: 0.045,
        sidePierW: 0.38
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.83,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matOak = makeMat('mat_oak_primary', 'wood_natural', {
        color: pal.oak,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood'
    });
    const matOakDark = makeMat('mat_oak_trim', 'wood_natural', {
        color: pal.oakDark,
        roughness: 0.68,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cast_brass', 'metal_hardware', {
        color: brassHex,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_keystone_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#3B4048',
            primaryColor: brassHex,
            accentColor: '#FFF6E5'
        });
        ctx2d.strokeStyle = brassHex;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const b = rHex(applied.accentColor, p.brass);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_oak_primary) matByName.mat_oak_primary.color.set(p.oak);
        if (matByName.mat_oak_trim) matByName.mat_oak_trim.color.set(p.oakDark);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_cast_brass) matByName.mat_cast_brass.color.set(b);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Structural Stone Piers, Dado Base, Pilasters & Impost Capitals
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.springY, L.wallD + 0.048, 0.012, 1, 2.5));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.095, L.wallD + 0.088, 0.012, 1, 2.4));

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.006, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.rArch + 0.055), L.springY * 0.5, 0);
        animGroup.add(pilaster);

        const impost = makeMesh(`arch_impost_${tag}`, impostGeo, matTrim);
        impost.position.set(sgn * (L.rArch + 0.068), L.springY + 0.01, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    impostGeo.dispose();

    // 2. Arched Spandrel Header (True Hollow Arch Opening)
    const spandrelPts = [];
    const archSegs = 18;
    for (let i = 0; i <= archSegs; i++) {
        const a = Math.PI - (i / archSegs) * Math.PI;
        spandrelPts.push([Math.cos(a) * L.rArch, Math.sin(a) * L.rArch]);
    }
    const spandrelTopY = pierH - L.springY;
    spandrelPts.push([L.rArch, spandrelTopY]);
    spandrelPts.push([-L.rArch, spandrelTopY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.008, 0.004, { axis: 'z', bevelSegments: 1 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.springY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // 3. Voussoir Arch Ring & Carved Keystone with Circular Heraldic Medallion
    const rVoussoirOut = L.rArch + 0.13;
    const rVoussoirIn = L.rArch - 0.006;
    const voussoirPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        voussoirPts.push([Math.cos(a) * rVoussoirOut, Math.sin(a) * rVoussoirOut]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const a = (i / archSegs) * Math.PI;
        voussoirPts.push([Math.cos(a) * rVoussoirIn, Math.sin(a) * rVoussoirIn]);
    }
    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(voussoirPts, L.wallD + 0.056, 0.010, { axis: 'z', bevelSegments: 2 }));
    const voussoirMesh = markNamedPart(makeMesh('arch_voussoir_ring', voussoirGeo, matTrim));
    voussoirMesh.position.set(0, L.springY, 0);
    animGroup.add(voussoirMesh);
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.115, 0.145], [0.115, 0.145], [0.078, -0.115], [-0.078, -0.115]
    ], L.wallD + 0.096, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
    const keystoneMesh = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystoneMesh.position.set(0, L.archApexY + 0.045, 0);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_crest_decal', keystoneMesh, matCrestDecal, [0.135, 0.135], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.012], conformToSurface: 'auto'
    });

    // 4. Recessed Oak Doorway Casing & Stone Threshold Sill (Pass-Through Opening)
    const threshMesh = markNamedPart(makeMesh('door_threshold_sill', makeRoundedBox(L.doorW + 0.04, L.threshH, L.wallD + 0.06, 0.010, 1, 2.4), matTrim));
    threshMesh.position.set(0, L.threshH * 0.5, 0);
    animGroup.add(threshMesh);

    const frameJambW = (L.doorW - L.doorInnerW) * 0.5;
    const frameJambGeo = makeRoundedBox(frameJambW, L.springY - L.threshH, L.wallD - 0.04, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const jamb = makeMesh(`oak_frame_jamb_${tag}`, frameJambGeo, matOakDark);
        jamb.position.set(sgn * (L.rInnerArch + frameJambW * 0.5), L.threshH + (L.springY - L.threshH) * 0.5, 0);
        animGroup.add(jamb);
    }
    frameJambGeo.dispose();

    const archFramePts = [];
    for (let i = 0; i <= archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        archFramePts.push([Math.cos(a) * (L.rArch - 0.002), Math.sin(a) * (L.rArch - 0.002)]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const a = (i / archSegs) * Math.PI;
        archFramePts.push([Math.cos(a) * L.rInnerArch, Math.sin(a) * L.rInnerArch]);
    }
    const archFrameGeo = makeBeveledExtrude(archFramePts, L.wallD - 0.044, 0.006, { axis: 'z', bevelSegments: 1 });
    const archFrameMesh = makeMesh('oak_frame_arch', archFrameGeo, matOakDark);
    archFrameMesh.position.set(0, L.springY, 0);
    animGroup.add(archFrameMesh);
    archFrameGeo.dispose();

    // 5. Anti-Tiling Protruding Ashlar Stones (Front + Back Relief, Strictly Inboard)
    const ashlarSpecs = [
        [-0.82, 0.92, L.wallD * 0.5 + 0.008],
        [0.80, 1.38, L.wallD * 0.5 + 0.008],
        [-0.78, 2.08, L.wallD * 0.5 + 0.008],
        [0.82, 0.86, -(L.wallD * 0.5 + 0.008)],
        [-0.80, 1.44, -(L.wallD * 0.5 + 0.008)],
        [0.78, 2.04, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.020, 0.006, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const st = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        st.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(st);
    }
    ashlarGeo.dispose();

    // 6. Cornice & Top Trim Variations (Strict 2.000m Flat-X Lock)
    const corniceMesh = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    if (topTrimStyle === 'corbel_cornice') {
        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.08, 0.010, 1, 2.4));
        const corbelXs = [-0.82, -0.41, 0, 0.41, 0.82];
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let ci = 0; ci < corbelXs.length; ci++) {
                const c = makeMesh(`cornice_corbel_${zTag}_${ci + 1}`, corbelGeo, matTrim);
                c.position.set(corbelXs[ci], L.wallH - L.corniceH - 0.045, zSgn * (L.wallD * 0.5 + 0.016));
                animGroup.add(c);
            }
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.22, L.wallD + 0.04, 0.012, 1, 2.4));
        const merlonXs = [-0.68, 0, 0.68];
        for (let mi = 0; mi < merlonXs.length; mi++) {
            const m = makeMesh(`cornice_merlon_${mi + 1}`, merlonGeo, matTrim);
            m.position.set(merlonXs[mi], L.wallH + 0.10, 0);
            animGroup.add(m);
        }
        merlonGeo.dispose();
    }

    // 7. Articulated Arched Oak Double Doors (door_l_pivot & door_r_pivot)
    const leafHalfSpan = L.rInnerArch;
    const leafW = leafHalfSpan - 0.005;
    const archCenterLocalY = L.springY - L.threshH;
    const rLeafArch = leafHalfSpan - 0.005;
    const openRad = openAmount * 1.48;

    const rRing = 0.056;
    const rRivet = 0.011;
    const rKnuckle = 0.018;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011, 8, 16);
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.095, 8);
    const rosetteGeo = new THREE.CylinderGeometry(0.052, 0.056, 0.018, 10);
    rosetteGeo.rotateX(Math.PI * 0.5);

    const doorOffNodes = [];
    for (const sgn of [-1, 1]) {
        const isLeft = sgn < 0;
        const tag = isLeft ? 'l' : 'r';
        const dir = isLeft ? 1 : -1;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * leafHalfSpan, L.threshH, L.doorZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, isLeft ? -openRad : openRad, 0] });
        doorOffNodes.push({ tag, node: doorOff });

        // Exact Quarter-Arch Oak Door Leaf Slab
        const leafPts = [];
        const cx = dir * leafHalfSpan;
        const leafSegs = 12;
        if (isLeft) {
            const aStart = Math.acos(clamp((leafW - cx) / rLeafArch, -1, 1));
            leafPts.push([0.004, 0.004]);
            leafPts.push([leafW, 0.004]);
            for (let i = 0; i <= leafSegs; i++) {
                const a = aStart + (i / leafSegs) * (Math.PI - aStart);
                leafPts.push([Math.max(0.004, cx + Math.cos(a) * rLeafArch), archCenterLocalY + Math.sin(a) * rLeafArch]);
            }
        } else {
            const aEnd = Math.acos(clamp((-leafW - cx) / rLeafArch, -1, 1));
            leafPts.push([-leafW, 0.004]);
            leafPts.push([-0.004, 0.004]);
            for (let i = 0; i <= leafSegs; i++) {
                const a = (i / leafSegs) * aEnd;
                leafPts.push([Math.min(-0.004, cx + Math.cos(a) * rLeafArch), archCenterLocalY + Math.sin(a) * rLeafArch]);
            }
        }
        const leafGeo = makeBeveledExtrude(leafPts, L.doorThick, 0.008, { axis: 'z', bevelSegments: 2 });
        const leafMesh = markNamedPart(makeMesh(`oak_door_leaf_${tag}`, leafGeo, matOak));
        doorOff.add(leafMesh);
        leafGeo.dispose();

        // Sculpted Oak Plank Stiles, Cross-Rails & Recessed Panel Trim (Front + Back)
        const midX = dir * (leafW * 0.5);
        for (const zFace of [1, -1]) {
            const fTag = zFace > 0 ? 'f' : 'b';
            const faceZ = zFace * (L.doorThick * 0.5 + 0.008);

            const lowerPanel = makeMesh(`oak_panel_bot_${tag}_${fTag}`, makeRoundedBox(leafW * 0.68, 0.52, 0.018, 0.006, 1, 2.4), matOakDark);
            lowerPanel.position.set(midX, 0.44, faceZ);
            doorOff.add(lowerPanel);

            const upperPanel = makeMesh(`oak_panel_top_${tag}_${fTag}`, makeRoundedBox(leafW * 0.68, 0.56, 0.018, 0.006, 1, 2.4), matOakDark);
            upperPanel.position.set(midX, 1.16, faceZ);
            doorOff.add(upperPanel);

            // Vertical oak plank seam battens
            const plankBatten = makeMesh(`oak_plank_seam_${tag}_${fTag}`, makeRoundedBox(0.022, 1.48, 0.012, 0.004, 1, 2.4), matOakDark);
            plankBatten.position.set(midX, 0.78, faceZ + zFace * 0.004);
            doorOff.add(plankBatten);
        }

        // Center Astragal Cover Strip on Left Leaf
        if (isLeft) {
            const astragal = makeMesh('oak_center_astragal', makeRoundedBox(0.044, archCenterLocalY + rLeafArch - 0.03, L.doorThick + 0.022, 0.008, 1, 2.5), matOakDark);
            astragal.position.set(leafW, (archCenterLocalY + rLeafArch) * 0.5, 0);
            doorOff.add(astragal);
        }

        // Forged Wrought-Iron Strap Hinges, Hinge Knuckles & Chunky Rivets (Front + Back)
        const strapYs = [0.34, 1.38];
        for (let si = 0; si < strapYs.length; si++) {
            const sy = strapYs[si];
            const knuckle = makeMesh(`hinge_knuckle_${tag}_${si + 1}`, knuckleGeo, matIron);
            knuckle.position.set(0, sy, L.doorThick * 0.5 + 0.012);
            doorOff.add(knuckle);

            const strapLen = leafW * 0.80;
            const strapMesh = makeMesh(`iron_strap_${tag}_${si + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.068, L.doorThick + 0.030, 0.007, 1, 2.6)), matIron);
            strapMesh.position.set(dir * (strapLen * 0.5 + 0.01), sy, 0);
            doorOff.add(strapMesh);

            const tipMesh = makeMesh(`iron_strap_tip_${tag}_${si + 1}`, makeFaceted(makeRoundedBox(0.068, 0.092, L.doorThick + 0.034, 0.010, 1, 2.4)), matIron);
            tipMesh.position.set(dir * (strapLen + 0.02), sy, 0);
            doorOff.add(tipMesh);

            for (const frac of [0.22, 0.50, 0.78]) {
                for (const zFace of [1, -1]) {
                    const rv = makeMesh(`iron_rivet_${tag}_${si + 1}_${zFace > 0 ? 'f' : 'b'}_${Math.round(frac * 10)}`, rivetGeo, matBrass);
                    rv.position.set(dir * (strapLen * frac + 0.01), sy, zFace * (L.doorThick * 0.5 + 0.018));
                    doorOff.add(rv);
                }
            }
        }

        // Cast-Brass Ring Pull Knockers & Escutcheon Plates (Front + Back)
        const handleX = dir * (leafW * 0.78);
        const handleY = 0.92;
        for (const zFace of [1, -1]) {
            const fTag = zFace > 0 ? 'f' : 'b';
            const rosette = makeMesh(`brass_rosette_${tag}_${fTag}`, rosetteGeo, matBrass);
            rosette.position.set(handleX, handleY, zFace * (L.doorThick * 0.5 + 0.012));
            doorOff.add(rosette);

            const pullRing = makeMesh(`brass_ring_${tag}_${fTag}`, ringGeo, matBrass);
            pullRing.position.set(handleX, handleY - 0.044, zFace * (L.doorThick * 0.5 + 0.026));
            pullRing.rotation.x = zFace * 0.16;
            doorOff.add(pullRing);
        }

        // Interior Iron Drop-Latch Bar on Right Leaf Back Face
        if (!isLeft) {
            const latchBar = makeMesh('interior_iron_latch', makeRoundedBox(0.24, 0.034, 0.024, 0.006, 1, 2.5), matIron);
            latchBar.position.set(-leafW * 0.88, 0.84, -(L.doorThick * 0.5 + 0.022));
            doorOff.add(latchBar);
        }
    }
    ringGeo.dispose();
    rivetGeo.dispose();
    knuckleGeo.dispose();
    rosetteGeo.dispose();

    // 8. Optional Wrought-Iron Wall Lantern Sconces (Structure Knob)
    if (hasWallLanterns) {
        const plateGeo = makeRoundedBox(0.088, 0.22, 0.024, 0.008, 1, 2.4);
        const armGeo = makeRoundedBox(0.028, 0.032, 0.16, 0.006, 1, 2.4);
        const cageTopGeo = makeFaceted(new THREE.ConeGeometry(0.086, 0.085, 6));
        const cageBotGeo = makeRoundedBox(0.12, 0.028, 0.12, 0.006, 1, 2.4);
        const coreGeo = new THREE.CylinderGeometry(0.048, 0.040, 0.13, 6);
        const postGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.14, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const lx = sgn * 0.80;
            const ly = 1.66;
            const lzBase = L.wallD * 0.5 + 0.008;
            const lzLantern = lzBase + 0.13;

            const plate = markNamedPart(makeMesh(`lantern_plate_${tag}`, plateGeo, matIron));
            plate.position.set(lx, ly, lzBase);
            animGroup.add(plate);

            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(lx, ly + 0.05, lzBase + 0.075);
            animGroup.add(arm);

            const cap = makeMesh(`lantern_cap_${tag}`, cageTopGeo, matIron);
            cap.position.set(lx, ly + 0.175, lzLantern);
            animGroup.add(cap);

            const base = makeMesh(`lantern_base_${tag}`, cageBotGeo, matIron);
            base.position.set(lx, ly - 0.015, lzLantern);
            animGroup.add(base);

            const glowCore = markNamedPart(makeMesh(`lantern_glow_${tag}`, coreGeo, matLanternGlow, false));
            glowCore.position.set(lx, ly + 0.065, lzLantern);
            animGroup.add(glowCore);

            for (let pi = 0; pi < 4; pi++) {
                const ang = (pi * Math.PI * 0.5) + Math.PI * 0.25;
                const post = makeMesh(`lantern_bar_${tag}_${pi + 1}`, postGeo, matIron);
                post.position.set(lx + Math.cos(ang) * 0.052, ly + 0.065, lzLantern + Math.sin(ang) * 0.052);
                animGroup.add(post);
            }
        }
        plateGeo.dispose();
        armGeo.dispose();
        cageTopGeo.dispose();
        cageBotGeo.dispose();
        coreGeo.dispose();
        postGeo.dispose();
    }

    // 9. Standard 2m Modular Sockets & Pass-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.archApexY + 0.18, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrelMesh, corniceMesh], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const d of doorOffNodes) {
        addAutoCollider(d.node, { name: `col_door_${d.tag}`, type: 'box', parentNode: d.node, layer: 'architecture' });
    }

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