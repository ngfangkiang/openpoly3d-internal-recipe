// Asset: bentwood_bistro_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Viennese Thonet-style steam-bent bistro chair with woven cane deck, brass hardware, optional armrests & tufted cushion.

export const meta = {
    id: 'bentwood_bistro_chair',
    name: 'Bentwood Bistro Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'cafe_furniture', 'dining_chair'],
    sceneTags: ['chair', 'bistro', 'bentwood', 'cafe', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_cane', options: ['walnut_cane', 'ebony_velvet', 'cherry_brass', 'cream_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 0.88, min: 0.80, max: 0.96, step: 0.04 },
        hasArmrests: { type: 'boolean', group: 'structure', default: false },
        hasSeatCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Classic Parisian Walnut',
            values: { colorway: 'walnut_cane', accentColor: '', backHeight: 0.88, hasArmrests: false, hasSeatCushion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Cream Cane',
            values: { colorway: 'cream_bistro', accentColor: '', backHeight: 0.80, hasArmrests: false, hasSeatCushion: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Cherry Armchair',
            values: { colorway: 'cherry_brass', accentColor: '', backHeight: 0.96, hasArmrests: true, hasSeatCushion: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Evening Ebony Salon',
            values: { colorway: 'ebony_velvet', accentColor: '#FF9E2C', backHeight: 0.92, hasArmrests: true, hasSeatCushion: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Cane Café Armchair',
            values: { colorway: 'walnut_cane', accentColor: '#D4A24C', backHeight: 0.88, hasArmrests: true, hasSeatCushion: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['marble_bistro_table', 'espresso_bar_counter', 'vintage_cafe_menu_board', 'rattan_bar_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_cane', 'ebony_velvet', 'cherry_brass', 'cream_bistro'], 'walnut_cane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 0.80, 0.96, 0.88);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : false;
    const hasSeatCushion = options.hasSeatCushion !== undefined ? Boolean(options.hasSeatCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasArmrests, hasSeatCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_cane: { wood: '#6E4526', cane: '#D6B884', cushion: '#8C353C', piping: '#E6D5B8', brass: '#D4A24C', rubber: '#2B2E34', glow: '#FF9E2C' },
        ebony_velvet: { wood: '#2B2624', cane: '#C6A672', cushion: '#2B5B4E', piping: '#D4A24C', brass: '#DEC074', rubber: '#1D1F24', glow: '#FF9E2C' },
        cherry_brass: { wood: '#7D3224', cane: '#DFC38F', cushion: '#364E6B', piping: '#F0E2C8', brass: '#D8A852', rubber: '#282B30', glow: '#FFB347' },
        cream_bistro: { wood: '#E7DCC8', cane: '#CEAE78', cushion: '#4A6E82', piping: '#8C6239', brass: '#C99B48', rubber: '#3A3E46', glow: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_cane;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legAng = 42 * (Math.PI / 180);
    const sinLeg = Math.sin(legAng);
    const cosLeg = Math.cos(legAng);
    const seatH = 0.45 * S;
    const seatThick = 0.036 * S;
    const rSeat = 0.215 * S;
    const rLegTop = rSeat * 0.80;
    const rLegBot = rSeat * 1.04;
    const seatUnderY = seatH - seatThick * 0.72;
    const stretcherY = 0.165 * S;
    const tStretcher = stretcherY / seatUnderY;
    const rStretcher = rLegBot + (rLegTop - rLegBot) * tStretcher;
    const cushionH = 0.044 * S;

    const L = strictLayout({
        S,
        seatH,
        seatThick,
        seatUnderY,
        totalH: backHeight * S,
        rSeat,
        rSeatInner: rSeat * 0.82,
        rLegTop,
        rLegBot,
        sinLeg,
        cosLeg,
        stretcherY,
        rStretcher,
        rTubeMain: 0.0155 * S,
        rTubeInner: 0.0115 * S,
        rTubeStretcher: 0.011 * S,
        rTubeArm: 0.013 * S,
        rFerruleTop: 0.0145 * S,
        rFerruleBot: 0.013 * S,
        ferruleH: 0.038 * S,
        glideH: 0.010 * S,
        rBolt: 0.0085 * S,
        cushionH,
        rCushion: rSeat * 0.87,
        seatPointY: seatH + (hasSeatCushion ? cushionH * 0.78 : 0.004 * S),
        hasArmrests,
        hasSeatCushion
    });

    const matWood = makeMat('mat_bentwood', 'wood_natural', {
        color: pal.wood, roughness: Math.min(0.68, roleProfile.roughnessLadder.fabricOrWood || 0.64),
        metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matCane = makeMat('mat_cane_weave', 'secondary_trim', {
        color: pal.cane, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
    });
    const matCushion = makeMat('mat_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_piping', 'cloth_accent', {
        color: pal.piping, roughness: 0.76, metalness: 0.03, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_medallion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCaneDecal = makeCanvasDecal('mat_cane_pattern_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D8BA84';
        ctx.fillRect(0, 0, w, h);
        const step = w / 12;
        ctx.strokeStyle = '#9C7846';
        ctx.lineWidth = step * 0.20;
        for (let i = -12; i <= 24; i++) {
            ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(w, i * step); ctx.stroke();
        }
        ctx.strokeStyle = '#B8925A';
        ctx.lineWidth = step * 0.14;
        for (let i = -12; i <= 24; i++) {
            ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo((i + 12) * step, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(i * step, h); ctx.lineTo((i + 12) * step, 0); ctx.stroke();
        }
        ctx.strokeStyle = '#6E4C24';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2); ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.02 });

    const matMedallionDecal = makeCanvasDecal('mat_bistro_medallion_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E4BA66';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = w * 0.02;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#F6DF9E';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.17)}px Georgia, serif`;
        ctx.fillText('BISTRO', w * 0.5, h * 0.38, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.22)}px Georgia, serif`;
        ctx.fillText('No.14', w * 0.5, h * 0.64, w * 0.66);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_cane;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bentwood) matByName.mat_bentwood.color.set(p.wood);
        if (matByName.mat_cane_weave) matByName.mat_cane_weave.color.set(p.cane);
        if (matByName.mat_cushion) matByName.mat_cushion.color.set(p.cushion);
        if (matByName.mat_piping) matByName.mat_piping.color.set(p.piping);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_rubber) matByName.mat_rubber.color.set(p.rubber);
        if (matByName.mat_medallion_glow) {
            matByName.mat_medallion_glow.color.set(g);
            setDayEmissive(matByName.mat_medallion_glow, g, 0.18);
            setNightEmissive(matByName.mat_medallion_glow, g, 1.45);
        }
    });

    // 1. Primary Seat Assembly: Molded Bentwood Rim + Recessed Cane Deck + Under-Seat Apron Ring
    const rimGeo = makeLatheProfile([
        [L.rSeatInner, 0],
        [L.rSeat - 0.008 * S, 0],
        [L.rSeat, 0.008 * S],
        [L.rSeat, L.seatThick - 0.008 * S],
        [L.rSeat - 0.008 * S, L.seatThick],
        [L.rSeatInner + 0.006 * S, L.seatThick],
        [L.rSeatInner, L.seatThick - 0.007 * S],
        [L.rSeatInner, 0]
    ], 24);
    const seatRim = markNamedPart(makeMesh('chair_seat_rim', bakeConvexEdgeHighlight(rimGeo), matWood));
    seatRim.position.set(0, L.seatH - L.seatThick, 0);
    animGroup.add(seatRim);

    const caneGeo = makeLatheProfile([
        [0, 0],
        [L.rSeatInner + 0.006 * S, 0],
        [L.rSeatInner + 0.006 * S, L.seatThick * 0.72],
        [L.rSeatInner * 0.70, L.seatThick * 0.68],
        [0, L.seatThick * 0.66]
    ], 20);
    const seatCane = markNamedPart(makeMesh('chair_seat_cane_deck', caneGeo, matCane));
    seatCane.position.set(0, L.seatH - L.seatThick + 0.006 * S, 0);
    animGroup.add(seatCane);

    mountSurfaceDecal('chair_cane_decal', seatCane, matCaneDecal, [L.rSeatInner * 1.82, L.rSeatInner * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.002 * S, conformToSurface: false
    });

    const apronPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        apronPts.push([Math.sin(a) * L.rLegTop, L.seatUnderY - 0.012 * S, Math.cos(a) * L.rLegTop]);
    }
    const underApron = markNamedPart(makeMesh('chair_under_apron', makeTaperedTube(apronPts, 0.013 * S, 24, 8, { closed: true }), matWood));
    animGroup.add(underApron);

    const braceX = makeMesh('chair_under_brace_x', makeRoundedBox(L.rLegTop * 1.86, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4), matWood);
    braceX.position.set(0, L.seatUnderY - 0.010 * S, 0);
    const braceZ = makeMesh('chair_under_brace_z', makeRoundedBox(0.026 * S, 0.018 * S, L.rLegTop * 1.86, 0.005 * S, 1, 2.4), matWood);
    braceZ.position.set(0, L.seatUnderY - 0.016 * S, 0);
    animGroup.add(braceX, braceZ);

    // 2. Continuous Steam-Bent Outer Backrest Arch & Rear Legs
    const archSpanH = L.totalH - L.seatH;
    const archPts = [
        [-L.sinLeg * L.rLegBot, L.glideH + 0.005 * S, -L.cosLeg * L.rLegBot],
        [-L.sinLeg * (L.rLegBot * 0.65 + L.rLegTop * 0.35), L.seatUnderY * 0.35, -L.cosLeg * (L.rLegBot * 0.65 + L.rLegTop * 0.35)],
        [-L.sinLeg * L.rLegTop, L.seatUnderY, -L.cosLeg * L.rLegTop],
        [-L.rSeat * 0.72, L.seatH + archSpanH * 0.24, -L.rSeat * 0.76],
        [-L.rSeat * 0.79, L.seatH + archSpanH * 0.56, -L.rSeat * 0.90],
        [-L.rSeat * 0.64, L.seatH + archSpanH * 0.84, -L.rSeat * 1.00],
        [-L.rSeat * 0.32, L.totalH - 0.016 * S, -L.rSeat * 1.05],
        [0, L.totalH, -L.rSeat * 1.07],
        [L.rSeat * 0.32, L.totalH - 0.016 * S, -L.rSeat * 1.05],
        [L.rSeat * 0.64, L.seatH + archSpanH * 0.84, -L.rSeat * 1.00],
        [L.rSeat * 0.79, L.seatH + archSpanH * 0.56, -L.rSeat * 0.90],
        [L.rSeat * 0.72, L.seatH + archSpanH * 0.24, -L.rSeat * 0.76],
        [L.sinLeg * L.rLegTop, L.seatUnderY, -L.cosLeg * L.rLegTop],
        [L.sinLeg * (L.rLegBot * 0.65 + L.rLegTop * 0.35), L.seatUnderY * 0.35, -L.cosLeg * (L.rLegBot * 0.65 + L.rLegTop * 0.35)],
        [L.sinLeg * L.rLegBot, L.glideH + 0.005 * S, -L.cosLeg * L.rLegBot]
    ];
    const outerArch = markNamedPart(makeMesh('chair_back_outer_arch', makeTaperedTube(archPts, L.rTubeMain, 44, 10), matWood));
    animGroup.add(outerArch);

    // 3. Inner Steam-Bent Hairpin Backrest Loop + Lumbar Tie Rail + Brass Spacer Pins
    const innerTopY = L.totalH - 0.062 * S;
    const innerPts = [
        [-L.rSeat * 0.42, L.seatH - 0.014 * S, -L.rSeat * 0.84],
        [-L.rSeat * 0.50, L.seatH + archSpanH * 0.26, -L.rSeat * 0.82],
        [-L.rSeat * 0.54, L.seatH + archSpanH * 0.55, -L.rSeat * 0.92],
        [-L.rSeat * 0.40, innerTopY - 0.042 * S, -L.rSeat * 1.00],
        [-L.rSeat * 0.18, innerTopY - 0.008 * S, -L.rSeat * 1.04],
        [0, innerTopY, -L.rSeat * 1.055],
        [L.rSeat * 0.18, innerTopY - 0.008 * S, -L.rSeat * 1.04],
        [L.rSeat * 0.40, innerTopY - 0.042 * S, -L.rSeat * 1.00],
        [L.rSeat * 0.54, L.seatH + archSpanH * 0.55, -L.rSeat * 0.92],
        [L.rSeat * 0.50, L.seatH + archSpanH * 0.26, -L.rSeat * 0.82],
        [L.rSeat * 0.42, L.seatH - 0.014 * S, -L.rSeat * 0.84]
    ];
    const innerLoop = markNamedPart(makeMesh('chair_back_inner_loop', makeTaperedTube(innerPts, L.rTubeInner, 34, 8), matWood));
    animGroup.add(innerLoop);

    const lumbarY = L.seatH + archSpanH * 0.38;
    const lumbarPts = [
        [-L.rSeat * 0.77, lumbarY, -L.rSeat * 0.84],
        [-L.rSeat * 0.40, lumbarY + 0.018 * S, -L.rSeat * 0.90],
        [0, lumbarY + 0.024 * S, -L.rSeat * 0.92],
        [L.rSeat * 0.40, lumbarY + 0.018 * S, -L.rSeat * 0.90],
        [L.rSeat * 0.77, lumbarY, -L.rSeat * 0.84]
    ];
    const lumbarRail = markNamedPart(makeMesh('chair_back_lumbar_rail', makeTaperedTube(lumbarPts, 0.0105 * S, 18, 8), matWood));
    animGroup.add(lumbarRail);

    const spacerGeo = makeLatheProfile([[0, -0.024 * S], [0.009 * S, -0.024 * S], [0.007 * S, 0], [0.009 * S, 0.024 * S], [0, 0.024 * S]], 8);
    const spacerTop = makeMesh('chair_arch_spacer_top', spacerGeo, matBrass);
    spacerTop.position.set(0, L.totalH - 0.032 * S, -L.rSeat * 1.062);
    animGroup.add(spacerTop);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sp = makeMesh(`chair_arch_spacer_${tag}`, spacerGeo, matBrass);
        sp.position.set(sgn * L.rSeat * 0.66, L.seatH + archSpanH * 0.56, -L.rSeat * 0.91);
        sp.rotation.z = sgn * Math.PI * 0.5;
        animGroup.add(sp);
    }
    spacerGeo.dispose();

    // 4. Rear Backrest Brass Bistro Medallion + Night Accent Jewel (Rich Back-3/4 Focal Point)
    const medGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.005 * S], [0.038 * S, 0.012 * S], [0.033 * S, 0.015 * S], [0, 0.015 * S]
    ], 16);
    const med = markNamedPart(makeMesh('chair_back_medallion', medGeo, matBrass));
    med.rotation.x = -Math.PI * 0.5;
    med.position.set(0, lumbarY + 0.024 * S, -L.rSeat * 0.92 - 0.006 * S);
    animGroup.add(med);

    mountSurfaceDecal('chair_back_medallion_decal', med, matMedallionDecal, [0.062 * S, 0.062 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.003 * S, conformToSurface: false
    });

    const gemGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.012 * S, 0.006 * S], [0.008 * S, 0.012 * S], [0, 0.014 * S]
    ], 10);
    const accentGem = markNamedPart(makeMesh('chair_back_accent_gem', gemGeo, matGlow, false));
    accentGem.rotation.x = -Math.PI * 0.5;
    accentGem.position.set(0, L.totalH - 0.032 * S, -L.rSeat * 1.062 - 0.006 * S);
    animGroup.add(accentGem);
    medGeo.dispose();
    gemGeo.dispose();

    // 5. Front Splayed Steam-Bent Legs + Curved Knee Gussets
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const legPts = [
            [sgn * L.sinLeg * L.rLegBot, L.glideH + 0.005 * S, L.cosLeg * L.rLegBot],
            [sgn * L.sinLeg * (L.rLegBot * 0.65 + L.rLegTop * 0.35), L.seatUnderY * 0.35, L.cosLeg * (L.rLegBot * 0.65 + L.rLegTop * 0.35)],
            [sgn * L.sinLeg * L.rLegTop, L.seatUnderY, L.cosLeg * L.rLegTop],
            [sgn * L.sinLeg * (L.rLegTop * 0.96), L.seatH - L.seatThick * 0.35, L.cosLeg * (L.rLegTop * 0.96)]
        ];
        const fLeg = markNamedPart(makeMesh(`chair_leg_f${tag}`, makeTaperedTube(legPts, [L.rTubeMain * 0.90, L.rTubeMain, L.rTubeMain * 1.05, L.rTubeMain], 18, 10), matWood));
        animGroup.add(fLeg);

        const gussetPts = [
            [sgn * L.sinLeg * (L.rLegTop * 1.03), L.seatUnderY - 0.085 * S, L.cosLeg * (L.rLegTop * 1.03)],
            [sgn * L.sinLeg * (L.rLegTop * 0.88), L.seatUnderY - 0.042 * S, L.cosLeg * (L.rLegTop * 0.88)],
            [sgn * L.sinLeg * (L.rLegTop * 0.64), L.seatUnderY - 0.012 * S, L.cosLeg * (L.rLegTop * 0.64)]
        ];
        const gusset = makeMesh(`chair_gusset_f${tag}`, makeTaperedTube(gussetPts, 0.0085 * S, 10, 6), matWood);
        animGroup.add(gusset);
    }

    // 6. Circular Bentwood Leg Stretcher Ring + 4 Brass Clamp Collars + Ferrules + Rubber Glides + Seat Bolts
    const stretcherPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        stretcherPts.push([Math.sin(a) * L.rStretcher, L.stretcherY, Math.cos(a) * L.rStretcher]);
    }
    const stretcherRing = markNamedPart(makeMesh('chair_leg_stretcher_ring', makeTaperedTube(stretcherPts, L.rTubeStretcher, 28, 8, { closed: true }), matWood));
    animGroup.add(stretcherRing);

    const ferruleGeo = makeLatheProfile([
        [0, L.glideH], [L.rFerruleBot, L.glideH], [L.rFerruleTop, L.glideH + L.ferruleH], [0, L.glideH + L.ferruleH]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rFerruleBot * 1.04, 0], [L.rFerruleBot * 1.04, L.glideH + 0.002 * S], [0, L.glideH + 0.002 * S]
    ], 12);
    const clampGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rTubeMain * 1.24, -0.015 * S], [L.rTubeMain * 1.28, 0], [L.rTubeMain * 1.24, 0.015 * S], [0, 0.015 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.005 * S], [L.rBolt * 0.55, 0.009 * S], [0, 0.010 * S]
    ], 8);

    const legConfigs = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];
    for (const cfg of legConfigs) {
        const bx = cfg.sx * L.sinLeg * L.rLegBot;
        const bz = cfg.sz * L.cosLeg * L.rLegBot;
        const fer = makeMesh(`chair_ferrule_${cfg.tag}`, ferruleGeo, matBrass);
        fer.position.set(bx, 0, bz);
        const glide = makeMesh(`chair_glide_${cfg.tag}`, glideGeo, matRubber);
        glide.position.set(bx, 0, bz);
        animGroup.add(fer, glide);

        const cx = cfg.sx * L.sinLeg * L.rStretcher;
        const cz = cfg.sz * L.cosLeg * L.rStretcher;
        const clampMesh = makeMesh(`chair_stretcher_clamp_${cfg.tag}`, clampGeo, matBrass);
        clampMesh.position.set(cx, L.stretcherY, cz);
        animGroup.add(clampMesh);

        const tx = cfg.sx * L.sinLeg * (L.rLegTop + 0.012 * S);
        const tz = cfg.sz * L.cosLeg * (L.rLegTop + 0.012 * S);
        const bolt = makeMesh(`chair_seat_bolt_${cfg.tag}`, boltGeo, matBrass);
        bolt.position.set(tx, L.seatUnderY - 0.006 * S, tz);
        bolt.lookAt(tx * 2, L.seatUnderY - 0.006 * S, tz * 2);
        bolt.rotateX(Math.PI * 0.5);
        animGroup.add(bolt);
    }
    ferruleGeo.dispose();
    glideGeo.dispose();
    clampGeo.dispose();
    boltGeo.dispose();

    // 7. Optional Structure 1: Steam-Bent Scroll Armrests
    if (hasArmrests) {
        const armY = L.seatH + 0.21 * S;
        const armCollarGeo = makeLatheProfile([
            [0, -0.011 * S], [L.rTubeArm * 1.32, -0.011 * S], [L.rTubeArm * 1.32, 0.011 * S], [0, 0.011 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armPts = [
                [sgn * L.rSeat * 0.78, armY + 0.018 * S, -L.rSeat * 0.88],
                [sgn * (L.rSeat + 0.055 * S), armY + 0.012 * S, -L.rSeat * 0.44],
                [sgn * (L.rSeat + 0.068 * S), armY, 0.01 * S],
                [sgn * (L.rSeat + 0.056 * S), armY - 0.014 * S, L.rSeat * 0.52],
                [sgn * (L.rSeat + 0.030 * S), armY - 0.095 * S, L.rSeat * 0.62],
                [sgn * (L.rSeat + 0.008 * S), L.seatH + 0.025 * S, L.rSeat * 0.34],
                [sgn * (L.rSeat - 0.012 * S), L.seatH - 0.015 * S, L.rSeat * 0.22]
            ];
            const armMesh = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeTaperedTube(armPts, L.rTubeArm, 26, 8), matWood));
            animGroup.add(armMesh);

            const backCollar = makeMesh(`chair_arm_collar_back_${tag}`, armCollarGeo, matBrass);
            backCollar.position.set(sgn * L.rSeat * 0.78, armY + 0.018 * S, -L.rSeat * 0.88);
            backCollar.rotation.z = sgn * Math.PI * 0.5;
            const seatCollar = makeMesh(`chair_arm_collar_seat_${tag}`, armCollarGeo, matBrass);
            seatCollar.position.set(sgn * (L.rSeat - 0.004 * S), L.seatH - 0.012 * S, L.rSeat * 0.24);
            animGroup.add(backCollar, seatCollar);
        }
        armCollarGeo.dispose();
    }

    // 8. Optional Structure 2: Plump Button-Tufted Bistro Seat Cushion + Piping + Rear Ties
    if (hasSeatCushion) {
        const cushGeo = makeLatheProfile([
            [0, 0],
            [L.rCushion * 0.94, 0],
            [L.rCushion, L.cushionH * 0.34],
            [L.rCushion * 0.98, L.cushionH * 0.74],
            [L.rCushion * 0.80, L.cushionH * 0.98],
            [L.rCushion * 0.35, L.cushionH],
            [0.024 * S, L.cushionH * 0.78],
            [0, L.cushionH * 0.74]
        ], 24);
        const cushion = markNamedPart(makeMesh('chair_seat_cushion', cushGeo, matCushion));
        cushion.position.set(0, L.seatH - 0.004 * S, 0);
        animGroup.add(cushion);

        const pipingPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            pipingPts.push([Math.sin(a) * L.rCushion, L.seatH + L.cushionH * 0.42, Math.cos(a) * L.rCushion]);
        }
        const piping = makeMesh('chair_cushion_piping', makeTaperedTube(pipingPts, 0.0055 * S, 24, 6, { closed: true }), matPiping);
        animGroup.add(piping);

        const btnGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.017 * S, 0.006 * S], [0.011 * S, 0.011 * S], [0, 0.012 * S]
        ], 12);
        const btn = makeMesh('chair_cushion_button', btnGeo, matPiping);
        btn.position.set(0, L.seatH + L.cushionH * 0.68, 0);
        animGroup.add(btn);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tiePts = [
                [sgn * L.rCushion * 0.54, L.seatH + L.cushionH * 0.36, -L.rCushion * 0.74],
                [sgn * L.rSeat * 0.68, L.seatH + L.cushionH * 0.32, -L.rSeat * 0.84],
                [sgn * L.rSeat * 0.76, L.seatH + L.cushionH * 0.24, -L.rSeat * 0.78],
                [sgn * L.rSeat * 0.68, L.seatH + 0.002 * S, -L.rSeat * 0.88]
            ];
            const tie = makeMesh(`chair_cushion_tie_${tag}`, makeTaperedTube(tiePts, 0.005 * S, 12, 6, { profile: 'strap', aspect: 1.8 }), matPiping);
            animGroup.add(tie);
        }
        cushGeo.dispose();
        btnGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatPointY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addAutoCollider([seatRim, underApron, stretcherRing], {
        name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([outerArch, innerLoop], {
        name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop'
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