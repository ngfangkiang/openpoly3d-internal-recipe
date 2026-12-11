// Asset: cafe_bistro_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Classic Parisian bentwood & woven rattan bistro chair with optional cushion & armrests

export const meta = {
    id: 'cafe_bistro_chair',
    name: 'Cafe Bistro Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'cafe_bistro', 'interior_prop'],
    sceneTags: ['chair', 'bistro', 'cafe', 'furniture', 'wood', 'rattan', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_walnut', options: ['parisian_walnut', 'verdigris_bistro', 'espresso_rattan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.38, max: 0.50, step: 0.03 },
        hasArmrests: { type: 'boolean', group: 'structure', default: false },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Parisian Walnut Bistro', values: { colorway: 'parisian_walnut', accentColor: '', seatWidth: 0.44, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Espresso Cane', values: { colorway: 'espresso_rattan', accentColor: '', seatWidth: 0.38, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Salon Armchair', values: { colorway: 'parisian_walnut', accentColor: '', seatWidth: 0.50, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Terrace Verdigris', values: { colorway: 'verdigris_bistro', accentColor: '#FF9E2C', seatWidth: 0.44, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Verdigris Armchair', values: { colorway: 'verdigris_bistro', accentColor: '#00E5FF', seatWidth: 0.47, hasArmrests: true, hasCushion: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_table', 'espresso_coffee_machine', 'pastry_display_case', 'sidewalk_menu_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_walnut', 'verdigris_bistro', 'espresso_rattan'], 'parisian_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.38, 0.50, 0.44);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : false;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_walnut: { wood: '#8B5A34', woodDark: '#5E3B20', rattan: '#D8BA88', cushion: '#C93B4B', piping: '#FFF6E5', brass: '#D4A24C', glow: '#FF9E2C' },
        verdigris_bistro: { wood: '#3E6F64', woodDark: '#284B43', rattan: '#E6D3B1', cushion: '#2F6FD6', piping: '#FFF6E5', brass: '#D4A24C', glow: '#FFE08A' },
        espresso_rattan: { wood: '#4A3426', woodDark: '#312118', rattan: '#CFA670', cushion: '#3B8C5A', piping: '#E6D3B1', brass: '#B8C4D0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const seatD = 0.43 * S;
    const seatH = 0.45 * S;
    const seatRimH = 0.038 * S;
    const backH = 0.88 * S;
    const backBaseZ = seatD * 0.42;
    const backTopZ = seatD * 0.57;
    const padU = 0.60;
    const padY = seatH + (backH - seatH) * padU;
    const padZ = -(backBaseZ + (backTopZ - backBaseZ) * padU);
    const backTiltRad = Math.atan2(backTopZ - backBaseZ, backH - seatH);
    const cushionH = 0.044 * S;

    const L = strictLayout({
        S, seatW, seatD, seatH, seatRimH, backH,
        apronY: seatH - seatRimH - 0.012 * S,
        stretcherY: 0.165 * S,
        legTopX: seatW * 0.37,
        legMidX: seatW * 0.425,
        legBotX: seatW * 0.475,
        legTopZ: seatD * 0.37,
        legMidZ: seatD * 0.425,
        legBotZ: seatD * 0.475,
        legTopY: seatH - seatRimH * 0.40,
        rLeg: 0.0155 * S,
        rArch: 0.0145 * S,
        rInnerArch: 0.0115 * S,
        rStretcher: 0.0115 * S,
        rArm: 0.0135 * S,
        backBaseX: seatW * 0.38,
        backBaseZ, backTopZ, padY, padZ, backTiltRad,
        padW: seatW * 0.56,
        padH: 0.135 * S,
        padThick: 0.018 * S,
        cushionH,
        seatPointY: seatH + (hasCushion ? cushionH * 0.86 : 0.004 * S),
        smoothness: roleProfile.smoothness || 2.35
    });

    const isPainted = colorway === 'verdigris_bistro';
    const matWood = makeMat('mat_bistro_wood', isPainted ? 'primary_surface' : 'wood_natural', {
        color: pal.wood, roughness: isPainted ? 0.52 : 0.70, metalness: isPainted ? 0.06 : 0.03
    });
    const matWoodDark = makeMat('mat_bistro_wood_dark', isPainted ? 'secondary_trim' : 'wood_natural', {
        color: pal.woodDark, roughness: isPainted ? 0.58 : 0.76, metalness: isPainted ? 0.06 : 0.03
    });
    const matRattan = makeMat('mat_bistro_rattan', 'primary_surface', {
        color: pal.rattan, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
    });
    const matCushion = makeMat('mat_bistro_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_bistro_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_bistro_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_bistro_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bistro_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B221B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5E6C8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.fillText('CAFE BISTRO', w * 0.5, h * 0.36, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.fillText('No. 14', w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 192, roughness: 0.34, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bistro_wood) matByName.mat_bistro_wood.color.set(p.wood);
        if (matByName.mat_bistro_wood_dark) matByName.mat_bistro_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bistro_rattan) matByName.mat_bistro_rattan.color.set(p.rattan);
        if (matByName.mat_bistro_cushion) matByName.mat_bistro_cushion.color.set(p.cushion);
        if (matByName.mat_bistro_piping) matByName.mat_bistro_piping.color.set(p.piping);
        if (matByName.mat_bistro_brass) matByName.mat_bistro_brass.color.set(p.brass);
        if (matByName.mat_bistro_glow) {
            matByName.mat_bistro_glow.color.set(g);
            setDayEmissive(matByName.mat_bistro_glow, g, 0.18);
            setNightEmissive(matByName.mat_bistro_glow, g, 1.45);
        }
    });

    const evalBackZ = (y) => {
        const t = clamp((y - L.seatH) / (L.backH - L.seatH), 0, 1, 0);
        return -(L.backBaseZ + (L.backTopZ - L.backBaseZ) * t);
    };

    // 1. Sculpted Bentwood Seat Rim + Recessed Woven Rattan Cane Pan + Under-Seat Apron Ring
    const rSeat = L.seatW * 0.5;
    const seatZScale = L.seatD / L.seatW;
    const seatRimGeo = makeLatheProfile([
        [0, 0],
        [rSeat * 0.90, 0],
        [rSeat * 0.98, L.seatRimH * 0.22],
        [rSeat, L.seatRimH * 0.52],
        [rSeat * 0.97, L.seatRimH * 0.86],
        [rSeat * 0.88, L.seatRimH],
        [rSeat * 0.78, L.seatRimH * 0.86],
        [0, L.seatRimH * 0.82]
    ], 24, [1, 1, seatZScale]);
    const seatRim = markNamedPart(makeMesh('chair_seat_rim', bakeConvexEdgeHighlight(seatRimGeo, 0.08), matWood));
    seatRim.position.set(0, L.seatH - L.seatRimH, 0);
    animGroup.add(seatRim);

    const rCane = rSeat * 0.84;
    const caneGeo = makeLatheProfile([
        [0, 0],
        [rCane, 0],
        [rCane, 0.012 * S],
        [rCane * 0.88, 0.015 * S],
        [rCane * 0.45, 0.011 * S],
        [0, 0.010 * S]
    ], 20, [1, 1, seatZScale]);
    const seatCane = markNamedPart(makeMesh('chair_seat_cane_pan', caneGeo, matRattan));
    seatCane.position.set(0, L.seatH - 0.017 * S, 0);
    animGroup.add(seatCane);

    const apronPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        apronPts.push([Math.cos(a) * L.seatW * 0.39, L.apronY, Math.sin(a) * L.seatD * 0.39]);
    }
    const apronRing = markNamedPart(makeMesh('chair_seat_under_apron', makeTaperedTube(apronPts, 0.014 * S, 24, 8, { closed: true }), matWoodDark));
    animGroup.add(apronRing);

    // 2. Four Splayed Bentwood Legs, Turned Brass Ferrules, Foot Stretcher Ring & Knee Braces
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0145 * S, 0],
        [0.0165 * S, 0.010 * S],
        [0.0155 * S, 0.056 * S],
        [0, 0.056 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const topP = [sx * L.legTopX, L.legTopY, sz * L.legTopZ];
            const midP = [sx * L.legMidX, L.stretcherY, sz * L.legMidZ];
            const botP = [sx * L.legBotX, 0.004 * S, sz * L.legBotZ];
            const legGeo = makeTaperedTube([botP, midP, topP], [0.0125 * S, 0.0145 * S, L.rLeg], 12, 8);
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            animGroup.add(leg);

            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * L.legBotX, 0, sz * L.legBotZ);
            animGroup.add(fer);

            const clampBox = makeMesh(`chair_stretcher_bracket_${tag}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5), matBrass);
            clampBox.position.set(sx * L.legMidX, L.stretcherY, sz * L.legMidZ);
            animGroup.add(clampBox);
        }

        const bracePts = [
            [sx * L.legMidX, L.stretcherY + 0.14 * S, L.legMidZ * 0.94],
            [sx * L.legTopX * 0.96, L.apronY - 0.045 * S, L.legTopZ * 0.62],
            [sx * L.legTopX * 0.95, L.apronY + 0.006 * S, 0.02 * S]
        ];
        const underBrace = makeMesh(`chair_under_brace_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(bracePts, 0.010 * S, 10, 7), matWoodDark);
        animGroup.add(underBrace);
    }
    ferruleGeo.dispose();

    const stretcherPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        stretcherPts.push([Math.cos(a) * L.legMidX * 1.18, L.stretcherY, Math.sin(a) * L.legMidZ * 1.18]);
    }
    const stretcherRing = markNamedPart(makeMesh('chair_stretcher_ring', makeTaperedTube(stretcherPts, L.rStretcher, 24, 8, { closed: true }), matWoodDark));
    animGroup.add(stretcherRing);

    // 3. Iconic Parisian Bentwood Backrest (Outer Hoop + Inner U-Arch + Cross-Bar + Curved Lumbar Pad)
    const outerArchPts = [];
    const outerSteps = 18;
    for (let i = 0; i <= outerSteps; i++) {
        const u = i / outerSteps;
        const ang = u * Math.PI;
        const x = Math.cos(ang) * L.backBaseX;
        const y = (L.seatH - L.seatRimH * 0.45) + Math.pow(Math.sin(ang), 0.72) * (L.backH - (L.seatH - L.seatRimH * 0.45));
        const z = evalBackZ(y);
        outerArchPts.push([x, y, z]);
    }
    const outerArch = markNamedPart(makeMesh('chair_back_outer_arch', makeTaperedTube(outerArchPts, L.rArch, 26, 9), matWood));
    animGroup.add(outerArch);

    const innerArchPts = [];
    const innerSteps = 16;
    const innerSpanX = L.backBaseX - 0.056 * S;
    const innerPeakY = L.backH - 0.068 * S;
    for (let i = 0; i <= innerSteps; i++) {
        const u = i / innerSteps;
        const ang = u * Math.PI;
        const x = Math.cos(ang) * innerSpanX;
        const y = (L.seatH - L.seatRimH * 0.45) + Math.pow(Math.sin(ang), 0.76) * (innerPeakY - (L.seatH - L.seatRimH * 0.45));
        const z = evalBackZ(y) + 0.008 * S;
        innerArchPts.push([x, y, z]);
    }
    const innerArch = markNamedPart(makeMesh('chair_back_inner_arch', makeTaperedTube(innerArchPts, L.rInnerArch, 22, 8), matWoodDark));
    animGroup.add(innerArch);

    const crossY = L.seatH + (L.backH - L.seatH) * 0.30;
    const crossZ = evalBackZ(crossY);
    const crossPts = [
        [-L.backBaseX * 0.96, crossY, crossZ + 0.012 * S],
        [0, crossY + 0.012 * S, crossZ - 0.012 * S],
        [L.backBaseX * 0.96, crossY, crossZ + 0.012 * S]
    ];
    const backCross = makeMesh('chair_back_cross_bar', makeTaperedTube(crossPts, 0.0105 * S, 12, 7), matWoodDark);
    animGroup.add(backCross);

    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0.006 * S, 0.011 * S], [0, 0.012 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const collar = makeMesh(`chair_back_collar_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.007 * S, 1, 2.5), matBrass);
        collar.position.set(sgn * L.backBaseX, L.seatH - L.seatRimH * 0.45, -L.backBaseZ);
        animGroup.add(collar);

        const bolt = makeMesh(`chair_back_bolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(sgn * L.backBaseX, L.seatH - L.seatRimH * 0.45, -L.backBaseZ - 0.020 * S);
        bolt.rotation.x = -Math.PI * 0.5;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 4. Curved Lumbar Splat Pad, Rear Brass Bistro Plaque + Decal & Crest Accent
    const lumbarGroup = makeGroup('chair_lumbar_assembly');
    lumbarGroup.position.set(0, L.padY, L.padZ);
    lumbarGroup.rotation.x = -L.backTiltRad;
    animGroup.add(lumbarGroup);

    const padGeo = makeCurvedPatch(L.padW, L.padH, L.padThick, 0.022 * S, 0.006 * S, { segX: 10, segY: 6, oval: 0.45 });
    const lumbarPad = markNamedPart(makeMesh('chair_back_splat_pad', bakeConvexEdgeHighlight(padGeo, 0.08), matWood));
    lumbarGroup.add(lumbarPad);

    const plaqueW = 0.092 * S;
    const plaqueH = 0.068 * S;
    const plaqueFrame = markNamedPart(makeMesh('chair_rear_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.005 * S, 2, 2.5)), matBrass));
    plaqueFrame.position.set(0, 0, -L.padThick * 0.5 - 0.008 * S);
    lumbarGroup.add(plaqueFrame);

    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.82], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lumbarGroup
    });

    const crestY = (L.backH + innerPeakY) * 0.5;
    const crestGeo = makeLatheProfile([[0, -0.016 * S], [0.014 * S, -0.010 * S], [0.018 * S, 0], [0.014 * S, 0.010 * S], [0, 0.016 * S]], 12);
    const crestFinial = markNamedPart(makeMesh('chair_crest_medallion', crestGeo, matGlow, false));
    crestFinial.position.set(0, crestY, evalBackZ(crestY));
    animGroup.add(crestFinial);

    // 5. Conditional Structure Knob: Plump Tufted Bistro Seat Cushion + Piping + Rear Ties
    if (hasCushion) {
        const rCush = rSeat * 0.88;
        const cushGeo = makeLatheProfile([
            [0, 0],
            [rCush * 0.94, 0],
            [rCush, L.cushionH * 0.34],
            [rCush * 0.96, L.cushionH * 0.78],
            [rCush * 0.78, L.cushionH],
            [rCush * 0.24, L.cushionH * 0.96],
            [0, L.cushionH * 0.80]
        ], 22, [1, 1, seatZScale]);
        const cushion = markNamedPart(makeMesh('chair_seat_cushion', cushGeo, matCushion));
        cushion.position.set(0, L.seatH - 0.006 * S, 0);
        animGroup.add(cushion);

        const pipingPts = [];
        for (let i = 0; i < 22; i++) {
            const a = (i / 22) * Math.PI * 2;
            pipingPts.push([Math.cos(a) * rCush * 0.97, L.seatH + L.cushionH * 0.44, Math.sin(a) * rCush * 0.97 * seatZScale]);
        }
        const piping = makeMesh('chair_cushion_piping', makeTaperedTube(pipingPts, 0.0055 * S, 24, 6, { closed: true }), matPiping);
        animGroup.add(piping);

        const btnGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.015 * S, 0.006 * S], [0.008 * S, 0.011 * S], [0, 0.012 * S]], 10);
        const btn = makeMesh('chair_cushion_button', btnGeo, matPiping);
        btn.position.set(0, L.seatH + L.cushionH * 0.74, 0);
        animGroup.add(btn);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tiePts = [
                [sgn * rCush * 0.68, L.seatH + L.cushionH * 0.38, -L.seatD * 0.32],
                [sgn * L.backBaseX * 0.98, L.seatH + 0.025 * S, -L.backBaseZ - 0.014 * S],
                [sgn * L.backBaseX * 1.05, L.seatH - 0.005 * S, -L.backBaseZ - 0.022 * S]
            ];
            const tie = makeMesh(`chair_cushion_tie_${tag}`, makeTaperedTube(tiePts, 0.006 * S, 10, 6, { profile: 'strap', aspect: 0.45 }), matPiping);
            animGroup.add(tie);
        }
    }

    // 6. Conditional Structure Knob: Sculpted Bentwood Scroll Armrests + Brass Sleeves
    if (hasArmrests) {
        const armBackY = L.seatH + 0.215 * S;
        const armBackZ = evalBackZ(armBackY);
        const armBackX = L.backBaseX * 0.95;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armPts = [
                [sgn * armBackX, armBackY, armBackZ],
                [sgn * (L.seatW * 0.51), armBackY + 0.008 * S, -L.seatD * 0.08],
                [sgn * (L.seatW * 0.52), armBackY - 0.012 * S, L.seatD * 0.24],
                [sgn * (L.seatW * 0.49), L.seatH + 0.095 * S, L.seatD * 0.32],
                [sgn * (L.seatW * 0.42), L.seatH - L.seatRimH * 0.45, L.seatD * 0.22]
            ];
            const arm = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeTaperedTube(armPts, L.rArm, 20, 8), matWood));
            animGroup.add(arm);

            const sleeve = makeMesh(`chair_arm_bracket_${tag}`, makeRoundedBox(0.032 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.5), matBrass);
            sleeve.position.set(sgn * armBackX, armBackY, armBackZ);
            animGroup.add(sleeve);
        }
    }

    addSocket('seat_point', animGroup, [0, L.seatPointY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('back_hang', animGroup, [0, L.backH - 0.05 * S, -L.backTopZ - 0.025 * S], [0, Math.PI, 0], { accepts: ['backpack', 'cape_gear', 'prop_small'] });

    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, 0],
        halfExtents: [L.seatW * 0.52, L.seatH * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_back', type: 'box', parentNode: animGroup,
        center: [0, (L.seatH + L.backH) * 0.5, -(L.backBaseZ + L.backTopZ) * 0.5],
        halfExtents: [L.seatW * 0.46, (L.backH - L.seatH) * 0.5, 0.055 * S],
        rot: [-L.backTiltRad, 0, 0],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}