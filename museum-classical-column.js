// Asset: museum_classical_column | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Classical museum exhibition column with stepped wainscoted plinth, entasis fluted shaft, Ionic/Doric/Corinthian capitals, brass uplights, and curator plaque.

export const meta = {
    id: 'museum_classical_column',
    name: 'Museum Classical Column',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['museum_display_column', 'surface_placement', 'architectural_fixture'],
    sceneTags: ['museum', 'gallery', 'column', 'classical', 'marble', 'plinth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gilded', options: ['carrara_gilded', 'travertine_bronze', 'obsidian_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 2.20, min: 1.40, max: 2.80, step: 0.20 },
        columnOrder: { type: 'select', group: 'structure', default: 'ionic', options: ['ionic', 'doric', 'corinthian'] },
        hasGalleryPlaque: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carrara Ionic Hero',
            values: { colorway: 'carrara_gilded', accentColor: '', columnHeight: 2.20, columnOrder: 'ionic', hasGalleryPlaque: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Doric Pedestal',
            values: { colorway: 'travertine_bronze', accentColor: '', columnHeight: 1.40, columnOrder: 'doric', hasGalleryPlaque: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Corinthian Gallery',
            values: { colorway: 'carrara_gilded', accentColor: '', columnHeight: 2.80, columnOrder: 'corinthian', hasGalleryPlaque: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'After-Hours Obsidian Spotlight',
            values: { colorway: 'obsidian_marble', accentColor: '#FF9E2C', columnHeight: 2.20, columnOrder: 'corinthian', hasGalleryPlaque: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Travertine Doric Exhibit',
            values: { colorway: 'travertine_bronze', accentColor: '#00E5FF', columnHeight: 2.00, columnOrder: 'doric', hasGalleryPlaque: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['museum_vitrine_case', 'museum_velvet_stanchion', 'museum_marble_bust', 'museum_gallery_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gilded', 'travertine_bronze', 'obsidian_marble'], 'carrara_gilded');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 1.40, 2.80, 2.20);
    const columnOrder = pick(options.columnOrder, ['ionic', 'doric', 'corinthian'], 'ionic');
    const hasGalleryPlaque = options.hasGalleryPlaque !== undefined ? Boolean(options.hasGalleryPlaque) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, columnOrder, hasGalleryPlaque, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gilded: {
            marble: '#F2EFE8', plinth: '#DDD6C8', trim: '#C8BFA8',
            brass: '#D4A24C', bronze: '#3C3630', plaqueBg: '#2A231E', glow: '#FF9E2C'
        },
        travertine_bronze: {
            marble: '#DFCBA8', plinth: '#C4AE88', trim: '#A8916D',
            brass: '#C99646', bronze: '#4A3A2B', plaqueBg: '#2E241C', glow: '#FFB85C'
        },
        obsidian_marble: {
            marble: '#3A3E46', plinth: '#282C33', trim: '#565D6A',
            brass: '#E0AE52', bronze: '#1F2228', plaqueBg: '#191C22', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gilded;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const totalH = columnHeight * S;
    const plinthFootH = 0.095 * S;
    const plinthStepH = 0.055 * S;
    const dadoH = 0.40 * S;
    const dadoCapH = 0.065 * S;
    const atticBaseH = 0.145 * S;
    const capitalH = (columnOrder === 'corinthian' ? 0.30 : columnOrder === 'ionic' ? 0.22 : 0.19) * S;
    const abacusH = 0.068 * S;
    const shaftY0 = plinthFootH + plinthStepH + dadoH + dadoCapH + atticBaseH;
    const shaftH = Math.max(0.45 * S, totalH - shaftY0 - capitalH - abacusH);

    const L = strictLayout({
        S, totalH,
        plinthFootW: 0.72 * S, plinthFootH,
        plinthStepW: 0.62 * S, plinthStepH,
        dadoW: 0.50 * S, dadoH,
        dadoCapW: 0.58 * S, dadoCapH,
        atticBaseH,
        shaftY0, shaftH,
        rShaftBase: 0.185 * S,
        rShaftMid: 0.194 * S,
        rShaftTop: 0.158 * S,
        rBaseTorus: 0.238 * S,
        capitalY0: shaftY0 + shaftH,
        capitalH,
        abacusW: (columnOrder === 'corinthian' ? 0.56 : columnOrder === 'ionic' ? 0.52 : 0.48) * S,
        abacusH,
        abacusY0: shaftY0 + shaftH + capitalH,
        plaqueW: 0.28 * S, plaqueH: 0.17 * S, plaqueD: 0.018 * S,
        rVolute: 0.072 * S, rLamp: 0.036 * S,
        fluteCount: 12
    });

    const matMarble = makeMat('mat_col_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.46, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_col_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_col_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.03, microKind: 'stone'
    });
    const matBrass = makeMat('mat_col_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matGlow = makeMat('mat_col_uplight_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gilded;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_marble) matByName.mat_col_marble.color.set(p.marble);
        if (matByName.mat_col_plinth) matByName.mat_col_plinth.color.set(p.plinth);
        if (matByName.mat_col_trim) matByName.mat_col_trim.color.set(p.trim);
        if (matByName.mat_col_brass) matByName.mat_col_brass.color.set(p.brass);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.bronze);
        if (matByName.mat_col_uplight_glow) {
            matByName.mat_col_uplight_glow.color.set(g);
            setDayEmissive(matByName.mat_col_uplight_glow, g, 0.22);
            setNightEmissive(matByName.mat_col_uplight_glow, g, 1.65);
        }
    });

    const plinthGroup = makeGroup('column_plinth_group');
    const shaftGroup = makeGroup('column_shaft_group');
    animGroup.add(plinthGroup, shaftGroup);

    // 1. Stepped Pedestal Plinth & Wainscoted Dado
    const footMesh = markNamedPart(makeMesh(
        'plinth_foot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthFootW, L.plinthFootH, L.plinthFootW, 0.016 * S, 2, sm)),
        matPlinth
    ));
    footMesh.position.set(0, L.plinthFootH * 0.5, 0);
    plinthGroup.add(footMesh);

    const stepMesh = markNamedPart(makeMesh(
        'plinth_step_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepW, 0.012 * S, 2, sm)),
        matTrim
    ));
    stepMesh.position.set(0, L.plinthFootH + L.plinthStepH * 0.5 - 0.004 * S, 0);
    plinthGroup.add(stepMesh);

    const dadoCenterY = L.plinthFootH + L.plinthStepH + L.dadoH * 0.5 - 0.008 * S;
    const dadoCore = markNamedPart(makeMesh(
        'plinth_dado_core',
        makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.012 * S, 2, sm),
        matPlinth
    ));
    dadoCore.position.set(0, dadoCenterY, 0);
    plinthGroup.add(dadoCore);

    const panelW = L.dadoW * 0.78;
    const panelH = L.dadoH * 0.76;
    const panelD = 0.026 * S;
    const panelOffset = L.dadoW * 0.5 + 0.004 * S;
    let frontWainscot = null;

    const panelDefs = [
        { tag: 'front', pos: [0, dadoCenterY, panelOffset], rotY: 0 },
        { tag: 'back', pos: [0, dadoCenterY, -panelOffset], rotY: Math.PI },
        { tag: 'left', pos: [panelOffset, dadoCenterY, 0], rotY: Math.PI * 0.5 },
        { tag: 'right', pos: [-panelOffset, dadoCenterY, 0], rotY: -Math.PI * 0.5 }
    ];
    for (const pd of panelDefs) {
        const panelMesh = markNamedPart(makeMesh(
            `dado_wainscot_${pd.tag}`,
            makeRecessedPanel(panelW, panelH, panelD, 0.032 * S, 0.014 * S, 0.005 * S),
            matTrim
        ));
        panelMesh.position.set(pd.pos[0], pd.pos[1], pd.pos[2]);
        panelMesh.rotation.y = pd.rotY;
        plinthGroup.add(panelMesh);
        if (pd.tag === 'front') frontWainscot = panelMesh;
    }

    // Brass corner trim strips on plinth foot
    const brassBand = makeMesh(
        'plinth_brass_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW + 0.036 * S, 0.018 * S, L.dadoW + 0.036 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    brassBand.position.set(0, L.plinthFootH + L.plinthStepH + 0.006 * S, 0);
    plinthGroup.add(brassBand);

    const dadoCapY = L.plinthFootH + L.plinthStepH + L.dadoH + L.dadoCapH * 0.5 - 0.012 * S;
    const dadoCap = markNamedPart(makeMesh(
        'plinth_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoCapW, L.dadoCapH, L.dadoCapW, 0.014 * S, 2, sm)),
        matMarble
    ));
    dadoCap.position.set(0, dadoCapY, 0);
    plinthGroup.add(dadoCap);

    // Rear museum structural inventory bracket (-Z face detail)
    const rearPlate = markNamedPart(makeMesh(
        'rear_inventory_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
        matBronze
    ));
    rearPlate.position.set(0, L.plinthFootH + L.plinthStepH + L.dadoH * 0.24, -(L.dadoW * 0.5 + 0.022 * S));
    plinthGroup.add(rearPlate);

    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const bx of [-0.058 * S, 0.058 * S]) {
        const bolt = makeMesh(`rear_plate_bolt_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(bx, rearPlate.position.y, rearPlate.position.z - 0.008 * S);
        plinthGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Molded Attic Base (Watertight Lathe Profile)
    const baseSeg = lodSeg(20, 12);
    const baseY0 = L.shaftY0 - L.atticBaseH - 0.008 * S;
    const atticGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseTorus * 1.04, 0],
        [L.rBaseTorus * 1.06, L.atticBaseH * 0.16],
        [L.rBaseTorus * 0.98, L.atticBaseH * 0.34],
        [L.rBaseTorus * 0.86, L.atticBaseH * 0.52],
        [L.rBaseTorus * 0.94, L.atticBaseH * 0.74],
        [L.rShaftBase * 1.08, L.atticBaseH * 0.92],
        [L.rShaftBase * 1.02, L.atticBaseH],
        [0, L.atticBaseH]
    ], baseSeg, null, 38);
    const atticBase = markNamedPart(makeMesh('column_attic_base', atticGeo, matMarble));
    atticBase.position.set(0, baseY0, 0);
    plinthGroup.add(atticBase);

    // 3. Entasis Classical Column Shaft & Fluting Ribs
    const shaftSeg = lodSeg(20, 14);
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase, 0],
        [L.rShaftMid, L.shaftH * 0.30],
        [L.rShaftBase * 0.97, L.shaftH * 0.65],
        [L.rShaftTop * 1.03, L.shaftH * 0.92],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], shaftSeg, null, 45);
    const shaftMesh = markNamedPart(makeMesh('column_shaft_core', shaftGeo, matMarble));
    shaftMesh.position.set(0, L.shaftY0 - 0.01 * S, 0);
    shaftGroup.add(shaftMesh);

    const fluteH = L.shaftH * 0.90;
    const fluteW = 0.024 * S;
    const fluteD = 0.022 * S;
    const fluteTaper = L.rShaftTop / L.rShaftBase;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(fluteW, fluteH, fluteD, 0.007 * S, 1, 2.35, fluteTaper));
    const fluteMidR = (L.rShaftBase + L.rShaftTop) * 0.5 - 0.002 * S;
    const fluteTilt = Math.atan2(L.rShaftBase - L.rShaftTop, L.shaftH);

    for (let i = 0; i < L.fluteCount; i++) {
        const ang = (i / L.fluteCount) * Math.PI * 2;
        const rib = makeMesh(`column_flute_rib_${i + 1}`, fluteGeo, matMarble);
        rib.position.set(Math.sin(ang) * fluteMidR, L.shaftY0 + L.shaftH * 0.49, Math.cos(ang) * fluteMidR);
        rib.rotation.order = 'YXZ';
        rib.rotation.y = ang;
        rib.rotation.x = -fluteTilt;
        shaftGroup.add(rib);
    }
    fluteGeo.dispose();

    // Astragal & Gilded Brass Necking Collar
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.02, 0],
        [L.rShaftTop * 1.15, 0.018 * S],
        [L.rShaftTop * 1.15, 0.036 * S],
        [L.rShaftTop * 1.04, 0.052 * S],
        [0, 0.052 * S]
    ], baseSeg, null, 35);
    const neckCollar = markNamedPart(makeMesh('column_brass_necking', collarGeo, matBrass));
    neckCollar.position.set(0, L.capitalY0 - 0.042 * S, 0);
    shaftGroup.add(neckCollar);

    // 4. Classical Capital (Ionic / Doric / Corinthian Structure Knob)
    const capY0 = L.capitalY0 - 0.008 * S;
    if (columnOrder === 'ionic') {
        const echGeo = makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 1.05, 0],
            [L.rShaftTop * 1.32, L.capitalH * 0.58],
            [L.rShaftTop * 1.42, L.capitalH],
            [0, L.capitalH]
        ], baseSeg, null, 38);
        const echinus = markNamedPart(makeMesh('capital_ionic_echinus', echGeo, matMarble));
        echinus.position.set(0, capY0, 0);
        shaftGroup.add(echinus);

        const cushion = makeMesh(
            'capital_ionic_cushion',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 0.92, L.capitalH * 0.56, L.abacusW * 0.62, 0.022 * S, 2, sm)),
            matTrim
        );
        cushion.position.set(0, capY0 + L.capitalH * 0.64, 0);
        shaftGroup.add(cushion);

        const voluteLen = L.abacusW * 0.74;
        const voluteGeo = makeLatheProfile([
            [0, -voluteLen * 0.5],
            [L.rVolute * 1.08, -voluteLen * 0.5],
            [L.rVolute * 0.92, -voluteLen * 0.25],
            [L.rVolute * 0.88, 0],
            [L.rVolute * 0.92, voluteLen * 0.25],
            [L.rVolute * 1.08, voluteLen * 0.5],
            [0, voluteLen * 0.5]
        ], lodSeg(16, 10), null, 36);
        voluteGeo.rotateX(Math.PI * 0.5);

        const eyeGeo = makeLatheProfile([
            [0, 0], [L.rVolute * 0.44, 0], [L.rVolute * 0.36, 0.018 * S], [0, 0.022 * S]
        ], 12);
        eyeGeo.rotateX(Math.PI * 0.5);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const vx = sx * (L.abacusW * 0.44);
            const vy = capY0 + L.capitalH * 0.54;
            const volute = markNamedPart(makeMesh(`capital_volute_${side}`, voluteGeo, matMarble));
            volute.position.set(vx, vy, 0);
            shaftGroup.add(volute);

            for (const sz of [-1, 1]) {
                const eye = makeMesh(`capital_volute_boss_${side}_${sz > 0 ? 'f' : 'b'}`, eyeGeo, matBrass);
                eye.position.set(vx, vy, sz * (voluteLen * 0.49));
                if (sz < 0) eye.rotation.y = Math.PI;
                shaftGroup.add(eye);
            }
        }
        voluteGeo.dispose();
        eyeGeo.dispose();
    } else if (columnOrder === 'corinthian') {
        const bellGeo = makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 1.02, 0],
            [L.rShaftTop * 1.12, L.capitalH * 0.40],
            [L.rShaftTop * 1.38, L.capitalH * 0.86],
            [L.rShaftTop * 1.50, L.capitalH],
            [0, L.capitalH]
        ], baseSeg, null, 38);
        const bell = markNamedPart(makeMesh('capital_corinthian_bell', bellGeo, matTrim));
        bell.position.set(0, capY0, 0);
        shaftGroup.add(bell);

        const leafLowGeo = makeCurvedPatch(0.088 * S, L.capitalH * 0.54, 0.020 * S, -1.6, 2.2, { segX: 4, segY: 5, oval: 0.75 });
        const leafHighGeo = makeCurvedPatch(0.078 * S, L.capitalH * 0.62, 0.018 * S, -1.5, 2.5, { segX: 4, segY: 5, oval: 0.78 });

        for (let i = 0; i < 8; i++) {
            const angLow = (i / 8) * Math.PI * 2;
            const rLow = L.rShaftTop * 1.12;
            const leafLow = makeMesh(`capital_acanthus_low_${i + 1}`, leafLowGeo, matMarble);
            leafLow.position.set(Math.sin(angLow) * rLow, capY0 + L.capitalH * 0.30, Math.cos(angLow) * rLow);
            leafLow.rotation.order = 'YXZ';
            leafLow.rotation.y = angLow;
            leafLow.rotation.x = 0.24;
            shaftGroup.add(leafLow);

            const angHigh = angLow + Math.PI / 8;
            const rHigh = L.rShaftTop * 1.24;
            const leafHigh = makeMesh(`capital_acanthus_high_${i + 1}`, leafHighGeo, matMarble);
            leafHigh.position.set(Math.sin(angHigh) * rHigh, capY0 + L.capitalH * 0.62, Math.cos(angHigh) * rHigh);
            leafHigh.rotation.order = 'YXZ';
            leafHigh.rotation.y = angHigh;
            leafHigh.rotation.x = 0.34;
            shaftGroup.add(leafHigh);
        }
        leafLowGeo.dispose();
        leafHighGeo.dispose();

        const rosetteGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.030 * S, 0.018 * S], [0, 0.022 * S]
        ], 10);
        rosetteGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const rRos = L.abacusW * 0.49;
            const ros = makeMesh(`capital_corinthian_rosette_${i + 1}`, rosetteGeo, matBrass);
            ros.position.set(Math.sin(ang) * rRos, L.abacusY0 + L.abacusH * 0.42, Math.cos(ang) * rRos);
            ros.rotation.y = ang;
            shaftGroup.add(ros);
        }
        rosetteGeo.dispose();
    } else {
        // Doric Order: Bold ovolo echinus + triple annulet rings
        const doricGeo = makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 1.04, 0],
            [L.rShaftTop * 1.10, L.capitalH * 0.22],
            [L.rShaftTop * 1.38, L.capitalH * 0.74],
            [L.rShaftTop * 1.46, L.capitalH],
            [0, L.capitalH]
        ], baseSeg, null, 34);
        const doricEch = markNamedPart(makeMesh('capital_doric_echinus', doricGeo, matMarble));
        doricEch.position.set(0, capY0, 0);
        shaftGroup.add(doricEch);

        const ringGeo = makeLatheProfile([
            [0, 0], [L.rShaftTop * 1.15, 0], [L.rShaftTop * 1.18, 0.012 * S], [L.rShaftTop * 1.12, 0.022 * S], [0, 0.022 * S]
        ], baseSeg);
        for (let r = 0; r < 2; r++) {
            const ring = makeMesh(`capital_doric_annulet_${r + 1}`, ringGeo, matTrim);
            ring.position.set(0, capY0 + (0.028 + r * 0.026) * S, 0);
            shaftGroup.add(ring);
        }
        ringGeo.dispose();
    }

    // Top Abacus Slab & Gilded Cap Trim
    const abacusSlab = markNamedPart(makeMesh(
        'capital_abacus_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.012 * S, 2, sm)),
        matMarble
    ));
    abacusSlab.position.set(0, L.abacusY0 + L.abacusH * 0.5 - 0.008 * S, 0);
    shaftGroup.add(abacusSlab);

    const abacusTopCap = makeMesh(
        'capital_abacus_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW + 0.028 * S, 0.022 * S, L.abacusW + 0.028 * S, 0.007 * S, 2, sm)),
        matTrim
    );
    abacusTopCap.position.set(0, L.abacusY0 + L.abacusH - 0.004 * S, 0);
    shaftGroup.add(abacusTopCap);

    // 5. Twin Plinth-Mounted Brass Museum Uplights (Front-Left & Front-Right Ledge)
    const lampBodyGeo = makeLatheProfile([
        [0, 0], [L.rLamp, 0], [L.rLamp * 0.92, 0.056 * S], [L.rLamp * 0.78, 0.064 * S], [0, 0.064 * S]
    ], 12);
    const lampBezelGeo = makeLatheProfile([
        [0, 0], [L.rLamp * 0.96, 0], [L.rLamp * 1.02, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const lampLensGeo = new THREE.CylinderGeometry(L.rLamp * 0.68, L.rLamp * 0.68, 0.010 * S, 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * (L.plinthFootW * 0.40);
        const lz = L.plinthFootW * 0.40;
        const ly = L.plinthFootH - 0.006 * S;
        const lampGrp = makeGroup(`museum_uplight_${tag}`);
        lampGrp.position.set(lx, ly, lz);
        lampGrp.rotation.set(-0.22, sx * -0.45, 0);

        const body = markNamedPart(makeMesh(`uplight_housing_${tag}`, lampBodyGeo, matBronze));
        const bezel = makeMesh(`uplight_bezel_${tag}`, lampBezelGeo, matBrass);
        bezel.position.set(0, 0.052 * S, 0);
        const lens = makeMesh(`uplight_lens_${tag}`, lampLensGeo, matGlow, false);
        lens.position.set(0, 0.066 * S, 0);

        lampGrp.add(body, bezel, lens);
        plinthGroup.add(lampGrp);
    }
    lampBodyGeo.dispose();
    lampBezelGeo.dispose();
    lampLensGeo.dispose();

    // 6. Optional Curator Brass Exhibit Plaque (Mounted strictly proud of +Z wainscoting)
    if (hasGalleryPlaque && frontWainscot) {
        const plaqueBack = markNamedPart(makeMesh(
            'curator_plaque_backing',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.005 * S, 2, 2.5)),
            matBronze
        ));
        mountOnBounds(plaqueBack, frontWainscot, '+z', 0.002 * S, [0, 0, 0], plinthGroup);

        const plaqueBorder = makeMesh(
            'curator_plaque_frame',
            makeRecessedPanel(L.plaqueW + 0.018 * S, L.plaqueH + 0.018 * S, 0.012 * S, 0.014 * S, 0.008 * S, 0.003 * S),
            matBrass
        );
        plaqueBorder.position.set(plaqueBack.position.x, plaqueBack.position.y, plaqueBack.position.z + L.plaqueD * 0.45);
        plinthGroup.add(plaqueBorder);

        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const rx of [-1, 1]) {
            for (const ry of [-1, 1]) {
                const rivet = makeMesh(`plaque_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(
                    plaqueBack.position.x + rx * (L.plaqueW * 0.46),
                    plaqueBack.position.y + ry * (L.plaqueH * 0.42),
                    plaqueBack.position.z + L.plaqueD * 0.5 + 0.006 * S
                );
                plinthGroup.add(rivet);
            }
        }
        rivetGeo.dispose();

        const orderLabel = columnOrder.toUpperCase() + ' ORDER';
        const matPlaqueDecal = makeCanvasDecal('mat_curator_plaque_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.plaqueBg;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 8;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.lineWidth = 2;
            ctx.strokeRect(24, 24, w - 48, h - 48);

            ctx.fillStyle = pal.brass;
            ctx.textAlign = 'center';
            ctx.font = 'bold 34px Georgia, serif';
            ctx.fillText('CLASSICAL COLUMN', w * 0.5, h * 0.36, w - 76);

            ctx.fillStyle = '#F5ECD8';
            ctx.font = 'bold 26px Georgia, serif';
            ctx.fillText(orderLabel, w * 0.5, h * 0.60, w - 84);

            ctx.fillStyle = '#C9B38A';
            ctx.font = '20px Georgia, serif';
            ctx.fillText('GALLERY IV · ARCHIVE 104', w * 0.5, h * 0.80, w - 84);
        }, { width: 512, height: 256, roughness: 0.36, metalness: 0.32, transparent: false });

        mountSurfaceDecal(
            'curator_plaque_decal',
            plaqueBack,
            matPlaqueDecal,
            [L.plaqueW * 0.88, L.plaqueH * 0.84],
            { face: '+z', surfaceOffset: 0.0065 }
        );
    }

    // 7. Standard Hardware Socket & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.abacusY0 + L.abacusH + 0.007 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(plinthGroup, { name: 'col_column_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_column_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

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