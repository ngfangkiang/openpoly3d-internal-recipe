// Asset: museum_glass_display_case | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator vitrine with wainscoted plinth, sliding archive drawer, outward rear service doors, and spotlight canopy.

export const meta = {
    id: 'museum_glass_display_case',
    name: 'Museum Glass Display Case',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_showcase', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['museum', 'gallery', 'vitrine', 'display_case', 'glass', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'obsidian_brass', 'gallery_oak'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.85, max: 1.45, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasArtifact: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Vitrine', values: { colorway: 'royal_mahogany', widthSpan: 1.10, shelfTiers: 1, hasArtifact: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gallery Oak', values: { colorway: 'gallery_oak', widthSpan: 0.85, shelfTiers: 1, hasArtifact: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Multi-Tier Open', values: { colorway: 'obsidian_brass', widthSpan: 1.45, shelfTiers: 3, hasArtifact: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Gallery Glow', values: { colorway: 'royal_mahogany', widthSpan: 1.10, shelfTiers: 2, hasArtifact: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Empty Showcase', values: { colorway: 'obsidian_brass', widthSpan: 1.25, shelfTiers: 2, hasArtifact: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_velvet_stanchion', 'museum_pedestal_bust', 'gallery_info_kiosk', 'museum_gallery_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'obsidian_brass', 'gallery_oak'], 'royal_mahogany');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.45, 1.10);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 1);
    const hasArtifact = options.hasArtifact !== undefined ? Boolean(options.hasArtifact) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasArtifact, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_mahogany: {
            wood: '#6B3424', woodDark: '#4A2116', brass: '#D4A24C', darkMetal: '#343A44',
            velvet: '#7D1E2E', glass: '#B8E4F9', artifact: '#E2B659', gem: '#C93B4B', glow: '#FFBE6B'
        },
        obsidian_brass: {
            wood: '#2F343D', woodDark: '#1F232A', brass: '#D9AE5F', darkMetal: '#1B1F26',
            velvet: '#1E3A5F', glass: '#A9DCF5', artifact: '#DCE4EE', gem: '#00C8E8', glow: '#FFF0C4'
        },
        gallery_oak: {
            wood: '#B48858', woodDark: '#876038', brass: '#C79B4B', darkMetal: '#3E4550',
            velvet: '#2E5B46', glass: '#C6EBFA', artifact: '#D9A74A', gem: '#2F6FD6', glow: '#FFE39E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;

    const footH = 0.055 * S;
    const baseTrimH = 0.065 * S;
    const lowerCabH = 0.56 * S;
    const apronH = 0.16 * S;
    const crownH = 0.055 * S;
    const vitrineH = (0.78 + (shelfTiers - 1) * 0.16) * S;
    const hoodH = 0.075 * S;
    const caseW = widthSpan * S;
    const caseD = 0.64 * S;
    const plinthBotY = footH + baseTrimH;
    const lowerCabCenterY = plinthBotY + lowerCabH * 0.5;
    const lowerCabTopY = plinthBotY + lowerCabH;
    const apronCenterY = lowerCabTopY + apronH * 0.5;
    const apronTopY = lowerCabTopY + apronH;
    const deckTopY = apronTopY + crownH;
    const vitrineBotY = deckTopY + 0.022 * S;
    const vitrineTopY = vitrineBotY + vitrineH;
    const caseTotalH = vitrineTopY + hoodH;
    const riserBotH = 0.055 * S;
    const riserTopH = 0.045 * S;
    const riserTopY = deckTopY + riserBotH + riserTopH;

    const L = strictLayout({
        S, caseW, caseD, footH, baseTrimH, lowerCabH, apronH, crownH, vitrineH, hoodH,
        plinthBotY, lowerCabCenterY, lowerCabTopY, apronCenterY, apronTopY, deckTopY,
        vitrineBotY, vitrineTopY, caseTotalH, riserBotH, riserTopH, riserTopY,
        drawerW: caseW - 0.14 * S, drawerH: apronH - 0.04 * S, drawerD: caseD * 0.66, drawerStroke: 0.26 * S,
        doorW: (caseW - 0.12 * S) * 0.5, doorH: lowerCabH - 0.07 * S, doorThick: 0.024 * S,
        plaqueW: Math.min(0.32 * S, caseW * 0.38), plaqueH: 0.13 * S,
        vitrineW: caseW - 0.05 * S, vitrineD: caseD - 0.05 * S, mullionW: 0.032 * S,
        rFoot: 0.028 * S, rHinge: 0.009 * S, rPin: 0.011 * S, rSpot: 0.024 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_case_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_case_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_case_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_case_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_case_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
    });
    const matArtifact = makeMat('mat_case_artifact', 'metal_hardware', {
        color: pal.artifact, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGem = makeMat('mat_case_gem', 'secondary_trim', {
        color: pal.gem, roughness: 0.12, metalness: 0.14
    });
    const matGlow = makeMat('mat_case_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50
    });

    const matPlaqueDecal = makeCanvasDecal('mat_case_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1E12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.fillStyle = '#F5DF9F';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.24)}px Georgia, serif`;
        ctx.fillText('ROYAL ARCHIVE', w * 0.5, h * 0.36, w * 0.80);
        ctx.fillStyle = '#D9B66C';
        ctx.font = `${Math.round(h * 0.16)}px Georgia, serif`;
        ctx.fillText('GALLERY COLLECTION · NO. 04', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.38, transparent: false });

    const matInnerCard = makeCanvasDecal('mat_case_inner_card', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8924A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2A221B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('CEREMONIAL CHALICE', w * 0.5, h * 0.38, w * 0.84);
        ctx.fillStyle = '#6A5848';
        ctx.font = '24px Georgia, serif';
        ctx.fillText('CIRCA 1680 · GILDED BRONZE', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
        if (matByName.mat_case_wood_dark) matByName.mat_case_wood_dark.color.set(p.woodDark);
        if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
        if (matByName.mat_case_dark_metal) matByName.mat_case_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_case_velvet) matByName.mat_case_velvet.color.set(p.velvet);
        if (matByName.mat_case_glass) matByName.mat_case_glass.color.set(p.glass);
        if (matByName.mat_case_artifact) matByName.mat_case_artifact.color.set(p.artifact);
        if (matByName.mat_case_gem) matByName.mat_case_gem.color.set(p.gem);
        if (matByName.mat_case_glow) {
            matByName.mat_case_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_case_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_case_glow, p.glow, 1.50);
        }
    });

    // 1. Turned brass corner feet + stepped plinth base
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot * 1.08, L.footH * 0.25],
        [L.rFoot * 0.78, L.footH * 0.62], [L.rFoot * 0.96, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`case_foot_${tag}`, footGeo, matBrass);
            foot.position.set(sx * (L.caseW * 0.5 - 0.075 * S), 0, sz * (L.caseD * 0.5 - 0.075 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basePlinth = markNamedPart(makeMesh('case_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.044 * S, L.baseTrimH, L.caseD + 0.044 * S, 0.014 * S, 2, L.smooth)), matWoodDark));
    basePlinth.position.set(0, L.footH + L.baseTrimH * 0.5, 0);
    animGroup.add(basePlinth);

    // 2. Lower cabinet with recessed rear service bay (-Z) + front/side wainscoting
    const lowerCab = markNamedPart(makeMesh('case_lower_cabinet', makeRecessedPanel(L.caseW, L.lowerCabH, L.caseD, 0.052 * S, L.caseD * 0.44, 0.010 * S, { upAxis: '-z' }), matWood));
    lowerCab.position.set(0, L.lowerCabCenterY, 0);
    animGroup.add(lowerCab);

    const rearShelf = makeMesh('case_rear_shelf', makeRoundedBox(L.caseW - 0.13 * S, 0.022 * S, L.caseD * 0.36, 0.006 * S, 1, 2.5), matWoodDark);
    rearShelf.position.set(0, L.lowerCabCenterY - 0.02 * S, -L.caseD * 0.5 + L.caseD * 0.22);
    animGroup.add(rearShelf);

    const frontWainscot = markNamedPart(makeMesh('case_wainscot_front', makeRecessedPanel(L.caseW - 0.08 * S, L.lowerCabH - 0.07 * S, 0.026 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark));
    frontWainscot.position.set(0, L.lowerCabCenterY, L.caseD * 0.5 + 0.007 * S);
    animGroup.add(frontWainscot);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(`case_wainscot_${tag}`, makeRecessedPanel(0.026 * S, L.lowerCabH - 0.07 * S, L.caseD - 0.09 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matWoodDark);
        sideWainscot.position.set(sx * (L.caseW * 0.5 + 0.007 * S), L.lowerCabCenterY, 0);
        animGroup.add(sideWainscot);
    }

    // Front brass museum plaque mounted cleanly proud of wainscoting
    const plaqueFrame = markNamedPart(makeMesh('case_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('case_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], { face: '+z', surfaceOffset: 0.0045 });

    // 3. Outward-swinging rear service doors (-Z face)
    const doorMaxRad = 1.48;
    const hingeGeo = makeLatheProfile([[0, 0], [L.rHinge, 0], [L.rHinge, 0.042 * S], [0, 0.042 * S]], 8);
    for (const sx of [1, -1]) {
        const isL = sx > 0;
        const tag = isL ? 'l' : 'r';
        const hingeX = sx * (L.caseW * 0.5 - 0.058 * S);
        const hingeZ = -L.caseD * 0.5 - 0.006 * S;
        const openRotY = isL ? -openAmount * doorMaxRad : openAmount * doorMaxRad;
        const limitsY = isL ? [-105, 0] : [0, 105];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.lowerCabCenterY, hingeZ], {
            role: 'service_door', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openRotY, 0] });
        const panelX = -sx * (L.doorW * 0.5 - 0.004 * S);
        const doorPanel = makeMesh(`case_door_${tag}`, makeRecessedPanel(L.doorW - 0.008 * S, L.doorH, L.doorThick, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark);
        doorPanel.position.set(panelX, 0, -L.doorThick * 0.5);
        const doorPull = makeMesh(`case_door_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.085 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
        doorPull.position.set(-sx * (L.doorW - 0.042 * S), 0, -L.doorThick - 0.008 * S);
        doorOff.add(doorPanel, doorPull);
        for (const sy of [-1, 1]) {
            const hBar = makeMesh(`case_hinge_${tag}_${sy > 0 ? 't' : 'b'}`, hingeGeo, matBrass);
            hBar.position.set(hingeX, L.lowerCabCenterY + sy * (L.doorH * 0.34) - 0.021 * S, hingeZ - 0.006 * S);
            animGroup.add(hBar);
        }
    }
    hingeGeo.dispose();

    // 4. Upper curator archive drawer apron + prismatic sliding drawer
    const drawerApron = markNamedPart(makeMesh('case_drawer_apron', makeRecessedPanel(L.caseW - 0.012 * S, L.apronH, L.caseD - 0.012 * S, 0.042 * S, L.caseD * 0.72, 0.008 * S, { upAxis: '+z' }), matWood));
    drawerApron.position.set(0, L.apronCenterY, 0);
    animGroup.add(drawerApron);

    const rearLouver = makeMesh('case_rear_louver', makeRecessedPanel(L.caseW * 0.42, L.apronH * 0.62, 0.020 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matDarkMetal);
    rearLouver.position.set(0, L.apronCenterY, -(L.caseD - 0.012 * S) * 0.5 - 0.004 * S);
    animGroup.add(rearLouver);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, L.apronCenterY, L.caseD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('case_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('case_drawer_liner', makeRoundedBox(L.drawerW - 0.048 * S, 0.012 * S, L.drawerD - 0.048 * S, 0.004 * S, 1, 2.4), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.30, -L.drawerD * 0.5);
    const drawerFront = makeMesh('case_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWoodDark);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('case_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull);

    // 5. Crown molding deck + brass vitrine sill channel
    const deckCrown = markNamedPart(makeMesh('case_deck_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.056 * S, L.crownH, L.caseD + 0.056 * S, 0.014 * S, 2, L.smooth)), matWoodDark));
    deckCrown.position.set(0, L.apronTopY + L.crownH * 0.5, 0);
    const vitrineSill = makeMesh('case_vitrine_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.018 * S, 0.024 * S, L.vitrineD + 0.018 * S, 0.007 * S, 2, 2.5)), matBrass);
    vitrineSill.position.set(0, L.deckTopY + 0.012 * S, 0);
    animGroup.add(deckCrown, vitrineSill);

    // 6. Interior velvet stepped display riser + tilted museum card
    const riserBot = markNamedPart(makeMesh('case_riser_bot', makeRoundedBox(L.vitrineW * 0.72, L.riserBotH, L.vitrineD * 0.68, 0.014 * S, 2, 2.3), matVelvet));
    riserBot.position.set(0, L.deckTopY + 0.018 * S + L.riserBotH * 0.5, 0);
    const riserTop = makeMesh('case_riser_top', makeRoundedBox(L.vitrineW * 0.50, L.riserTopH, L.vitrineD * 0.46, 0.012 * S, 2, 2.3), matVelvet);
    riserTop.position.set(0, L.deckTopY + 0.018 * S + L.riserBotH + L.riserTopH * 0.5 - 0.004 * S, 0);
    animGroup.add(riserBot, riserTop);

    const innerLabel = makeMesh('case_inner_label', makeRoundedBox(0.14 * S, 0.075 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
    innerLabel.position.set(L.vitrineW * 0.24, L.deckTopY + 0.018 * S + L.riserBotH + 0.028 * S, L.vitrineD * 0.24);
    innerLabel.rotation.set(-0.55, -0.22, 0.02);
    animGroup.add(innerLabel);
    mountSurfaceDecal('case_inner_label_decal', innerLabel, matInnerCard, [0.125 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.004 });

    // 7. Vitrine brass mullions, FrontSide glass enclosure, top cornice & finials
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, L.vitrineH + 0.024 * S, L.mullionW, 0.007 * S, 2, 2.5));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.020 * S, 0.018 * S], [0.012 * S, 0.036 * S], [0, 0.044 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const mx = sx * (L.vitrineW * 0.5 - L.mullionW * 0.45);
            const mz = sz * (L.vitrineD * 0.5 - L.mullionW * 0.45);
            const mul = makeMesh(`case_mullion_${tag}`, mullionGeo, matBrass);
            mul.position.set(mx, L.vitrineBotY + L.vitrineH * 0.5, mz);
            const fin = makeMesh(`case_finial_${tag}`, finialGeo, matBrass);
            fin.position.set(mx, L.caseTotalH - 0.006 * S, mz);
            animGroup.add(mul, fin);
        }
    }
    mullionGeo.dispose(); finialGeo.dispose();

    const glassT = 0.012 * S;
    const glassSpanW = L.vitrineW - L.mullionW * 1.9;
    const glassSpanD = L.vitrineD - L.mullionW * 1.9;
    const glassMidY = L.vitrineBotY + L.vitrineH * 0.5;
    for (const sz of [1, -1]) {
        const gPane = makeMesh(`case_glass_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(glassSpanW, L.vitrineH - 0.008 * S, glassT, 0.003 * S, 1, 2.5), matGlass, false);
        gPane.position.set(0, glassMidY, sz * (L.vitrineD * 0.5 - L.mullionW * 0.45));
        animGroup.add(gPane);
    }
    for (const sx of [1, -1]) {
        const gPane = makeMesh(`case_glass_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(glassT, L.vitrineH - 0.008 * S, glassSpanD, 0.003 * S, 1, 2.5), matGlass, false);
        gPane.position.set(sx * (L.vitrineW * 0.5 - L.mullionW * 0.45), glassMidY, 0);
        animGroup.add(gPane);
    }

    const topCornice = markNamedPart(makeMesh('case_top_cornice', makeRecessedPanel(L.vitrineW + 0.048 * S, L.hoodH, L.vitrineD + 0.048 * S, 0.055 * S, L.hoodH * 0.48, 0.012 * S, { upAxis: '+y' }), matWoodDark));
    topCornice.position.set(0, L.vitrineTopY + L.hoodH * 0.5, 0);
    const topBrassRim = makeMesh('case_top_brass_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.022 * S, 0.022 * S, L.vitrineD + 0.022 * S, 0.006 * S, 2, 2.5)), matBrass);
    topBrassRim.position.set(0, L.vitrineTopY + 0.004 * S, 0);
    const topGlass = makeMesh('case_glass_top', makeRoundedBox(L.vitrineW - 0.08 * S, 0.012 * S, L.vitrineD - 0.08 * S, 0.003 * S, 1, 2.5), matGlass, false);
    topGlass.position.set(0, L.vitrineTopY + L.hoodH * 0.62, 0);
    animGroup.add(topCornice, topBrassRim, topGlass);

    // 8. Interior museum track spotlights (nightMode warm accent)
    const spotGeo = makeLatheProfile([[0, 0], [L.rSpot * 0.72, 0], [L.rSpot, 0.048 * S], [0, 0.052 * S]], 10);
    const lensGeo = new THREE.SphereGeometry(L.rSpot * 0.68, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const spX = sx * (L.vitrineW * 0.26);
        const spY = L.vitrineTopY - 0.018 * S;
        const housing = makeMesh(`case_spot_housing_${tag}`, spotGeo, matDarkMetal);
        housing.position.set(spX, spY, 0.06 * S);
        housing.rotation.set(0.18, 0, sx * 0.24);
        const lens = makeMesh(`case_spot_lens_${tag}`, lensGeo, matGlow, false);
        lens.position.set(spX - sx * 0.008 * S, spY - 0.012 * S, 0.052 * S);
        animGroup.add(housing, lens);
    }
    spotGeo.dispose(); lensGeo.dispose();

    // 9. Optional intermediate tempered glass shelves (shelfTiers >= 2)
    if (shelfTiers >= 2) {
        const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin * 0.85, 0.026 * S], [0, 0.026 * S]], 8);
        const extraShelves = shelfTiers - 1;
        const usableH = L.vitrineH - 0.16 * S;
        for (let i = 1; i <= extraShelves; i++) {
            const sy = L.vitrineBotY + 0.14 * S + (usableH * i) / (extraShelves + 1);
            const shelf = makeMesh(`case_glass_shelf_${i}`, makeRoundedBox(L.vitrineW - 0.085 * S, 0.014 * S, L.vitrineD - 0.085 * S, 0.004 * S, 1, 2.5), matGlass, false);
            shelf.position.set(0, sy, 0);
            animGroup.add(shelf);
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const pin = makeMesh(`case_shelf_pin_${i}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
                    pin.position.set(sx * (L.vitrineW * 0.5 - L.mullionW * 0.85), sy - 0.018 * S, sz * (L.vitrineD * 0.5 - L.mullionW * 0.85));
                    animGroup.add(pin);
                }
            }
        }
        pinGeo.dispose();
    }

    // 10. Optional curated hero artifact (gilded royal amphora chalice on velvet riser)
    if (hasArtifact) {
        const baseY = L.riserTopY + 0.010 * S;
        const chaliceGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S], [0.028 * S, 0.042 * S],
            [0.022 * S, 0.095 * S], [0.042 * S, 0.115 * S], [0.092 * S, 0.175 * S],
            [0.098 * S, 0.235 * S], [0.066 * S, 0.295 * S], [0.082 * S, 0.335 * S],
            [0.068 * S, 0.342 * S], [0.048 * S, 0.295 * S], [0, 0.280 * S]
        ], 16);
        const chalice = markNamedPart(makeMesh('case_hero_chalice', chaliceGeo, matArtifact));
        chalice.position.set(-0.02 * S, baseY, -0.01 * S);
        animGroup.add(chalice);
        chaliceGeo.dispose();

        for (const sx of [-1, 1]) {
            const handlePts = [
                [sx * 0.068 * S, baseY + 0.295 * S, -0.01 * S],
                [sx * 0.132 * S, baseY + 0.285 * S, -0.01 * S],
                [sx * 0.138 * S, baseY + 0.210 * S, -0.01 * S],
                [sx * 0.082 * S, baseY + 0.165 * S, -0.01 * S]
            ];
            const handle = makeMesh(`case_chalice_handle_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(handlePts, [0.011 * S, 0.013 * S, 0.012 * S, 0.010 * S], 10, 8), matArtifact);
            handle.position.x -= 0.02 * S;
            animGroup.add(handle);
        }

        const gemGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        for (const sz of [1, -1]) {
            const gem = makeMesh(`case_chalice_gem_${sz > 0 ? 'f' : 'b'}`, gemGeo, matGem);
            gem.position.set(-0.02 * S, baseY + 0.215 * S, -0.01 * S + sz * 0.092 * S);
            gem.scale.set(1.0, 1.35, 0.55);
            animGroup.add(gem);
        }
        gemGeo.dispose();
    }

    // 11. Standard sockets & analytical collider
    addSocket('tabletop_center', animGroup, [0, L.riserTopY + 0.014 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.caseTotalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_display_case_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}