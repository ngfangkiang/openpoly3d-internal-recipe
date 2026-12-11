// Asset: tiled_gable_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular pitched gable roof with shingled barrel tile courses,
// half-timbered gable trusses, recessed dormer window, and asymmetric brick chimney.

export const meta = {
    id: 'tiled_gable_roof',
    name: 'Tiled Gable Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'roof', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'architectural_kit'],
    sceneTags: ['roof', 'gable', 'tiled', 'modular', 'building', 'cottage', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cottage', options: ['terracotta_cottage', 'slate_manor', 'mossy_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.15 },
        hasDormer: { type: 'boolean', group: 'structure', default: true },
        hasChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Terracotta Cottage Roof', values: { colorway: 'terracotta_cottage', accentColor: '', roofPitch: 1.25, hasDormer: true, hasChimney: true, nightMode: false } },
        compact_min: { label: 'Low Bare Gable', values: { colorway: 'terracotta_cottage', accentColor: '', roofPitch: 0.95, hasDormer: false, hasChimney: false, nightMode: false } },
        grand_max: { label: 'Steep Slate Manor Roof', values: { colorway: 'slate_manor', accentColor: '', roofPitch: 1.65, hasDormer: true, hasChimney: true, nightMode: false } },
        night_or_state: { label: 'Warm Lit Dormer Night', values: { colorway: 'terracotta_cottage', accentColor: '#FF9E2C', roofPitch: 1.25, hasDormer: true, hasChimney: false, nightMode: true } },
        alt_silhouette: { label: 'Mossy Hearth Roof', values: { colorway: 'mossy_timber', accentColor: '#FFB347', roofPitch: 1.40, hasDormer: false, hasChimney: true, nightMode: false } }
    },
    relatedAssets: ['half_timber_cottage_wall', 'stone_arch_doorway_wall', 'modular_corner_hip_roof', 'wooden_balcony_wall_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cottage', 'slate_manor', 'mossy_timber'], 'terracotta_cottage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.95, 1.65, 1.25);
    const hasDormer = options.hasDormer !== undefined ? Boolean(options.hasDormer) : true;
    const hasChimney = options.hasChimney !== undefined ? Boolean(options.hasChimney) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, hasDormer, hasChimney, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terracotta_cottage: {
            tile: '#B85438',
            tileAlt: '#9A4028',
            plaster: '#E8DEC8',
            timber: '#6E4726',
            masonry: '#8D5B47',
            iron: '#363C45',
            brass: '#D4A24C',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        slate_manor: {
            tile: '#4E5A68',
            tileAlt: '#3D4754',
            plaster: '#D4CFC4',
            timber: '#4A3322',
            masonry: '#6C737E',
            iron: '#2E343D',
            brass: '#D8B05C',
            glass: '#89CBEB',
            glow: '#FFB347'
        },
        mossy_timber: {
            tile: '#7B5A42',
            tileAlt: '#566A48',
            plaster: '#CBC4AE',
            timber: '#594230',
            masonry: '#6A7162',
            iron: '#32383F',
            brass: '#C99A49',
            glass: '#86C7D8',
            glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cottage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roofW = 2.0;
    const baseH = 0.16;
    const baseD = 1.88;
    const halfD = 1.12;
    const pitchH = roofPitch;
    const peakY = baseH + pitchH;
    const slopeAngle = Math.atan2(pitchH, halfD);
    const slopeLen = Math.hypot(halfD, pitchH);
    const deckThick = 0.068;

    const L = strictLayout({
        roofW,
        baseH,
        baseD,
        halfD,
        pitchH,
        peakY,
        slopeAngle,
        slopeLen,
        deckThick,
        inboardW: 1.988,
        gableDepth: 1.980,
        dormerX: hasChimney ? 0.20 : 0.0,
        dormerW: 0.64,
        dormerH: 0.48,
        dormerD: 0.56,
        chimneyX: -0.54,
        chimneyZ: -0.44,
        chimneyW: 0.34,
        chimneyD: 0.32
    });

    const roofYAtZ = (zAbs) => L.peakY - (zAbs / L.halfD) * L.pitchH;

    const matTile = makeMat('mat_roof_tile_primary', 'primary_surface', {
        color: pal.tile, roughness: 0.62, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles',
        weathering: roleProfile.weatheringPreset
    });
    const matTileAlt = makeMat('mat_roof_tile_alt', 'secondary_trim', {
        color: pal.tileAlt, roughness: 0.66, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles',
        weathering: roleProfile.weatheringPreset
    });
    const matPlaster = makeMat('mat_roof_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.01,
        aoYRange: [0, L.peakY], microTexture: true, microKind: 'stone'
    });
    const matTimber = makeMat('mat_roof_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matMasonry = makeMat('mat_roof_masonry', 'stone_mineral', {
        color: pal.masonry, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_roof_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        emissive: nightMode ? glowHex : pal.glass,
        emissiveIntensity: nightMode ? 1.45 : 0.06,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matHearth = makeMat('mat_roof_hearth', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_roof_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3E2A1A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8DEC8';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, -rOuter * 0.44, rOuter * 0.13, rOuter * 0.28, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.45, metalness: 0.25, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cottage;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile_primary) matByName.mat_roof_tile_primary.color.set(p.tile);
        if (matByName.mat_roof_tile_alt) matByName.mat_roof_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_roof_plaster) matByName.mat_roof_plaster.color.set(p.plaster);
        if (matByName.mat_roof_timber) matByName.mat_roof_timber.color.set(p.timber);
        if (matByName.mat_roof_masonry) matByName.mat_roof_masonry.color.set(p.masonry);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.iron);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_roof_glass) {
            matByName.mat_roof_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_roof_glass, p.glass, 0.06);
            setNightEmissive(matByName.mat_roof_glass, gHex, 1.45);
        }
        if (matByName.mat_roof_hearth) {
            matByName.mat_roof_hearth.color.set(gHex);
            setDayEmissive(matByName.mat_roof_hearth, gHex, 0.05);
            setNightEmissive(matByName.mat_roof_hearth, gHex, 1.35);
        }
    });

    // 1. Wall-plate plinth (exact 2.000m flat X mating faces)
    const wallPlate = markNamedPart(makeMesh(
        'roof_wall_plate',
        makeRoundedBox(L.roofW, L.baseH, L.baseD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTimber
    ));
    wallPlate.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(wallPlate);

    // 2. Triangular gable loft core (inset inboard at |x| <= 0.990m)
    const gableHalfZ = L.baseD * 0.5 - 0.03;
    const gablePeakLocalY = L.pitchH - 0.03;
    const gableGeo = makeBeveledExtrude(
        [[-gableHalfZ, 0], [gableHalfZ, 0], [0, gablePeakLocalY]],
        L.gableDepth,
        0.008,
        { axis: 'x', cornerRadius: 0.01 }
    );
    const gableCore = markNamedPart(makeMesh('roof_gable_core', gableGeo, matPlaster));
    gableCore.position.set(0, L.baseH - 0.01, 0);
    animGroup.add(gableCore);
    gableGeo.dispose();

    // 3. Structural pitched roof decks & ridge beam (exact 2.000m flat X mating)
    const deckGeo = makeRoundedBox(L.roofW, L.deckThick, L.slopeLen + 0.05, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgnZ of [1, -1]) {
        const tag = sgnZ > 0 ? 'front' : 'back';
        const deck = markNamedPart(makeMesh(`roof_deck_${tag}`, deckGeo, matTimber));
        deck.position.set(0, L.baseH + L.pitchH * 0.5 - 0.018, sgnZ * (L.halfD * 0.5));
        deck.rotation.x = sgnZ * L.slopeAngle;
        animGroup.add(deck);
    }
    deckGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh(
        'roof_ridge_beam',
        makeRoundedBox(L.roofW, 0.095, 0.095, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTimber
    ));
    ridgeBeam.position.set(0, L.peakY - 0.025, 0);
    animGroup.add(ridgeBeam);

    // 4. Overlapping shingled tile courses + sculpted barrel tile ribs (front & back)
    const courseCount = 5;
    const courseStep = L.slopeLen / courseCount;
    const courseGeo = makeRoundedBox(L.inboardW, 0.038, courseStep + 0.055, 0.010, { segments: 1, smoothness: 2.5 });
    for (const sgnZ of [1, -1]) {
        const sideTag = sgnZ > 0 ? 'f' : 'b';
        for (let ci = 0; ci < courseCount; ci++) {
            const u = (ci + 0.5) / courseCount;
            const zPos = sgnZ * (u * L.halfD);
            const yPos = roofYAtZ(Math.abs(zPos)) + 0.026;
            const matCourse = ci % 2 === 0 ? matTile : matTileAlt;
            const course = makeMesh(`roof_tile_course_${sideTag}_${ci + 1}`, courseGeo, matCourse);
            course.position.set(0, yPos, zPos);
            course.rotation.x = sgnZ * (L.slopeAngle - 0.055);
            animGroup.add(course);
        }
    }
    courseGeo.dispose();

    const ribCount = 7;
    const ribGeo = makeRoundedBox(0.088, 0.044, L.slopeLen + 0.03, 0.020, { segments: 2, smoothness: 2.2 });
    for (const sgnZ of [1, -1]) {
        const sideTag = sgnZ > 0 ? 'f' : 'b';
        for (let ri = 0; ri < ribCount; ri++) {
            const xRib = -0.84 + (ri / (ribCount - 1)) * 1.68;
            const matRib = (ri + (sgnZ > 0 ? 0 : 1)) % 3 === 0 ? matTileAlt : matTile;
            const rib = makeMesh(`roof_barrel_rib_${sideTag}_${ri + 1}`, ribGeo, matRib);
            rib.position.set(xRib, L.baseH + L.pitchH * 0.5 + 0.036, sgnZ * (L.halfD * 0.5));
            rib.rotation.set(sgnZ * L.slopeAngle, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.022);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 5. Interlocking half-round ridge cap tiles
    const ridgeCapCount = 6;
    const ridgeCapW = 0.315;
    const ridgeCapGeo = makeRoundedBox(ridgeCapW, 0.082, 0.145, 0.032, { segments: 2, smoothness: 2.2 });
    for (let i = 0; i < ridgeCapCount; i++) {
        const xCap = -0.785 + (i / (ridgeCapCount - 1)) * 1.57;
        const cap = makeMesh(`roof_ridge_cap_${i + 1}`, ridgeCapGeo, i % 2 === 0 ? matTile : matTileAlt);
        cap.position.set(xCap, L.peakY + 0.046 + (i % 2) * 0.006, 0);
        cap.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    // 6. Exposed rafter tails, eave gutters, and iron brackets (front & back)
    const rafterTailGeo = makeRoundedBox(0.072, 0.088, 0.24, 0.010, 1, 2.5);
    const gutterGeo = makeRecessedPanel(L.inboardW, 0.072, 0.088, 0.014, 0.048, 0.006, { upAxis: '+y' });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.082, 0.105, 0.005, 1, 2.6));
    for (const sgnZ of [1, -1]) {
        const sideTag = sgnZ > 0 ? 'front' : 'back';
        for (let r = 0; r < 5; r++) {
            const xRaf = -0.76 + r * 0.38;
            const tail = makeMesh(`rafter_tail_${sideTag}_${r + 1}`, rafterTailGeo, matTimber);
            tail.position.set(xRaf, L.baseH - 0.025, sgnZ * (L.halfD - 0.11));
            tail.rotation.x = sgnZ * (L.slopeAngle * 0.25);
            animGroup.add(tail);
        }
        const gutter = markNamedPart(makeMesh(`eave_gutter_${sideTag}`, gutterGeo, matIron));
        gutter.position.set(0, L.baseH - 0.036, sgnZ * (L.halfD + 0.026));
        animGroup.add(gutter);

        for (const [bi, bx] of [-0.72, 0.0, 0.72].entries()) {
            const br = makeMesh(`gutter_bracket_${sideTag}_${bi + 1}`, bracketGeo, matIron);
            br.position.set(bx, L.baseH - 0.042, sgnZ * (L.halfD + 0.012));
            animGroup.add(br);
        }
    }
    rafterTailGeo.dispose();
    gutterGeo.dispose();
    bracketGeo.dispose();

    // 7. Half-timbered gable trusses & louvered attic vents on both +/-X faces (strictly inside |x| <= 0.996m)
    const bargeLen = L.slopeLen - 0.02;
    const bargeGeo = makeRoundedBox(0.032, 0.092, bargeLen, 0.008, 1, 2.6);
    const collarBeamW = L.baseD * 0.56;
    const collarGeo = makeRoundedBox(0.026, 0.074, collarBeamW, 0.008, 1, 2.6);
    const kingPostH = L.pitchH * 0.44;
    const kingGeo = makeRoundedBox(0.026, kingPostH, 0.074, 0.008, 1, 2.6);
    const ventH = 0.22;
    const ventW = 0.22;

    for (const sgnX of [1, -1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const xFace = sgnX * 0.980;
        for (const sgnZ of [1, -1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            const barge = makeMesh(`gable_bargeboard_${tag}_${zTag}`, bargeGeo, matTimber);
            barge.position.set(xFace, L.baseH + L.pitchH * 0.5 - 0.038, sgnZ * (L.halfD * 0.5));
            barge.rotation.x = sgnZ * L.slopeAngle;
            animGroup.add(barge);
        }
        const collar = makeMesh(`gable_collar_beam_${tag}`, collarGeo, matTimber);
        collar.position.set(xFace, L.baseH + L.pitchH * 0.36, 0);
        animGroup.add(collar);

        const king = makeMesh(`gable_king_post_${tag}`, kingGeo, matTimber);
        king.position.set(xFace, L.baseH + L.pitchH * 0.36 + kingPostH * 0.5, 0);
        animGroup.add(king);

        const ventGeo = makeRecessedPanel(0.036, ventH, ventW, 0.032, 0.022, 0.005, { upAxis: sgnX > 0 ? '+x' : '-x' });
        const vent = makeMesh(`gable_attic_vent_${tag}`, ventGeo, matTimber);
        vent.position.set(sgnX * 0.976, L.baseH + L.pitchH * 0.62, 0);
        animGroup.add(vent);
        ventGeo.dispose();

        const ventGlow = makeMesh(`gable_vent_glow_${tag}`, makeRoundedBox(0.012, ventH - 0.075, ventW - 0.075, 0.003, 1, 2.5), matHearth, false);
        ventGlow.position.set(sgnX * 0.972, L.baseH + L.pitchH * 0.62, 0);
        animGroup.add(ventGlow);
    }
    bargeGeo.dispose();
    collarGeo.dispose();
    kingGeo.dispose();

    // 8. Structure Knob 1: Front Dormer Window (+Z slope)
    if (hasDormer) {
        const dX = L.dormerX;
        const dFrontZ = 0.72;
        const dBaseY = roofYAtZ(dFrontZ) - 0.06;
        const dWallH = L.dormerH;
        const dRoofPitch = 0.28;
        const dHalfW = L.dormerW * 0.5 + 0.07;
        const dSlopeAng = Math.atan2(dRoofPitch, dHalfW);
        const dSlopeLen = Math.hypot(dHalfW, dRoofPitch);

        const dormerBody = markNamedPart(makeMesh(
            'dormer_cheek_box',
            makeRoundedBox(L.dormerW, dWallH, L.dormerD, 0.012, 1, 2.5),
            matPlaster
        ));
        dormerBody.position.set(dX, dBaseY + dWallH * 0.5, dFrontZ - L.dormerD * 0.5 + 0.04);
        animGroup.add(dormerBody);

        const dPedimentGeo = makeBeveledExtrude(
            [[-L.dormerW * 0.5, 0], [L.dormerW * 0.5, 0], [0, dRoofPitch - 0.015]],
            L.dormerD - 0.02,
            0.008,
            { axis: 'z', cornerRadius: 0.008 }
        );
        const dPediment = makeMesh('dormer_pediment', dPedimentGeo, matPlaster);
        dPediment.position.set(dX, dBaseY + dWallH - 0.01, dFrontZ - L.dormerD * 0.5 + 0.04);
        animGroup.add(dPediment);
        dPedimentGeo.dispose();

        const dRoofGeo = makeRoundedBox(dSlopeLen + 0.04, 0.046, L.dormerD + 0.14, 0.010, 1, 2.4);
        for (const sgnX of [1, -1]) {
            const dTag = sgnX > 0 ? 'l' : 'r';
            const dSlope = makeMesh(`dormer_roof_${dTag}`, dRoofGeo, matTile);
            dSlope.position.set(dX + sgnX * (dHalfW * 0.5), dBaseY + dWallH + dRoofPitch * 0.5 + 0.01, dFrontZ - L.dormerD * 0.5 + 0.07);
            dSlope.rotation.z = -sgnX * dSlopeAng;
            animGroup.add(dSlope);
        }
        dRoofGeo.dispose();

        const dRidge = makeMesh('dormer_ridge_cap', makeRoundedBox(0.088, 0.062, L.dormerD + 0.16, 0.022, 2, 2.2), matTileAlt);
        dRidge.position.set(dX, dBaseY + dWallH + dRoofPitch + 0.028, dFrontZ - L.dormerD * 0.5 + 0.07);
        animGroup.add(dRidge);

        const dFinial = makeMesh('dormer_brass_finial', makeLatheProfile([[0, 0], [0.024, 0], [0.028, 0.04], [0.012, 0.09], [0.022, 0.12], [0, 0.15]], 10), matBrass);
        dFinial.position.set(dX, dBaseY + dWallH + dRoofPitch + 0.04, dFrontZ + 0.09);
        animGroup.add(dFinial);

        const winFrame = markNamedPart(makeMesh(
            'dormer_window_frame',
            makeRecessedPanel(0.40, 0.34, 0.075, 0.044, 0.052, 0.008, { upAxis: '+z' }),
            matTimber
        ));
        winFrame.position.set(dX, dBaseY + dWallH * 0.52, dFrontZ + 0.036);
        animGroup.add(winFrame);

        const winGlass = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(0.30, 0.24, 0.016, 0.004, 1, 2.5),
            matGlass,
            false
        ));
        winGlass.position.set(dX, dBaseY + dWallH * 0.52, dFrontZ + 0.030);
        animGroup.add(winGlass);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.022, 0.25, 0.022, 0.004, 1, 2.5), matTimber);
        mullionV.position.set(dX, dBaseY + dWallH * 0.52, dFrontZ + 0.046);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(0.31, 0.022, 0.020, 0.004, 1, 2.5), matTimber);
        mullionH.position.set(dX, dBaseY + dWallH * 0.52, dFrontZ + 0.052);
        const winSill = makeMesh('dormer_window_sill', makeRoundedBox(0.46, 0.044, 0.095, 0.008, 1, 2.5), matTimber);
        winSill.position.set(dX, dBaseY + dWallH * 0.52 - 0.185, dFrontZ + 0.062);
        animGroup.add(mullionV, mullionH, winSill);

        const shutterGeo = makeRoundedBox(0.145, 0.32, 0.028, 0.006, 1, 2.5);
        for (const sgnX of [1, -1]) {
            const sTag = sgnX > 0 ? 'l' : 'r';
            const shutter = makeMesh(`dormer_shutter_${sTag}`, shutterGeo, matTileAlt);
            shutter.position.set(dX + sgnX * 0.265, dBaseY + dWallH * 0.52, dFrontZ + 0.068);
            shutter.rotation.y = -sgnX * 0.28;
            animGroup.add(shutter);
        }
        shutterGeo.dispose();

        mountSurfaceDecal('dormer_crest_decal', dPediment, matCrestDecal, [0.16, 0.16], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, -0.02]
        });
    }

    // 9. Structure Knob 2: Asymmetric Brick/Stone Chimney Stack (-Z, -X rear slope)
    if (hasChimney) {
        const cX = L.chimneyX;
        const cZ = L.chimneyZ;
        const cRoofY = roofYAtZ(Math.abs(cZ));
        const cBotY = L.baseH + 0.08;
        const cTopY = L.peakY + 0.42;
        const cShaftH = cTopY - cBotY;

        const chimneyShaft = markNamedPart(makeMesh(
            'chimney_shaft',
            makeRoundedBox(L.chimneyW, cShaftH, L.chimneyD, 0.016, 1, 2.5),
            matMasonry
        ));
        chimneyShaft.position.set(cX, cBotY + cShaftH * 0.5, cZ);
        animGroup.add(chimneyShaft);

        const flashing = makeMesh(
            'chimney_flashing_collar',
            makeRoundedBox(L.chimneyW + 0.085, 0.085, L.chimneyD + 0.10, 0.012, 1, 2.6),
            matIron
        );
        flashing.position.set(cX, cRoofY + 0.035, cZ);
        flashing.rotation.x = -L.slopeAngle;
        animGroup.add(flashing);

        const quoinGeo = makeRoundedBox(0.088, 0.072, 0.088, 0.008, 1, 2.5);
        const quoinOffsets = [
            [-0.145, cRoofY + 0.24, 0.135],
            [0.145, cRoofY + 0.36, -0.135],
            [-0.145, cTopY - 0.18, -0.135]
        ];
        for (let qi = 0; qi < quoinOffsets.length; qi++) {
            const q = makeMesh(`chimney_quoin_${qi + 1}`, quoinGeo, matPlaster);
            q.position.set(cX + quoinOffsets[qi][0], quoinOffsets[qi][1], cZ + quoinOffsets[qi][2]);
            animGroup.add(q);
        }
        quoinGeo.dispose();

        const corbel1 = makeMesh('chimney_corbel_lower', makeRoundedBox(L.chimneyW + 0.055, 0.064, L.chimneyD + 0.055, 0.012, 1, 2.6), matPlaster);
        corbel1.position.set(cX, cTopY + 0.022, cZ);
        const corbel2 = markNamedPart(makeMesh('chimney_corbel_crown', makeRoundedBox(L.chimneyW + 0.11, 0.072, L.chimneyD + 0.11, 0.014, 1, 2.6), matMasonry));
        corbel2.position.set(cX, cTopY + 0.086, cZ);
        animGroup.add(corbel1, corbel2);

        const fluePotGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.102, 0.04], [0.082, 0.14],
            [0.098, 0.20], [0.094, 0.24], [0.068, 0.24], [0.062, 0.16], [0, 0.16]
        ], 14);
        const fluePot = markNamedPart(makeMesh('chimney_flue_pot', fluePotGeo, matTile));
        fluePot.position.set(cX, cTopY + 0.115, cZ);
        animGroup.add(fluePot);
        fluePotGeo.dispose();

        const flueGlow = makeMesh('chimney_hearth_glow', makeRoundedBox(0.10, 0.024, 0.10, 0.008, 1, 2.5), matHearth, false);
        flueGlow.position.set(cX, cTopY + 0.30, cZ);
        animGroup.add(flueGlow);

        const cowlCap = makeMesh('chimney_rain_cowl', makeLatheProfile([[0, 0], [0.145, 0], [0.135, 0.03], [0.04, 0.075], [0, 0.085]], 12), matIron);
        cowlCap.position.set(cX, cTopY + 0.425, cZ);
        animGroup.add(cowlCap);

        const strutPairs = [[0.072, 0.072], [-0.072, 0.072], [0.072, -0.072], [-0.072, -0.072]];
        for (let si = 0; si < strutPairs.length; si++) {
            const [sx, sz] = strutPairs[si];
            makeStrutBetween(
                `chimney_cowl_strut_${si + 1}`,
                [cX + sx, cTopY + 0.33, cZ + sz],
                [cX + sx * 1.15, cTopY + 0.44, cZ + sz * 1.15],
                0.009,
                matIron,
                { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 10. Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.peakY + 0.085, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5 + 0.14, 0],
        halfExtents: [L.roofW * 0.5, L.baseH * 0.5 + 0.14, L.baseD * 0.48],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH + L.pitchH * 0.5 + 0.02, L.halfD * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, 0.075, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH + L.pitchH * 0.5 + 0.02, -L.halfD * 0.5],
        rot: [-L.slopeAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, 0.075, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    if (hasChimney) {
        addCollider({
            name: 'col_roof_chimney',
            type: 'box',
            parentNode: animGroup,
            center: [L.chimneyX, L.peakY + 0.25, L.chimneyZ],
            halfExtents: [L.chimneyW * 0.62, 0.42, L.chimneyD * 0.62],
            layer: 'architecture'
        });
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