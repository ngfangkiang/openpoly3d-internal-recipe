// Asset: outdoor_show_stage | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl-chibi festival concert stage with truss rig, interchangeable canopy, recessed LED backdrop, and PA towers.

export const meta = {
    id: 'outdoor_show_stage',
    name: 'Outdoor Festival Show Stage',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'stage_performance', 'night_lighting', 'equippable_sockets'],
    sceneTags: ['stage', 'concert', 'festival', 'outdoor', 'show', 'diorama', 'music', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_neon', options: ['festival_neon', 'sunset_acoustic', 'royal_gala'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stageWidth: { type: 'number', group: 'proportion', default: 7.2, min: 6.0, max: 8.4, step: 0.6 },
        roofStyle: { type: 'select', group: 'structure', default: 'arched_canopy', options: ['arched_canopy', 'pitched_festival'] },
        hasSpeakerTowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Festival Neon Mainstage', values: { colorway: 'festival_neon', accentColor: '', stageWidth: 7.2, roofStyle: 'arched_canopy', hasSpeakerTowers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acoustic Park Pavilion', values: { colorway: 'sunset_acoustic', accentColor: '', stageWidth: 6.0, roofStyle: 'pitched_festival', hasSpeakerTowers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gala Amphitheater', values: { colorway: 'royal_gala', accentColor: '', stageWidth: 8.4, roofStyle: 'arched_canopy', hasSpeakerTowers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Headliner Rig', values: { colorway: 'festival_neon', accentColor: '#00E5FF', stageWidth: 7.8, roofStyle: 'arched_canopy', hasSpeakerTowers: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Pitched Festival Stage', values: { colorway: 'sunset_acoustic', accentColor: '#FF9E2C', stageWidth: 6.6, roofStyle: 'pitched_festival', hasSpeakerTowers: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['festival_crowd_barrier', 'mobile_foh_sound_booth', 'portable_truss_spotlight_tower', 'backstage_gear_flight_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeFlaredRoof, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_neon', 'sunset_acoustic', 'royal_gala'], 'festival_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stageWidth = clamp(options.stageWidth, 6.0, 8.4, 7.2);
    const roofStyle = pick(options.roofStyle, ['arched_canopy', 'pitched_festival'], 'arched_canopy');
    const hasSpeakerTowers = options.hasSpeakerTowers !== undefined ? Boolean(options.hasSpeakerTowers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stageWidth, roofStyle, hasSpeakerTowers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        festival_neon: { canopy: '#2B3A67', skirt: '#262B36', wood: '#9C6B3F', stone: '#68707C', trim: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', banner: '#FF3B6B' },
        sunset_acoustic: { canopy: '#C94B3B', skirt: '#3A2E2B', wood: '#A87444', stone: '#7C746B', trim: '#C4C8CE', brass: '#D9A441', glow: '#FF9E2C', banner: '#F4B942' },
        royal_gala: { canopy: '#3B285C', skirt: '#242333', wood: '#8A5B36', stone: '#737A86', trim: '#C8D0DC', brass: '#E2B44F', glow: '#FF3B6B', banner: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_neon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckW = stageWidth * S;
    const deckD = 4.6 * S;
    const plinthExtraW = (hasSpeakerTowers ? 2.9 : 1.5) * S;

    const L = strictLayout({
        S,
        plinthW: deckW + plinthExtraW,
        plinthH: 0.24 * S,
        plinthD: deckD + 1.85 * S,
        deckW,
        deckH: 0.96 * S,
        deckD,
        deckCapH: 0.14 * S,
        apronW: deckW * 0.44,
        apronD: 0.72 * S,
        trussH: 3.85 * S,
        trussW: 0.34 * S,
        trussSpanX: deckW * 0.45,
        trussFrontZ: deckD * 0.42,
        trussRearZ: -deckD * 0.42,
        canopyW: deckW + 0.95 * S,
        canopyD: deckD + 0.95 * S,
        canopyArchH: 1.05 * S,
        pitchH: 1.35 * S,
        backdropW: deckW * 0.78,
        backdropH: 2.95 * S,
        backdropD: 0.28 * S,
        speakerTowerX: deckW * 0.5 + 0.82 * S,
        rTrussTube: 0.042 * S,
        rBraceTube: 0.024 * S
    });

    const matPlinth = makeMat('mat_stage_plinth', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_stage_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matSkirt = makeMat('mat_stage_skirt', 'cloth_accent', { color: pal.skirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanopy = makeMat('mat_stage_canopy', 'primary_surface', { color: pal.canopy, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold' });
    const matTruss = makeMat('mat_stage_truss', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_stage_dark_metal', 'secondary_trim', { color: '#303642', roughness: 0.40, metalness: 0.38, hdrMetalness: 0.68 });
    const matBrass = makeMat('mat_stage_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBanner = makeMat('mat_stage_banner', 'cloth_accent', { color: pal.banner, roughness: 0.66, metalness: 0.04, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_neon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stage_canopy) matByName.mat_stage_canopy.color.set(p.canopy);
        if (matByName.mat_stage_skirt) matByName.mat_stage_skirt.color.set(p.skirt);
        if (matByName.mat_stage_wood) matByName.mat_stage_wood.color.set(p.wood);
        if (matByName.mat_stage_plinth) matByName.mat_stage_plinth.color.set(p.stone);
        if (matByName.mat_stage_brass) matByName.mat_stage_brass.color.set(p.brass);
        if (matByName.mat_stage_banner) matByName.mat_stage_banner.color.set(p.banner);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.30);
            setNightEmissive(matByName.mat_stage_glow, g, 1.65);
        }
    });

    // 1. Plinth Base & Stage Deck Platform
    const plinth = markNamedPart(makeMesh('stage_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0.12 * S);
    animGroup.add(plinth);

    const skirtBaseY = L.plinthH - 0.02 * S;
    const stageSkirt = markNamedPart(makeMesh('stage_deck_skirt', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.5, 0.97), matSkirt));
    stageSkirt.position.set(0, skirtBaseY + L.deckH * 0.5, 0);
    animGroup.add(stageSkirt);

    const deckTopY = skirtBaseY + L.deckH + L.deckCapH - 0.02 * S;
    const deckCap = markNamedPart(makeMesh('stage_wood_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.18 * S, L.deckCapH, L.deckD + 0.18 * S, 0.04 * S, 2, 2.5)), matWood));
    deckCap.position.set(0, deckTopY - L.deckCapH * 0.5, 0);
    animGroup.add(deckCap);

    // Front thrust apron stepped cleanly proud in +Z
    const apronSkirt = makeMesh('stage_apron_skirt', makeRoundedBox(L.apronW, L.deckH - 0.04 * S, L.apronD, 0.05 * S, 2, 2.45), matSkirt);
    apronSkirt.position.set(0, skirtBaseY + (L.deckH - 0.04 * S) * 0.5, L.deckD * 0.5 + L.apronD * 0.42);
    const apronCap = markNamedPart(makeMesh('stage_front_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.apronW + 0.14 * S, L.deckCapH, L.apronD + 0.12 * S, 0.04 * S, 2, 2.5)), matWood));
    apronCap.position.set(0, deckTopY - L.deckCapH * 0.5 + 0.008 * S, L.deckD * 0.5 + L.apronD * 0.42);
    const apronTrim = makeMesh('stage_apron_trim', makeRoundedBox(L.apronW + 0.18 * S, 0.06 * S, 0.07 * S, 0.02 * S, 1, 2.5), matBrass);
    apronTrim.position.set(0, deckTopY - L.deckCapH * 0.5 + 0.01 * S, L.deckD * 0.5 + L.apronD * 0.96);
    animGroup.add(apronSkirt, apronCap, apronTrim);

    // Front footlight strip pods along apron edge
    const footHousingGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const footLensGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    for (let fi = 0; fi < 4; fi++) {
        const fx = -L.apronW * 0.36 + (fi / 3) * (L.apronW * 0.72);
        const fz = L.deckD * 0.5 + L.apronD * 0.80;
        const fh = makeMesh(`stage_footlight_body_${fi + 1}`, footHousingGeo, matDarkMetal);
        fh.position.set(fx, deckTopY + 0.04 * S, fz);
        fh.rotation.x = -0.35;
        const fl = makeMesh(`stage_footlight_lens_${fi + 1}`, footLensGeo, matGlow, false);
        fl.position.set(fx, deckTopY + 0.065 * S, fz - 0.03 * S);
        fl.rotation.x = -0.35;
        animGroup.add(fh, fl);
    }
    footHousingGeo.dispose(); footLensGeo.dispose();

    // 2. Hero Asymmetric Side Stairs (Left +X) & Backstage Gear Cluster (Right -X)
    const stairX = L.deckW * 0.5 + 0.38 * S;
    const stairZ = L.deckD * 0.12;
    const stepW = 0.72 * S;
    const stepD = 0.96 * S;
    const stepCount = 3;
    for (let si = 0; si < stepCount; si++) {
        const t = (si + 1) / (stepCount + 1);
        const sh = (deckTopY - L.plinthH) * t;
        const stepMesh = makeMesh(`stage_side_step_${si + 1}`, makeRoundedBox(stepW - si * 0.18 * S, sh, stepD - si * 0.02 * S, 0.03 * S, 1, 2.5), si === stepCount - 1 ? matWood : matDarkMetal);
        stepMesh.position.set(stairX + (stepCount - 1 - si) * 0.12 * S, L.plinthH + sh * 0.5 - 0.01 * S, stairZ);
        animGroup.add(stepMesh);
    }
    for (const szOff of [-stepD * 0.44, stepD * 0.44]) {
        const tag = szOff > 0 ? 'f' : 'b';
        const botPos = [stairX + 0.34 * S, L.plinthH + 0.02 * S, stairZ + szOff];
        const botRail = [stairX + 0.34 * S, L.plinthH + 0.86 * S, stairZ + szOff];
        const topPos = [L.deckW * 0.5 + 0.04 * S, deckTopY - 0.02 * S, stairZ + szOff];
        const topRail = [L.deckW * 0.5 + 0.04 * S, deckTopY + 0.76 * S, stairZ + szOff];
        makeStrutBetween(`stair_post_bot_${tag}`, botPos, botRail, 0.026 * S, matTruss, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`stair_post_top_${tag}`, topPos, topRail, 0.026 * S, matTruss, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`stair_handrail_${tag}`, botRail, topRail, 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // Backstage asymmetric flight case & monitor rack (-X side behind deck)
    const caseMesh = markNamedPart(makeMesh('backstage_flight_case', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.68 * S, 0.56 * S, 0.04 * S, 2, 2.5)), matDarkMetal));
    caseMesh.position.set(-L.deckW * 0.32, L.plinthH + 0.32 * S, -L.deckD * 0.5 - 0.36 * S);
    const caseTrim = makeMesh('backstage_case_trim', makeRoundedBox(0.88 * S, 0.09 * S, 0.60 * S, 0.02 * S, 1, 2.5), matTruss);
    caseTrim.position.set(caseMesh.position.x, L.plinthH + 0.48 * S, caseMesh.position.z);
    const ampRack = makeMesh('backstage_amp_rack', makeRoundedBox(0.62 * S, 0.88 * S, 0.52 * S, 0.04 * S, 2, 2.5), matDarkMetal);
    ampRack.position.set(-L.deckW * 0.16, L.plinthH + 0.42 * S, -L.deckD * 0.5 - 0.34 * S);
    animGroup.add(caseMesh, caseTrim, ampRack);

    // 3. 4-Corner Box Truss Towers & Overhead Rigging Grid
    const trussTopY = deckTopY + L.trussH;
    const basePlateGeo = makeRoundedBox(L.trussW + 0.16 * S, 0.08 * S, L.trussW + 0.16 * S, 0.02 * S, 1, 2.5);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trussW, L.trussH, L.trussW, 0.04 * S, 1, 2.5));
    const towerCoords = [
        ['fl', L.trussSpanX, L.trussFrontZ],
        ['fr', -L.trussSpanX, L.trussFrontZ],
        ['rl', L.trussSpanX, L.trussRearZ],
        ['rr', -L.trussSpanX, L.trussRearZ]
    ];
    for (const [tag, tx, tz] of towerCoords) {
        const bp = makeMesh(`truss_baseplate_${tag}`, basePlateGeo, matDarkMetal);
        bp.position.set(tx, deckTopY + 0.03 * S, tz);
        const col = markNamedPart(makeMesh(`truss_tower_${tag}`, colGeo, matTruss));
        col.position.set(tx, deckTopY + L.trussH * 0.5 - 0.02 * S, tz);
        animGroup.add(bp, col);

        // Horizontal truss collar bands for high-contrast silhouette
        for (let bi = 1; bi <= 3; bi++) {
            const by = deckTopY + (bi / 4) * L.trussH;
            const collar = makeMesh(`truss_collar_${tag}_${bi}`, makeRoundedBox(L.trussW + 0.05 * S, 0.07 * S, L.trussW + 0.05 * S, 0.018 * S, 1, 2.5), matDarkMetal);
            collar.position.set(tx, by, tz);
            animGroup.add(collar);
        }
    }
    basePlateGeo.dispose(); colGeo.dispose();

    // Side truss cross-braces between front and rear towers
    for (const [sideTag, sx] of [['l', L.trussSpanX], ['r', -L.trussSpanX]]) {
        makeStrutBetween(`truss_side_brace_a_${sideTag}`, [sx, deckTopY + 0.35 * S, L.trussRearZ], [sx, trussTopY - 0.35 * S, L.trussFrontZ], L.rBraceTube, matTruss, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`truss_side_brace_b_${sideTag}`, [sx + (sx > 0 ? 0.045 * S : -0.045 * S), deckTopY + 0.35 * S, L.trussFrontZ], [sx + (sx > 0 ? 0.045 * S : -0.045 * S), trussTopY - 0.35 * S, L.trussRearZ], L.rBraceTube, matTruss, { parent: animGroup, embed: 0.04 * S });
    }

    // Overhead header truss beams (stepped cleanly to prevent coplanar overlap)
    const headerFront = markNamedPart(makeMesh('truss_header_front', bakeConvexEdgeHighlight(makeRoundedBox(L.trussSpanX * 2 + L.trussW + 0.14 * S, 0.34 * S, 0.34 * S, 0.04 * S, 1, 2.5)), matTruss));
    headerFront.position.set(0, trussTopY - 0.12 * S, L.trussFrontZ);
    const headerRear = makeMesh('truss_header_rear', makeRoundedBox(L.trussSpanX * 2 + L.trussW + 0.14 * S, 0.34 * S, 0.34 * S, 0.04 * S, 1, 2.5), matTruss);
    headerRear.position.set(0, trussTopY - 0.12 * S, L.trussRearZ);
    const sideSpanZ = (L.trussFrontZ - L.trussRearZ) - L.trussW + 0.06 * S;
    const headerSideGeo = makeRoundedBox(0.30 * S, 0.30 * S, sideSpanZ, 0.04 * S, 1, 2.5);
    const headerL = makeMesh('truss_header_left', headerSideGeo, matTruss);
    headerL.position.set(L.trussSpanX, trussTopY - 0.12 * S, 0);
    const headerR = makeMesh('truss_header_right', headerSideGeo, matTruss);
    headerR.position.set(-L.trussSpanX, trussTopY - 0.12 * S, 0);
    animGroup.add(headerFront, headerRear, headerL, headerR);
    headerSideGeo.dispose();

    // Front truss glowing accent bar & 5 angled PAR spotlights
    const frontLedBar = makeMesh('truss_front_led_strip', makeRoundedBox(L.trussSpanX * 1.72, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    frontLedBar.position.set(0, trussTopY - 0.12 * S, L.trussFrontZ + 0.18 * S);
    animGroup.add(frontLedBar);

    const parCanGeo = makeLatheProfile([
        [0, -0.14 * S], [0.07 * S, -0.14 * S], [0.11 * S, 0.02 * S], [0.12 * S, 0.14 * S], [0, 0.14 * S]
    ], 10);
    const parLensGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0, 0.04 * S]
    ], 10);
    for (let li = 0; li < 5; li++) {
        const lx = -L.trussSpanX * 0.72 + (li / 4) * (L.trussSpanX * 1.44);
        const ly = trussTopY - 0.42 * S;
        const lz = L.trussFrontZ - 0.06 * S;
        makeStrutBetween(`spotlight_yoke_${li + 1}`, [lx, trussTopY - 0.24 * S, lz], [lx, ly + 0.06 * S, lz], 0.02 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const can = makeMesh(`stage_spotlight_${li + 1}`, parCanGeo, matDarkMetal);
        can.position.set(lx, ly, lz);
        can.rotation.x = Math.PI * 0.72;
        const lens = makeMesh(`stage_spotlight_lens_${li + 1}`, parLensGeo, matGlow, false);
        lens.position.set(lx, ly - 0.09 * S, lz - 0.10 * S);
        lens.rotation.x = Math.PI * 0.72;
        animGroup.add(can, lens);
    }
    parCanGeo.dispose(); parLensGeo.dispose();

    // 4. Interchangeable Roof Canopy (Structure Knob: arched_canopy vs pitched_festival)
    let roofPeakY = trussTopY + L.canopyArchH;
    if (roofStyle === 'arched_canopy') {
        const halfW = L.canopyW * 0.5;
        const archPts = [];
        const segs = 12;
        for (let k = 0; k <= segs; k++) {
            const u = -1 + (2 * k) / segs;
            const x = u * halfW;
            const y = Math.cos(u * Math.PI * 0.5) * L.canopyArchH;
            archPts.push([x, y]);
        }
        const archThick = 0.14 * S;
        const profile2D = [];
        for (let k = 0; k <= segs; k++) profile2D.push([archPts[k][0], archPts[k][1] + archThick * 0.5]);
        for (let k = segs; k >= 0; k--) profile2D.push([archPts[k][0], archPts[k][1] - archThick * 0.5]);

        const canopyGeo = makeLoftSurface(
            [[0, 0, -L.canopyD * 0.5], [0, 0.08 * S, 0], [0, 0.14 * S, L.canopyD * 0.5]],
            [
                { t: 0, profile: profile2D, scaleX: 1, scaleY: 1 },
                { t: 0.5, profile: profile2D, scaleX: 1.01, scaleY: 1.03 },
                { t: 1, profile: profile2D, scaleX: 1.02, scaleY: 1.05 }
            ],
            { tubularSeg: 8, radialSeg: profile2D.length, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const canopyMesh = markNamedPart(makeMesh('stage_arched_canopy', canopyGeo, matCanopy));
        canopyMesh.position.set(0, trussTopY - 0.02 * S, 0);
        animGroup.add(canopyMesh);
        canopyGeo.dispose();

        // Front & rear steel arch fascia ribs
        const ribGeo = makeBeveledExtrude(profile2D, 0.16 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.015 * S });
        const frontRib = makeMesh('canopy_arch_rib_front', ribGeo, matTruss);
        frontRib.position.set(0, trussTopY + 0.12 * S, L.canopyD * 0.5 - 0.06 * S);
        const rearRib = makeMesh('canopy_arch_rib_rear', ribGeo, matTruss);
        rearRib.position.set(0, trussTopY - 0.02 * S, -L.canopyD * 0.5 + 0.06 * S);
        animGroup.add(frontRib, rearRib);
        ribGeo.dispose();

        const crownFinial = makeMesh('canopy_crown_sign_bar', makeRoundedBox(L.deckW * 0.42, 0.24 * S, 0.18 * S, 0.04 * S, 1, 2.5), matBrass);
        crownFinial.position.set(0, trussTopY + L.canopyArchH + 0.22 * S, L.canopyD * 0.42);
        animGroup.add(crownFinial);
        roofPeakY = trussTopY + L.canopyArchH + 0.34 * S;
    } else {
        const pitchedGeo = makeFlaredRoof(L.canopyW, L.pitchH, L.canopyD, 0.16 * S, 0.08 * S, { ridgeAxis: 'x' });
        const pitchedRoof = markNamedPart(makeMesh('stage_pitched_canopy', pitchedGeo, matCanopy));
        pitchedRoof.position.set(0, trussTopY - 0.04 * S, 0);
        const ridgeBeam = makeMesh('canopy_ridge_truss', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.14 * S, 0.24 * S, 0.24 * S, 0.04 * S, 1, 2.5)), matTruss);
        ridgeBeam.position.set(0, trussTopY + L.pitchH + 0.04 * S, 0);
        const valanceF = makeMesh('canopy_front_valance', makeRoundedBox(L.canopyW - 0.12 * S, 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBanner);
        valanceF.position.set(0, trussTopY - 0.10 * S, L.canopyD * 0.48);
        animGroup.add(pitchedRoof, ridgeBeam, valanceF);
        pitchedGeo.dispose();
        roofPeakY = trussTopY + L.pitchH + 0.18 * S;
    }

    // 5. Recessed LED Backdrop Screen & Industrial Rear Paneling (Back-3/4 Polish)
    const backdropZ = L.trussRearZ + 0.22 * S;
    const backdropY = deckTopY + L.backdropH * 0.5 + 0.16 * S;
    const backdropWall = markNamedPart(makeMesh('stage_backdrop_wall', makeRoundedBox(L.backdropW, L.backdropH, L.backdropD, 0.04 * S, 2, 2.5), matDarkMetal));
    backdropWall.position.set(0, backdropY, backdropZ);
    animGroup.add(backdropWall);

    const screenW = L.backdropW * 0.86;
    const screenH = L.backdropH * 0.78;
    const ledFrame = markNamedPart(makeMesh('stage_led_screen_frame', makeRecessedPanel(screenW, screenH, 0.20 * S, 0.14 * S, 0.12 * S, 0.025 * S), matTruss));
    ledFrame.position.set(0, backdropY + 0.08 * S, backdropZ + L.backdropD * 0.5 + 0.05 * S);
    animGroup.add(ledFrame);

    const matLedScreen = makeCanvasDecal('mat_stage_led_screen', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#14192A');
        grad.addColorStop(0.5, '#1F2948');
        grad.addColorStop(1, '#121624');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        // Stylized audio equalizer bars
        const bars = 14;
        const barW = (w - 80) / bars;
        for (let i = 0; i < bars; i++) {
            const amp = 0.25 + 0.62 * Math.abs(Math.sin((i + 1) * 0.68));
            const bh = (h - 70) * amp;
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : pal.banner;
            ctx2d.fillRect(44 + i * barW, h - 26 - bh, barW * 0.68, bh);
        }

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LIVE SHOW', w * 0.5, 64, w - 60);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('stage_led_display', ledFrame, matLedScreen, [screenW - 0.30 * S, screenH - 0.30 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.12 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Rear structural ribs & power distribution box on -Z side of backdrop
    const rearRibGeo = makeRoundedBox(0.14 * S, L.backdropH - 0.18 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    for (const rx of [-L.backdropW * 0.32, 0, L.backdropW * 0.32]) {
        const rib = makeMesh(`backdrop_rear_rib_${rx > 0 ? 'l' : (rx < 0 ? 'r' : 'c')}`, rearRibGeo, matTruss);
        rib.position.set(rx, backdropY, backdropZ - L.backdropD * 0.5 - 0.05 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const powerBox = makeMesh('backdrop_power_box', makeRecessedPanel(0.76 * S, 0.62 * S, 0.22 * S, 0.06 * S, 0.08 * S, 0.02 * S, { face: '-z' }), matBrass);
    powerBox.position.set(L.backdropW * 0.20, deckTopY + 0.58 * S, backdropZ - L.backdropD * 0.5 - 0.10 * S);
    animGroup.add(powerBox);
    makeStrutBetween('backdrop_power_conduit', [L.backdropW * 0.20, deckTopY + 0.28 * S, backdropZ - L.backdropD * 0.5 - 0.12 * S], [L.backdropW * 0.20, L.plinthH + 0.04 * S, -L.deckD * 0.5 - 0.12 * S], 0.036 * S, matDarkMetal, { parent: animGroup, embed: 0.03 * S });

    // 6. On-Stage Performance Props (Center Mic Stand + 2 Floor Wedge Monitors)
    const micZ = L.deckD * 0.5 + L.apronD * 0.22;
    const micBaseGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.05 * S], [0.05 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const micBase = makeMesh('stage_mic_base', micBaseGeo, matDarkMetal);
    micBase.position.set(0, deckTopY - 0.005 * S, micZ);
    const micCapGeo = makeLatheProfile([[0, -0.05 * S], [0.035 * S, -0.04 * S], [0.048 * S, 0.02 * S], [0.032 * S, 0.06 * S], [0, 0.065 * S]], 10);
    const micHead = markNamedPart(makeMesh('stage_hero_mic', micCapGeo, matTruss));
    micHead.position.set(0, deckTopY + 1.46 * S, micZ + 0.10 * S);
    micHead.rotation.x = 0.45;
    animGroup.add(micBase, micHead);
    makeStrutBetween('stage_mic_pole', [0, deckTopY + 0.04 * S, micZ], [0, deckTopY + 1.38 * S, micZ], 0.018 * S, matTruss, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('stage_mic_boom', [0, deckTopY + 1.32 * S, micZ - 0.18 * S], [0, deckTopY + 1.45 * S, micZ + 0.08 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    micBaseGeo.dispose(); micCapGeo.dispose();

    const wedgeGeo = makeBeveledExtrude([[-0.24 * S, 0], [0.24 * S, 0], [0.22 * S, 0.12 * S], [-0.14 * S, 0.30 * S], [-0.24 * S, 0.26 * S]], 0.56 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const mon = makeMesh(`stage_floor_monitor_${sgn > 0 ? 'l' : 'r'}`, wedgeGeo, matDarkMetal);
        mon.position.set(sgn * (L.apronW * 0.34), deckTopY - 0.008 * S, L.deckD * 0.5 + 0.12 * S);
        mon.rotation.y = sgn * -0.22;
        animGroup.add(mon);
    }
    wedgeGeo.dispose();

    // 7. Flanking PA Subwoofer Stacks, Line-Array Speakers & Side Banners (Structure Knob)
    if (hasSpeakerTowers) {
        const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.86 * S, 0.82 * S, 0.05 * S, 2, 2.5));
        const subGrilleGeo = makeRecessedPanel(0.74 * S, 0.68 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.018 * S);
        const arrayBoxGeo = makeRoundedBox(0.68 * S, 0.24 * S, 0.44 * S, 0.03 * S, 1, 2.5);
        const bannerPanelGeo = makeRoundedBox(0.74 * S, 2.15 * S, 0.08 * S, 0.02 * S, 1, 2.5);

        const matSideBanner = makeCanvasDecal('mat_stage_side_banner', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.banner;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.36, 56, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.canopy;
            ctx2d.fillRect(46, h * 0.58, w - 92, 24);
            ctx2d.fillRect(64, h * 0.66, w - 128, 20);
        }, { width: 256, height: 512, roughness: 0.62, metalness: 0.04 });

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.speakerTowerX;
            const sz = L.trussFrontZ - 0.12 * S;

            // Ground subwoofer stack clamped onto plinth
            const sub1 = markNamedPart(makeMesh(`pa_subwoofer_${side}`, subGeo, matDarkMetal));
            placeOnPlinth(sub1, plinth, { xRatio: sgn * 0.86, zRatio: 0.46, margin: 0.16 * S, embed: 0.02 * S });
            animGroup.add(sub1);

            const grille = makeMesh(`pa_sub_grille_${side}`, subGrilleGeo, matSkirt);
            grille.position.set(sub1.position.x, sub1.position.y, sub1.position.z + 0.40 * S);
            animGroup.add(grille);

            // Outrigger PA truss mast bridged to main front truss
            const mastX = sub1.position.x;
            const mastTopY = trussTopY - 0.24 * S;
            makeStrutBetween(`pa_mast_${side}`, [mastX, L.plinthH + 0.02 * S, sz - 0.36 * S], [mastX, mastTopY, sz - 0.36 * S], 0.075 * S, matTruss, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`pa_arm_top_${side}`, [sgn * L.trussSpanX, mastTopY - 0.08 * S, L.trussFrontZ], [mastX, mastTopY - 0.08 * S, sz - 0.36 * S], 0.048 * S, matTruss, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`pa_arm_mid_${side}`, [sgn * L.trussSpanX, deckTopY + 1.55 * S, L.trussFrontZ], [mastX, deckTopY + 1.55 * S, sz - 0.36 * S], 0.038 * S, matTruss, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`pa_hang_boom_${side}`, [mastX, mastTopY - 0.06 * S, sz - 0.36 * S], [mastX, mastTopY - 0.06 * S, sz + 0.18 * S], 0.042 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

            // Curved hanging line-array speaker stack (4 enclosures)
            for (let ai = 0; ai < 4; ai++) {
                const ay = mastTopY - 0.34 * S - ai * 0.27 * S;
                const az = sz + 0.08 * S - ai * 0.04 * S;
                const cab = makeMesh(`pa_line_array_${side}_${ai + 1}`, arrayBoxGeo, matDarkMetal);
                cab.position.set(mastX, ay, az);
                cab.rotation.x = 0.08 + ai * 0.09;
                animGroup.add(cab);
            }
            makeStrutBetween(`pa_array_rig_${side}`, [mastX, mastTopY - 0.08 * S, sz + 0.08 * S], [mastX, mastTopY - 0.34 * S, sz + 0.08 * S], 0.022 * S, matTruss, { parent: animGroup, embed: 0.02 * S });

            // Side vertical festival banner
            const banner = markNamedPart(makeMesh(`stage_side_banner_${side}`, bannerPanelGeo, matBanner));
            banner.position.set(mastX, deckTopY + 1.28 * S, sz - 0.42 * S);
            animGroup.add(banner);
            mountSurfaceDecal(`stage_side_banner_gfx_${side}`, banner, matSideBanner, [0.68 * S, 2.02 * S], {
                face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
            });
        }
        subGeo.dispose(); subGrilleGeo.dispose(); arrayBoxGeo.dispose(); bannerPanelGeo.dispose();
    }

    // 8. Hardware Interface Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.deckD * 0.5 + L.apronD + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('custom_stage_center', animGroup, [0, deckTopY, 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, backdropY, backdropZ + L.backdropD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_stage_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.deckH + L.deckCapH) * 0.5, 0.15 * S],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.deckH + L.deckCapH) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stage_backdrop',
        type: 'box',
        parentNode: animGroup,
        center: [0, backdropY, backdropZ],
        halfExtents: [L.backdropW * 0.52, L.backdropH * 0.52, 0.35 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stage_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, trussTopY + (roofPeakY - trussTopY) * 0.5, 0],
        halfExtents: [L.canopyW * 0.5, (roofPeakY - trussTopY) * 0.5 + 0.15 * S, L.canopyD * 0.5],
        layer: 'architecture'
    });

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