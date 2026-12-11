// Asset: music_stage_backstage_tent | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Festival VIP backstage canopy tent with telescoping truss legs, peaked roof, configurable tarp walls, and artist prep gear.

export const meta = {
    id: 'music_stage_backstage_tent',
    name: 'Music Stage Backstage Tent',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['backstage_canopy', 'surface_placement', 'night_lighting', 'equippable_sockets'],
    sceneTags: ['tent', 'backstage', 'music_stage', 'festival', 'canopy', 'concert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_black', options: ['festival_black', 'vip_crimson', 'indie_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        sideWalls: { type: 'select', group: 'structure', default: 'three_sided', options: ['three_sided', 'half_walled', 'open_canopy'] },
        hasBackstageGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Festival Black VIP', values: { colorway: 'festival_black', accentColor: '', widthSpan: 3.0, sideWalls: 'three_sided', hasBackstageGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Canopy', values: { colorway: 'indie_teal', accentColor: '', widthSpan: 2.6, sideWalls: 'open_canopy', hasBackstageGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Pavilion', values: { colorway: 'vip_crimson', accentColor: '', widthSpan: 3.4, sideWalls: 'three_sided', hasBackstageGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Encore Night Lounge', values: { colorway: 'festival_black', accentColor: '#FF9E2C', widthSpan: 3.0, sideWalls: 'half_walled', hasBackstageGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Gear Check-In', values: { colorway: 'vip_crimson', accentColor: '#00E5FF', widthSpan: 3.2, sideWalls: 'open_canopy', hasBackstageGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_mixing_console', 'concert_pa_speaker_stack', 'touring_road_flight_case', 'backstage_vanity_mirror_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_black', 'vip_crimson', 'indie_teal'], 'festival_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.6, 3.4, 3.0);
    const sideWalls = pick(options.sideWalls, ['three_sided', 'half_walled', 'open_canopy'], 'three_sided');
    const hasBackstageGear = options.hasBackstageGear !== undefined ? Boolean(options.hasBackstageGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, sideWalls, hasBackstageGear, nightMode, scale: S });

    inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        festival_black: { canopy: '#2B303A', wall: '#373D49', trim: '#E5A93C', frame: '#B8C4D0', caseBody: '#252932', cushion: '#C93B4B', glow: '#FF9E2C' },
        vip_crimson: { canopy: '#9E2B3B', wall: '#EFE6D8', trim: '#D4A24C', frame: '#C2CDD8', caseBody: '#2C2F38', cushion: '#2B303A', glow: '#FFBE42' },
        indie_teal: { canopy: '#236B78', wall: '#E8F0F2', trim: '#FF8A5B', frame: '#B4C0CC', caseBody: '#2D3440', cushion: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tentW = widthSpan * S;
    const tentD = 2.65 * S;
    const eaveY = 2.18 * S;
    const roofH = 0.92 * S;
    const L = strictLayout({
        S,
        tentW, tentD,
        deckW: tentW + 0.38 * S, deckD: tentD + 0.38 * S, deckH: 0.06 * S,
        legX: tentW * 0.5 - 0.11 * S, legZ: tentD * 0.5 - 0.11 * S,
        eaveY, roofH, peakY: eaveY + roofH,
        roofW: tentW + 0.16 * S, roofD: tentD + 0.16 * S,
        valanceH: 0.28 * S,
        tableW: 1.12 * S, tableD: 0.58 * S, tableH: 0.75 * S,
        tableX: -tentW * 0.18, tableZ: -tentD * 0.24,
        seatW: 0.86 * S, seatD: 0.36 * S, seatH: 0.45 * S,
        seatX: -tentW * 0.18, seatZ: tentD * 0.12
    });

    const matCanopy = makeMat('mat_tent_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matWall = makeMat('mat_tent_wall', 'primary_surface', { color: pal.wall, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.18 });
    const matFrame = makeMat('mat_tent_frame', 'metal_hardware', { color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_tent_rubber', 'stone_mineral', { color: '#2B2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matCase = makeMat('mat_tent_case', 'primary_surface', { color: pal.caseBody, roughness: 0.52, metalness: 0.08, microKind: 'panel_lines' });
    const matCushion = makeMat('mat_tent_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canopy) matByName.mat_tent_canopy.color.set(p.canopy);
        if (matByName.mat_tent_wall) matByName.mat_tent_wall.color.set(p.wall);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_case) matByName.mat_tent_case.color.set(p.caseBody);
        if (matByName.mat_tent_cushion) matByName.mat_tent_cushion.color.set(p.cushion);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.22);
            setNightEmissive(matByName.mat_tent_glow, g, 1.55);
        }
    });

    // 1. Interlocking rubberized backstage ground mat + front cable ramp
    const deck = markNamedPart(makeMesh('tent_ground_mat', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.025 * S, 2, 2.5), matRubber));
    deck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deck);

    const cableRamp = makeMesh('tent_cable_ramp', makeRoundedBox(0.92 * S, 0.036 * S, 0.22 * S, 0.012 * S, 1, 2.4, 0.72), matTrim);
    cableRamp.position.set(-L.tentW * 0.22, L.deckH + 0.012 * S, L.deckD * 0.5 - 0.14 * S);
    animGroup.add(cableRamp);

    // 2. Four telescoping steel truss legs + ballast weight blocks
    const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.4));
    const lowerLegH = L.eaveY * 0.55;
    const upperLegH = L.eaveY * 0.49;
    const lowerLegGeo = makeRoundedBox(0.078 * S, lowerLegH, 0.078 * S, 0.018 * S, 1, 2.6);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.09 * S, 0.106 * S, 0.02 * S, 1, 2.5));
    const upperLegGeo = makeRoundedBox(0.062 * S, upperLegH, 0.062 * S, 0.015 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const ballast = markNamedPart(makeMesh(`tent_ballast_${tag}`, ballastGeo, matIron));
            ballast.position.set(lx, L.deckH + 0.062 * S, lz);
            const legLow = markNamedPart(makeMesh(`tent_leg_low_${tag}`, lowerLegGeo, matFrame));
            legLow.position.set(lx, L.deckH + lowerLegH * 0.5 - 0.01 * S, lz);
            const collar = makeMesh(`tent_leg_collar_${tag}`, collarGeo, matTrim);
            collar.position.set(lx, L.deckH + lowerLegH - 0.02 * S, lz);
            const legUp = makeMesh(`tent_leg_up_${tag}`, upperLegGeo, matFrame);
            legUp.position.set(lx, L.deckH + lowerLegH + upperLegH * 0.5 - 0.04 * S, lz);
            animGroup.add(ballast, legLow, collar, legUp);
        }
    }
    ballastGeo.dispose(); lowerLegGeo.dispose(); collarGeo.dispose(); upperLegGeo.dispose();

    // 3. Perimeter eave rails & scissor-truss X-braces (offset slightly to prevent Z-fighting)
    const railY = L.eaveY - 0.05 * S;
    const braceBotY = L.eaveY - 0.34 * S;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const z = sz * L.legZ;
        makeStrutBetween(`tent_eave_rail_${tag}`, [-L.legX, railY, z], [L.legX, railY, z], 0.026 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`tent_scissor_${tag}_1`, [-L.legX, braceBotY, z - 0.008 * S], [0, railY, z - 0.008 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`tent_scissor_${tag}_2`, [-L.legX, railY, z + 0.008 * S], [0, braceBotY, z + 0.008 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`tent_scissor_${tag}_3`, [0, braceBotY, z - 0.008 * S], [L.legX, railY, z - 0.008 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`tent_scissor_${tag}_4`, [0, railY, z + 0.008 * S], [L.legX, braceBotY, z + 0.008 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const x = sx * L.legX;
        makeStrutBetween(`tent_eave_rail_${tag}`, [x, railY, -L.legZ], [x, railY, L.legZ], 0.026 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`tent_scissor_${tag}_1`, [x - 0.008 * S, braceBotY, -L.legZ], [x - 0.008 * S, railY, 0], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`tent_scissor_${tag}_2`, [x + 0.008 * S, railY, -L.legZ], [x + 0.008 * S, braceBotY, 0], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`tent_scissor_${tag}_3`, [x - 0.008 * S, braceBotY, 0], [x - 0.008 * S, railY, L.legZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`tent_scissor_${tag}_4`, [x + 0.008 * S, railY, 0], [x + 0.008 * S, braceBotY, L.legZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    }

    // 4. Peaked 4-sided catenary canopy roof + valance skirts + finial cap
    const roundedSq = [];
    const rCorner = 0.14;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const px = Math.sign(ca) * Math.pow(Math.abs(ca), rCorner * 2.2);
        const py = Math.sign(sa) * Math.pow(Math.abs(sa), rCorner * 2.2);
        roundedSq.push([px, py]);
    }
    const roofGeo = makeLoftSurface(
        [[0, L.eaveY, 0], [0, L.eaveY + L.roofH * 0.46, 0], [0, L.peakY, 0]],
        [
            { t: 0.0, profile: roundedSq, scaleX: L.roofW * 0.5, scaleY: L.roofD * 0.5 },
            { t: 0.46, profile: roundedSq, scaleX: L.roofW * 0.25, scaleY: L.roofD * 0.25 },
            { t: 1.0, profile: roundedSq, scaleX: 0.08 * S, scaleY: 0.08 * S }
        ],
        { tubularSeg: 10, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const roofMesh = markNamedPart(makeMesh('tent_canopy_roof', roofGeo, matCanopy));
    animGroup.add(roofMesh);

    const rFinial = 0.12 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [rFinial, 0], [rFinial * 0.82, 0.05 * S], [0.022 * S, 0.09 * S],
        [0.022 * S, 0.20 * S], [0.044 * S, 0.24 * S], [0, 0.27 * S]
    ], 12);
    const finial = markNamedPart(makeMesh('tent_peak_finial', finialGeo, matBrass));
    finial.position.set(0, L.peakY - 0.02 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const valY = L.eaveY - L.valanceH * 0.5 + 0.025 * S;
    const valFront = markNamedPart(makeMesh('tent_valance_front', makeRoundedBox(L.roofW, L.valanceH, 0.045 * S, 0.014 * S, 1, 2.5), matCanopy));
    valFront.position.set(0, valY, L.roofD * 0.5 - 0.022 * S);
    const valBack = makeMesh('tent_valance_back', makeRoundedBox(L.roofW, L.valanceH, 0.045 * S, 0.014 * S, 1, 2.5), matCanopy);
    valBack.position.set(0, valY, -(L.roofD * 0.5 - 0.022 * S));
    const valSideGeo = makeRoundedBox(0.045 * S, L.valanceH - 0.008 * S, L.roofD - 0.09 * S, 0.014 * S, 1, 2.5);
    const valL = makeMesh('tent_valance_l', valSideGeo, matCanopy);
    valL.position.set(L.roofW * 0.5 - 0.022 * S, valY, 0);
    const valR = makeMesh('tent_valance_r', valSideGeo, matCanopy);
    valR.position.set(-(L.roofW * 0.5 - 0.022 * S), valY, 0);
    animGroup.add(valFront, valBack, valL, valR);
    valSideGeo.dispose();

    // Accent trim band + front LED night strip along valance hem
    const trimFront = makeMesh('tent_valance_trim_f', makeRoundedBox(L.roofW + 0.012 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.6), matTrim);
    trimFront.position.set(0, valY - L.valanceH * 0.5 + 0.018 * S, L.roofD * 0.5 - 0.022 * S);
    const trimBack = makeMesh('tent_valance_trim_b', makeRoundedBox(L.roofW + 0.012 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.6), matTrim);
    trimBack.position.set(0, valY - L.valanceH * 0.5 + 0.018 * S, -(L.roofD * 0.5 - 0.022 * S));
    const ledStrip = makeMesh('tent_front_led_strip', makeRoundedBox(L.roofW * 0.72, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6), matGlow, false);
    ledStrip.position.set(0, valY - L.valanceH * 0.5 - 0.012 * S, L.roofD * 0.5 - 0.028 * S);
    animGroup.add(trimFront, trimBack, ledStrip);

    // 5. Front VIP "BACKSTAGE" Banner Plaque + 512px Canvas Decal
    const signW = L.roofW * 0.54;
    const signH = L.valanceH * 0.76;
    const signBacking = markNamedPart(makeMesh('tent_backstage_sign', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.032 * S, 0.008 * S, 1, 2.5)), matIron));
    mountOnBounds(signBacking, valFront, '+z', 0.004 * S, [0, 0.006 * S, 0], animGroup);

    const bannerDecalMat = makeCanvasDecal('mat_backstage_banner', (ctx, w, h) => {
        ctx.fillStyle = '#181B22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        // Equalizer bars left & right
        const barColors = [pal.trim, glowHex, '#FFFFFF'];
        for (let i = 0; i < 4; i++) {
            const bh = 28 + ((i * 19) % 44);
            ctx.fillStyle = barColors[i % barColors.length];
            ctx.fillRect(26 + i * 16, h * 0.5 - bh * 0.5, 10, bh);
            ctx.fillRect(w - 36 - i * 16, h * 0.5 - bh * 0.5, 10, bh);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BACKSTAGE', w * 0.5, h * 0.42, w - 180);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('VIP ARTIST ACCESS', w * 0.5, h * 0.76, w - 180);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.12, transparent: false });
    mountSurfaceDecal('tent_backstage_banner_decal', signBacking, bannerDecalMat, [signW * 0.94, signH * 0.88], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Configurable Privacy Tarp Walls (with rear ventilation panel & tie straps for back_34 polish)
    const fullWallH = L.eaveY - L.deckH - 0.16 * S;
    if (sideWalls === 'three_sided' || sideWalls === 'half_walled') {
        const backWall = markNamedPart(makeMesh('tent_wall_back', makeSubdividedSheet(L.legX * 2 - 0.08 * S, fullWallH, 0.022 * S, { segX: 12, segY: 6, pleatAmp: 0.018 * S, pleatCount: 5, centered: true }), matWall));
        backWall.position.set(0, L.deckH + fullWallH * 0.5 + 0.02 * S, -L.legZ + 0.01 * S);
        animGroup.add(backWall);

        // Rear exterior detail: recessed vent louver + twin vertical webbing straps + cable port
        const rearVent = makeMesh('tent_rear_vent_louver', makeRecessedPanel(0.68 * S, 0.42 * S, 0.06 * S, 0.05 * S, 0.036 * S, 0.01 * S), matIron);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.deckH + fullWallH * 0.68, -L.legZ - 0.028 * S);
        const cablePort = makeMesh('tent_rear_cable_port', makeRoundedBox(0.24 * S, 0.18 * S, 0.07 * S, 0.016 * S, 1, 2.5), matRubber);
        cablePort.position.set(-L.legX * 0.52, L.deckH + 0.22 * S, -L.legZ - 0.024 * S);
        animGroup.add(rearVent, cablePort);
        for (const sx of [-1, 1]) {
            const strap = makeMesh(`tent_rear_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, fullWallH - 0.04 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
            strap.position.set(sx * L.legX * 0.54, L.deckH + fullWallH * 0.5 + 0.02 * S, -L.legZ - 0.022 * S);
            animGroup.add(strap);
        }

        const sideH = sideWalls === 'three_sided' ? fullWallH : 0.96 * S;
        const sideWallGeo = makeSubdividedSheet(L.legZ * 2 - 0.08 * S, sideH, 0.022 * S, { segX: 10, segY: 5, pleatAmp: 0.016 * S, pleatCount: 4, centered: true });
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sw = markNamedPart(makeMesh(`tent_wall_side_${tag}`, sideWallGeo, matWall));
            sw.rotation.y = Math.PI * 0.5;
            sw.position.set(sx * (L.legX - 0.01 * S), L.deckH + sideH * 0.5 + 0.02 * S, 0);
            animGroup.add(sw);
            if (sideWalls === 'half_walled') {
                makeStrutBetween(`tent_mid_rail_${tag}`, [sx * L.legX, L.deckH + sideH + 0.02 * S, -L.legZ], [sx * L.legX, L.deckH + sideH + 0.02 * S, L.legZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
            }
        }
        sideWallGeo.dispose();
    } else {
        // Open canopy: rolled-up canvas curtain bundles strapped to rear legs
        const rRoll = 0.075 * S;
        const rollGeo = makeLatheProfile([[0, 0], [rRoll, 0], [rRoll * 1.04, fullWallH * 0.92], [0, fullWallH * 0.92]], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const roll = markNamedPart(makeMesh(`tent_curtain_roll_${tag}`, rollGeo, matWall));
            roll.position.set(sx * (L.legX - 0.09 * S), L.deckH + 0.08 * S, -L.legZ + 0.06 * S);
            animGroup.add(roll);
        }
        rollGeo.dispose();
    }

    // 7. Overhead Festival String Lights (catenary wire + 5 warm Edison bulbs)
    const wirePts = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const wx = -L.legX + u * (L.legX * 2);
        const sag = Math.sin(u * Math.PI) * 0.16 * S;
        wirePts.push([wx, L.eaveY - 0.12 * S - sag, L.legZ * 0.72]);
    }
    const stringWire = makeMesh('tent_string_light_wire', makeTaperedTube(wirePts, 0.008 * S, 16, 6), matIron);
    animGroup.add(stringWire);

    const rBulb = 0.036 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
    const sockGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.022 * S, 0.035 * S], [0, 0.035 * S]], 8);
    for (let b = 1; b <= 5; b++) {
        const u = b / 6;
        const bx = -L.legX + u * (L.legX * 2);
        const by = L.eaveY - 0.12 * S - Math.sin(u * Math.PI) * 0.16 * S;
        const bz = L.legZ * 0.72;
        const sock = makeMesh(`tent_bulb_socket_${b}`, sockGeo, matIron);
        sock.position.set(bx, by - 0.035 * S, bz);
        const bulb = makeMesh(`tent_festoon_bulb_${b}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, by - 0.056 * S, bz);
        animGroup.add(sock, bulb);
    }
    bulbGeo.dispose(); sockGeo.dispose();

    // 8. Backstage Interior Gear & Hero Asymmetry (Artist Prep Table, Bench, Road Flight Cases, VIP Stanchion & PA Monitor)
    if (hasBackstageGear) {
        // Artist prep table at exact ergonomic height 0.75m
        const topThick = 0.048 * S;
        const tableTop = markNamedPart(makeMesh('backstage_prep_table', makeRoundedBox(L.tableW, topThick, L.tableD, 0.014 * S, 2, 2.5), matCase));
        tableTop.position.set(L.tableX, L.tableH - topThick * 0.5, L.tableZ);
        const runner = makeMesh('backstage_table_runner', makeRoundedBox(L.tableW * 0.52, 0.008 * S, L.tableD + 0.012 * S, 0.004 * S, 1, 2.6), matTrim);
        runner.position.set(L.tableX, L.tableH + 0.004 * S, L.tableZ);
        animGroup.add(tableTop, runner);

        const tLegH = L.tableH - topThick - L.deckH + 0.02 * S;
        const tLegGeo = makeRoundedBox(0.036 * S, tLegH, 0.036 * S, 0.008 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tl = makeMesh(`prep_table_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tLegGeo, matFrame);
                tl.position.set(L.tableX + sx * (L.tableW * 0.44), L.deckH + tLegH * 0.5 - 0.01 * S, L.tableZ + sz * (L.tableD * 0.40));
                animGroup.add(tl);
            }
        }
        tLegGeo.dispose();
        makeStrutBetween('prep_table_stretcher', [L.tableX - L.tableW * 0.44, L.deckH + 0.18 * S, L.tableZ - L.tableD * 0.40], [L.tableX + L.tableW * 0.44, L.deckH + 0.18 * S, L.tableZ - L.tableD * 0.40], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

        // Tabletop compact audio mixer + water bottle
        const mixer = markNamedPart(makeMesh('backstage_mini_mixer', makeRoundedBox(0.42 * S, 0.065 * S, 0.30 * S, 0.012 * S, 1, 2.5, 0.92), matIron));
        mixer.position.set(L.tableX - 0.20 * S, L.tableH + 0.032 * S, L.tableZ);
        mixer.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(mixer);

        const mixerDecalMat = makeCanvasDecal('mat_mixer_face', (ctx, w, h) => {
            ctx.fillStyle = '#1E232B';
            ctx.fillRect(0, 0, w, h);
            for (let ch = 0; ch < 6; ch++) {
                const cx = 36 + ch * 38;
                ctx.fillStyle = '#4B5563';
                ctx.fillRect(cx - 3, 64, 6, 150);
                ctx.fillStyle = ch === 5 ? '#C93B4B' : '#E5E7EB';
                ctx.fillRect(cx - 10, 110 + (ch % 3) * 28, 20, 14);
                ctx.fillStyle = '#00E5FF';
                ctx.beginPath();
                ctx.arc(cx, 38, 8, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = '#22C55E';
            ctx.fillRect(268, 42, 16, 110);
            ctx.fillStyle = '#F59E0B';
            ctx.fillRect(268, 28, 16, 18);
        }, { width: 320, height: 240, roughness: 0.28, metalness: 0.15, transparent: false });
        mountSurfaceDecal('backstage_mixer_decal', mixer, mixerDecalMat, [0.36 * S, 0.24 * S], { face: '+y', surfaceOffset: 0.004 * S, parent: animGroup });

        const bottleGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.040 * S, 0.15 * S], [0.018 * S, 0.19 * S], [0.020 * S, 0.22 * S], [0, 0.22 * S]], 10);
        const bottle = makeMesh('backstage_water_bottle', bottleGeo, matFrame);
        bottle.position.set(L.tableX + 0.34 * S, L.tableH - 0.002 * S, L.tableZ + 0.08 * S);
        animGroup.add(bottle);
        bottleGeo.dispose();

        // Backstage padded bench at exact ergonomic seat height 0.45m
        const benchPad = markNamedPart(makeMesh('backstage_artist_bench', makeRoundedBox(L.seatW, 0.085 * S, L.seatD, 0.028 * S, 2, 2.2), matCushion));
        benchPad.position.set(L.seatX, L.seatH - 0.042 * S, L.seatZ);
        animGroup.add(benchPad);
        const bLegH = L.seatH - 0.085 * S - L.deckH + 0.02 * S;
        const bLegGeo = makeRoundedBox(0.036 * S, bLegH, 0.036 * S, 0.008 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bl = makeMesh(`bench_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bLegGeo, matIron);
                bl.position.set(L.seatX + sx * (L.seatW * 0.42), L.deckH + bLegH * 0.5 - 0.01 * S, L.seatZ + sz * (L.seatD * 0.36));
                animGroup.add(bl);
            }
            makeStrutBetween(`bench_side_bar_${sx > 0 ? 'l' : 'r'}`, [L.seatX + sx * (L.seatW * 0.42), L.deckH + 0.12 * S, L.seatZ - L.seatD * 0.36], [L.seatX + sx * (L.seatW * 0.42), L.deckH + 0.12 * S, L.seatZ + L.seatD * 0.36], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        bLegGeo.dispose();

        // Stacked Touring Road Flight Cases (Right-Back interior)
        const caseX = L.tentW * 0.26;
        const caseZ = -L.tentD * 0.22;
        const bigCaseH = 0.64 * S;
        const bigCase = markNamedPart(makeMesh('backstage_road_case_main', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, bigCaseH, 0.56 * S, 0.024 * S, 2, 2.5)), matCase));
        bigCase.position.set(caseX, L.deckH + bigCaseH * 0.5 - 0.008 * S, caseZ);
        const caseTrim = makeMesh('backstage_road_case_band', makeRoundedBox(0.86 * S, 0.055 * S, 0.58 * S, 0.012 * S, 1, 2.6), matFrame);
        caseTrim.position.set(caseX, L.deckH + bigCaseH * 0.72, caseZ);
        const caseLatch = makeMesh('backstage_road_case_latch', makeRecessedPanel(0.18 * S, 0.14 * S, 0.04 * S, 0.024 * S, 0.02 * S, 0.006 * S), matFrame);
        mountOnBounds(caseLatch, bigCase, '+z', 0.004 * S, [0, 0.08 * S, 0], animGroup);

        const topCaseH = 0.34 * S;
        const topCase = makeMesh('backstage_road_case_top', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, topCaseH, 0.42 * S, 0.02 * S, 2, 2.5)), matCase);
        topCase.position.set(caseX - 0.04 * S, L.deckH + bigCaseH + topCaseH * 0.5 - 0.016 * S, caseZ + 0.02 * S);
        topCase.rotation.y = 0.12;
        animGroup.add(bigCase, caseTrim, topCase);

        // Asymmetric Hero Accents: Front-Right Stage Monitor + Front-Left VIP Stanchion
        const monX = -L.legX + 0.36 * S;
        const monZ = L.legZ - 0.28 * S;
        const monitor = markNamedPart(makeMesh('backstage_stage_monitor', makeRecessedPanel(0.46 * S, 0.54 * S, 0.38 * S, 0.045 * S, 0.04 * S, 0.018 * S), matCase));
        monitor.position.set(monX, L.deckH + 0.26 * S, monZ);
        monitor.rotation.y = 0.34;
        const monLed = makeMesh('backstage_monitor_led', makeRoundedBox(0.06 * S, 0.022 * S, 0.02 * S, 0.005 * S, 1, 2.6), matGlow, false);
        monLed.position.set(monX + 0.08 * S, L.deckH + 0.48 * S, monZ + 0.18 * S);
        monLed.rotation.y = 0.34;
        animGroup.add(monitor, monLed);

        const rPost = 0.15 * S;
        const stanchionGeo = makeLatheProfile([
            [0, 0], [rPost, 0], [rPost * 0.92, 0.04 * S], [0.028 * S, 0.08 * S],
            [0.026 * S, 0.86 * S], [0.052 * S, 0.91 * S], [0.052 * S, 0.95 * S], [0, 0.98 * S]
        ], 12);
        const stanchion = markNamedPart(makeMesh('backstage_vip_stanchion', stanchionGeo, matBrass));
        stanchion.position.set(L.legX - 0.28 * S, L.deckH - 0.006 * S, L.legZ + 0.04 * S);
        animGroup.add(stanchion);
        stanchionGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.tableX, L.tableH, L.tableZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [L.seatX, L.seatH, L.seatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('front_entry', animGroup, [0, L.deckH, L.tentD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.peakY + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(deck, { name: 'col_tent_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_tent_roof', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + L.roofH * 0.42, 0],
        halfExtents: [L.roofW * 0.5, L.roofH * 0.52, L.roofD * 0.5],
        layer: 'architecture'
    });
    if (hasBackstageGear) {
        addCollider({
            name: 'col_tent_interior_gear', type: 'box', parentNode: animGroup,
            center: [0, L.deckH + 0.46 * S, -L.tentD * 0.22],
            halfExtents: [L.tentW * 0.42, 0.46 * S, 0.36 * S],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}