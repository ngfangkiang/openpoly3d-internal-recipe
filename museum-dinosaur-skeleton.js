// Asset: museum_dinosaur_skeleton | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Sculpted Tyrannosaurus rex fossil skeleton on a wainscoted museum plinth with steel armature, brass plaque, stanchions, and night uplights.

export const meta = {
    id: 'museum_dinosaur_skeleton',
    name: 'Museum Dinosaur Skeleton Exhibit',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['museum_exhibit', 'display_plinth', 'night_spotlight'],
    sceneTags: ['museum', 'gallery', 'dinosaur', 'skeleton', 'fossil', 'trex', 'exhibit', 'plinth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_ivory', options: ['mahogany_ivory', 'marble_ochre', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthLength: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        hasRopeStanchions: { type: 'boolean', group: 'structure', default: true },
        hasSpotlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Natural History Centerpiece', values: { colorway: 'mahogany_ivory', accentColor: '', plinthLength: 2.6, hasRopeStanchions: true, hasSpotlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gallery Display', values: { colorway: 'marble_ochre', accentColor: '', plinthLength: 2.2, hasRopeStanchions: false, hasSpotlights: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Hall Tyrannosaur', values: { colorway: 'mahogany_ivory', accentColor: '', plinthLength: 3.0, hasRopeStanchions: true, hasSpotlights: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'After-Hours Illuminated', values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', plinthLength: 2.8, hasRopeStanchions: true, hasSpotlights: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Marble Showcase', values: { colorway: 'marble_ochre', accentColor: '#00E5FF', plinthLength: 2.4, hasRopeStanchions: false, hasSpotlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_glass_vitrine', 'museum_velvet_bench', 'museum_ancient_statue_plinth', 'museum_curator_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeCreatureHeadLoft, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_ivory', 'marble_ochre', 'obsidian_amber'], 'mahogany_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthLength = clamp(options.plinthLength, 2.2, 3.0, 2.6);
    const hasRopeStanchions = options.hasRopeStanchions !== undefined ? Boolean(options.hasRopeStanchions) : true;
    const hasSpotlights = options.hasSpotlights !== undefined ? Boolean(options.hasSpotlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthLength, hasRopeStanchions, hasSpotlights, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_ivory: {
            plinth: '#5B3422', step: '#3B2820', bed: '#B9A88E', bone: '#EAE0C8',
            boneDark: '#C8B594', brass: '#D4A24C', steel: '#363D47', velvet: '#8E2430', glow: '#FF9E2C'
        },
        marble_ochre: {
            plinth: '#DDD8CE', step: '#6B727E', bed: '#A69882', bone: '#DFC79A',
            boneDark: '#B59B6E', brass: '#C89B46', steel: '#404854', velvet: '#264F8A', glow: '#FFE299'
        },
        obsidian_amber: {
            plinth: '#262B34', step: '#191D24', bed: '#474E5A', bone: '#E2CEAA',
            boneDark: '#B59E7A', brass: '#CFA052', steel: '#2C323B', velvet: '#7C2B3B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const zFit = Math.min(1.06, plinthLength / 2.6);
    const L = strictLayout({
        S, zFit,
        plinthW: 1.48 * S,
        plinthD: plinthLength * S,
        stepW: 1.82 * S,
        stepD: (plinthLength + 0.34) * S,
        stepH: 0.10 * S,
        bodyH: 0.62 * S,
        corniceH: 0.07 * S,
        bedH: 0.06 * S,
        bedTopY: 0.82 * S,
        stanchionH: 0.72 * S,
        hipY: 0.82 * S + 1.06 * S,
        hipZ: -0.08 * S * zFit,
        chestY: 0.82 * S + 1.24 * S,
        chestZ: 0.36 * S * zFit,
        skullY: 0.82 * S + 1.62 * S,
        skullZ: 0.76 * S * zFit
    });

    const matPlinth = makeMat('mat_mus_plinth', 'wood_natural', { color: pal.plinth, roughness: 0.72, metalness: 0.03 });
    const matStep = makeMat('mat_mus_step', 'stone_mineral', { color: pal.step, roughness: 0.86, metalness: 0.02 });
    const matBed = makeMat('mat_mus_bed', 'stone_mineral', { color: pal.bed, roughness: 0.90, metalness: 0.01 });
    const matBone = makeMat('mat_mus_bone', 'organic_skin', { color: pal.bone, roughness: 0.60, metalness: 0.02, microKind: 'horn_bone' });
    const matBoneDark = makeMat('mat_mus_bone_dark', 'secondary_trim', { color: pal.boneDark, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_mus_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_mus_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matVelvet = makeMat('mat_mus_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_mus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_mus_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E1A16';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#F3DFB0';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TYRANNOSAURUS REX', w * 0.5, 102, w - 84);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(96, 122, w - 192, 4);
        ctx2d.fillStyle = '#D6C7A9';
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('LATE CRETACEOUS  •  68 MYA', w * 0.5, 168, w - 96);
        ctx2d.fillStyle = '#A89A82';
        ctx2d.font = '20px sans-serif';
        ctx2d.fillText('SPECIMEN NO. NHM-042  •  HALL OF SAURIA', w * 0.5, 206, w - 96);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mus_plinth) matByName.mat_mus_plinth.color.set(p.plinth);
        if (matByName.mat_mus_step) matByName.mat_mus_step.color.set(p.step);
        if (matByName.mat_mus_bed) matByName.mat_mus_bed.color.set(p.bed);
        if (matByName.mat_mus_bone) matByName.mat_mus_bone.color.set(p.bone);
        if (matByName.mat_mus_bone_dark) matByName.mat_mus_bone_dark.color.set(p.boneDark);
        if (matByName.mat_mus_brass) matByName.mat_mus_brass.color.set(p.brass);
        if (matByName.mat_mus_velvet) matByName.mat_mus_velvet.color.set(p.velvet);
        if (matByName.mat_mus_glow) {
            matByName.mat_mus_glow.color.set(g);
            setDayEmissive(matByName.mat_mus_glow, g, 0.25);
            setNightEmissive(matByName.mat_mus_glow, g, 1.65);
        }
        if (matByName.mat_mus_plaque_decal) {
            setDayEmissive(matByName.mat_mus_plaque_decal, g, 0.08);
            setNightEmissive(matByName.mat_mus_plaque_decal, g, 0.55);
        }
    });

    // ---- 1. Tiered Museum Plinth & Wainscoting ----
    const baseStep = markNamedPart(makeMesh('plinth_base_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.022 * S, 2, roleProfile.smoothness), matStep));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthBody = markNamedPart(makeMesh('plinth_main_body', makeRoundedBox(L.plinthW, L.bodyH, L.plinthD, 0.024 * S, 2, 2.5), matPlinth));
    plinthBody.position.set(0, L.stepH + L.bodyH * 0.5 - 0.012 * S, 0);
    animGroup.add(plinthBody);

    const panelH = L.bodyH - 0.14 * S;
    const panelY = L.stepH + L.bodyH * 0.5 - 0.012 * S;
    const frontPanel = markNamedPart(makeMesh('plinth_wainscot_front', makeRecessedPanel(L.plinthW - 0.22 * S, panelH, 0.042 * S, 0.055 * S, 0.022 * S, 0.008 * S), matPlinth));
    frontPanel.position.set(0, panelY, L.plinthD * 0.5 + 0.008 * S);
    const backPanel = markNamedPart(makeMesh('plinth_wainscot_back', makeRecessedPanel(L.plinthW - 0.22 * S, panelH, 0.042 * S, 0.055 * S, 0.022 * S, 0.008 * S), matPlinth));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, panelY, -L.plinthD * 0.5 - 0.008 * S);
    animGroup.add(frontPanel, backPanel);

    const sideBayCount = 2;
    const sideBayLen = (L.plinthD - 0.34 * S) / sideBayCount - 0.06 * S;
    const sidePanelGeoL = makeRecessedPanel(0.042 * S, panelH, sideBayLen, 0.052 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
    const sidePanelGeoR = makeRecessedPanel(0.042 * S, panelH, sideBayLen, 0.052 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' });
    for (let bi = 0; bi < sideBayCount; bi++) {
        const bz = ((bi + 0.5) / sideBayCount - 0.5) * (L.plinthD - 0.26 * S);
        const spL = makeMesh(`plinth_wainscot_l_${bi + 1}`, sidePanelGeoL, matPlinth);
        spL.position.set(L.plinthW * 0.5 + 0.008 * S, panelY, bz);
        const spR = makeMesh(`plinth_wainscot_r_${bi + 1}`, sidePanelGeoR, matPlinth);
        spR.position.set(-L.plinthW * 0.5 - 0.008 * S, panelY, bz);
        animGroup.add(spL, spR);
    }
    sidePanelGeoL.dispose(); sidePanelGeoR.dispose();

    const rearPlate = makeMesh('plinth_rear_service_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
    rearPlate.position.set(0, panelY, -L.plinthD * 0.5 - 0.026 * S);
    animGroup.add(rearPlate);

    const cornice = markNamedPart(makeMesh('plinth_cornice_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.09 * S, L.corniceH, L.plinthD + 0.09 * S, 0.018 * S, 2, 2.45)), matBrass));
    cornice.position.set(0, L.stepH + L.bodyH + L.corniceH * 0.5 - 0.022 * S, 0);
    animGroup.add(cornice);

    const fossilBed = markNamedPart(makeMesh('plinth_fossil_bed', makeRoundedBox(L.plinthW - 0.06 * S, L.bedH, L.plinthD - 0.06 * S, 0.016 * S, 2, 2.4), matBed));
    fossilBed.position.set(0, L.bedTopY - L.bedH * 0.5, 0);
    animGroup.add(fossilBed);

    // Front brass museum plaque mounted cleanly proud of wainscoting
    const plaqueFrame = markNamedPart(makeMesh('exhibit_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.30 * S, 0.032 * S, 0.009 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.004 * S, [0, 0.01 * S, 0], animGroup);
    mountSurfaceDecal('exhibit_plaque_decal', plaqueFrame, matPlaqueDecal, [0.58 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 2. Steel Museum Armature & Mounting Flanges ----
    const flangeGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.085 * S, 0.018 * S], [0.042 * S, 0.028 * S], [0.034 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const armatureBases = [
        { tag: 'pelvis', bx: 0, bz: L.hipZ, tx: 0, ty: L.hipY - 0.04 * S, tz: L.hipZ, rad: 0.024 * S },
        { tag: 'chest', bx: 0, bz: L.chestZ - 0.04 * S, tx: 0, ty: L.chestY - 0.20 * S, tz: L.chestZ - 0.02 * S, rad: 0.020 * S },
        { tag: 'tail', bx: 0.04 * S, bz: -0.78 * S * zFit, tx: 0.05 * S, ty: L.bedTopY + 1.00 * S, tz: -0.78 * S * zFit, rad: 0.017 * S }
    ];
    for (const ab of armatureBases) {
        const fl = makeMesh(`armature_flange_${ab.tag}`, flangeGeo, matBrass);
        fl.position.set(ab.bx, L.bedTopY - 0.008 * S, ab.bz);
        animGroup.add(fl);
        makeStrutBetween(`armature_rod_${ab.tag}`, [ab.bx, L.bedTopY + 0.01 * S, ab.bz], [ab.tx, ab.ty, ab.tz], ab.rad, matSteel, { parent: animGroup, embed: 0.022 * S });
    }
    flangeGeo.dispose();

    // ---- 3. Tyrannosaurus Rex Skeleton (Hero Centerpiece) ----
    const skelGroup = makeGroup('dinosaur_skeleton_group');
    animGroup.add(skelGroup);

    const spinePts = [
        [0.10 * S, L.bedTopY + 0.90 * S, -1.12 * S * zFit],
        [0.06 * S, L.bedTopY + 0.98 * S, -0.82 * S * zFit],
        [0.02 * S, L.bedTopY + 1.03 * S, -0.46 * S * zFit],
        [0.00 * S, L.hipY, L.hipZ],
        [0.00 * S, L.bedTopY + 1.15 * S, 0.14 * S * zFit],
        [0.00 * S, L.chestY, L.chestZ],
        [0.02 * S, L.bedTopY + 1.38 * S, 0.56 * S * zFit],
        [0.04 * S, L.skullY, L.skullZ]
    ];
    const spineRadii = [0.018 * S, 0.030 * S, 0.044 * S, 0.060 * S, 0.056 * S, 0.054 * S, 0.046 * S, 0.040 * S];
    const spineMesh = markNamedPart(makeMesh('dino_vertebral_column', makeTaperedTube(spinePts, spineRadii, 28, 8), matBone));
    skelGroup.add(spineMesh);

    const spineCurve = new THREE.CatmullRomCurve3(spinePts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const vertebraCount = 15;
    for (let vi = 0; vi < vertebraCount; vi++) {
        const u = 0.06 + (vi / (vertebraCount - 1)) * 0.88;
        const pt = spineCurve.getPoint(u);
        const tan = spineCurve.getTangent(u);
        const szScale = Math.sin(u * Math.PI) * 0.65 + 0.35;
        const vGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S * szScale, 0.115 * S * szScale, 0.052 * S * szScale, 0.008 * S, 1, 2.3));
        const vert = makeMesh(`dino_vertebra_spine_${vi + 1}`, vGeo, vi % 2 === 0 ? matBone : matBoneDark);
        vert.position.set(pt.x, pt.y + 0.052 * S * szScale, pt.z);
        vert.rotation.set(-Math.atan2(tan.y, Math.max(0.01, tan.z)) * 0.5, Math.atan2(tan.x, Math.max(0.01, tan.z)), (rand() - 0.5) * 0.05);
        skelGroup.add(vert);
        vGeo.dispose();
    }

    // Ribcage (7 sculpted curved rib pairs + ventral sternum bar)
    const ribPairCount = 7;
    for (let ri = 0; ri < ribPairCount; ri++) {
        const tRib = ri / (ribPairCount - 1);
        const uSpine = 0.48 + tRib * 0.28;
        const sp = spineCurve.getPoint(uSpine);
        const ribSpanX = (0.14 + Math.sin(tRib * Math.PI) * 0.11) * S;
        const ribDropY = (0.24 + Math.sin(tRib * Math.PI) * 0.14) * S;
        const rRib = (0.018 + Math.sin(tRib * Math.PI) * 0.007) * S;
        for (const sgn of [-1, 1]) {
            const rPts = [
                [sp.x + sgn * 0.02 * S, sp.y + 0.01 * S, sp.z],
                [sp.x + sgn * ribSpanX * 0.92, sp.y - ribDropY * 0.28, sp.z - 0.03 * S],
                [sp.x + sgn * ribSpanX, sp.y - ribDropY * 0.72, sp.z + 0.01 * S],
                [sp.x + sgn * ribSpanX * 0.42, sp.y - ribDropY, sp.z + 0.06 * S]
            ];
            const ribMesh = makeMesh(`dino_rib_${ri + 1}_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(rPts, [rRib, rRib * 0.92, rRib * 0.80, rRib * 0.55], 10, 6), matBone);
            skelGroup.add(ribMesh);
        }
    }
    const sternum = makeMesh('dino_sternum_gastralia', makeTaperedTube([
        [0, L.chestY - 0.34 * S, L.chestZ - 0.22 * S * zFit],
        [0, L.chestY - 0.37 * S, L.chestZ],
        [0, L.chestY - 0.28 * S, L.chestZ + 0.20 * S * zFit]
    ], [0.020 * S, 0.028 * S, 0.022 * S], 10, 6), matBoneDark);
    skelGroup.add(sternum);

    // Pelvis (Ilium blades + Pubis + Ischium)
    const iliumPts = [[-0.22 * S, -0.04 * S], [-0.14 * S, 0.10 * S], [0.16 * S, 0.11 * S], [0.24 * S, -0.02 * S], [0.12 * S, -0.10 * S], [-0.12 * S, -0.10 * S]];
    const iliumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(iliumPts, 0.042 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ilium = markNamedPart(makeMesh(`dino_pelvis_ilium_${tag}`, iliumGeo, matBone));
        ilium.position.set(sgn * 0.13 * S, L.hipY - 0.01 * S, L.hipZ);
        skelGroup.add(ilium);
        makeStrutBetween(`dino_pelvis_pubis_${tag}`, [sgn * 0.12 * S, L.hipY - 0.06 * S, L.hipZ + 0.04 * S], [sgn * 0.06 * S, L.hipY - 0.34 * S, L.hipZ + 0.15 * S], [0.026 * S, 0.032 * S], matBoneDark, { parent: skelGroup, embed: 0.018 * S });
        makeStrutBetween(`dino_pelvis_ischium_${tag}`, [sgn * 0.11 * S, L.hipY - 0.06 * S, L.hipZ - 0.05 * S], [sgn * 0.05 * S, L.hipY - 0.28 * S, L.hipZ - 0.22 * S], [0.022 * S, 0.018 * S], matBoneDark, { parent: skelGroup, embed: 0.018 * S });
    }
    iliumGeo.dispose();

    // Scapulae & Iconic Tiny Forelimbs
    const scapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.26 * S, 0.088 * S, 0.010 * S, 1, 2.4, 0.72));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * 0.20 * S;
        const sy = L.chestY - 0.10 * S;
        const sz = L.chestZ + 0.14 * S * zFit;
        const scap = makeMesh(`dino_scapula_${tag}`, scapGeo, matBone);
        scap.position.set(sx, sy, sz);
        scap.rotation.set(0.35, 0, -sgn * 0.24);
        skelGroup.add(scap);

        const shoulderPt = [sx + sgn * 0.02 * S, sy - 0.10 * S, sz + 0.04 * S];
        const elbowPt = [sx + sgn * 0.03 * S, sy - 0.24 * S, sz + 0.02 * S];
        const wristPt = [sx + sgn * 0.01 * S, sy - 0.30 * S, sz + 0.14 * S];
        makeStrutBetween(`dino_humerus_${tag}`, shoulderPt, elbowPt, [0.022 * S, 0.018 * S], matBone, { parent: skelGroup, embed: 0.014 * S });
        makeStrutBetween(`dino_forearm_${tag}`, elbowPt, wristPt, [0.017 * S, 0.014 * S], matBone, { parent: skelGroup, embed: 0.014 * S });
        for (const fi of [-1, 1]) {
            makeStrutBetween(`dino_hand_claw_${tag}_${fi > 0 ? '1' : '2'}`, wristPt, [wristPt[0] + fi * 0.016 * S, wristPt[1] - 0.055 * S, wristPt[2] + 0.045 * S], [0.010 * S, 0.004 * S], matBoneDark, { parent: skelGroup, embed: 0.008 * S });
        }
    }
    scapGeo.dispose();

    // Powerful Hind Legs & Grounded Three-Toed Feet (Asymmetric Dynamic Stride)
    const footPadGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.05, scaleY: 0.26, scaleZ: 1.35, seed: 17 });
    const legSpecs = [
        {
            tag: 'l', sgn: 1,
            hip: [0.16 * S, L.hipY - 0.04 * S, L.hipZ],
            knee: [0.21 * S, L.bedTopY + 0.62 * S, 0.12 * S * zFit],
            ankle: [0.20 * S, L.bedTopY + 0.30 * S, -0.04 * S * zFit],
            foot: [0.20 * S, L.bedTopY + 0.045 * S, 0.12 * S * zFit]
        },
        {
            tag: 'r', sgn: -1,
            hip: [-0.16 * S, L.hipY - 0.04 * S, L.hipZ],
            knee: [-0.21 * S, L.bedTopY + 0.62 * S, -0.10 * S * zFit],
            ankle: [-0.20 * S, L.bedTopY + 0.30 * S, -0.26 * S * zFit],
            foot: [-0.20 * S, L.bedTopY + 0.045 * S, -0.10 * S * zFit]
        }
    ];
    for (const lg of legSpecs) {
        const femur = markNamedPart(makeMesh(`dino_femur_${lg.tag}`, makeTaperedTube([lg.hip, lg.knee], [0.058 * S, 0.046 * S], 10, 8), matBone));
        const tibia = markNamedPart(makeMesh(`dino_tibia_${lg.tag}`, makeTaperedTube([lg.knee, lg.ankle], [0.042 * S, 0.032 * S], 10, 8), matBone));
        const metaTars = makeMesh(`dino_metatarsal_${lg.tag}`, makeTaperedTube([lg.ankle, lg.foot], [0.032 * S, 0.036 * S], 8, 8), matBoneDark);
        const kneeJoint = makeMesh(`dino_knee_condyle_${lg.tag}`, makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: lg.sgn > 0 ? 3 : 9 }), matBoneDark);
        kneeJoint.position.set(lg.knee[0], lg.knee[1], lg.knee[2]);
        const footMound = makeMesh(`dino_foot_mound_${lg.tag}`, footPadGeo, matBed);
        footMound.position.set(lg.foot[0], L.bedTopY + 0.012 * S, lg.foot[2] + 0.04 * S);
        skelGroup.add(femur, tibia, metaTars, kneeJoint, footMound);

        const toeOffsets = [
            { name: 'inner', dx: -lg.sgn * 0.075 * S, dz: 0.13 * S },
            { name: 'center', dx: 0, dz: 0.17 * S },
            { name: 'outer', dx: lg.sgn * 0.075 * S, dz: 0.13 * S }
        ];
        for (const toe of toeOffsets) {
            const tPts = [
                [lg.foot[0], lg.foot[1] + 0.01 * S, lg.foot[2]],
                [lg.foot[0] + toe.dx * 0.65, L.bedTopY + 0.038 * S, lg.foot[2] + toe.dz * 0.65],
                [lg.foot[0] + toe.dx, L.bedTopY + 0.012 * S, lg.foot[2] + toe.dz]
            ];
            skelGroup.add(makeMesh(`dino_toe_${lg.tag}_${toe.name}`, makeTaperedTube(tPts, [0.024 * S, 0.020 * S, 0.008 * S], 8, 6), matBone));
        }
    }
    footPadGeo.dispose();

    // Hero Roaring Theropod Skull & Lower Mandible (Subtle 7 deg heroic turn)
    const skullGroup = makeGroup('dino_skull_assembly');
    skullGroup.position.set(0.04 * S, L.skullY, L.skullZ);
    skullGroup.rotation.set(0.08, 0.12, 0.04);
    skelGroup.add(skullGroup);

    const skullLen = 0.56 * S;
    const upperSkullGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({
        headProfile: 'theropod',
        headLen: skullLen,
        craniumW: 0.24 * S,
        craniumH: 0.24 * S,
        snoutW: 0.15 * S,
        snoutH: 0.15 * S,
        snoutDrop: 0.02 * S,
        browRidge: 0.025 * S,
        orbitIndent: 0.022 * S,
        cheekboneFlare: 0.02 * S,
        tubularSeg: 14,
        radialSeg: 10
    }));
    const upperSkull = markNamedPart(makeMesh('dino_skull_cranium', upperSkullGeo, matBone));
    skullGroup.add(upperSkull);
    upperSkullGeo.dispose();

    // Dark recessed fenestrae & eye orbits for unmistakable fossil skull readability
    const orbitGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.45, scaleY: 1.05, scaleZ: 1.15, seed: 5 });
    const fenestraGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.40, scaleY: 0.88, scaleZ: 1.35, seed: 11 });
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.12 * S, 0.009 * S, 1, 2.3));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const orbit = makeMesh(`dino_skull_orbit_${tag}`, orbitGeo, matSteel);
        orbit.position.set(sgn * 0.105 * S, 0.032 * S, 0.09 * S);
        const fen = makeMesh(`dino_skull_fenestra_${tag}`, fenestraGeo, matSteel);
        fen.position.set(sgn * 0.082 * S, 0.010 * S, 0.24 * S);
        const brow = makeMesh(`dino_skull_brow_${tag}`, browGeo, matBoneDark);
        brow.position.set(sgn * 0.092 * S, 0.092 * S, 0.11 * S);
        brow.rotation.set(0.10, sgn * 0.18, -sgn * 0.15);
        skullGroup.add(orbit, fen, brow);
    }
    orbitGeo.dispose(); fenestraGeo.dispose(); browGeo.dispose();

    // Articulated-pose roaring lower mandible
    const jawPts = [
        [0.095 * S, -0.06 * S, 0.04 * S],
        [0.080 * S, -0.14 * S, 0.22 * S],
        [0.045 * S, -0.21 * S, 0.39 * S],
        [0, -0.22 * S, 0.43 * S],
        [-0.045 * S, -0.21 * S, 0.39 * S],
        [-0.080 * S, -0.14 * S, 0.22 * S],
        [-0.095 * S, -0.06 * S, 0.04 * S]
    ];
    const lowerJaw = markNamedPart(makeMesh('dino_skull_mandible', makeTaperedTube(jawPts, [0.034 * S, 0.030 * S, 0.026 * S, 0.028 * S, 0.026 * S, 0.030 * S, 0.034 * S], 18, 7), matBone));
    skullGroup.add(lowerJaw);

    // Sculpted upper & lower fossil fangs
    const toothGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.028 * S], [0, 0.052 * S]], 6);
    for (let ti = 0; ti < 5; ti++) {
        const tz = 0.16 * S + ti * 0.058 * S;
        const tx = (0.072 - ti * 0.009) * S;
        for (const sgn of [-1, 1]) {
            const upTooth = makeMesh(`dino_tooth_up_${ti + 1}_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matBone);
            upTooth.position.set(sgn * tx, -0.052 * S, tz);
            upTooth.rotation.x = Math.PI;
            skullGroup.add(upTooth);
            if (ti < 4) {
                const loTooth = makeMesh(`dino_tooth_lo_${ti + 1}_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matBone);
                loTooth.position.set(sgn * (tx * 0.90), -0.135 * S - ti * 0.022 * S, tz + 0.015 * S);
                loTooth.rotation.x = 0.35;
                skullGroup.add(loTooth);
            }
        }
    }
    toothGeo.dispose();

    // ---- 4. Optional Museum Stanchions & Velvet Ropes (Structure Knob 1) ----
    if (hasRopeStanchions) {
        const postGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.072 * S, 0.024 * S], [0.026 * S, 0.052 * S],
            [0.018 * S, L.stanchionH - 0.08 * S], [0.030 * S, L.stanchionH - 0.05 * S],
            [0.018 * S, L.stanchionH - 0.03 * S], [0.036 * S, L.stanchionH], [0, L.stanchionH + 0.02 * S]
        ], 12);
        const stX = L.plinthW * 0.5 + 0.095 * S;
        const stZ = L.plinthD * 0.5 + 0.095 * S;
        const corners = [
            { tag: 'fl', x: stX, z: stZ },
            { tag: 'fr', x: -stX, z: stZ },
            { tag: 'br', x: -stX, z: -stZ },
            { tag: 'bl', x: stX, z: -stZ }
        ];
        for (const c of corners) {
            const post = markNamedPart(makeMesh(`stanchion_post_${c.tag}`, postGeo, matBrass));
            post.position.set(c.x, L.stepH - 0.012 * S, c.z);
            animGroup.add(post);
        }
        postGeo.dispose();

        const ropeY = L.stepH + L.stanchionH - 0.06 * S;
        const ropePairs = [[0, 1, 'front'], [1, 2, 'right'], [2, 3, 'back'], [3, 0, 'left']];
        for (const [iA, iB, rTag] of ropePairs) {
            const a = corners[iA];
            const b = corners[iB];
            const mx = (a.x + b.x) * 0.5;
            const mz = (a.z + b.z) * 0.5;
            const rPts = [
                [a.x, ropeY, a.z],
                [a.x + (b.x - a.x) * 0.25, ropeY - 0.09 * S, a.z + (b.z - a.z) * 0.25],
                [mx, ropeY - 0.13 * S, mz],
                [a.x + (b.x - a.x) * 0.75, ropeY - 0.09 * S, a.z + (b.z - a.z) * 0.75],
                [b.x, ropeY, b.z]
            ];
            animGroup.add(makeMesh(`stanchion_velvet_rope_${rTag}`, makeTaperedTube(rPts, 0.017 * S, 14, 7), matVelvet));
        }
    }

    // ---- 5. Optional Corner Museum Uplights & Audio Guide Stand (Structure Knob 2) ----
    if (hasSpotlights) {
        const podGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.075 * S], [0.036 * S, 0.088 * S], [0, 0.088 * S]], 10);
        const lensGeo = new THREE.SphereGeometry(0.034 * S, 8, 6);
        const lx = L.plinthW * 0.5 - 0.14 * S;
        const lz = L.plinthD * 0.5 - 0.14 * S;
        for (const [sx, sz, tag] of [[1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'bl'], [-1, -1, 'br']]) {
            const pod = markNamedPart(makeMesh(`uplight_housing_${tag}`, podGeo, matSteel));
            pod.position.set(sx * lx, L.bedTopY - 0.008 * S, sz * lz);
            pod.rotation.set(-sz * 0.26, 0, sx * 0.26);
            const lens = makeMesh(`uplight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(sx * lx - sx * 0.018 * S, L.bedTopY + 0.068 * S, sz * lz - sz * 0.018 * S);
            animGroup.add(pod, lens);
        }
        podGeo.dispose(); lensGeo.dispose();

        // Asymmetric curator audio-guide totem on front-left plinth corner
        const ax = L.plinthW * 0.5 - 0.22 * S;
        const az = L.plinthD * 0.5 - 0.02 * S;
        const totemStem = makeMesh('audio_guide_stem', makeRoundedBox(0.045 * S, 0.28 * S, 0.045 * S, 0.008 * S, 1, 2.5), matBrass);
        totemStem.position.set(ax, L.bedTopY + 0.12 * S, az);
        const totemHead = makeMesh('audio_guide_head', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.12 * S, 0.008 * S, 2, 2.5)), matSteel);
        totemHead.position.set(ax, L.bedTopY + 0.26 * S, az + 0.02 * S);
        totemHead.rotation.x = 0.52;
        const totemLed = makeMesh('audio_guide_led', makeRoundedBox(0.10 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        totemLed.position.set(ax, L.bedTopY + 0.28 * S, az + 0.035 * S);
        animGroup.add(totemStem, totemHead, totemLed);
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.bedTopY, L.plinthD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.bedTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider([baseStep, plinthBody, cornice, fossilBed], { name: 'col_museum_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(skelGroup, { name: 'col_dino_skeleton', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}