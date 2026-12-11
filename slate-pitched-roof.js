// Asset: slate_pitched_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'slate_pitched_roof',
    name: 'Slate Pitched Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'stackable_architecture'],
    sceneTags: ['roof', 'slate', 'pitched', 'modular', 'medieval', 'town', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blue_slate', options: ['blue_slate', 'charcoal_manor', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.2 },
        shingleRows: { type: 'integer', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        dormerStyle: { type: 'select', group: 'structure', default: 'gabled_dormer', options: ['gabled_dormer', 'chimney_stack', 'clean_slope'] },
        hasRainGutter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Blue Slate Dormer',
            values: { colorway: 'blue_slate', accentColor: '', roofPitch: 1.35, shingleRows: 4, dormerStyle: 'gabled_dormer', hasRainGutter: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Clean Slate',
            values: { colorway: 'blue_slate', accentColor: '', roofPitch: 0.95, shingleRows: 3, dormerStyle: 'clean_slope', hasRainGutter: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Manor Dormer',
            values: { colorway: 'charcoal_manor', accentColor: '', roofPitch: 1.75, shingleRows: 5, dormerStyle: 'gabled_dormer', hasRainGutter: true, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Dusk Dormer',
            values: { colorway: 'blue_slate', accentColor: '#FFB347', roofPitch: 1.35, shingleRows: 4, dormerStyle: 'gabled_dormer', hasRainGutter: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Chimney Roof',
            values: { colorway: 'mossy_cottage', accentColor: '#FF8C3B', roofPitch: 1.55, shingleRows: 4, dormerStyle: 'chimney_stack', hasRainGutter: true, nightMode: false }
        }
    },
    relatedAssets: ['timber_framed_wall_2m', 'stone_bay_window_wall', 'cobblestone_floor_tile_2m', 'slate_roof_corner_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        mountSurfaceDecal, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blue_slate', 'charcoal_manor', 'mossy_cottage'], 'blue_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.95, 1.75, 1.35);
    const shingleRows = clampInt(options.shingleRows, 3, 5, 4);
    const dormerStyle = pick(options.dormerStyle, ['gabled_dormer', 'chimney_stack', 'clean_slope'], 'gabled_dormer');
    const hasRainGutter = options.hasRainGutter !== undefined ? Boolean(options.hasRainGutter) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, shingleRows, dormerStyle, hasRainGutter, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        blue_slate: {
            slate: '#485A6E', slateAccent: '#5B6F84', ridge: '#384657',
            timber: '#7A5230', stone: '#8B8F96', metal: '#9E7856',
            clay: '#A65D43', glow: '#FFAE42'
        },
        charcoal_manor: {
            slate: '#3A404A', slateAccent: '#4C5460', ridge: '#2B3038',
            timber: '#5C3C24', stone: '#7C828C', metal: '#B89552',
            clay: '#8F4D3A', glow: '#FF9E2C'
        },
        mossy_cottage: {
            slate: '#475A56', slateAccent: '#5E7565', ridge: '#374743',
            timber: '#8A5D36', stone: '#838C82', metal: '#5B7A6C',
            clay: '#A86246', glow: '#FF9A3C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.blue_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16;
    const eaveY = baseH + 0.04;
    const ridgeY = eaveY + roofPitch;
    const totalH = ridgeY + (dormerStyle === 'chimney_stack' ? 0.62 : 0.24);

    const L = strictLayout({
        roofW: 2.0,
        roofD: 2.36,
        baseD: 1.96,
        baseH,
        eaveY,
        roofPitchH: roofPitch,
        roofThick: 0.08,
        roofSag: 0.035,
        ridgeY,
        totalH,
        shingleRows,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matSlate = makeMat('mat_roof_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matSlateAccent = makeMat('mat_roof_slate_accent', 'stone_mineral', {
        color: pal.slateAccent, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matRidge = makeMat('mat_roof_ridge', 'stone_mineral', {
        color: pal.ridge, roughness: 0.80, metalness: 0.05,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matTimber = makeMat('mat_roof_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matStone = makeMat('mat_roof_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matMetal = makeMat('mat_roof_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matClay = makeMat('mat_roof_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matGlow = makeMat('mat_roof_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRosetteDecal = makeCanvasDecal('mat_dormer_rosette', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#5C3C24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(ang) * r * 0.46, cy + Math.sin(ang) * r * 0.46, r * 0.22, r * 0.10, ang, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blue_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_slate) matByName.mat_roof_slate.color.set(p.slate);
        if (matByName.mat_roof_slate_accent) matByName.mat_roof_slate_accent.color.set(p.slateAccent);
        if (matByName.mat_roof_ridge) matByName.mat_roof_ridge.color.set(p.ridge);
        if (matByName.mat_roof_timber) matByName.mat_roof_timber.color.set(p.timber);
        if (matByName.mat_roof_stone) matByName.mat_roof_stone.color.set(p.stone);
        if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.metal);
        if (matByName.mat_roof_clay) matByName.mat_roof_clay.color.set(p.clay);
        if (matByName.mat_roof_glow) {
            matByName.mat_roof_glow.color.set(g);
            setDayEmissive(matByName.mat_roof_glow, g, 0.18);
            setNightEmissive(matByName.mat_roof_glow, g, 1.45);
        }
    });

    // 1. Base Wall Plate & Pitched Attic Core (exact 2.000m X-lock)
    const basePlate = markNamedPart(makeMesh(
        'roof_base_plate',
        makeRoundedBox(L.roofW, L.baseH, L.baseD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    basePlate.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlate);

    const gablePts = [
        [-L.baseD * 0.48, 0],
        [L.baseD * 0.48, 0],
        [0, L.roofPitchH - 0.04]
    ];
    const atticCoreGeo = makeBeveledExtrude(gablePts, L.roofW - 0.012, 0.004, { axis: 'x', cornerRadius: 0.008 });
    const atticCore = markNamedPart(makeMesh('roof_attic_core', atticCoreGeo, matTimber));
    atticCore.position.set(0, L.baseH - 0.01, 0);
    animGroup.add(atticCore);
    atticCoreGeo.dispose();

    const plateBeamGeo = makeRoundedBox(L.roofW, 0.095, 0.13, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'f' : 'b';
        const beam = makeMesh(`eave_wall_plate_${tag}`, plateBeamGeo, matTimber);
        beam.position.set(0, L.baseH + 0.032, sgnZ * (L.baseD * 0.5 - 0.065));
        animGroup.add(beam);
    }
    plateBeamGeo.dispose();

    // 2. Primary Flared Pitched Slate Deck (flush 2.000m X ends)
    const deckGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
    const roofDeck = markNamedPart(makeMesh('roof_slate_deck', deckGeo, matSlate));
    roofDeck.position.set(0, L.eaveY, 0);
    animGroup.add(roofDeck);
    deckGeo.dispose();

    // 3. Stepped Slate Shingle Courses & Staggered Hero Accent Slates (Front & Back)
    const evalTopY = (z) => L.eaveY + evalFlaredRoofY(0, z, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
    const zEaveOuter = L.roofD * 0.475;
    const zRidgeInner = 0.11;
    const rowSpanZ = (zEaveOuter - zRidgeInner) / L.shingleRows;

    for (const sgnZ of [1, -1]) {
        const sideTag = sgnZ > 0 ? 'f' : 'b';
        for (let r = 0; r < L.shingleRows; r++) {
            const zOut = sgnZ * (zEaveOuter - r * rowSpanZ);
            const zIn = sgnZ * (zEaveOuter - (r + 1) * rowSpanZ);
            const zMid = (zOut + zIn) * 0.5;
            const yOut = evalTopY(zOut);
            const yIn = evalTopY(zIn);
            const dz = Math.abs(zOut - zIn);
            const dy = yIn - yOut;
            const slopeLen = Math.hypot(dz, dy) + 0.032;
            const pitchAngle = Math.atan2(dy, dz);

            const courseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.016, 0.030, slopeLen, 0.008, 1, 2.5));
            const courseMat = r % 2 === 0 ? matSlate : matSlateAccent;
            const course = makeMesh(`slate_course_${sideTag}_${r + 1}`, courseGeo, courseMat);
            course.position.set(0, (yOut + yIn) * 0.5 + 0.010, zMid);
            course.rotation.x = sgnZ * (pitchAngle - 0.045);
            animGroup.add(course);
            courseGeo.dispose();
        }
    }

    // Staggered hand-laid slate accent tiles (breaks modular tiling repetition on front & back)
    const accentSlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.026, 0.22, 0.007, 1, 2.4));
    const accentPlacements = [
        [-0.72, 0.78, 1], [0.68, 0.86, 1], [-0.58, 0.44, 1], [0.62, 0.48, 1],
        [-0.74, 0.76, -1], [0.06, 0.82, -1], [0.68, 0.66, -1], [-0.36, 0.40, -1], [0.34, 0.34, -1]
    ];
    for (let i = 0; i < accentPlacements.length; i++) {
        const [ax, zFrac, sgnZ] = accentPlacements[i];
        const zPos = sgnZ * (zRidgeInner + zFrac * (zEaveOuter - zRidgeInner));
        const y0 = evalTopY(zPos + sgnZ * 0.08);
        const y1 = evalTopY(zPos - sgnZ * 0.08);
        const ang = Math.atan2(y1 - y0, 0.16);
        const tile = makeMesh(`slate_hero_tile_${i + 1}`, accentSlateGeo, i % 2 === 0 ? matSlateAccent : matRidge);
        tile.position.set(ax, evalTopY(zPos) + 0.024, zPos);
        tile.rotation.set(sgnZ * (ang - 0.05) + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
        animGroup.add(tile);
    }
    accentSlateGeo.dispose();

    // 4. Ridge Beam & Interlocking Ridge Cap Tiles
    const ridgeBeam = markNamedPart(makeMesh(
        'roof_ridge_beam',
        makeRoundedBox(L.roofW, 0.11, 0.16, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matRidge
    ));
    ridgeBeam.position.set(0, L.ridgeY + 0.025, 0);
    animGroup.add(ridgeBeam);

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.085, 0.21, 0.024, 2, 2.3));
    const capCount = 7;
    for (let i = 0; i < capCount; i++) {
        const xCap = -0.81 + i * (1.62 / (capCount - 1));
        const cap = makeMesh(`ridge_cap_${i + 1}`, ridgeCapGeo, i % 2 === 0 ? matRidge : matSlateAccent);
        cap.position.set(xCap, L.ridgeY + 0.068 + (i % 2) * 0.008, 0);
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    // 5. Eave Fascia, Exposed Timber Rafter Tails & Gable Braces
    const fasciaGeo = makeRoundedBox(L.roofW, 0.105, 0.048, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.095, 0.34, 0.010, 1, 2.5));
    const rafterXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
    for (const sgnZ of [1, -1]) {
        const tag = sgnZ > 0 ? 'f' : 'b';
        const fascia = markNamedPart(makeMesh(`eave_fascia_${tag}`, fasciaGeo, matTimber));
        fascia.position.set(0, L.eaveY - 0.045, sgnZ * (L.roofD * 0.5 - 0.032));
        animGroup.add(fascia);

        for (let i = 0; i < rafterXs.length; i++) {
            const rafter = makeMesh(`rafter_tail_${tag}_${i + 1}`, rafterGeo, matTimber);
            rafter.position.set(rafterXs[i], L.eaveY - 0.072, sgnZ * (L.baseD * 0.5 + 0.05));
            rafter.rotation.x = sgnZ * 0.16;
            animGroup.add(rafter);
        }
    }
    fasciaGeo.dispose();
    rafterGeo.dispose();

    // 6. Optional Forged Rain Gutters, Brackets & Ornamental Ridge Finials
    if (hasRainGutter) {
        const gutterGeo = makeRoundedBox(L.roofW - 0.006, 0.075, 0.095, 0.022, { segments: 2, smoothness: 2.2, flatAxes: ['x'] });
        const bracketGeo = makeRoundedBox(0.032, 0.095, 0.125, 0.006, 1, 2.6);
        const bracketXs = [-0.78, -0.26, 0.26, 0.78];
        for (const sgnZ of [1, -1]) {
            const tag = sgnZ > 0 ? 'f' : 'b';
            const gutter = markNamedPart(makeMesh(`rain_gutter_${tag}`, gutterGeo, matMetal));
            gutter.position.set(0, L.eaveY - 0.052, sgnZ * (L.roofD * 0.5 + 0.038));
            animGroup.add(gutter);

            for (let i = 0; i < bracketXs.length; i++) {
                const br = makeMesh(`gutter_bracket_${tag}_${i + 1}`, bracketGeo, matMetal);
                br.position.set(bracketXs[i], L.eaveY - 0.068, sgnZ * (L.roofD * 0.5 + 0.020));
                animGroup.add(br);
            }
        }
        gutterGeo.dispose();
        bracketGeo.dispose();

        const rFinial = 0.036;
        const finialGeo = makeLatheProfile([
            [0, 0], [rFinial * 1.15, 0.015], [rFinial * 0.55, 0.055],
            [rFinial * 0.95, 0.105], [rFinial * 0.35, 0.165], [0, 0.22]
        ], 10);
        for (const [idx, fx] of [[1, -0.56], [2, 0.56]]) {
            const fin = markNamedPart(makeMesh(`ridge_crest_finial_${idx}`, finialGeo, matMetal));
            fin.position.set(fx, L.ridgeY + 0.095, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    }

    // 7. Structural Hero Feature (`dormerStyle`: gabled_dormer | chimney_stack | clean_slope)
    if (dormerStyle === 'gabled_dormer') {
        const dx = 0.06;
        const dzFront = L.roofD * 0.34;
        const dormerW = 0.64;
        const dormerH = 0.58;
        const dormerBaseY = evalTopY(dzFront) - 0.08;
        const dormerDepth = 0.68;

        const dormerBody = markNamedPart(makeMesh(
            'dormer_box_body',
            makeRoundedBox(dormerW, dormerH, dormerDepth, 0.014, 1, 2.5),
            matStone
        ));
        dormerBody.position.set(dx, dormerBaseY + dormerH * 0.5, dzFront - dormerDepth * 0.5 + 0.06);
        animGroup.add(dormerBody);

        const winFrame = markNamedPart(makeMesh(
            'dormer_window_frame',
            makeRecessedPanel(0.46, 0.44, 0.14, 0.055, 0.095, 0.008),
            matTimber
        ));
        winFrame.position.set(dx, dormerBaseY + dormerH * 0.5 + 0.01, dzFront + 0.045);
        animGroup.add(winFrame);

        const winGlass = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(0.35, 0.33, 0.024, 0.004, 1, 2.6),
            matGlow
        ));
        winGlass.position.set(dx, dormerBaseY + dormerH * 0.5 + 0.01, dzFront + 0.042);
        animGroup.add(winGlass);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.032, 0.34, 0.036, 0.005, 1, 2.6), matTimber);
        mullionV.position.set(dx, dormerBaseY + dormerH * 0.5 + 0.01, dzFront + 0.064);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(0.35, 0.032, 0.042, 0.005, 1, 2.6), matTimber);
        mullionH.position.set(dx, dormerBaseY + dormerH * 0.5 + 0.01, dzFront + 0.068);
        animGroup.add(mullionV, mullionH);

        const winSill = makeMesh('dormer_window_sill', bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.055, 0.14, 0.010, 1, 2.5)), matTimber);
        winSill.position.set(dx, dormerBaseY + 0.055, dzFront + 0.075);
        animGroup.add(winSill);

        const pedPts = [[-dormerW * 0.5, 0], [dormerW * 0.5, 0], [0, 0.34]];
        const pedGeo = makeBeveledExtrude(pedPts, dormerDepth + 0.04, 0.008, { axis: 'z', cornerRadius: 0.008 });
        const pediment = markNamedPart(makeMesh('dormer_gable_pediment', pedGeo, matTimber));
        pediment.position.set(dx, dormerBaseY + dormerH - 0.01, dzFront - dormerDepth * 0.5 + 0.07);
        animGroup.add(pediment);
        pedGeo.dispose();

        mountSurfaceDecal('dormer_rosette_decal', pediment, matRosetteDecal, [0.15, 0.15], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.05], conformToSurface: 'auto'
        });

        const dormerRoofGeo = makeFlaredRoof(dormerW + 0.24, 0.36, dormerDepth + 0.26, 0.06, 0.018, { ridgeAxis: 'z' });
        const dormerRoof = markNamedPart(makeMesh('dormer_pitched_roof', dormerRoofGeo, matRidge));
        dormerRoof.position.set(dx, dormerBaseY + dormerH - 0.02, dzFront - dormerDepth * 0.5 + 0.10);
        animGroup.add(dormerRoof);
        dormerRoofGeo.dispose();

        const dormerRidge = makeMesh('dormer_ridge_cap', makeRoundedBox(0.11, 0.075, dormerDepth + 0.28, 0.018, 2, 2.3), matMetal);
        dormerRidge.position.set(dx, dormerBaseY + dormerH + 0.345, dzFront - dormerDepth * 0.5 + 0.10);
        animGroup.add(dormerRidge);
    } else if (dormerStyle === 'chimney_stack') {
        const cx = 0.44;
        const cz = -0.24;
        const chimW = 0.46;
        const chimD = 0.46;
        const chimTopY = L.ridgeY + 0.34;
        const chimH = chimTopY - L.baseH;

        const chimShaft = markNamedPart(makeMesh(
            'chimney_stone_shaft',
            makeRoundedBox(chimW, chimH, chimD, 0.018, 1, 2.5),
            matStone
        ));
        chimShaft.position.set(cx, L.baseH + chimH * 0.5, cz);
        animGroup.add(chimShaft);

        const flashY = evalTopY(cz) - 0.02;
        const flashing = makeMesh('chimney_lead_flashing', makeRoundedBox(chimW + 0.10, 0.14, chimD + 0.10, 0.012, 1, 2.5), matMetal);
        flashing.position.set(cx, flashY, cz);
        animGroup.add(flashing);

        const quoinGeo = makeRoundedBox(0.14, 0.10, 0.14, 0.008, 1, 2.5);
        const quoinOffsets = [
            [-0.18, chimTopY - 0.22, 0.18], [0.18, chimTopY - 0.38, 0.18],
            [-0.18, chimTopY - 0.36, -0.18], [0.18, chimTopY - 0.20, -0.18]
        ];
        for (let i = 0; i < quoinOffsets.length; i++) {
            const q = makeMesh(`chimney_quoin_${i + 1}`, quoinGeo, matSlateAccent);
            q.position.set(cx + quoinOffsets[i][0], quoinOffsets[i][1], cz + quoinOffsets[i][2]);
            animGroup.add(q);
        }
        quoinGeo.dispose();

        const crown = markNamedPart(makeMesh(
            'chimney_corbel_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(chimW + 0.12, 0.11, chimD + 0.12, 0.016, 1, 2.5)),
            matRidge
        ));
        crown.position.set(cx, chimTopY + 0.035, cz);
        animGroup.add(crown);

        const rPot = 0.072;
        const potGeo = makeLatheProfile([
            [0, 0], [rPot, 0], [rPot * 0.96, 0.05], [rPot * 0.78, 0.18],
            [rPot * 0.92, 0.22], [rPot * 0.85, 0.26], [0, 0.26]
        ], 12);
        for (const [idx, px] of [[1, -0.10], [2, 0.10]]) {
            const pot = markNamedPart(makeMesh(`chimney_clay_pot_${idx}`, potGeo, matClay));
            pot.position.set(cx + px, chimTopY + 0.075, cz);
            animGroup.add(pot);
        }
        potGeo.dispose();

        const emberCore = makeMesh('chimney_hearth_glow', makeRoundedBox(0.28, 0.035, 0.14, 0.008, 1, 2.4), matGlow);
        emberCore.position.set(cx, chimTopY + 0.10, cz);
        animGroup.add(emberCore);

        const hood = makeMesh('chimney_rain_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.045, 0.28, 0.010, 1, 2.4)), matMetal);
        hood.position.set(cx, chimTopY + 0.36, cz);
        animGroup.add(hood);
    } else {
        // clean_slope: Forged wrought-iron snow guard rails on front & back eaves
        const railGeo = makeRoundedBox(L.roofW - 0.16, 0.034, 0.034, 0.008, 1, 2.5);
        const postGeo = makeRoundedBox(0.032, 0.11, 0.042, 0.006, 1, 2.5);
        const zGuard = L.roofD * 0.39;
        const yGuard = evalTopY(zGuard) + 0.055;
        for (const sgnZ of [1, -1]) {
            const tag = sgnZ > 0 ? 'f' : 'b';
            const rail = markNamedPart(makeMesh(`snow_guard_rail_${tag}`, railGeo, matMetal));
            rail.position.set(0, yGuard + 0.025, sgnZ * zGuard);
            animGroup.add(rail);
            for (const [bi, bx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
                const post = makeMesh(`snow_guard_post_${tag}_${bi}`, postGeo, matMetal);
                post.position.set(bx, yGuard - 0.015, sgnZ * zGuard);
                animGroup.add(post);
            }
        }
        railGeo.dispose();
        postGeo.dispose();
    }

    // 8. Modular 2m Snap Sockets & OBB Pitched-Roof Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.11, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_exhaust'] });

    const slopeAngle = Math.atan2(L.roofPitchH, L.roofD * 0.5);
    const slopeLen = Math.hypot(L.roofD * 0.5, L.roofPitchH);
    addCollider({
        name: 'col_roof_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0], halfExtents: [1.0, L.baseH * 0.5, L.baseD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_slope_front', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + L.roofPitchH * 0.5, L.roofD * 0.25],
        rot: [slopeAngle, 0, 0], halfExtents: [1.0, 0.09, slopeLen * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_slope_back', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + L.roofPitchH * 0.5, -L.roofD * 0.25],
        rot: [-slopeAngle, 0, 0], halfExtents: [1.0, 0.09, slopeLen * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}