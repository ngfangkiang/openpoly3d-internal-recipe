// Asset: museum_glass_vitrine | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'museum_glass_vitrine',
    name: 'Museum Glass Vitrine',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_vitrine', 'openable_glass_case', 'openable_drawer', 'surface_placement'],
    sceneTags: ['museum', 'gallery', 'vitrine', 'display_case', 'glass', 'cabinet', 'furniture', 'curator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'obsidian_gold', 'gallery_marble'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.08, min: 0.78, max: 1.44, step: 0.06 },
        riserTiers: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasLightCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Vitrine', values: { colorway: 'mahogany_brass', widthSpan: 1.08, riserTiers: 2, hasLightCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Marble Pedestal', values: { colorway: 'gallery_marble', widthSpan: 0.78, riserTiers: 1, hasLightCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Showcase', values: { colorway: 'obsidian_gold', widthSpan: 1.44, riserTiers: 3, hasLightCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gallery Glow', values: { colorway: 'mahogany_brass', widthSpan: 1.14, riserTiers: 2, hasLightCanopy: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frameless Marble Case', values: { colorway: 'gallery_marble', widthSpan: 1.26, riserTiers: 3, hasLightCanopy: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['velvet_stanchion_post', 'marble_sculpture_pedestal', 'museum_info_kiosk', 'gallery_track_spotlight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'obsidian_gold', 'gallery_marble'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.44, 1.08);
    const riserTiers = clampInt(options.riserTiers, 1, 3, 2);
    const hasLightCanopy = options.hasLightCanopy !== undefined ? Boolean(options.hasLightCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, riserTiers, hasLightCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { plinth: '#6E3B26', trim: '#D4A24C', dark: '#2E2623', velvet: '#7D1E2E', artifact: '#E0B85A', glow: '#FFB85C' },
        obsidian_gold: { plinth: '#262B34', trim: '#E0B24F', dark: '#191C22', velvet: '#1F3A5F', artifact: '#D9E2EC', glow: '#FFE08A' },
        gallery_marble: { plinth: '#DDD8CE', trim: '#BFA054', dark: '#4A4E57', velvet: '#2C5E4F', artifact: '#C9963B', glow: '#FFF0C4' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const caseW = widthSpan * S;
    const caseD = 0.68 * S;
    const footH = 0.065 * S;
    const moldingH = 0.045 * S;
    const plinthBodyH = 0.68 * S;
    const deckH = 0.068 * S;
    const glassH = 0.72 * S;
    const canopyH = hasLightCanopy ? 0.145 * S : 0.0;

    const plinthBotY = footH + moldingH - 0.010 * S;
    const plinthTopY = plinthBotY + plinthBodyH;
    const deckTopY = plinthTopY + deckH - 0.008 * S;
    const glassW = caseW - 0.04 * S;
    const glassD = caseD - 0.04 * S;
    const glassTopY = deckTopY + glassH;
    const mullionW = 0.032 * S;
    const drawerW = Math.min(caseW - 0.22 * S, 0.62 * S);
    const drawerH = 0.145 * S;
    const drawerD = caseD * 0.62;
    const drawerY = plinthBotY + 0.14 * S;

    const L = strictLayout({
        S, caseW, caseD,
        baseW: caseW + 0.072 * S, baseD: caseD + 0.072 * S,
        footH, moldingH, plinthBodyH, plinthBotY, plinthTopY,
        deckH, deckTopY, glassW, glassD, glassH, glassTopY,
        glassMidY: deckTopY + glassH * 0.5,
        mullionW, canopyH, totalTopY: glassTopY + canopyH,
        drawerW, drawerH, drawerD, drawerY, drawerStroke: 0.26 * S,
        plaqueW: Math.min(caseW * 0.42, 0.34 * S), plaqueH: 0.115 * S,
        doorHingeX: glassW * 0.5 - mullionW * 0.5,
        doorLeafW: (glassW - mullionW * 2.0) * 0.5 - 0.004 * S,
        doorLeafH: glassH - mullionW * 1.4,
        rearDoorZ: -glassD * 0.5 + mullionW * 0.45,
        riserTiers, hasLightCanopy,
        rFoot: 0.028 * S, rHinge: 0.011 * S, rSpot: 0.022 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const isMarble = colorway === 'gallery_marble';
    const matPlinth = makeMat('mat_vitrine_plinth', isMarble ? 'stone_mineral' : 'wood_natural', {
        color: pal.plinth, roughness: isMarble ? 0.62 : 0.72, metalness: 0.03,
        microKind: isMarble ? 'stone' : 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_vitrine_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_vitrine_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matVelvet = makeMat('mat_vitrine_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matArtifact = makeMat('mat_vitrine_artifact', 'primary_surface', {
        color: pal.artifact, roughness: 0.20, metalness: 0.52, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.26, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_vitrine_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_vitrine_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2118';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6BE6A';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F5DCA0';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROYAL ARCHIVE · NO. 042', w * 0.5, h * 0.36, w - 48);
        ctx2d.fillStyle = '#D4B475';
        ctx2d.font = '24px Georgia, serif';
        ctx2d.fillText('GILDED CEREMONIAL VESSEL', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const mbl = applied.colorway === 'gallery_marble';
        if (matByName.mat_vitrine_plinth) {
            matByName.mat_vitrine_plinth.color.set(p.plinth);
            setBasePbr(matByName.mat_vitrine_plinth, { roughness: mbl ? 0.62 : 0.72, metalness: 0.03 });
        }
        if (matByName.mat_vitrine_brass) matByName.mat_vitrine_brass.color.set(p.trim);
        if (matByName.mat_vitrine_dark) matByName.mat_vitrine_dark.color.set(p.dark);
        if (matByName.mat_vitrine_velvet) matByName.mat_vitrine_velvet.color.set(p.velvet);
        if (matByName.mat_vitrine_artifact) matByName.mat_vitrine_artifact.color.set(p.artifact);
        if (matByName.mat_vitrine_glow) {
            matByName.mat_vitrine_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_vitrine_glow, p.glow, 0.24);
            setNightEmissive(matByName.mat_vitrine_glow, p.glow, 1.55);
        }
    });

    const plinthGroup = makeGroup('vitrine_plinth_group');
    const chamberGroup = makeGroup('vitrine_chamber_group');
    animGroup.add(plinthGroup, chamberGroup);

    // ---- 1. Stepped Plinth Base & Brass Corner Shoes ----
    const footSlab = markNamedPart(makeMesh('plinth_foot_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.footH, L.baseD, 0.016 * S, 2, L.smooth)), matDark));
    footSlab.position.set(0, L.footH * 0.5, 0);
    const lowerMold = makeMesh('plinth_lower_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.036 * S, L.moldingH, L.caseD + 0.036 * S, 0.012 * S, 2, L.smooth)), matPlinth);
    lowerMold.position.set(0, L.footH + L.moldingH * 0.5 - 0.008 * S, 0);
    plinthGroup.add(footSlab, lowerMold);

    const shoeGeo = makeLatheProfile([[0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 1.05, 0.038 * S], [L.rFoot * 0.85, 0.058 * S], [0, 0.058 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const shoe = makeMesh(`plinth_foot_shoe_${tag}`, shoeGeo, matBrass);
            shoe.position.set(sx * (L.baseW * 0.5 - 0.022 * S), 0, sz * (L.baseD * 0.5 - 0.022 * S));
            plinthGroup.add(shoe);
        }
    }
    shoeGeo.dispose();

    // ---- 2. Wainscoted Plinth Body, Front Plaque & Rear Service Louvers ----
    const plinthCore = markNamedPart(makeMesh('plinth_core_body', makeRoundedBox(L.caseW, L.plinthBodyH, L.caseD, 0.014 * S, 2, L.smooth), matPlinth));
    plinthCore.position.set(0, L.plinthBotY + L.plinthBodyH * 0.5, 0);
    plinthGroup.add(plinthCore);

    const frontWainscotH = 0.28 * S;
    const frontWainscotY = L.plinthTopY - frontWainscotH * 0.5 - 0.055 * S;
    const wainscotFront = markNamedPart(makeMesh('plinth_wainscot_front', makeRecessedPanel(L.caseW - 0.12 * S, frontWainscotH, 0.034 * S, 0.030 * S, 0.016 * S, 0.005 * S, { face: '+z' }), matPlinth));
    wainscotFront.position.set(0, frontWainscotY, L.caseD * 0.5 + 0.010 * S);
    plinthGroup.add(wainscotFront);

    const plaqueFrame = markNamedPart(makeMesh('vitrine_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.016 * S, 0.005 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, wainscotFront, '+z', 0.002 * S, [0, 0, 0], plinthGroup);
    mountSurfaceDecal('vitrine_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
    });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`plinth_wainscot_${tag}`, makeRecessedPanel(0.034 * S, L.plinthBodyH - 0.14 * S, L.caseD - 0.12 * S, 0.032 * S, 0.016 * S, 0.005 * S, { face: sx > 0 ? '+x' : '-x' }), matPlinth);
        sidePanel.position.set(sx * (L.caseW * 0.5 + 0.010 * S), L.plinthBotY + L.plinthBodyH * 0.5, 0);
        plinthGroup.add(sidePanel);
    }

    const rearPanel = markNamedPart(makeMesh('plinth_rear_service_panel', makeRecessedPanel(L.caseW - 0.14 * S, L.plinthBodyH - 0.14 * S, 0.034 * S, 0.032 * S, 0.018 * S, 0.005 * S, { face: '-z' }), matPlinth));
    rearPanel.position.set(0, L.plinthBotY + L.plinthBodyH * 0.5, -L.caseD * 0.5 - 0.010 * S);
    plinthGroup.add(rearPanel);

    const ventFrame = makeMesh('plinth_rear_vent_frame', makeRoundedBox(L.caseW * 0.42, 0.16 * S, 0.018 * S, 0.005 * S, 1, 2.5), matDark);
    ventFrame.position.set(0, L.plinthBotY + 0.22 * S, -L.caseD * 0.5 - 0.014 * S);
    plinthGroup.add(ventFrame);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`plinth_rear_vent_slat_${i}`, makeRoundedBox(L.caseW * 0.36, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
        slat.position.set(0, L.plinthBotY + 0.175 * S + i * 0.030 * S, -L.caseD * 0.5 - 0.022 * S);
        slat.rotation.x = 0.28;
        plinthGroup.add(slat);
    }
    const conduitPort = makeMesh('plinth_rear_conduit_port', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.018 * S, 0.022 * S], [0, 0.018 * S]], 10), matBrass);
    conduitPort.rotation.x = -Math.PI * 0.5;
    conduitPort.position.set(-L.caseW * 0.26, L.plinthBotY + 0.14 * S, -L.caseD * 0.5 - 0.008 * S);
    plinthGroup.add(conduitPort);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerStrip = makeMesh(`plinth_corner_strip_${tag}`, makeRoundedBox(0.026 * S, L.plinthBodyH - 0.02 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
            cornerStrip.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.plinthBotY + L.plinthBodyH * 0.5, sz * (L.caseD * 0.5 - 0.006 * S));
            plinthGroup.add(cornerStrip);
        }
    }

    // ---- 3. Front Archival Prismatic Drawer ----
    const drawerBay = makeMesh('plinth_drawer_bay', makeRecessedPanel(L.drawerW + 0.05 * S, L.drawerH + 0.04 * S, 0.034 * S, 0.020 * S, 0.022 * S, 0.005 * S, { face: '+z' }), matDark);
    drawerBay.position.set(0, L.drawerY, L.caseD * 0.5 + 0.006 * S);
    plinthGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', plinthGroup, [0, L.drawerY, L.caseD * 0.5 + 0.014 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_archive_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matPlinth));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('drawer_velvet_liner', makeRoundedBox(L.drawerW - 0.044 * S, 0.012 * S, L.drawerD - 0.044 * S, 0.004 * S, 1, 2.5), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_archive_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matPlinth);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('drawer_archive_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull);

    // ---- 4. Plinth Deck, Velvet Lining & Stepped Display Risers ----
    const deckSlab = markNamedPart(makeMesh('plinth_cornice_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.052 * S, L.deckH, L.caseD + 0.052 * S, 0.015 * S, 2, L.smooth)), matPlinth));
    deckSlab.position.set(0, L.plinthTopY + L.deckH * 0.5 - 0.008 * S, 0);
    const velvetMat = markNamedPart(makeMesh('vitrine_velvet_deck', makeRoundedBox(L.glassW - 0.045 * S, 0.022 * S, L.glassD - 0.045 * S, 0.007 * S, 2, 2.3), matVelvet));
    velvetMat.position.set(0, L.deckTopY + 0.009 * S, 0);
    plinthGroup.add(deckSlab, velvetMat);

    const sillH = 0.026 * S;
    const sillT = 0.028 * S;
    const sillY = L.deckTopY + sillH * 0.5 - 0.004 * S;
    for (const sz of [-1, 1]) {
        const bar = makeMesh(`vitrine_sill_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.glassW + 0.008 * S, sillH, sillT, 0.005 * S, 1, 2.5), matBrass);
        bar.position.set(0, sillY, sz * (L.glassD * 0.5 - sillT * 0.5));
        chamberGroup.add(bar);
    }
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`vitrine_sill_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(sillT, sillH - 0.004 * S, L.glassD - sillT * 2.02, 0.005 * S, 1, 2.5), matBrass);
        bar.position.set(sx * (L.glassW * 0.5 - sillT * 0.5), sillY - 0.002 * S, 0);
        chamberGroup.add(bar);
    }

    let curRiserTopY = L.deckTopY + 0.020 * S;
    const tierScales = [0.64, 0.44, 0.28];
    const tierHeights = [0.095 * S, 0.085 * S, 0.075 * S];
    for (let t = 0; t < L.riserTiers; t++) {
        const rw = L.glassW * tierScales[t];
        const rd = L.glassD * tierScales[t];
        const rh = tierHeights[t];
        const riser = markNamedPart(makeMesh(`vitrine_riser_tier_${t + 1}`, makeRoundedBox(rw, rh, rd, 0.010 * S, 2, 2.3), matVelvet));
        riser.position.set(0, curRiserTopY + rh * 0.5 - 0.006 * S, 0);
        const trim = makeMesh(`vitrine_riser_trim_${t + 1}`, makeRoundedBox(rw + 0.014 * S, 0.018 * S, rd + 0.014 * S, 0.005 * S, 1, 2.5), matBrass);
        trim.position.set(0, curRiserTopY + 0.006 * S, 0);
        chamberGroup.add(riser, trim);
        curRiserTopY += rh - 0.006 * S;
    }

    // ---- 5. Curated Gilded Museum Relic on Top Riser ----
    const urnBaseY = curRiserTopY - 0.005 * S;
    const urnGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.064 * S, 0.022 * S], [0.032 * S, 0.048 * S],
        [0.088 * S, 0.125 * S], [0.094 * S, 0.185 * S], [0.048 * S, 0.235 * S],
        [0.064 * S, 0.275 * S], [0.056 * S, 0.285 * S], [0.034 * S, 0.268 * S], [0, 0.262 * S]
    ], 16);
    const artifactUrn = markNamedPart(makeMesh('vitrine_artifact_vessel', urnGeo, matArtifact));
    artifactUrn.position.set(0, urnBaseY, 0);
    const urnRing = makeMesh('vitrine_artifact_band', makeLatheProfile([[0.091 * S, 0], [0.099 * S, 0.012 * S], [0.091 * S, 0.024 * S]], 16), matBrass);
    urnRing.position.set(0, urnBaseY + 0.150 * S, 0);
    chamberGroup.add(artifactUrn, urnRing);
    urnGeo.dispose();

    // ---- 6. Hollow Glass Vitrine Chamber & Corner Mullions ----
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const mullion = markNamedPart(makeMesh(`vitrine_mullion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, L.glassH + 0.024 * S, L.mullionW, 0.006 * S, 1, 2.5)), matBrass));
            mullion.position.set(sx * (L.glassW * 0.5 - L.mullionW * 0.5), L.glassMidY, sz * (L.glassD * 0.5 - L.mullionW * 0.5));
            chamberGroup.add(mullion);
        }
    }

    const topRailY = L.glassTopY - L.mullionW * 0.5;
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`vitrine_top_rail_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.glassW - L.mullionW * 2.02, L.mullionW, L.mullionW, 0.005 * S, 1, 2.5), matBrass);
        rail.position.set(0, topRailY, sz * (L.glassD * 0.5 - L.mullionW * 0.5));
        chamberGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`vitrine_top_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.mullionW, L.mullionW, L.glassD - L.mullionW * 2.02, 0.005 * S, 1, 2.5), matBrass);
        rail.position.set(sx * (L.glassW * 0.5 - L.mullionW * 0.5), topRailY, 0);
        chamberGroup.add(rail);
    }

    const glassThick = 0.010 * S;
    const glassFront = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.glassW - L.mullionW * 1.6, L.glassH - L.mullionW * 1.4, glassThick, 0.002 * S, 1, 2.5), matGlass, false));
    glassFront.position.set(0, L.glassMidY, L.glassD * 0.5 - L.mullionW * 0.5);
    const glassTop = makeMesh('vitrine_glass_top', makeRoundedBox(L.glassW - L.mullionW * 1.6, glassThick, L.glassD - L.mullionW * 1.6, 0.002 * S, 1, 2.5), matGlass, false);
    glassTop.position.set(0, L.glassTopY - L.mullionW * 0.5, 0);
    chamberGroup.add(glassFront, glassTop);

    for (const sx of [-1, 1]) {
        const pane = makeMesh(`vitrine_glass_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(glassThick, L.glassH - L.mullionW * 1.4, L.glassD - L.mullionW * 1.6, 0.002 * S, 1, 2.5), matGlass, false);
        pane.position.set(sx * (L.glassW * 0.5 - L.mullionW * 0.5), L.glassMidY, 0);
        chamberGroup.add(pane);
    }

    // ---- 7. Outward-Swinging Rear Curator Service Glass Doors (-Z Face) ----
    const maxDoorRad = (95 * Math.PI) / 180;
    const sashT = 0.022 * S;
    const hingeGeo = makeLatheProfile([[0, -0.022 * S], [L.rHinge, -0.022 * S], [L.rHinge, 0.022 * S], [0, 0.022 * S]], 8);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const isLeft = sx > 0;
        const limitsY = isLeft ? [-105, 0] : [0, 105];
        const previewYaw = (isLeft ? -1 : 1) * openAmount * maxDoorRad;
        const leafDir = -sx;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, chamberGroup, [sx * L.doorHingeX, L.glassMidY, L.rearDoorZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, previewYaw, 0] });

        const midX = leafDir * (L.doorLeafW * 0.5);
        const stileHinge = makeMesh(`door_stile_hinge_${tag}`, makeRoundedBox(sashT, L.doorLeafH, sashT, 0.004 * S, 1, 2.5), matBrass);
        stileHinge.position.set(leafDir * (sashT * 0.5), 0, 0);
        const stileMeet = makeMesh(`door_stile_meet_${tag}`, makeRoundedBox(sashT, L.doorLeafH, sashT, 0.004 * S, 1, 2.5), matBrass);
        stileMeet.position.set(leafDir * (L.doorLeafW - sashT * 0.5), 0, 0);
        const railTop = makeMesh(`door_rail_top_${tag}`, makeRoundedBox(L.doorLeafW - sashT * 2.02, sashT, sashT, 0.004 * S, 1, 2.5), matBrass);
        railTop.position.set(midX, L.doorLeafH * 0.5 - sashT * 0.5, 0);
        const railBot = makeMesh(`door_rail_bot_${tag}`, makeRoundedBox(L.doorLeafW - sashT * 2.02, sashT, sashT, 0.004 * S, 1, 2.5), matBrass);
        railBot.position.set(midX, -L.doorLeafH * 0.5 + sashT * 0.5, 0);

        const doorGlass = markNamedPart(makeMesh(`door_glass_${tag}`, makeRoundedBox(L.doorLeafW - sashT * 1.6, L.doorLeafH - sashT * 1.6, glassThick, 0.002 * S, 1, 2.5), matGlass, false));
        doorGlass.position.set(midX, 0, 0);

        const handle = makeMesh(`door_handle_${tag}`, makeRoundedBox(0.016 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.5), matDark);
        handle.position.set(leafDir * (L.doorLeafW - 0.036 * S), -0.02 * S, -sashT * 0.85);
        doorOff.add(stileHinge, stileMeet, railTop, railBot, doorGlass, handle);

        for (const hy of [-0.22 * S, 0.22 * S]) {
            const hMesh = makeMesh(`door_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
            hMesh.position.set(0, hy, -sashT * 0.45);
            doorOff.add(hMesh);
        }
    }
    hingeGeo.dispose();

    // ---- 8. Crown Light Canopy (Structure Knob) or Frameless Deck Uplights ----
    if (L.hasLightCanopy) {
        const hood = markNamedPart(makeMesh('vitrine_light_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.036 * S, L.canopyH * 0.72, L.caseD + 0.036 * S, 0.014 * S, 2, L.smooth)), matPlinth));
        hood.position.set(0, L.glassTopY + L.canopyH * 0.34, 0);
        const cap = makeMesh('vitrine_canopy_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.05 * S, L.canopyH * 0.34, L.caseD - 0.05 * S, 0.010 * S, 2, L.smooth)), matDark);
        cap.position.set(0, L.glassTopY + L.canopyH * 0.82, 0);
        const lightStrip = markNamedPart(makeMesh('vitrine_canopy_light_strip', makeRoundedBox(L.glassW * 0.56, 0.014 * S, 0.065 * S, 0.004 * S, 1, 2.5), matGlow, false));
        lightStrip.position.set(0, L.glassTopY - 0.006 * S, 0);
        chamberGroup.add(hood, cap, lightStrip);

        const spotBodyGeo = makeLatheProfile([[0, 0], [L.rSpot * 0.75, 0], [L.rSpot, 0.048 * S], [0, 0.048 * S]], 10);
        const spotLensGeo = new THREE.SphereGeometry(L.rSpot * 0.78, 8, 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const spotX = sx * (L.glassW * 0.30);
            const spot = makeMesh(`vitrine_spotlight_${tag}`, spotBodyGeo, matBrass);
            spot.position.set(spotX, L.glassTopY - 0.012 * S, 0.14 * S);
            spot.rotation.set(0.32, 0, sx * 0.24);
            const lens = makeMesh(`vitrine_spotlight_lens_${tag}`, spotLensGeo, matGlow, false);
            lens.position.set(spotX - sx * 0.010 * S, L.glassTopY - 0.050 * S, 0.125 * S);
            chamberGroup.add(spot, lens);
        }
        spotBodyGeo.dispose();
        spotLensGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.024 * S], [0.008 * S, 0.042 * S], [0, 0.048 * S]], 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const fin = makeMesh(`canopy_finial_${tag}`, finialGeo, matBrass);
                fin.position.set(sx * (L.caseW * 0.5 - 0.02 * S), L.glassTopY + L.canopyH * 0.68, sz * (L.caseD * 0.5 - 0.02 * S));
                chamberGroup.add(fin);
            }
        }
        finialGeo.dispose();
    } else {
        const capGeo = makeRoundedBox(L.mullionW * 1.28, 0.024 * S, L.mullionW * 1.28, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cornerCap = makeMesh(`vitrine_corner_cap_${tag}`, capGeo, matBrass);
                cornerCap.position.set(sx * (L.glassW * 0.5 - L.mullionW * 0.5), L.glassTopY + 0.008 * S, sz * (L.glassD * 0.5 - L.mullionW * 0.5));
                chamberGroup.add(cornerCap);
            }
        }
        capGeo.dispose();

        const puckGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0, 0.014 * S]], 10);
        const emitterGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ux = sx * (L.glassW * 0.36);
            const uz = L.glassD * 0.32;
            const puck = makeMesh(`vitrine_uplight_puck_${tag}`, puckGeo, matDark);
            puck.position.set(ux, L.deckTopY + 0.018 * S, uz);
            const emitter = makeMesh(`vitrine_uplight_glow_${tag}`, emitterGeo, matGlow, false);
            emitter.position.set(ux, L.deckTopY + 0.030 * S, uz);
            chamberGroup.add(puck, emitter);
        }
        puckGeo.dispose();
        emitterGeo.dispose();
    }

    // ---- 9. Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, curRiserTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.glassW * 0.28, L.deckTopY + 0.02 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [-L.glassW * 0.28, L.deckTopY + 0.02 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthGroup, { name: 'col_vitrine_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(chamberGroup, { name: 'col_vitrine_chamber', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}