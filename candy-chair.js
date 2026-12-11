// Asset: candy_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Style: vinyl_chibi
// Primary: Macaron cushion + wafer apron + lollipop/heart backrest | Secondary: Candy-cane armrests + H-stretcher | Tertiary: Swirl piping, sprinkles, rear bakery seal

export const meta = {
    id: 'candy_chair',
    name: 'Candy Swirl Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'surface_placement'],
    sceneTags: ['chair', 'seating', 'candy', 'furniture', 'interior', 'fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_choco', 'lemon_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.48, max: 0.64, step: 0.04 },
        backrestStyle: { type: 'select', group: 'structure', default: 'lollipop_swirl', options: ['lollipop_swirl', 'wafer_heart'] },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Strawberry Lollipop Chair', values: { colorway: 'strawberry_cream', accentColor: '', widthSpan: 0.54, backrestStyle: 'lollipop_swirl', hasArmrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Wafer Chair', values: { colorway: 'mint_choco', accentColor: '', widthSpan: 0.48, backrestStyle: 'wafer_heart', hasArmrests: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Lemon Swirl Lounge', values: { colorway: 'lemon_berry', accentColor: '', widthSpan: 0.64, backrestStyle: 'lollipop_swirl', hasArmrests: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Sugar Glow Night Chair', values: { colorway: 'strawberry_cream', accentColor: '#FF3B6B', widthSpan: 0.56, backrestStyle: 'lollipop_swirl', hasArmrests: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Heart Armchair', values: { colorway: 'mint_choco', accentColor: '#00E5FF', widthSpan: 0.52, backrestStyle: 'wafer_heart', hasArmrests: true, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['candy_bistro_table', 'macaron_ottoman_stool', 'gingerbread_display_cabinet', 'lollipop_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'lemon_berry'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.48, 0.64, 0.54);
    const backrestStyle = pick(options.backrestStyle, ['lollipop_swirl', 'wafer_heart'], 'lollipop_swirl');
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, backrestStyle, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            glaze: '#F27999', cushion: '#FFE0EA', wafer: '#D9A066',
            cream: '#FFF6E8', brass: '#D8A84E', sprinkle: '#FF5C8A', glow: '#FF85B3'
        },
        mint_choco: {
            glaze: '#5CC9A7', cushion: '#D8F6EC', wafer: '#7D4E32',
            cream: '#FFF7EC', brass: '#D4A24C', sprinkle: '#FF8A80', glow: '#4EF2C8'
        },
        lemon_berry: {
            glaze: '#F7C948', cushion: '#FFF3C4', wafer: '#C98A4B',
            cream: '#FFF8EE', brass: '#D8A24A', sprinkle: '#9B5DE5', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = widthSpan * S;
    const seatD = 0.50 * S;
    const seatH = 0.45 * S;
    const cushionH = 0.105 * S;
    const apronH = 0.072 * S;
    const apronY = seatH - cushionH - apronH * 0.5 + 0.014 * S;
    const legTopY = apronY + 0.010 * S;
    const backCenterY = seatH + 0.27 * S;
    const backZ = -seatD * 0.44;
    const rDisc = Math.min(seatW * 0.46, 0.26 * S);

    const L = strictLayout({
        S, seatW, seatD, seatH, cushionH, apronH, apronY, legTopY,
        backCenterY, backZ, rDisc,
        apronW: seatW * 0.88,
        apronD: seatD * 0.86,
        legTopX: seatW * 0.36,
        legTopZ: seatD * 0.35,
        legBotX: seatW * 0.42,
        legBotZ: seatD * 0.41,
        stretcherY: 0.135 * S,
        rLegBot: 0.019 * S,
        rLegTop: 0.030 * S,
        backThick: 0.068 * S,
        backTopY: backCenterY + rDisc,
        armY: seatH + 0.19 * S,
        rMedallion: 0.068 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matCushion = makeMat('mat_candy_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.72, metalness: 0.02, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_candy_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.24, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matCream = makeMat('mat_candy_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSprinkle = makeMat('mat_candy_sprinkle', 'organic_skin', {
        color: pal.sprinkle, roughness: 0.32, metalness: 0.04, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_candy_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = pal.cream;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.glaze;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.03, w * 0.02]);
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.sprinkle;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rPt = i % 2 === 0 ? rad * 0.30 : rad * 0.14;
            const px = cx + Math.cos(ang) * rPt;
            const py = cy - rad * 0.14 + Math.sin(ang) * rPt;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.wafer;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET CO.', cx, cy + rad * 0.36, w * 0.62);
    }, { size: 512, clipCircle: true, roughness: 0.38, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_cushion) matByName.mat_candy_cushion.color.set(p.cushion);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_glaze) matByName.mat_candy_glaze.color.set(p.glaze);
        if (matByName.mat_candy_cream) matByName.mat_candy_cream.color.set(p.cream);
        if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
        if (matByName.mat_candy_sprinkle) matByName.mat_candy_sprinkle.color.set(p.sprinkle);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.20);
            setNightEmissive(matByName.mat_candy_glow, g, 1.45);
        }
    });

    // 1. Seat Apron, Macaron Cushion & Icing Piping
    const seatApron = markNamedPart(makeMesh(
        'chair_seat_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.028 * S, 2, L.smooth)),
        matWafer
    ));
    seatApron.position.set(0, L.apronY, 0);
    animGroup.add(seatApron);

    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.seatW, L.cushionH, L.seatD, 0.046 * S, 3, 2.2),
        matCushion
    ));
    seatCushion.position.set(0, L.seatH - L.cushionH * 0.5, 0.01 * S);
    animGroup.add(seatCushion);

    const pipingPts = [];
    const pipeRx = L.seatW * 0.465;
    const pipeRz = L.seatD * 0.455;
    const pipeY = L.seatH - L.cushionH + 0.014 * S;
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const wave = Math.sin(i * 2 * Math.PI * 0.5) * 0.004 * S;
        pipingPts.push([Math.cos(a) * pipeRx, pipeY + wave, Math.sin(a) * pipeRz + 0.008 * S]);
    }
    const icingPiping = markNamedPart(makeMesh(
        'chair_icing_piping',
        makeTaperedTube(pipingPts, 0.017 * S, 28, 8, { closed: true }),
        matCream
    ));
    animGroup.add(icingPiping);

    const tuftGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.002 * S], [0.020 * S, 0.012 * S], [0.010 * S, 0.017 * S], [0, 0.018 * S]], 10);
    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const tuft = makeMesh(`chair_seat_tuft_${ix}_${iz}`, tuftGeo, matGlaze);
            tuft.position.set(sx * L.seatW * 0.22, L.seatH - 0.010 * S, sz * L.seatD * 0.18 + 0.01 * S);
            animGroup.add(tuft);
        }
    }
    tuftGeo.dispose();

    const sprinkleGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const u = (i / 5) * 2 - 1;
        const spr = makeMesh(`chair_seat_sprinkle_${i}`, sprinkleGeo, i % 2 === 0 ? matSprinkle : matGlaze);
        spr.position.set(u * L.seatW * 0.34, L.seatH - 0.005 * S, L.seatD * 0.36 + (rand() - 0.5) * 0.03 * S);
        spr.rotation.set(0.08 * (rand() - 0.5), (rand() - 0.5) * 1.4, 0.06 * (rand() - 0.5));
        animGroup.add(spr);
    }
    sprinkleGeo.dispose();

    // 2. Splayed Candy-Stick Legs, Brass Ferrules & Continuous H-Stretcher
    const legSpanX = L.legBotX - L.legTopX;
    const legSpanZ = L.legBotZ - L.legTopZ;
    const legLen = Math.hypot(legSpanX, L.legTopY, legSpanZ);
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.06, 0.05 * S],
        [L.rLegTop * 0.86, legLen * 0.52], [L.rLegTop, legLen - 0.02 * S], [0, legLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.10, 0], [L.rLegBot * 1.18, 0.058 * S], [L.rLegBot * 0.96, 0.064 * S], [0, 0.064 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLegTop * 1.38, 0.006 * S], [L.rLegTop * 1.42, 0.024 * S], [L.rLegTop * 1.24, 0.036 * S], [0, 0.038 * S]
    ], 12);

    const legBotPts = {};
    const legTopPts = {};
    const upVec = new THREE.Vector3(0, 1, 0);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pBot = new THREE.Vector3(sx * L.legBotX, 0, sz * L.legBotZ);
            const pTop = new THREE.Vector3(sx * L.legTopX, L.legTopY, sz * L.legTopZ);
            legBotPts[tag] = pBot;
            legTopPts[tag] = pTop;
            const dir = new THREE.Vector3().subVectors(pTop, pBot).normalize();
            const q = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matGlaze));
            leg.position.copy(pBot);
            leg.quaternion.copy(q);

            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.copy(pBot);
            fer.quaternion.copy(q);

            const col = makeMesh(`chair_leg_collar_${tag}`, collarGeo, matCream);
            col.position.copy(pBot).addScaledVector(dir, legLen - 0.058 * S);
            col.quaternion.copy(q);

            animGroup.add(leg, fer, col);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    const tStr = L.stretcherY / L.legTopY;
    const strPt = (tag) => [
        legBotPts[tag].x + (legTopPts[tag].x - legBotPts[tag].x) * tStr,
        L.stretcherY,
        legBotPts[tag].z + (legTopPts[tag].z - legBotPts[tag].z) * tStr
    ];
    const pLF = strPt('l_f'), pLB = strPt('l_b'), pRF = strPt('r_f'), pRB = strPt('r_b');
    makeStrutBetween('chair_stretcher_l', pLB, pLF, 0.015 * S, matWafer, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('chair_stretcher_r', pRB, pRF, 0.015 * S, matWafer, { parent: animGroup, embed: 0.018 * S });
    const midL = [(pLF[0] + pLB[0]) * 0.5, L.stretcherY, (pLF[2] + pLB[2]) * 0.5];
    const midR = [(pRF[0] + pRB[0]) * 0.5, L.stretcherY, (pRF[2] + pRB[2]) * 0.5];
    makeStrutBetween('chair_stretcher_cross', midR, midL, 0.016 * S, matCream, { parent: animGroup, embed: 0.018 * S });

    const hubDiscGeo = makeLatheProfile([[0, -0.014 * S], [0.044 * S, -0.012 * S], [0.048 * S, 0], [0.044 * S, 0.012 * S], [0, 0.014 * S]], 14);
    const hubDisc = makeMesh('chair_stretcher_mint_hub', hubDiscGeo, matGlaze);
    hubDisc.position.set(0, L.stretcherY, 0);
    animGroup.add(hubDisc);
    hubDiscGeo.dispose();

    // 3. Rear Spine Stiles & Sculpted Candy Backrest
    const stileOffsetX = L.seatW * 0.24;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * stileOffsetX;
        const stilePts = [
            [sx, L.apronY - 0.005 * S, -L.apronD * 0.42],
            [sx, L.seatH + 0.03 * S, L.backZ - 0.012 * S],
            [sx * 0.88, L.backCenterY - 0.06 * S, L.backZ - 0.036 * S],
            [sx * 0.72, L.backCenterY + 0.07 * S, L.backZ - 0.042 * S]
        ];
        const stile = markNamedPart(makeMesh(`chair_back_stile_${tag}`, makeTaperedTube(stilePts, [0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S], 16, 10), matWafer));
        const clasp = makeMesh(`chair_stile_clasp_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.044 * S, 0.008 * S, 2, 2.5)), matBrass);
        clasp.position.set(sx, L.seatH - 0.035 * S, L.backZ - 0.005 * S);
        animGroup.add(stile, clasp);
    }

    let backHostMesh = null;
    if (backrestStyle === 'lollipop_swirl') {
        const discGeo = makeLatheProfile([
            [0, -L.backThick * 0.5],
            [L.rDisc * 0.86, -L.backThick * 0.5],
            [L.rDisc, -L.backThick * 0.22],
            [L.rDisc, L.backThick * 0.22],
            [L.rDisc * 0.86, L.backThick * 0.5],
            [0, L.backThick * 0.5]
        ], 24);
        const backDisc = markNamedPart(makeMesh('chair_back_lollipop', discGeo, matGlaze));
        backDisc.rotation.x = Math.PI * 0.5;
        backDisc.position.set(0, L.backCenterY, L.backZ);
        animGroup.add(backDisc);
        discGeo.dispose();
        backHostMesh = backDisc;

        const swirlPts = [];
        for (let i = 0; i <= 34; i++) {
            const t = i / 34;
            const ang = t * Math.PI * 5.2;
            const rad = t * L.rDisc * 0.78;
            swirlPts.push([Math.cos(ang) * rad, L.backCenterY + Math.sin(ang) * rad, L.backZ + L.backThick * 0.5 + 0.006 * S]);
        }
        const swirlMesh = markNamedPart(makeMesh('chair_back_swirl', makeTaperedTube(swirlPts, [0.010 * S, 0.016 * S, 0.015 * S, 0.011 * S], 38, 8), matCream));
        animGroup.add(swirlMesh);

        const rimPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            rimPts.push([Math.cos(a) * (L.rDisc + 0.004 * S), L.backCenterY + Math.sin(a) * (L.rDisc + 0.004 * S), L.backZ]);
        }
        const backRim = makeMesh('chair_back_rim', makeTaperedTube(rimPts, 0.018 * S, 28, 8, { closed: true }), matCream);
        animGroup.add(backRim);
    } else {
        const heartPts = [];
        const hScale = L.rDisc * 0.068;
        for (let i = 0; i < 28; i++) {
            const t = (i / 28) * Math.PI * 2;
            const hx = 16 * Math.pow(Math.sin(t), 3) * hScale;
            const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * hScale;
            heartPts.push([hx, hy]);
        }
        const heartOuterGeo = makeBeveledExtrude(heartPts, L.backThick, 0.016 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
        const backHeart = markNamedPart(makeMesh('chair_back_wafer_heart', heartOuterGeo, matWafer));
        backHeart.position.set(0, L.backCenterY + 0.015 * S, L.backZ - L.backThick * 0.5);
        animGroup.add(backHeart);
        backHostMesh = backHeart;

        const innerHeartPts = heartPts.map(([px, py]) => [px * 0.78, py * 0.78]);
        const heartInnerGeo = makeBeveledExtrude(innerHeartPts, 0.026 * S, 0.010 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
        const innerHeart = markNamedPart(makeMesh('chair_back_heart_cushion', heartInnerGeo, matGlaze));
        innerHeart.position.set(0, L.backCenterY + 0.015 * S, L.backZ + L.backThick * 0.36);
        animGroup.add(innerHeart);

        const biscuitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const biscuit = makeMesh(`chair_back_biscuit_${sgn > 0 ? 'l' : 'r'}`, biscuitGeo, matCream);
            biscuit.position.set(sgn * L.rDisc * 0.72, L.backCenterY + L.rDisc * 0.54, L.backZ - 0.006 * S);
            biscuit.rotation.set(0, 0, -sgn * 0.42);
            animGroup.add(biscuit);
        }
        biscuitGeo.dispose();
    }

    // 4. Back 3/4 Polish: Rear Brass Medallion & 512px Bakery Seal Decal
    const medGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rMedallion * 1.06, -0.014 * S], [L.rMedallion * 1.12, 0],
        [L.rMedallion * 1.04, 0.014 * S], [0, 0.014 * S]
    ], 18);
    const rearMedallion = markNamedPart(makeMesh('chair_rear_medallion', medGeo, matBrass));
    rearMedallion.rotation.x = Math.PI * 0.5;
    rearMedallion.position.set(0, L.backCenterY, L.backZ - L.backThick * 0.5 - 0.010 * S);
    animGroup.add(rearMedallion);
    medGeo.dispose();

    const decalD = L.rMedallion * 1.76;
    mountSurfaceDecal('chair_rear_seal_decal', rearMedallion, matSealDecal, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const rearGem = makeMesh('chair_rear_glow_stud', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGlow);
    rearGem.position.set(0, L.backCenterY - L.rMedallion * 1.55, L.backZ - L.backThick * 0.5 - 0.014 * S);
    animGroup.add(rearGem);

    // 5. Crown Candy Bow & Sugar-Crystal Finial (Localized Night Emissive)
    const bowY = L.backTopY + 0.010 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bowPts = [
            [0, bowY, L.backZ],
            [sgn * 0.058 * S, bowY + 0.056 * S, L.backZ + 0.010 * S],
            [sgn * 0.095 * S, bowY + 0.018 * S, L.backZ + 0.006 * S],
            [sgn * 0.052 * S, bowY - 0.022 * S, L.backZ],
            [0, bowY, L.backZ]
        ];
        const bowLoop = markNamedPart(makeMesh(`chair_crown_bow_${tag}`, makeTaperedTube(bowPts, [0.014 * S, 0.022 * S, 0.024 * S, 0.018 * S, 0.014 * S], 18, 8), matSprinkle));
        animGroup.add(bowLoop);
    }
    const crownGem = markNamedPart(makeMesh(
        'chair_crown_sugar_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
        matGlow
    ));
    crownGem.position.set(0, bowY + 0.008 * S, L.backZ + 0.014 * S);
    crownGem.rotation.set(0.25, 0.40, 0.15);
    animGroup.add(crownGem);

    // 6. Optional Candy-Cane Armrests (Structure Knob)
    if (hasArmrests) {
        const armBandGeo = makeLatheProfile([
            [0, -0.012 * S], [0.023 * S, -0.010 * S], [0.023 * S, 0.010 * S], [0, 0.012 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.seatW * 0.47);
            const armPts = [
                [sgn * (L.rDisc * 0.84), L.backCenterY - 0.05 * S, L.backZ + 0.012 * S],
                [ax, L.armY + 0.02 * S, -L.seatD * 0.16],
                [ax, L.armY, L.seatD * 0.24],
                [ax * 0.94, L.seatH - 0.03 * S, L.seatD * 0.34]
            ];
            const armRail = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeTaperedTube(armPts, [0.020 * S, 0.022 * S, 0.022 * S, 0.019 * S], 22, 10), matGlaze));
            animGroup.add(armRail);

            for (let b = 0; b < 3; b++) {
                const band = makeMesh(`chair_arm_stripe_${tag}_${b}`, armBandGeo, matCream);
                band.rotation.x = Math.PI * 0.5;
                band.position.set(ax, L.armY + 0.006 * S, -0.06 * S + b * 0.075 * S);
                animGroup.add(band);
            }

            const gumdrop = makeMesh(`chair_arm_gumdrop_${tag}`, makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.85, seed: sgn > 0 ? 11 : 23 }), matSprinkle);
            gumdrop.position.set(ax, L.armY + 0.012 * S, L.seatD * 0.23);
            animGroup.add(gumdrop);

            makeStrutBetween(
                `chair_arm_post_${tag}`,
                [ax * 0.94, L.apronY, L.seatD * 0.20],
                [ax, L.armY - 0.005 * S, L.seatD * 0.20],
                0.013 * S, matBrass, { parent: animGroup, embed: 0.016 * S }
            );
        }
        armBandGeo.dispose();
    }

    // 7. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_candy_chair_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatH * 0.5, 0],
        halfExtents: [L.seatW * 0.52, L.seatH * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_candy_chair_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.backCenterY, L.backZ],
        halfExtents: [L.rDisc * 1.05, L.rDisc * 1.10, L.backThick * 0.75],
        layer: 'prop'
    });

    if (backHostMesh) backHostMesh.userData.isHeroBackrest = true;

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