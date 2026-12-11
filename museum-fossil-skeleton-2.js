// Asset: museum_fossil_skeleton | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Monumental mounted theropod fossil skeleton on a wainscoted museum plinth with brass stanchions, plaque, and spotlights.

export const meta = {
    id: 'museum_fossil_skeleton',
    name: 'Museum Fossil Skeleton',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['museum_exhibit', 'landmark_display', 'surface_placement'],
    sceneTags: ['museum', 'fossil', 'skeleton', 'dinosaur', 'gallery', 'exhibit', 'plinth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_ivory', options: ['mahogany_ivory', 'marble_ochre', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthWidth: { type: 'number', group: 'proportion', default: 1.60, min: 1.35, max: 1.95, step: 0.10 },
        hasVelvetRopes: { type: 'boolean', group: 'structure', default: true },
        hasSpotlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Natural History Hall', values: { colorway: 'mahogany_ivory', accentColor: '', plinthWidth: 1.60, hasVelvetRopes: true, hasSpotlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Mount', values: { colorway: 'marble_ochre', accentColor: '', plinthWidth: 1.35, hasVelvetRopes: false, hasSpotlights: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Rotunda Exhibit', values: { colorway: 'obsidian_amber', accentColor: '', plinthWidth: 1.95, hasVelvetRopes: true, hasSpotlights: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'After-Hours Gallery', values: { colorway: 'mahogany_ivory', accentColor: '#FF9E2C', plinthWidth: 1.60, hasVelvetRopes: true, hasSpotlights: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Marble Pedestal', values: { colorway: 'marble_ochre', accentColor: '#00E5FF', plinthWidth: 1.75, hasVelvetRopes: false, hasSpotlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_glass_vitrine', 'museum_velvet_bench', 'museum_info_kiosk', 'museum_marble_bust'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_ivory', 'marble_ochre', 'obsidian_amber'], 'mahogany_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthWidth = clamp(options.plinthWidth, 1.35, 1.95, 1.60);
    const hasVelvetRopes = options.hasVelvetRopes !== undefined ? Boolean(options.hasVelvetRopes) : true;
    const hasSpotlights = options.hasSpotlights !== undefined ? Boolean(options.hasSpotlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthWidth, hasVelvetRopes, hasSpotlights, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_ivory: {
            plinth: '#5B3422', skirt: '#3C2A24', bed: '#C9AD82', bone: '#E8DEC8', boneDark: '#9A886D',
            brass: '#D4A24C', steel: '#3A414A', velvet: '#9E2634', rock: '#7A756B', amber: '#D97B29', glow: '#FF9E2C'
        },
        marble_ochre: {
            plinth: '#D9D4CA', skirt: '#7D828A', bed: '#B9986B', bone: '#D6B98C', boneDark: '#856B49',
            brass: '#C89B4B', steel: '#464E59', velvet: '#274C8C', rock: '#6B6F75', amber: '#E0922F', glow: '#FFF0B8'
        },
        obsidian_amber: {
            plinth: '#292E36', skirt: '#1C2026', bed: '#6E665B', bone: '#E2D4B7', boneDark: '#7C6D58',
            brass: '#DFAF56', steel: '#5A6472', velvet: '#7C223B', rock: '#4E525A', amber: '#E68A2E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: plinthWidth * S,
        plinthD: 2.26 * S,
        plinthH: 0.50 * S,
        skirtH: 0.10 * S,
        bedH: 0.06 * S,
        deckY: 0.56 * S,
        hipY: 1.28 * S,
        hipZ: -0.06 * S,
        plaqueW: 0.46 * S,
        plaqueH: 0.24 * S,
        plaqueD: 0.024 * S,
        postH: 0.86 * S,
        rPost: 0.022 * S,
        rRope: 0.015 * S,
        rBone: 0.056 * S,
        rRib: 0.017 * S,
        rTooth: 0.011 * S,
        rLens: 0.032 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', { color: pal.plinth, roughness: 0.70, metalness: 0.03 });
    const matSkirt = makeMat('mat_plinth_skirt', 'stone_mineral', { color: pal.skirt, roughness: 0.86, metalness: 0.02 });
    const matBed = makeMat('mat_diorama_bed', 'stone_mineral', { color: pal.bed, roughness: 0.90, metalness: 0.0 });
    const matBone = makeMat('mat_fossil_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.76, metalness: 0.02, microKind: 'horn_bone', weathering: 'subtle'
    });
    const matBoneCavity = makeMat('mat_fossil_cavity', 'stone_mineral', { color: pal.boneDark, roughness: 0.90, metalness: 0.0 });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_steel_mount', 'metal_hardware', { color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matVelvet = makeMat('mat_velvet_rope', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matRock = makeMat('mat_diorama_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.02 });
    const matAmber = makeMat('mat_amber_gem', 'glass_clear', { color: pal.amber, roughness: 0.12, metalness: 0.12, clearcoat: 0.75 });
    const matGlow = makeMat('mat_spot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241B14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F3D289';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('TYRANNOSAURUS REX', w * 0.5, 92, w - 80);
        ctx.fillStyle = '#E8DEC8';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('LATE CRETACEOUS · 66 MYA', w * 0.5, 140, w - 90);
        ctx.fillStyle = '#C9A86A';
        ctx.font = '500 18px monospace';
        ctx.fillText('SPECIMEN #042 · HALL OF PALEONTOLOGY', w * 0.5, 192, w - 90);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
        if (matByName.mat_plinth_skirt) matByName.mat_plinth_skirt.color.set(p.skirt);
        if (matByName.mat_diorama_bed) matByName.mat_diorama_bed.color.set(p.bed);
        if (matByName.mat_fossil_bone) matByName.mat_fossil_bone.color.set(p.bone);
        if (matByName.mat_fossil_cavity) matByName.mat_fossil_cavity.color.set(p.boneDark);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_steel_mount) matByName.mat_steel_mount.color.set(p.steel);
        if (matByName.mat_velvet_rope) matByName.mat_velvet_rope.color.set(p.velvet);
        if (matByName.mat_diorama_rock) matByName.mat_diorama_rock.color.set(p.rock);
        if (matByName.mat_amber_gem) matByName.mat_amber_gem.color.set(p.amber);
        if (matByName.mat_spot_glow) {
            matByName.mat_spot_glow.color.set(g);
            setDayEmissive(matByName.mat_spot_glow, g, 0.28);
            setNightEmissive(matByName.mat_spot_glow, g, 1.55);
        }
    });

    // ---- 1. Monumental Museum Plinth & Wainscoting ----
    const plinthGroup = markNamedPart(makeGroup('plinth_base_group'));
    animGroup.add(plinthGroup);

    const skirtMesh = markNamedPart(makeMesh(
        'plinth_stone_skirt',
        makeRoundedBox(L.plinthW + 0.08 * S, L.skirtH, L.plinthD + 0.08 * S, 0.018 * S, 2, L.smoothness),
        matSkirt
    ));
    skirtMesh.position.set(0, L.skirtH * 0.5, 0);
    plinthGroup.add(skirtMesh);

    const coreH = L.plinthH - L.skirtH;
    const plinthCore = markNamedPart(makeMesh(
        'plinth_mahogany_core',
        makeRoundedBox(L.plinthW, coreH, L.plinthD, 0.016 * S, 2, L.smoothness),
        matPlinth
    ));
    plinthCore.position.set(0, L.skirtH + coreH * 0.5, 0);
    plinthGroup.add(plinthCore);

    const panelY = L.skirtH + coreH * 0.5;
    const panelH = coreH - 0.08 * S;
    const panelD = 0.028 * S;

    const frontWainscot = markNamedPart(makeMesh(
        'plinth_wainscot_front',
        makeRecessedPanel(L.plinthW - 0.16 * S, panelH, panelD, 0.045 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matPlinth
    ));
    frontWainscot.position.set(0, panelY, L.plinthD * 0.5 + 0.006 * S);
    plinthGroup.add(frontWainscot);

    const backWainscot = markNamedPart(makeMesh(
        'plinth_wainscot_back',
        makeRecessedPanel(L.plinthW - 0.16 * S, panelH, panelD, 0.045 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matPlinth
    ));
    backWainscot.position.set(0, panelY, -L.plinthD * 0.5 - 0.006 * S);
    plinthGroup.add(backWainscot);

    const serviceDoor = makeMesh(
        'plinth_rear_service_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, panelH * 0.62, 0.016 * S, 0.005 * S, 1, 2.5)),
        matSteel
    );
    serviceDoor.position.set(0, panelY, -L.plinthD * 0.5 - 0.016 * S);
    plinthGroup.add(serviceDoor);

    for (let i = -1; i <= 1; i++) {
        const louver = makeMesh(
            `plinth_rear_louver_${i + 2}`,
            makeRoundedBox(0.24 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        louver.position.set(0, panelY + i * 0.036 * S, -L.plinthD * 0.5 - 0.024 * S);
        plinthGroup.add(louver);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(
            `plinth_wainscot_${tag}`,
            makeRecessedPanel(panelD, panelH, L.plinthD - 0.24 * S, 0.045 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matPlinth
        );
        sideWainscot.position.set(sgn * (L.plinthW * 0.5 + 0.006 * S), panelY, 0);
        plinthGroup.add(sideWainscot);
    }

    const brassMolding = makeMesh(
        'plinth_brass_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.04 * S, 0.032 * S, L.plinthD + 0.04 * S, 0.010 * S, 2, 2.5)),
        matBrass
    );
    brassMolding.position.set(0, L.plinthH + 0.008 * S, 0);
    plinthGroup.add(brassMolding);

    const dioramaBed = markNamedPart(makeMesh(
        'plinth_diorama_bed',
        makeRoundedBox(L.plinthW - 0.06 * S, L.bedH, L.plinthD - 0.06 * S, 0.018 * S, 2, 2.3),
        matBed
    ));
    dioramaBed.position.set(0, L.plinthH + L.bedH * 0.5, 0);
    plinthGroup.add(dioramaBed);

    // Front brass museum plaque mounted proud of wainscoting via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = markNamedPart(makeMesh(
        'museum_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.007 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.004 * S, [0, 0.01 * S, 0], plinthGroup);
    mountSurfaceDecal('museum_plaque_face', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plinthGroup
    });

    // Asymmetric diorama rock outcrop & fossilized amber cluster on front-left deck
    const rockMain = makeMesh('diorama_rock_main', makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 11 })), matRock);
    rockMain.position.set(L.plinthW * 0.27, L.deckY + 0.032 * S, 0.52 * S);
    const rockSub = makeMesh('diorama_rock_sub', makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.0, seed: 23 })), matRock);
    rockSub.position.set(L.plinthW * 0.32, L.deckY + 0.024 * S, 0.36 * S);
    const amberStone = markNamedPart(makeMesh('diorama_amber_fossil', makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.95, scaleY: 1.22, scaleZ: 0.88, seed: 37 }), matAmber));
    amberStone.position.set(L.plinthW * 0.26, L.deckY + 0.082 * S, 0.50 * S);
    amberStone.rotation.set(0.12, 0.4, -0.15);
    const rockRear = makeMesh('diorama_rock_rear', makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 5, amp: 0.15, scaleX: 1.4, scaleY: 0.48, scaleZ: 1.2, seed: 47 })), matRock);
    rockRear.position.set(-L.plinthW * 0.28, L.deckY + 0.025 * S, -0.58 * S);
    plinthGroup.add(rockMain, rockSub, amberStone, rockRear);

    // ---- 2. Steel Museum Mounting Armature ----
    const flangeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.032 * S, 0.026 * S], [0.026 * S, 0.052 * S], [0, 0.052 * S]], lodSeg(10, 6));
    const stanchionSpecs = [
        { tag: 'pelvis', z: L.hipZ, topY: L.hipY - 0.01 * S, r: 0.018 * S },
        { tag: 'sternum', z: 0.34 * S, topY: L.deckY + 0.60 * S, r: 0.014 * S },
        { tag: 'tail', z: -0.64 * S, topY: L.deckY + 0.64 * S, r: 0.013 * S }
    ];
    for (const st of stanchionSpecs) {
        const flange = makeMesh(`mount_flange_${st.tag}`, flangeGeo, matSteel);
        flange.position.set(0, L.deckY - 0.008 * S, st.z);
        animGroup.add(flange);
        makeStrutBetween(`mount_pole_${st.tag}`, [0, L.deckY - 0.015 * S, st.z], [0, st.topY, st.z], st.r, matSteel, { parent: animGroup, embed: 0.015 * S });
        const collar = makeMesh(`mount_cradle_${st.tag}`, makeRoundedBox(0.065 * S, 0.028 * S, 0.052 * S, 0.006 * S, 1, 2.4), matBrass);
        collar.position.set(0, st.topY - 0.01 * S, st.z);
        animGroup.add(collar);
    }
    flangeGeo.dispose();

    // ---- 3. Hero Theropod Fossil Skeleton ----
    const skeletonGroup = markNamedPart(makeGroup('fossil_skeleton_group'));
    animGroup.add(skeletonGroup);

    // Vertebral column from tail tip (-Z) through hips & thorax to skull base (+Z)
    const spinePts = [
        [0, L.deckY + 0.58 * S, -0.98 * S],
        [0, L.deckY + 0.64 * S, -0.68 * S],
        [0, L.deckY + 0.70 * S, -0.36 * S],
        [0, L.hipY, L.hipZ],
        [0, L.deckY + 0.80 * S, 0.24 * S],
        [0, L.deckY + 0.88 * S, 0.48 * S],
        [0, L.deckY + 1.04 * S, 0.62 * S],
        [0, L.deckY + 1.14 * S, 0.72 * S]
    ];
    const spineRadii = [0.014 * S, 0.028 * S, 0.044 * S, L.rBone, 0.050 * S, 0.044 * S, 0.036 * S, 0.032 * S];
    const spineMesh = markNamedPart(makeMesh(
        'fossil_spine_column',
        makeTaperedTube(spinePts, spineRadii, lodSeg(24, 14), lodSeg(8, 6), { capEnds: true }),
        matBone
    ));
    skeletonGroup.add(spineMesh);

    // Dorsal neural spines along vertebrae
    const dorsalSpecs = [
        { z: -0.82 * S, y: L.deckY + 0.63 * S, h: 0.045 * S, tilt: -0.25 },
        { z: -0.62 * S, y: L.deckY + 0.67 * S, h: 0.062 * S, tilt: -0.22 },
        { z: -0.42 * S, y: L.deckY + 0.72 * S, h: 0.078 * S, tilt: -0.18 },
        { z: -0.22 * S, y: L.deckY + 0.75 * S, h: 0.095 * S, tilt: -0.12 },
        { z: -0.04 * S, y: L.hipY + 0.06 * S, h: 0.110 * S, tilt: -0.06 },
        { z: 0.12 * S, y: L.deckY + 0.82 * S, h: 0.105 * S, tilt: -0.02 },
        { z: 0.28 * S, y: L.deckY + 0.87 * S, h: 0.098 * S, tilt: 0.06 },
        { z: 0.42 * S, y: L.deckY + 0.92 * S, h: 0.088 * S, tilt: 0.14 },
        { z: 0.56 * S, y: L.deckY + 1.02 * S, h: 0.068 * S, tilt: 0.28 }
    ];
    for (let i = 0; i < dorsalSpecs.length; i++) {
        const d = dorsalSpecs[i];
        const fin = makeMesh(`fossil_neural_spine_${i + 1}`, makeRoundedBox(0.024 * S, d.h, 0.052 * S, 0.008 * S, 1, 2.4), matBone);
        fin.position.set(0, d.y + d.h * 0.35, d.z);
        fin.rotation.x = d.tilt + (rand() - 0.5) * 0.04;
        skeletonGroup.add(fin);
    }

    // Pelvis / Ilium & Ischium
    const pelvisCenter = markNamedPart(makeMesh('fossil_pelvis_sacrum', makeRoundedBox(0.24 * S, 0.14 * S, 0.28 * S, 0.036 * S, 2, 2.3), matBone));
    pelvisCenter.position.set(0, L.hipY - 0.01 * S, L.hipZ);
    skeletonGroup.add(pelvisCenter);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ilium = makeMesh(`fossil_ilium_${tag}`, makeRoundedBox(0.042 * S, 0.15 * S, 0.30 * S, 0.014 * S, 2, 2.4), matBone);
        ilium.position.set(sgn * 0.12 * S, L.hipY + 0.01 * S, L.hipZ);
        ilium.rotation.z = sgn * -0.14;
        skeletonGroup.add(ilium);
        makeStrutBetween(`fossil_pubis_${tag}`, [sgn * 0.08 * S, L.hipY - 0.04 * S, L.hipZ + 0.04 * S], [sgn * 0.05 * S, L.hipY - 0.22 * S, L.hipZ + 0.12 * S], [0.022 * S, 0.016 * S], matBone, { parent: skeletonGroup });
    }

    // Sculpted 6-pair Ribcage + Sternum Keel
    const ribSpecs = [
        { z: 0.07 * S, topY: L.deckY + 0.76 * S, w: 0.15 * S, drop: 0.18 * S },
        { z: 0.14 * S, topY: L.deckY + 0.78 * S, w: 0.19 * S, drop: 0.24 * S },
        { z: 0.21 * S, topY: L.deckY + 0.80 * S, w: 0.22 * S, drop: 0.27 * S },
        { z: 0.28 * S, topY: L.deckY + 0.82 * S, w: 0.22 * S, drop: 0.27 * S },
        { z: 0.35 * S, topY: L.deckY + 0.84 * S, w: 0.19 * S, drop: 0.24 * S },
        { z: 0.42 * S, topY: L.deckY + 0.86 * S, w: 0.15 * S, drop: 0.19 * S }
    ];
    for (let i = 0; i < ribSpecs.length; i++) {
        const rb = ribSpecs[i];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ribPts = [
                [sgn * 0.02 * S, rb.topY, rb.z],
                [sgn * rb.w * 0.82, rb.topY - rb.drop * 0.22, rb.z + 0.01 * S],
                [sgn * rb.w, rb.topY - rb.drop * 0.62, rb.z + 0.025 * S],
                [sgn * rb.w * 0.42, rb.topY - rb.drop, rb.z + 0.04 * S]
            ];
            const rib = makeMesh(
                `fossil_rib_${i + 1}_${tag}`,
                makeTaperedTube(ribPts, [L.rRib * 1.15, L.rRib, L.rRib * 0.85, L.rRib * 0.65], lodSeg(10, 6), lodSeg(6, 5), { capEnds: true }),
                matBone
            );
            skeletonGroup.add(rib);
        }
    }
    const sternum = makeMesh('fossil_sternum_keel', makeRoundedBox(0.08 * S, 0.04 * S, 0.34 * S, 0.014 * S, 2, 2.4), matBone);
    sternum.position.set(0, L.deckY + 0.56 * S, 0.27 * S);
    sternum.rotation.x = -0.18;
    skeletonGroup.add(sternum);

    // Bipedal Theropod Hind Legs (dynamic walking museum pose)
    const legPoses = [
        {
            sgn: 1, tag: 'l',
            hip: [0.13 * S, L.hipY - 0.04 * S, L.hipZ + 0.02 * S],
            knee: [0.17 * S, L.deckY + 0.44 * S, L.hipZ + 0.16 * S],
            ankle: [0.15 * S, L.deckY + 0.22 * S, L.hipZ - 0.02 * S],
            foot: [0.15 * S, L.deckY + 0.026 * S, L.hipZ + 0.08 * S]
        },
        {
            sgn: -1, tag: 'r',
            hip: [-0.13 * S, L.hipY - 0.04 * S, L.hipZ - 0.02 * S],
            knee: [-0.17 * S, L.deckY + 0.44 * S, L.hipZ + 0.04 * S],
            ankle: [-0.15 * S, L.deckY + 0.22 * S, L.hipZ - 0.14 * S],
            foot: [-0.15 * S, L.deckY + 0.026 * S, L.hipZ - 0.04 * S]
        }
    ];
    for (const lp of legPoses) {
        makeStrutBetween(`fossil_femur_${lp.tag}`, lp.hip, lp.knee, [0.050 * S, 0.038 * S], matBone, { parent: skeletonGroup, embed: 0.02 * S });
        makeStrutBetween(`fossil_tibia_${lp.tag}`, lp.knee, lp.ankle, [0.036 * S, 0.028 * S], matBone, { parent: skeletonGroup, embed: 0.02 * S });
        makeStrutBetween(`fossil_metatarsus_${lp.tag}`, lp.ankle, lp.foot, [0.026 * S, 0.024 * S], matBone, { parent: skeletonGroup, embed: 0.015 * S });
        const kneeKnob = makeMesh(`fossil_knee_${lp.tag}`, makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: lp.sgn > 0 ? 5 : 9 }), matBone);
        kneeKnob.position.set(lp.knee[0], lp.knee[1], lp.knee[2]);
        const ankleKnob = makeMesh(`fossil_ankle_${lp.tag}`, makeSmoothBlob(0.034 * S, { wSeg: 7, hSeg: 5, amp: 0.06, seed: lp.sgn > 0 ? 13 : 17 }), matBone);
        ankleKnob.position.set(lp.ankle[0], lp.ankle[1], lp.ankle[2]);
        skeletonGroup.add(kneeKnob, ankleKnob);

        for (let t = -1; t <= 1; t++) {
            const ang = t * 0.42;
            const toeLen = t === 0 ? 0.15 * S : 0.12 * S;
            const tipX = lp.foot[0] + Math.sin(ang) * toeLen;
            const tipZ = lp.foot[2] + Math.cos(ang) * toeLen;
            makeStrutBetween(
                `fossil_toe_${lp.tag}_${t + 2}`,
                [lp.foot[0], lp.foot[1], lp.foot[2]],
                [tipX, L.deckY + 0.012 * S, tipZ],
                [0.020 * S, 0.012 * S],
                matBone,
                { parent: skeletonGroup, embed: 0.012 * S }
            );
        }
    }

    // Iconic Small Forelimbs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulder = [sgn * 0.14 * S, L.deckY + 0.72 * S, 0.44 * S];
        const elbow = [sgn * 0.16 * S, L.deckY + 0.58 * S, 0.47 * S];
        const wrist = [sgn * 0.13 * S, L.deckY + 0.53 * S, 0.57 * S];
        makeStrutBetween(`fossil_humerus_${tag}`, shoulder, elbow, [0.020 * S, 0.015 * S], matBone, { parent: skeletonGroup, embed: 0.015 * S });
        makeStrutBetween(`fossil_forearm_${tag}`, elbow, wrist, [0.015 * S, 0.012 * S], matBone, { parent: skeletonGroup, embed: 0.012 * S });
        makeStrutBetween(`fossil_claw_${tag}_1`, wrist, [wrist[0] - sgn * 0.01 * S, wrist[1] - 0.03 * S, wrist[2] + 0.04 * S], [0.010 * S, 0.004 * S], matBone, { parent: skeletonGroup });
        makeStrutBetween(`fossil_claw_${tag}_2`, wrist, [wrist[0] + sgn * 0.015 * S, wrist[1] - 0.025 * S, wrist[2] + 0.035 * S], [0.009 * S, 0.004 * S], matBone, { parent: skeletonGroup });
    }

    // Hero Fossil Skull with Open Jaw, Orbits & Teeth
    const skullGroup = markNamedPart(makeGroup('fossil_skull_group'));
    skullGroup.position.set(0, L.deckY + 1.14 * S, 0.72 * S);
    skullGroup.rotation.x = 0.14;
    skeletonGroup.add(skullGroup);

    const cranium = markNamedPart(makeMesh('fossil_skull_cranium', makeRoundedBox(0.24 * S, 0.20 * S, 0.24 * S, 0.036 * S, 2, 2.3), matBone));
    cranium.position.set(0, 0.04 * S, 0.06 * S);
    const snout = markNamedPart(makeMesh('fossil_skull_snout', makeRoundedBox(0.18 * S, 0.14 * S, 0.28 * S, 0.030 * S, 2, 2.3, 0.84), matBone));
    snout.position.set(0, 0.02 * S, 0.24 * S);
    skullGroup.add(cranium, snout);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brow = makeMesh(`fossil_skull_brow_${tag}`, makeRoundedBox(0.045 * S, 0.042 * S, 0.14 * S, 0.012 * S, 1, 2.4), matBone);
        brow.position.set(sgn * 0.115 * S, 0.115 * S, 0.10 * S);
        brow.rotation.z = sgn * -0.18;
        const orbit = makeMesh(`fossil_skull_orbit_${tag}`, makeRoundedBox(0.032 * S, 0.072 * S, 0.078 * S, 0.014 * S, 1, 2.4), matBoneCavity);
        orbit.position.set(sgn * 0.112 * S, 0.048 * S, 0.11 * S);
        const fenestra = makeMesh(`fossil_skull_fenestra_${tag}`, makeRoundedBox(0.028 * S, 0.056 * S, 0.092 * S, 0.012 * S, 1, 2.4), matBoneCavity);
        fenestra.position.set(sgn * 0.088 * S, 0.034 * S, 0.24 * S);
        skullGroup.add(brow, orbit, fenestra);
    }

    const jawGroup = makeGroup('fossil_jaw_group');
    jawGroup.position.set(0, -0.04 * S, 0.06 * S);
    jawGroup.rotation.x = 0.36;
    skullGroup.add(jawGroup);

    const lowerJaw = markNamedPart(makeMesh('fossil_lower_mandible', makeRoundedBox(0.16 * S, 0.068 * S, 0.30 * S, 0.018 * S, 2, 2.4, 0.86), matBone));
    lowerJaw.position.set(0, -0.02 * S, 0.14 * S);
    jawGroup.add(lowerJaw);

    const toothGeo = makeLatheProfile([[0, 0], [L.rTooth, 0], [L.rTooth * 0.55, 0.022 * S], [0, 0.044 * S]], lodSeg(6, 5));
    for (let i = 0; i < 5; i++) {
        const tz = 0.14 * S + i * 0.048 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upperTooth = makeMesh(`fossil_tooth_up_${tag}_${i + 1}`, toothGeo, matBone);
            upperTooth.position.set(sgn * (0.072 * S - i * 0.004 * S), -0.044 * S, tz);
            upperTooth.rotation.x = Math.PI;
            skullGroup.add(upperTooth);

            if (i < 4) {
                const lowerTooth = makeMesh(`fossil_tooth_low_${tag}_${i + 1}`, toothGeo, matBone);
                lowerTooth.position.set(sgn * (0.062 * S - i * 0.004 * S), 0.010 * S, 0.11 * S + i * 0.046 * S);
                jawGroup.add(lowerTooth);
            }
        }
    }
    toothGeo.dispose();

    // ---- 4. Optional Brass Stanchions & Velvet Ropes (Structure Knob) ----
    if (hasVelvetRopes) {
        const postGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.100 * S, 0.025 * S], [0.042 * S, 0.055 * S],
            [L.rPost, 0.08 * S], [L.rPost, L.postH - 0.08 * S],
            [0.038 * S, L.postH - 0.05 * S], [0.042 * S, L.postH - 0.025 * S], [0, L.postH]
        ], lodSeg(12, 8));
        const px = L.plinthW * 0.5 + 0.18 * S;
        const pz = L.plinthD * 0.5 + 0.18 * S;
        const corners = [
            { tag: 'fl', x: px, z: pz },
            { tag: 'fr', x: -px, z: pz },
            { tag: 'bl', x: px, z: -pz },
            { tag: 'br', x: -px, z: -pz }
        ];
        for (const c of corners) {
            const post = markNamedPart(makeMesh(`stanchion_post_${c.tag}`, postGeo, matBrass));
            post.position.set(c.x, 0, c.z);
            animGroup.add(post);
        }
        postGeo.dispose();

        const ropeY = L.postH - 0.08 * S;
        const ropePairs = [
            { tag: 'front', a: [px, ropeY, pz], b: [-px, ropeY, pz] },
            { tag: 'back', a: [px, ropeY, -pz], b: [-px, ropeY, -pz] },
            { tag: 'left', a: [px, ropeY, pz], b: [px, ropeY, -pz] },
            { tag: 'right', a: [-px, ropeY, pz], b: [-px, ropeY, -pz] }
        ];
        for (const rp of ropePairs) {
            const midX = (rp.a[0] + rp.b[0]) * 0.5;
            const midZ = (rp.a[2] + rp.b[2]) * 0.5;
            const q1X = rp.a[0] * 0.75 + rp.b[0] * 0.25;
            const q1Z = rp.a[2] * 0.75 + rp.b[2] * 0.25;
            const q3X = rp.a[0] * 0.25 + rp.b[0] * 0.75;
            const q3Z = rp.a[2] * 0.25 + rp.b[2] * 0.75;
            const sag = 0.16 * S;
            const ropePts = [
                rp.a,
                [q1X, ropeY - sag * 0.72, q1Z],
                [midX, ropeY - sag, midZ],
                [q3X, ropeY - sag * 0.72, q3Z],
                rp.b
            ];
            const rope = makeMesh(`velvet_rope_${rp.tag}`, makeTaperedTube(ropePts, L.rRope, lodSeg(12, 8), lodSeg(8, 6), { capEnds: true }), matVelvet);
            animGroup.add(rope);
        }
    }

    // ---- 5. Optional Museum Track Spotlights (Structure Knob + Night Accent) ----
    if (hasSpotlights) {
        const canGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.044 * S, 0.085 * S], [0.048 * S, 0.115 * S], [0, 0.115 * S]
        ], lodSeg(10, 6));
        const lensGeo = makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens * 0.92, 0.012 * S], [0, 0.014 * S]], lodSeg(10, 6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.plinthW * 0.5 - 0.14 * S);
            const sz = L.plinthD * 0.5 - 0.14 * S;
            const base = makeMesh(`spotlight_base_${tag}`, makeRoundedBox(0.09 * S, 0.024 * S, 0.09 * S, 0.008 * S, 1, 2.4), matSteel);
            base.position.set(sx, L.deckY + 0.008 * S, sz);
            const headGrp = makeGroup(`spotlight_head_${tag}`);
            headGrp.position.set(sx, L.deckY + 0.045 * S, sz);
            headGrp.rotation.set(-0.62, sgn * -0.45, 0);
            const can = markNamedPart(makeMesh(`spotlight_can_${tag}`, canGeo, matSteel));
            const lens = makeMesh(`spotlight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(0, 0.112 * S, 0);
            headGrp.add(can, lens);
            animGroup.add(base, headGrp);
        }
        canGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.24 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthGroup, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(skeletonGroup, { name: 'col_fossil_skeleton', type: 'box', parentNode: animGroup, layer: 'prop' });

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