// Asset: cemetery_angel_statue | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Stylized Victorian Gothic Memorial

export const meta = {
    id: 'cemetery_angel_statue',
    name: 'Cemetery Angel Statue',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['cemetery', 'angel', 'statue', 'gothic', 'victorian', 'monument', 'memorial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_marble', options: ['weathered_marble', 'mossy_granite', 'obsidian_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.1 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.05, step: 0.15 },
        hasLanternAndFence: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Marble Angel', values: { colorway: 'weathered_marble', accentColor: '', pedestalHeight: 1.25, wingSpan: 1.65, hasLanternAndFence: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quiet Shrine Statue', values: { colorway: 'weathered_marble', accentColor: '', pedestalHeight: 0.95, wingSpan: 1.30, hasLanternAndFence: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Seraph', values: { colorway: 'obsidian_gilt', accentColor: '#FFBE42', pedestalHeight: 1.65, wingSpan: 2.05, hasLanternAndFence: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Vigil Lantern', values: { colorway: 'mossy_granite', accentColor: '#7BE8FF', pedestalHeight: 1.35, wingSpan: 1.75, hasLanternAndFence: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Winged Bare Monolith', values: { colorway: 'obsidian_gilt', accentColor: '', pedestalHeight: 1.15, wingSpan: 1.90, hasLanternAndFence: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_cemetery_gate', 'victorian_mausoleum_crypt', 'wrought_iron_grave_fence', 'weathered_gothic_tombstone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, makeVinylHead, buildStylizedHairstyle,
        makeFeatherGeo, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_marble', 'mossy_granite', 'obsidian_gilt'], 'weathered_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.95, 1.65, 1.25);
    const wingSpan = clamp(options.wingSpan, 1.30, 2.05, 1.65);
    const hasLanternAndFence = options.hasLanternAndFence !== undefined ? Boolean(options.hasLanternAndFence) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, wingSpan, hasLanternAndFence, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_marble: { statue: '#D7D4CC', pedestal: '#7B808A', moss: '#4C7A47', gilt: '#D4A852', iron: '#343A44', wax: '#EDE3CE', glow: '#FF9E2C' },
        mossy_granite: { statue: '#9FA6A4', pedestal: '#61696E', moss: '#3E6E42', gilt: '#B89B5E', iron: '#2F363D', wax: '#DDD8C8', glow: '#7BE8FF' },
        obsidian_gilt: { statue: '#4D525E', pedestal: '#353A44', moss: '#3B5C48', gilt: '#E2B44B', iron: '#272B33', wax: '#E8DCC4', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.38 * S, plinthH: 0.22 * S, plinthD: 2.24 * S,
        stepW: 1.88 * S, stepH: 0.18 * S, stepD: 1.76 * S,
        pedW: 1.08 * S, pedH: pedestalHeight * S, pedD: 1.04 * S,
        capW: 1.26 * S, capH: 0.16 * S, capD: 1.22 * S,
        robeH: 1.12 * S, rRobeBot: 0.42 * S, rRobeWaist: 0.20 * S,
        torsoH: 0.44 * S, headH: 0.38 * S,
        wingHalfSpan: wingSpan * 0.5 * S,
        hasLanternAndFence
    });

    const matStatue = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.statue, roughness: 0.80, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPedestal = makeMat('mat_pedestal_stone', 'stone_mineral', {
        color: pal.pedestal, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_moss_ivy', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matGilt = makeMat('mat_gilt_brass', 'metal_hardware', {
        color: pal.gilt, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.56, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8ECFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_emissive_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.statue);
        if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.pedestal);
        if (matByName.mat_moss_ivy) matByName.mat_moss_ivy.color.set(p.moss);
        if (matByName.mat_gilt_brass) matByName.mat_gilt_brass.color.set(p.gilt);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
        if (matByName.mat_emissive_flame) {
            matByName.mat_emissive_flame.color.set(g);
            setDayEmissive(matByName.mat_emissive_flame, g, 0.24);
            setNightEmissive(matByName.mat_emissive_flame, g, 1.55);
        }
    });

    const plinthGroup = makeGroup('plinth_assembly');
    const angelGroup = makeGroup('angel_figure_assembly');
    animGroup.add(plinthGroup, angelGroup);

    // --- 1. Stepped Gothic Plinth & Pedestal ---
    const plinthBase = markNamedPart(makeMesh('statue_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45)), matPedestal));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinthBase);

    const stepBaseY = L.plinthH - 0.015 * S;
    const plinthStep = markNamedPart(makeMesh('statue_plinth_step', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.05 * S, 2, 2.45)), matPedestal));
    plinthStep.position.set(0, stepBaseY + L.stepH * 0.5, 0);
    plinthGroup.add(plinthStep);

    const pedBaseY = stepBaseY + L.stepH - 0.015 * S;
    const pedDado = markNamedPart(makeMesh('statue_pedestal_dado', makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, 2.5, 0.90), matPedestal));
    pedDado.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    plinthGroup.add(pedDado);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.pedH - 0.06 * S, 0.16 * S, 0.025 * S, 2, 2.55, 0.92));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStatue);
            pil.position.set(sx * (L.pedW * 0.46), pedBaseY + (L.pedH - 0.06 * S) * 0.5 + 0.02 * S, sz * (L.pedD * 0.46));
            plinthGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const corniceY = pedBaseY + L.pedH - 0.015 * S;
    const pedCornice = makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.capW - 0.08 * S, 0.11 * S, L.capD - 0.08 * S, 0.03 * S, 2, 2.45, 1.08)), matStatue);
    pedCornice.position.set(0, corniceY + 0.055 * S, 0);
    const pedCap = markNamedPart(makeMesh('statue_pedestal_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.04 * S, 2, 2.45)), matPedestal));
    pedCap.position.set(0, corniceY + 0.095 * S + L.capH * 0.5, 0);
    plinthGroup.add(pedCornice, pedCap);

    // Front & Back Recessed Gothic Epitaph Panels (proud of tapered shaft)
    const panelH = Math.min(0.68 * S, L.pedH * 0.62);
    const panelW = 0.62 * S;
    const panelY = pedBaseY + L.pedH * 0.52;
    const taperMid = 1 - 0.10 * 0.52;
    const pedFaceZ = L.pedD * 0.5 * taperMid;
    const panelGeo = makeRecessedPanel(panelW, panelH, 0.11 * S, 0.065 * S, 0.055 * S, 0.015 * S);
    const frontPanel = markNamedPart(makeMesh('pedestal_epitaph_panel_f', panelGeo, matStatue));
    frontPanel.position.set(0, panelY, pedFaceZ + 0.035 * S);
    const backPanel = makeMesh('pedestal_epitaph_panel_b', panelGeo, matStatue);
    backPanel.position.set(0, panelY, -(pedFaceZ + 0.035 * S));
    backPanel.rotation.y = Math.PI;
    plinthGroup.add(frontPanel, backPanel);
    panelGeo.dispose();

    const epitaphDecalMat = makeCanvasDecal('mat_epitaph_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#484D56', primaryColor: pal.gilt, accentColor: '#C5C9D0' });
        ctx2d.fillStyle = 'rgba(26, 28, 34, 0.72)';
        ctx2d.fillRect(w * 0.14, h * 0.64, w * 0.72, h * 0.22);
        ctx2d.strokeStyle = pal.gilt;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.14, h * 0.64, w * 0.72, h * 0.22);
        ctx2d.fillStyle = '#EAE4D4';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IN MEMORIAM', w * 0.5, h * 0.75, w * 0.64);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('pedestal_epitaph_decal', frontPanel, epitaphDecalMat, [panelW * 0.76, panelH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: plinthGroup
    });

    // --- 2. Sculpted Angel Figure (Draped Robe, Praying Arms, Vinyl Head & Halo) ---
    const statueBaseY = corniceY + 0.095 * S + L.capH - 0.015 * S;
    const angelDais = makeMesh('angel_base_dais', makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.48 * S, 0.04 * S], [0.43 * S, 0.09 * S], [0.38 * S, 0.11 * S], [0, 0.11 * S]
    ], 20), matStatue);
    angelDais.position.set(0, statueBaseY, 0);
    angelGroup.add(angelDais);

    const robeY0 = statueBaseY + 0.09 * S;
    const robeGeo = makeLatheProfile([
        [0, 0], [L.rRobeBot, 0], [L.rRobeBot * 1.03, 0.12 * S], [L.rRobeBot * 0.86, 0.36 * S],
        [L.rRobeBot * 0.68, 0.68 * S], [L.rRobeWaist * 1.15, 0.94 * S], [L.rRobeWaist, L.robeH], [0, L.robeH]
    ], 24);
    const robeMesh = markNamedPart(makeMesh('angel_draped_robe', robeGeo, matStatue));
    robeMesh.position.set(0, robeY0, 0);
    angelGroup.add(robeMesh);

    // Sculpted vertical drapery folds around full 360° perimeter (front + back detail)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.28;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const foldPts = [
            [cs * (L.rRobeBot * 0.96), robeY0 + 0.03 * S, sn * (L.rRobeBot * 0.96)],
            [cs * (L.rRobeBot * 0.78), robeY0 + L.robeH * 0.44, sn * (L.rRobeBot * 0.78)],
            [cs * (L.rRobeWaist * 1.02), robeY0 + L.robeH * 0.94, sn * (L.rRobeWaist * 1.02)]
        ];
        const fold = makeMesh(`angel_robe_fold_${i + 1}`, makeTaperedTube(foldPts, [0.055 * S, 0.042 * S, 0.024 * S], 10, 8), matStatue);
        angelGroup.add(fold);
    }

    const waistY = robeY0 + L.robeH - 0.03 * S;
    const girdleGeo = makeLatheProfile([
        [0, 0], [L.rRobeWaist * 1.08, 0], [L.rRobeWaist * 1.16, 0.045 * S], [L.rRobeWaist * 1.06, 0.09 * S], [0, 0.09 * S]
    ], 20);
    const girdle = makeMesh('angel_waist_girdle', girdleGeo, matGilt);
    girdle.position.set(0, waistY - 0.02 * S, 0);
    angelGroup.add(girdle);

    const torsoGeo = makeLatheProfile([
        [0, 0], [L.rRobeWaist * 1.02, 0], [0.23 * S, 0.14 * S], [0.27 * S, 0.30 * S],
        [0.24 * S, 0.40 * S], [0.11 * S, L.torsoH], [0, L.torsoH]
    ], 22, [1.08, 1.0, 0.86]);
    const torsoMesh = markNamedPart(makeMesh('angel_upper_torso', torsoGeo, matStatue));
    torsoMesh.position.set(0, waistY + 0.02 * S, 0);
    angelGroup.add(torsoMesh);

    // Diagonal sculpted sash (hero asymmetry across torso)
    const sashPts = [
        [0.19 * S, waistY + L.torsoH - 0.04 * S, -0.14 * S],
        [0.16 * S, waistY + L.torsoH - 0.02 * S, 0.16 * S],
        [-0.02 * S, waistY + L.torsoH * 0.48, 0.22 * S],
        [-0.20 * S, waistY + 0.06 * S, 0.10 * S],
        [-0.22 * S, waistY - 0.28 * S, 0.14 * S]
    ];
    const sashMesh = makeMesh('angel_shoulder_sash', makeTaperedTube(sashPts, [0.038 * S, 0.044 * S, 0.048 * S, 0.044 * S, 0.032 * S], 14, 8, { profile: 'strap', aspect: 0.45 }), matStatue);
    angelGroup.add(sashMesh);

    // Praying Arms, Flowing Sleeves & Clasped Hands with Stone Lily Chalice
    const shoulderY = waistY + L.torsoH - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * 0.24 * S, shoulderY, -0.02 * S],
            [sgn * 0.28 * S, shoulderY - 0.18 * S, 0.11 * S],
            [sgn * 0.10 * S, shoulderY - 0.15 * S, 0.28 * S]
        ];
        const armMesh = makeMesh(`angel_arm_${tag}`, makeTaperedTube(armPts, [0.072 * S, 0.066 * S, 0.048 * S], 12, 10), matStatue);
        angelGroup.add(armMesh);

        const sleeveDrape = makeMesh(`angel_sleeve_drape_${tag}`, makeLatheProfile([
            [0, 0], [0.078 * S, 0], [0.095 * S, 0.09 * S], [0.062 * S, 0.22 * S], [0, 0.22 * S]
        ], 12), matStatue);
        sleeveDrape.position.set(sgn * 0.23 * S, shoulderY - 0.34 * S, 0.14 * S);
        sleeveDrape.rotation.z = sgn * 0.22;
        angelGroup.add(sleeveDrape);
    }

    const handsPosY = shoulderY - 0.13 * S;
    const handsPosZ = 0.30 * S;
    const claspedHands = markNamedPart(makeMesh('angel_clasped_hands', makeRoundedBox(0.14 * S, 0.13 * S, 0.12 * S, 0.045 * S, 2, 2.3), matStatue));
    claspedHands.position.set(0, handsPosY, handsPosZ);
    claspedHands.rotation.x = -0.35;
    angelGroup.add(claspedHands);

    const chalice = makeMesh('angel_memorial_chalice', makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.022 * S, 0.05 * S], [0.062 * S, 0.13 * S], [0.054 * S, 0.16 * S], [0, 0.16 * S]
    ], 14), matGilt);
    chalice.position.set(0, handsPosY + 0.01 * S, handsPosZ + 0.02 * S);
    angelGroup.add(chalice);

    // Neck, Contemplative Tilted Head & Sculpted Stone Hair
    const neckY = waistY + L.torsoH - 0.01 * S;
    const neckMesh = makeMesh('angel_neck', makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.082 * S, 0.10 * S], [0.088 * S, 0.15 * S], [0, 0.15 * S]
    ], 14), matStatue);
    neckMesh.position.set(0, neckY, 0);
    angelGroup.add(neckMesh);

    const headGroup = makeGroup('angel_head_group');
    headGroup.position.set(0, neckY + 0.12 * S, 0.02 * S);
    headGroup.rotation.x = 0.18;
    angelGroup.add(headGroup);

    const headMesh = markNamedPart(makeMesh('angel_head', makeVinylHead(L.headH, 20), matStatue));
    headMesh.position.set(0, L.headH * 0.46, 0);
    headGroup.add(headMesh);

    const hairRes = buildStylizedHairstyle(L.headH, 'mage_waves', matStatue, { name: 'angel_hair', hasAhoge: false });
    hairRes.group.position.set(0, L.headH * 0.46, 0);
    headGroup.add(hairRes.group);

    // Serene closed-eye stone brow arcs
    for (const sgn of [-1, 1]) {
        const lid = makeMesh(`angel_eyelid_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * 0.036 * S, L.headH * 0.44, L.headH * 0.44],
            [sgn * 0.072 * S, L.headH * 0.42, L.headH * 0.43],
            [sgn * 0.106 * S, L.headH * 0.44, L.headH * 0.39]
        ], [0.008 * S, 0.011 * S, 0.008 * S], 6, 6), matStatue);
        headGroup.add(lid);
    }

    // Gilded Gothic Halo Ring (structurally bridged to back of head so zero floating)
    const rHalo = 0.25 * S;
    const haloCenterY = L.headH * 0.72;
    const haloCenterZ = -L.headH * 0.34;
    const haloPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        haloPts.push([Math.cos(a) * rHalo, haloCenterY + Math.sin(a) * rHalo, haloCenterZ]);
    }
    const haloRing = markNamedPart(makeMesh('angel_gilt_halo', makeTaperedTube(haloPts, 0.020 * S, 24, 8, { closed: true }), matGilt));
    headGroup.add(haloRing);
    makeStrutBetween('angel_halo_stem', [0, L.headH * 0.48, -L.headH * 0.24], [0, haloCenterY - rHalo * 0.45, haloCenterZ], 0.016 * S, matGilt, { parent: headGroup, embed: 0.02 * S });

    for (let r = 0; r < 5; r++) {
        const a = Math.PI * 0.12 + (r / 4) * Math.PI * 0.76;
        const rayLen = (r === 2 ? 0.11 : 0.075) * S;
        makeStrutBetween(`angel_halo_ray_${r + 1}`,
            [Math.cos(a) * (rHalo - 0.01 * S), haloCenterY + Math.sin(a) * (rHalo - 0.01 * S), haloCenterZ],
            [Math.cos(a) * (rHalo + rayLen), haloCenterY + Math.sin(a) * (rHalo + rayLen), haloCenterZ],
            [0.014 * S, 0.004 * S], matGilt, { parent: headGroup, embed: 0.012 * S }
        );
    }

    // --- 3. Monumental Sculpted Feathered Angel Wings (Left & Right) ---
    const wingAnchorY = shoulderY + 0.02 * S;
    const wingAnchorZ = -0.18 * S;
    const wingSpanRatio = L.wingHalfSpan / (0.825 * S);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const archPts = [
            [sgn * 0.10 * S, wingAnchorY, wingAnchorZ + 0.06 * S],
            [sgn * 0.34 * S * wingSpanRatio, wingAnchorY + 0.34 * S, wingAnchorZ - 0.14 * S],
            [sgn * 0.68 * S * wingSpanRatio, wingAnchorY + 0.26 * S, wingAnchorZ - 0.28 * S],
            [sgn * 0.86 * S * wingSpanRatio, wingAnchorY - 0.12 * S, wingAnchorZ - 0.36 * S]
        ];
        const wingArch = markNamedPart(makeMesh(`angel_wing_arch_${side}`, makeTaperedTube(archPts, [0.068 * S, 0.078 * S, 0.062 * S, 0.036 * S], 14, 10), matStatue));
        angelGroup.add(wingArch);

        // 8 layered sculpted stone feathers sweeping down & out from each wing arch
        const featherDefs = [
            { u: 0.22, len: 0.44 * S, w: 0.13 * S, pitch: 1.48, yaw: 0.24, roll: 0.12 },
            { u: 0.34, len: 0.56 * S, w: 0.14 * S, pitch: 1.44, yaw: 0.32, roll: 0.16 },
            { u: 0.46, len: 0.68 * S, w: 0.145 * S, pitch: 1.40, yaw: 0.40, roll: 0.20 },
            { u: 0.58, len: 0.80 * S, w: 0.15 * S, pitch: 1.36, yaw: 0.48, roll: 0.22 },
            { u: 0.70, len: 0.88 * S, w: 0.15 * S, pitch: 1.32, yaw: 0.55, roll: 0.24 },
            { u: 0.82, len: 0.92 * S, w: 0.145 * S, pitch: 1.28, yaw: 0.62, roll: 0.26 },
            { u: 0.92, len: 0.84 * S, w: 0.135 * S, pitch: 1.22, yaw: 0.70, roll: 0.28 },
            { u: 1.00, len: 0.72 * S, w: 0.12 * S, pitch: 1.15, yaw: 0.78, roll: 0.30 }
        ];
        for (let fi = 0; fi < featherDefs.length; fi++) {
            const fd = featherDefs[fi];
            const segF = fd.u * 3;
            const i0 = Math.min(2, Math.floor(segF));
            const t = segF - i0;
            const p0 = archPts[i0], p1 = archPts[i0 + 1];
            const fx = p0[0] + (p1[0] - p0[0]) * t;
            const fy = p0[1] + (p1[1] - p0[1]) * t;
            const fz = p0[2] + (p1[2] - p0[2]) * t;

            const fGeo = makeFeatherGeo(fd.len * (0.85 + 0.15 * wingSpanRatio), fd.w, 0.036 * S, {
                side, style: 'avian_organic', droop: 0.16, segL: 5, ringPts: 6
            });
            const fMesh = makeMesh(`angel_wing_feather_${side}_${fi + 1}`, fGeo, matStatue);
            fMesh.position.set(fx, fy, fz - (fi % 2) * 0.014 * S);
            fMesh.rotation.set(fd.pitch, sgn * fd.yaw, sgn * fd.roll);
            angelGroup.add(fMesh);
        }
    }

    // --- 4. Moss Cushions & Carved Tribute Wreath (Plinth-Clamped Asymmetry) ---
    const mossSpots = [
        [-L.stepW * 0.42, stepBaseY + L.stepH + 0.02 * S, L.stepD * 0.38, 0.18 * S],
        [L.stepW * 0.38, stepBaseY + L.stepH + 0.01 * S, -L.stepD * 0.40, 0.20 * S],
        [-L.plinthW * 0.38, L.plinthH + 0.02 * S, -L.plinthD * 0.36, 0.22 * S],
        [L.pedW * 0.42, corniceY + 0.04 * S, -L.pedD * 0.36, 0.13 * S]
    ];
    for (let mi = 0; mi < mossSpots.length; mi++) {
        const [mx, my, mz, rMoss] = mossSpots[mi];
        const mGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 41 + mi * 7 });
        const mMesh = makeMesh(`statue_moss_tuft_${mi + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        mMesh.rotation.y = (rand() - 0.5) * 1.4;
        plinthGroup.add(mMesh);
    }

    // Carved Stone Tribute Wreath resting against right-front step
    const wreathX = 0.44 * S, wreathY = stepBaseY + L.stepH + 0.13 * S, wreathZ = L.pedD * 0.5 + 0.12 * S;
    const wreathPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        wreathPts.push([Math.cos(a) * 0.16 * S, Math.sin(a) * 0.16 * S, 0]);
    }
    const wreathMesh = markNamedPart(makeMesh('memorial_tribute_wreath', makeTaperedTube(wreathPts, 0.042 * S, 18, 8, { closed: true }), matMoss));
    wreathMesh.position.set(wreathX, wreathY, wreathZ);
    wreathMesh.rotation.set(-0.34, -0.26, 0);
    plinthGroup.add(wreathMesh);

    const bowMesh = makeMesh('memorial_wreath_ribbon', makeRoundedBox(0.11 * S, 0.07 * S, 0.06 * S, 0.02 * S, 1, 2.4), matGilt);
    bowMesh.position.set(wreathX + 0.02 * S, wreathY - 0.13 * S, wreathZ + 0.06 * S);
    bowMesh.rotation.y = -0.26;
    plinthGroup.add(bowMesh);

    // --- 5. Conditional Structure: Asymmetric Wrought-Iron Memorial Lantern & Rear Gothic Fence ---
    if (hasLanternAndFence) {
        const postX = -L.plinthW * 0.37;
        const postZ = L.plinthD * 0.30;
        const postBaseY = L.plinthH - 0.02 * S;
        const postH = (1.68 + (pedestalHeight - 1.25) * 0.45) * S;

        const lanternPost = markNamedPart(makeMesh('gothic_lantern_post', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.10 * S, 0.10 * S], [0.055 * S, 0.24 * S],
            [0.042 * S, postH * 0.65], [0.056 * S, postH * 0.72], [0.036 * S, postH], [0, postH]
        ], 12), matIron));
        lanternPost.position.set(postX, postBaseY, postZ);
        plinthGroup.add(lanternPost);

        const hookTopY = postBaseY + postH;
        const hookPts = [
            [postX, hookTopY - 0.04 * S, postZ],
            [postX + 0.08 * S, hookTopY + 0.18 * S, postZ + 0.02 * S],
            [postX + 0.28 * S, hookTopY + 0.20 * S, postZ + 0.04 * S],
            [postX + 0.34 * S, hookTopY + 0.06 * S, postZ + 0.04 * S]
        ];
        const hookArm = makeMesh('gothic_lantern_hook', makeTaperedTube(hookPts, [0.026 * S, 0.024 * S, 0.022 * S, 0.018 * S], 12, 8), matIron);
        plinthGroup.add(hookArm);

        const lanX = postX + 0.34 * S, lanZ = postZ + 0.04 * S;
        const lanTopY = hookTopY - 0.10 * S;
        makeStrutBetween('gothic_lantern_chain', [lanX, hookTopY + 0.07 * S, lanZ], [lanX, lanTopY, lanZ], 0.011 * S, matIron, { parent: plinthGroup, embed: 0.015 * S });

        const lanCap = makeMesh('gothic_lantern_cap', makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.11 * S, 0.04 * S], [0.04 * S, 0.11 * S], [0.015 * S, 0.15 * S], [0, 0.15 * S]
        ], 6), matIron);
        lanCap.position.set(lanX, lanTopY - 0.13 * S, lanZ);

        const lanGlass = makeMesh('gothic_lantern_glass', makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.105 * S, 0.20 * S], [0, 0.20 * S]
        ], 6), matGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.33 * S, lanZ);

        const lanBase = makeMesh('gothic_lantern_base', makeLatheProfile([
            [0, 0], [0.025 * S, 0], [0.10 * S, 0.06 * S], [0.115 * S, 0.09 * S], [0, 0.09 * S]
        ], 6), matIron);
        lanBase.position.set(lanX, lanTopY - 0.41 * S, lanZ);

        const lanFlame = markNamedPart(makeMesh('gothic_lantern_flame', makeLatheProfile([
            [0, 0], [0.036 * S, 0.02 * S], [0.042 * S, 0.06 * S], [0.020 * S, 0.12 * S], [0, 0.14 * S]
        ], 10), matGlow, false));
        lanFlame.position.set(lanX, lanTopY - 0.31 * S, lanZ);
        plinthGroup.add(lanCap, lanGlass, lanBase, lanFlame);

        // Rear Gothic Wrought-Iron Memorial Fence (clamped inside plinth footprint)
        const fenceZ = -L.plinthD * 0.41;
        const fenceHalfW = L.plinthW * 0.40;
        const fenceH = 0.88 * S;
        const fPostGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.052 * S, 0.10 * S], [0.040 * S, fenceH], [0.060 * S, fenceH + 0.06 * S], [0.016 * S, fenceH + 0.16 * S], [0, fenceH + 0.18 * S]
        ], 8);
        for (const sgn of [-1, 1]) {
            const fp = makeMesh(`gothic_fence_post_${sgn > 0 ? 'l' : 'r'}`, fPostGeo, matIron);
            fp.position.set(sgn * fenceHalfW, postBaseY, fenceZ);
            plinthGroup.add(fp);
        }
        fPostGeo.dispose();

        for (const [ri, ry] of [[1, postBaseY + 0.18 * S], [2, postBaseY + fenceH - 0.14 * S]]) {
            makeStrutBetween(`gothic_fence_rail_${ri}`, [-fenceHalfW, ry, fenceZ], [fenceHalfW, ry, fenceZ], 0.020 * S, matIron, { parent: plinthGroup, embed: 0.02 * S });
        }
        const picketGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, fenceH - 0.10 * S], [0.038 * S, fenceH - 0.02 * S], [0.008 * S, fenceH + 0.10 * S], [0, fenceH + 0.11 * S]
        ], 6);
        for (let pi = 0; pi < 5; pi++) {
            const px = -fenceHalfW * 0.72 + (pi / 4) * (fenceHalfW * 1.44);
            const pk = makeMesh(`gothic_fence_picket_${pi + 1}`, picketGeo, matIron);
            pk.position.set(px, postBaseY + 0.14 * S, fenceZ);
            plinthGroup.add(pk);
        }
        picketGeo.dispose();

        // Twin Memorial Vigil Candles on front-right plinth step
        for (const [ci, cx, cz, ch] of [
            [1, -0.34 * S, L.stepD * 0.42, 0.16 * S],
            [2, -0.46 * S, L.stepD * 0.37, 0.11 * S]
        ]) {
            const cMesh = makeMesh(`vigil_candle_${ci}`, makeLatheProfile([
                [0, 0], [0.044 * S, 0], [0.040 * S, ch], [0, ch]
            ], 10), matWax);
            cMesh.position.set(cx, stepBaseY + L.stepH - 0.01 * S, cz);
            const wMesh = makeMesh(`vigil_candle_flame_${ci}`, makeLatheProfile([
                [0, 0], [0.014 * S, 0.015 * S], [0.006 * S, 0.048 * S], [0, 0.055 * S]
            ], 8), matGlow, false);
            wMesh.position.set(cx, stepBaseY + L.stepH + ch - 0.01 * S, cz);
            plinthGroup.add(cMesh, wMesh);
        }
    }

    const statueTopY = neckY + 0.12 * S + haloCenterY + rHalo + 0.12 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, statueTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(angelGroup, { name: 'col_statue_figure', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}