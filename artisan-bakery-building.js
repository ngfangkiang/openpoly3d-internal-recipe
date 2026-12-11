// Asset: artisan_bakery_building | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tapered village bakery on stone plinth with flared roof, display window, awning, and wood-fired oven chimney.
// Knobs: colorway, accentColor, footprintWidth, roofStyle, hasOvenChimneyAndSign, nightMode, scale.

export const meta = {
    id: 'artisan_bakery_building',
    name: 'Artisan Bakery Building',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'bakery', 'shop', 'medieval', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_brioche', options: ['warm_brioche', 'berry_patisserie', 'matcha_boulangerie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.5, min: 3.9, max: 5.1, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gabled', options: ['flared_gabled', 'dormer_attic'] },
        hasOvenChimneyAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Brioche Bakery', values: { colorway: 'warm_brioche', accentColor: '', footprintWidth: 4.5, roofStyle: 'flared_gabled', hasOvenChimneyAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Corner Bakehouse', values: { colorway: 'warm_brioche', accentColor: '', footprintWidth: 3.9, roofStyle: 'flared_gabled', hasOvenChimneyAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Patisserie', values: { colorway: 'berry_patisserie', accentColor: '', footprintWidth: 5.1, roofStyle: 'dormer_attic', hasOvenChimneyAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Hearth Glow', values: { colorway: 'matcha_boulangerie', accentColor: '#FF9E2C', footprintWidth: 4.5, roofStyle: 'dormer_attic', hasOvenChimneyAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Village Millhouse', values: { colorway: 'berry_patisserie', accentColor: '#FFBE42', footprintWidth: 4.8, roofStyle: 'dormer_attic', hasOvenChimneyAndSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_bread_basket', 'village_market_stall', 'medieval_delivery_cart', 'street_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_brioche', 'berry_patisserie', 'matcha_boulangerie'], 'warm_brioche');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.9, 5.1, 4.5);
    const roofStyle = pick(options.roofStyle, ['flared_gabled', 'dormer_attic'], 'flared_gabled');
    const hasOvenChimneyAndSign = options.hasOvenChimneyAndSign !== undefined ? Boolean(options.hasOvenChimneyAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasOvenChimneyAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_brioche: { plaster: '#F5EAD6', timber: '#754C29', stone: '#7C838C', brick: '#A9523D', roof: '#B85537', awning: '#C93B4B', stripe: '#FFF6E5', glow: '#FF9E2C' },
        berry_patisserie: { plaster: '#FAF0EA', timber: '#633F2B', stone: '#747884', brick: '#9C4B54', roof: '#4A556E', awning: '#B5385A', stripe: '#FFF5F0', glow: '#FFBE42' },
        matcha_boulangerie: { plaster: '#F2EFE2', timber: '#5E4226', stone: '#707973', brick: '#9E5840', roof: '#34694D', awning: '#3B8C5A', stripe: '#FFF8E8', glow: '#FFAD38' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_brioche;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.1) * S,
        plinthH: 0.26 * S,
        plinthD: 4.9 * S,
        wallW: footprintWidth * S,
        wallH: 2.62 * S,
        wallD: 3.5 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.38 * S,
        pitchH: 1.92 * S,
        roofThick: 0.16 * S,
        roofSag: 0.11 * S,
        doorX: -0.68 * S,
        displayX: 0.78 * S,
        hasDormer: roofStyle === 'dormer_attic',
        hasOvenChimneyAndSign
    });

    const matPlaster = makeMat('mat_bakery_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_bakery_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matStone = makeMat('mat_bakery_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matBrick = makeMat('mat_bakery_brick', 'stone_mineral', { color: pal.brick, roughness: 0.86, metalness: 0.02 });
    const matRoof = makeMat('mat_bakery_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matAwning = makeMat('mat_bakery_awning', 'cloth_accent', { color: pal.awning, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_bakery_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matPastry = makeMat('mat_bakery_pastry', 'secondary_trim', { color: '#D68A3E', roughness: 0.48, metalness: 0.03 });
    const matFoliage = makeMat('mat_bakery_foliage', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_bakery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matAwningStripes = makeCanvasDecal('mat_bakery_awning_stripes', (ctx2d, w, h) => {
        const stripeCount = 7;
        const sw = w / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? pal.awning : pal.stripe;
            ctx2d.fillRect(i * sw, 0, sw + 1, h);
        }
        ctx2d.fillStyle = 'rgba(0,0,0,0.12)';
        ctx2d.fillRect(0, h - 22, w, 22);
    }, { width: 512, height: 256, roughness: 0.74, metalness: 0.02, transparent: false });

    const matLintelSign = makeCanvasDecal('mat_bakery_lintel_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.awning });
        ctx2d.fillStyle = '#3B2313';
        ctx2d.fillRect(36, h * 0.26, w - 72, h * 0.48);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(44, h * 0.29, w - 88, h * 0.42);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 68px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAKERY', w * 0.5, h * 0.51, w - 120);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });

    const matSignEmblem = makeCanvasDecal('mat_bakery_sign_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.timber;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C97B2E';
        ctx2d.lineWidth = 26;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.54, w * 0.24, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D68A3E';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.52, w * 0.22, h * 0.13, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 8;
        for (const ox of [-0.08, 0, 0.08]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * (0.5 + ox - 0.03), h * 0.46);
            ctx2d.lineTo(w * (0.5 + ox + 0.03), h * 0.58);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_brioche;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bakery_plaster) matByName.mat_bakery_plaster.color.set(p.plaster);
        if (matByName.mat_bakery_timber) matByName.mat_bakery_timber.color.set(p.timber);
        if (matByName.mat_bakery_stone) matByName.mat_bakery_stone.color.set(p.stone);
        if (matByName.mat_bakery_brick) matByName.mat_bakery_brick.color.set(p.brick);
        if (matByName.mat_bakery_roof) matByName.mat_bakery_roof.color.set(p.roof);
        if (matByName.mat_bakery_awning) matByName.mat_bakery_awning.color.set(p.awning);
        if (matByName.mat_bakery_glow) {
            matByName.mat_bakery_glow.color.set(g);
            setDayEmissive(matByName.mat_bakery_glow, g, 0.24);
            setNightEmissive(matByName.mat_bakery_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('bakery_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('bakery_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('bakery_stone_dado', makeRoundedBox(L.wallW + 0.09 * S, 0.62 * S, L.wallD + 0.09 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.31 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const beltY = wallBaseY + L.wallH * 0.78;
    const taperBelt = 1 - (1 - L.wallTaper) * 0.78;
    const beltFBGeo = makeRoundedBox(L.wallW * taperBelt + 0.08 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const beltLRGeo = makeRoundedBox(0.14 * S, 0.14 * S, L.wallD * taperBelt + 0.08 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`timber_belt_${sz > 0 ? 'f' : 'b'}`, beltFBGeo, matTimber);
        b.position.set(0, beltY, sz * (L.wallD * 0.5 * taperBelt + 0.02 * S));
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`timber_belt_${sx > 0 ? 'l' : 'r'}`, beltLRGeo, matTimber);
        b.position.set(sx * (L.wallW * 0.5 * taperBelt + 0.02 * S), beltY, 0);
        animGroup.add(b);
    }
    beltFBGeo.dispose();
    beltLRGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('bakery_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('bakery_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgeCapGeo = makeRoundedBox(0.10 * S, 0.26 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`ridge_cap_${sx > 0 ? 'l' : 'r'}`, ridgeCapGeo, matBrass);
        cap.position.set(sx * (L.roofW * 0.5 + 0.06 * S), roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`bakery_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    if (L.hasDormer) {
        const dormZ = L.roofD * 0.24;
        const dormBaseY = roofBaseY + evalFlaredRoofY(0, dormZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.16 * S;
        const dormBox = markNamedPart(makeMesh('bakery_dormer_box', makeRoundedBox(1.16 * S, 0.94 * S, 1.08 * S, 0.04 * S, 2, 2.45), matPlaster));
        dormBox.position.set(0, dormBaseY + 0.47 * S, dormZ - 0.18 * S);
        const dormRoof = makeMesh('bakery_dormer_roof', makeFlaredRoof(1.42 * S, 0.54 * S, 1.26 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(0, dormBaseY + 0.90 * S, dormZ - 0.12 * S);
        const dormWinFrame = makeMesh('bakery_dormer_win_frame', makeRecessedPanel(0.72 * S, 0.66 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTimber);
        dormWinFrame.position.set(0, dormBaseY + 0.48 * S, dormZ + 0.36 * S);
        const dormWinGlass = makeMesh('bakery_dormer_win_glass', makeRoundedBox(0.54 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormWinGlass.position.set(0, dormBaseY + 0.48 * S, dormZ + 0.38 * S);
        const dormSill = makeMesh('bakery_dormer_sill', makeRoundedBox(0.84 * S, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.5), matTimber);
        dormSill.position.set(0, dormBaseY + 0.14 * S, dormZ + 0.40 * S);
        animGroup.add(dormBox, dormRoof, dormWinFrame, dormWinGlass, dormSill);
    }

    const entryStep = makeMesh('bakery_entry_step', makeRoundedBox(1.26 * S, 0.11 * S, 0.50 * S, 0.03 * S, 2, 2.5), matStone);
    entryStep.position.set(L.doorX, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(entryStep);

    const doorFrame = markNamedPart(makeMesh('bakery_front_door', makeRecessedPanel(1.04 * S, 1.74 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorWindow = makeMesh('bakery_door_glass', makeRoundedBox(0.52 * S, 0.58 * S, 0.05 * S, 0.012 * S, 1, 2.6), matGlow, false);
    doorWindow.position.set(L.doorX, wallBaseY + 1.24 * S, L.wallD * 0.5 + 0.05 * S);
    const doorHandle = makeMesh('bakery_door_handle', makeRoundedBox(0.06 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
    doorHandle.position.set(L.doorX + 0.32 * S, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.10 * S);
    animGroup.add(doorWindow, doorHandle);

    const lintelPlaque = markNamedPart(makeMesh('bakery_lintel_plaque', makeRoundedBox(1.24 * S, 0.54 * S, 0.12 * S, 0.025 * S, 2, 2.5), matTimber));
    lintelPlaque.position.set(L.doorX, wallBaseY + 2.04 * S, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(lintelPlaque);
    mountSurfaceDecal('bakery_lintel_decal', lintelPlaque, matLintelSign, [1.14 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const lanternX = L.doorX - 0.68 * S;
    const lanternY = wallBaseY + 1.56 * S;
    const lanternZ = L.wallD * 0.5 + 0.24 * S;
    makeStrutBetween('bakery_lantern_arm', [lanternX, lanternY + 0.16 * S, L.wallD * 0.5 - 0.02 * S], [lanternX, lanternY + 0.16 * S, lanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('bakery_lantern_cap', makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.10 * S, lanternZ);
    const lanternGlass = makeMesh('bakery_lantern_glass', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lanternGlass.position.set(lanternX, lanternY - 0.04 * S, lanternZ);
    const lanternBase = makeMesh('bakery_lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternX, lanternY - 0.17 * S, lanternZ);
    animGroup.add(lanternCap, lanternGlass, lanternBase);

    const dispY = wallBaseY + 1.24 * S;
    const taperDisp = 1 - (1 - L.wallTaper) * ((dispY - wallBaseY) / L.wallH);
    const dispZ = L.wallD * 0.5 * taperDisp + 0.04 * S;
    const dispFrame = markNamedPart(makeMesh('bakery_display_frame', makeRecessedPanel(1.56 * S, 1.04 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S), matTimber));
    dispFrame.position.set(L.displayX, dispY, dispZ);
    const dispGlass = makeMesh('bakery_display_glass', makeRoundedBox(1.36 * S, 0.84 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    dispGlass.position.set(L.displayX, dispY, dispZ + 0.01 * S);
    const dispMullionV = makeMesh('bakery_display_mullion_v', makeRoundedBox(0.055 * S, 0.88 * S, 0.065 * S, 0.01 * S, 1, 2.5), matTimber);
    dispMullionV.position.set(L.displayX, dispY, dispZ + 0.045 * S);
    const dispMullionH = makeMesh('bakery_display_mullion_h', makeRoundedBox(1.40 * S, 0.055 * S, 0.055 * S, 0.01 * S, 1, 2.5), matTimber);
    dispMullionH.position.set(L.displayX, dispY + 0.06 * S, dispZ + 0.035 * S);
    const dispSill = markNamedPart(makeMesh('bakery_display_sill', makeRoundedBox(1.74 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.45), matTimber));
    dispSill.position.set(L.displayX, dispY - 0.54 * S, dispZ + 0.14 * S);
    animGroup.add(dispFrame, dispGlass, dispMullionV, dispMullionH, dispSill);

    for (const sx of [-0.62 * S, 0.62 * S]) {
        makeStrutBetween(`display_sill_corbel_${sx > 0 ? 'l' : 'r'}`, [L.displayX + sx, dispY - 0.82 * S, dispZ - 0.02 * S], [L.displayX + sx, dispY - 0.56 * S, dispZ + 0.28 * S], 0.038 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
    }

    const loafGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.55, scaleY: 0.78, scaleZ: 0.95 });
    for (const [pi, px] of [[-0.44 * S], [0], [0.44 * S]].map((arr, idx) => [idx + 1, arr[0]])) {
        const loaf = makeMesh(`bakery_display_loaf_${pi}`, loafGeo, matPastry);
        loaf.position.set(L.displayX + px, dispY - 0.42 * S, dispZ + 0.22 * S);
        loaf.rotation.y = (pi - 2) * 0.22;
        animGroup.add(loaf);
    }
    loafGeo.dispose();

    const awningY = dispY + 0.72 * S;
    const awningZ = dispZ + 0.34 * S;
    const awningCanopy = markNamedPart(makeMesh('bakery_awning_canopy', makeRoundedBox(1.78 * S, 0.10 * S, 0.78 * S, 0.03 * S, 2, 2.4), matAwning));
    awningCanopy.position.set(L.displayX, awningY, awningZ);
    awningCanopy.rotation.x = 0.34;
    animGroup.add(awningCanopy);
    mountSurfaceDecal('bakery_awning_stripes_decal', awningCanopy, matAwningStripes, [1.68 * S, 0.70 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: awningCanopy });

    const awningValance = makeMesh('bakery_awning_valance', makeRoundedBox(1.76 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5), matAwning);
    awningValance.position.set(L.displayX, awningY - 0.16 * S, awningZ + 0.34 * S);
    animGroup.add(awningValance);

    for (const sx of [-0.74 * S, 0.74 * S]) {
        makeStrutBetween(`awning_brace_${sx > 0 ? 'l' : 'r'}`, [L.displayX + sx, awningY - 0.34 * S, dispZ - 0.02 * S], [L.displayX + sx, awningY - 0.08 * S, awningZ + 0.28 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.48 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, -0.35 * S, -(L.wallD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [2, L.wallW * 0.5 * taperWin + 0.02 * S, 0.42 * S, Math.PI * 0.5, -slopeX],
        [3, -(L.wallW * 0.5 * taperWin + 0.02 * S), 0.10 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`bakery_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`bakery_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`bakery_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    const rackX = 0.88 * S;
    const rackZ = -(L.wallD * 0.5 + 0.22 * S);
    const rackBase = makeMesh('bakery_firewood_rack', makeRoundedBox(1.06 * S, 0.08 * S, 0.36 * S, 0.02 * S, 1, 2.5), matTimber);
    rackBase.position.set(rackX, L.plinthH + 0.03 * S, rackZ);
    animGroup.add(rackBase);
    const rLog = 0.085 * S;
    const logGeo = makeLatheProfile([[0, -0.44 * S], [rLog, -0.44 * S], [rLog, 0.44 * S], [0, 0.44 * S]], 8);
    for (const [li, lx, ly] of [[1, -0.22 * S, 0.14 * S], [2, 0, 0.14 * S], [3, 0.22 * S, 0.14 * S], [4, -0.10 * S, 0.28 * S], [5, 0.12 * S, 0.28 * S]]) {
        const log = makeMesh(`bakery_firewood_log_${li}`, logGeo, matTimber);
        log.position.set(rackX + lx, L.plinthH + ly, rackZ);
        log.rotation.z = Math.PI * 0.5;
        log.rotation.y = Math.PI * 0.5;
        animGroup.add(log);
    }
    logGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.08 });
    for (const [bi, bx, bz] of [
        [1, L.wallW * 0.5 - 0.12 * S, L.wallD * 0.5 + 0.30 * S],
        [2, -(L.wallW * 0.5 - 0.16 * S), -(L.wallD * 0.5 + 0.28 * S)]
    ]) {
        const bush = makeMesh(`bakery_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.17 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    let chimneyTopPos = null;
    if (L.hasOvenChimneyAndSign) {
        const ovenX = L.wallW * 0.44;
        const ovenZ = -L.wallD * 0.22;
        const ovenBase = markNamedPart(makeMesh('bakery_oven_base', makeRoundedBox(0.92 * S, 0.88 * S, 1.04 * S, 0.06 * S, 2, 2.45), matStone));
        ovenBase.position.set(ovenX + 0.16 * S, wallBaseY + 0.44 * S, ovenZ);
        const ovenDome = markNamedPart(makeMesh('bakery_oven_dome', makeSmoothBlob(0.46 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.12 }), matBrick));
        ovenDome.position.set(ovenX + 0.14 * S, wallBaseY + 1.02 * S, ovenZ);
        animGroup.add(ovenBase, ovenDome);

        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('bakery_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.05 * S, 2, 2.5, 0.86), matBrick));
        chimney.position.set(ovenX - 0.12 * S, wallBaseY + chimH * 0.5, ovenZ);
        const chimCap = makeMesh('bakery_chimney_cap', makeRoundedBox(0.86 * S, 0.16 * S, 0.86 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(ovenX - 0.12 * S, wallBaseY + chimH + 0.04 * S, ovenZ);
        const rPot = 0.17 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [rPot, 0], [rPot * 0.88, 0.28 * S], [rPot * 1.14, 0.34 * S], [rPot * 1.14, 0.40 * S], [0, 0.40 * S]
        ], 12);
        const chimPot = makeMesh('bakery_chimney_pot', potGeo, matBrick);
        chimPot.position.set(ovenX - 0.12 * S, wallBaseY + chimH + 0.10 * S, ovenZ);
        animGroup.add(chimney, chimCap, chimPot);
        chimneyTopPos = [ovenX - 0.12 * S, wallBaseY + chimH + 0.50 * S, ovenZ];

        const signX = L.wallW * 0.46;
        const signArmY = wallBaseY + 2.26 * S;
        const signArmZEnd = L.wallD * 0.5 + 0.78 * S;
        makeStrutBetween('bakery_sign_arm', [signX, signArmY, L.wallD * 0.5 - 0.04 * S], [signX, signArmY, signArmZEnd], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('bakery_sign_brace', [signX, signArmY - 0.34 * S, L.wallD * 0.5 - 0.02 * S], [signX, signArmY, L.wallD * 0.5 + 0.38 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const signBoardZ = L.wallD * 0.5 + 0.48 * S;
        const signBoard = markNamedPart(makeMesh('bakery_sign_board', makeRoundedBox(0.09 * S, 0.54 * S, 0.54 * S, 0.025 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signArmY - 0.44 * S, signBoardZ);
        animGroup.add(signBoard);
        mountSurfaceDecal('bakery_sign_face_l', signBoard, matSignEmblem, [0.46 * S, 0.46 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('bakery_sign_face_r', signBoard, matSignEmblem, [0.46 * S, 0.46 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`bakery_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signArmY, signBoardZ + dz], [signX, signArmY - 0.18 * S, signBoardZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const rBarrel = 0.22 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.28 * S], [rBarrel * 0.86, 0.56 * S], [0, 0.56 * S]
        ], 12);
        const barrelX = -(L.wallW * 0.42);
        const barrelZ = L.wallD * 0.5 + 0.28 * S;
        const barrel = markNamedPart(makeMesh('bakery_flour_barrel', barrelGeo, matTimber));
        barrel.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
        const hoopGeo = makeTaperedTube([
            [rBarrel * 0.96, 0, 0], [0, 0, rBarrel * 0.96], [-rBarrel * 0.96, 0, 0], [0, 0, -rBarrel * 0.96]
        ], 0.018 * S, 16, 6, { closed: true });
        for (const [hi, hy] of [[1, 0.14 * S], [2, 0.42 * S]]) {
            const hoop = makeMesh(`bakery_barrel_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();
        animGroup.add(barrel);
    }

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.displayX, dispY - 0.46 * S, dispZ + 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider([plinth, wallMesh, stoneDado], { name: 'col_bakery_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_bakery_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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