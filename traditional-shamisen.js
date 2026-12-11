// Asset: traditional_shamisen | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Japanese 3-stringed shamisen with sculpted tenjin scroll, itomaki pegs, doukake silk guard, bachi plectrum & stage stand.
export const meta = {
    id: 'traditional_shamisen',
    name: 'Traditional Shamisen',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'acoustic_string'],
    sceneTags: ['shamisen', 'music', 'instrument', 'japanese', 'stage', 'wood', 'lacquer', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kouki_vermilion', options: ['kouki_vermilion', 'tsugaru_ebony', 'sakura_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.70, min: 0.60, max: 0.80, step: 0.05 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasBachi: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kouki Stage Shamisen', values: { colorway: 'kouki_vermilion', accentColor: '', neckLength: 0.70, hasStand: true, hasBachi: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Sakura Shamisen', values: { colorway: 'sakura_ivory', accentColor: '', neckLength: 0.60, hasStand: false, hasBachi: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tsugaru Concert Master', values: { colorway: 'tsugaru_ebony', accentColor: '', neckLength: 0.80, hasStand: true, hasBachi: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Stage Recital', values: { colorway: 'kouki_vermilion', accentColor: '#FF9E2C', neckLength: 0.70, hasStand: true, hasBachi: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Freestanding w/ Bachi', values: { colorway: 'tsugaru_ebony', accentColor: '#FF3B6B', neckLength: 0.75, hasStand: false, hasBachi: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['koto_floor_zither', 'taiko_stage_drum', 'lacquer_music_stand', 'paper_stage_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kouki_vermilion', 'tsugaru_ebony', 'sakura_ivory'], 'kouki_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.60, 0.80, 0.70);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasBachi = options.hasBachi !== undefined ? Boolean(options.hasBachi) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hasStand, hasBachi, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kouki_vermilion: { wood: '#5A261B', lacquer: '#231D21', skin: '#F6EEDC', silk: '#C93B4B', ivory: '#FFF6E5', brass: '#D4A24C', peg: '#3B2318', glow: '#FF9E2C' },
        tsugaru_ebony: { wood: '#2B2226', lacquer: '#1B1D24', skin: '#F3ECE0', silk: '#2F6FD6', ivory: '#F7EFE0', brass: '#D9AE5B', peg: '#20191C', glow: '#00E5FF' },
        sakura_ivory: { wood: '#8A5236', lacquer: '#472B2E', skin: '#FFF9F0', silk: '#E06C88', ivory: '#FFFDF7', brass: '#DFB664', peg: '#6B3D28', glow: '#FFB7C5' }
    };
    const pal = PALETTES[colorway] || PALETTES.kouki_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standPlinthH = hasStand ? 0.038 * S : 0;
    const douW = 0.215 * S;
    const douH = 0.235 * S;
    const douD = 0.104 * S;
    const douCenterY = hasStand ? (standPlinthH + 0.044 * S + douH * 0.5) : (douH * 0.5 + 0.022 * S);
    const douTopY = douCenterY + douH * 0.5;
    const neckLen = neckLength * S;
    const neckTopY = douTopY + neckLen;

    const L = strictLayout({
        S, standPlinthH,
        douW, douH, douD, douCenterY, douTopY,
        saoW: 0.030 * S, saoD: 0.028 * S, neckLen, neckTopY,
        komaW: 0.068 * S, komaH: 0.020 * S, komaY: douCenterY - douH * 0.20,
        standW: 0.34 * S, standD: 0.26 * S,
        plinthZ: -0.015 * S,
        rString1: 0.0022 * S, rString2: 0.0017 * S, rString3: 0.0013 * S,
        rPegBase: 0.0095 * S, rPegTip: 0.0052 * S, pegLen: 0.118 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_shamisen_wood', 'wood_natural', { color: pal.wood, roughness: 0.64, metalness: 0.03 });
    const matLacquer = makeMat('mat_shamisen_lacquer', 'primary_surface', { color: pal.lacquer, roughness: 0.38, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.25 });
    const matSkin = makeMat('mat_shamisen_skin', 'organic_skin', { color: pal.skin, roughness: 0.56, metalness: 0.02, microKind: 'leather' });
    const matSilk = makeMat('mat_shamisen_silk', 'cloth_accent', { color: pal.silk, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIvory = makeMat('mat_shamisen_ivory', 'secondary_trim', { color: pal.ivory, roughness: 0.32, metalness: 0.04 });
    const matBrass = makeMat('mat_shamisen_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPeg = makeMat('mat_shamisen_peg', 'wood_natural', { color: pal.peg, roughness: 0.46, metalness: 0.05 });
    const matString = makeMat('mat_shamisen_string', 'secondary_trim', { color: '#F2E5C6', roughness: 0.48, metalness: 0.06 });
    const matGlow = makeMat('mat_shamisen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_shamisen_bachikawa', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Protective half-moon bachi-kawa striking patch on right side of drumhead
        ctx.save();
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.52, w * 0.44, Math.PI * 0.52, Math.PI * 1.48);
        ctx.lineTo(w * 0.96, h * 0.08);
        ctx.lineTo(w * 0.96, h * 0.96);
        ctx.closePath();
        ctx.fillStyle = 'rgba(248, 240, 220, 0.82)';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.85)';
        ctx.stroke();
        ctx.restore();
        // Subtle traditional seigaiha wave crest ornament in lower-left corner
        ctx.strokeStyle = 'rgba(180, 62, 62, 0.28)';
        ctx.lineWidth = 3;
        for (let r = 18; r <= 54; r += 12) {
            ctx.beginPath();
            ctx.arc(w * 0.24, h * 0.78, r, Math.PI, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.55)';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
    }, { size: 512, roughness: 0.54, metalness: 0.04 });

    const matPlaqueDecal = makeCanvasDecal('mat_shamisen_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E1A1D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 46px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAMISEN', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 160, transparent: false, roughness: 0.30, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kouki_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shamisen_wood) matByName.mat_shamisen_wood.color.set(p.wood);
        if (matByName.mat_shamisen_lacquer) matByName.mat_shamisen_lacquer.color.set(p.lacquer);
        if (matByName.mat_shamisen_skin) matByName.mat_shamisen_skin.color.set(p.skin);
        if (matByName.mat_shamisen_silk) matByName.mat_shamisen_silk.color.set(p.silk);
        if (matByName.mat_shamisen_ivory) matByName.mat_shamisen_ivory.color.set(p.ivory);
        if (matByName.mat_shamisen_brass) matByName.mat_shamisen_brass.color.set(p.brass);
        if (matByName.mat_shamisen_peg) matByName.mat_shamisen_peg.color.set(p.peg);
        if (matByName.mat_shamisen_glow) {
            matByName.mat_shamisen_glow.color.set(g);
            setDayEmissive(matByName.mat_shamisen_glow, g, 0.18);
            setNightEmissive(matByName.mat_shamisen_glow, g, 1.45);
        }
    });

    // ---- 1. Soundbox (Dou), Front/Rear Skins (Kawa) & Bachi-kawa Decal ----
    const douBody = markNamedPart(makeMesh('shamisen_dou_body', makeRoundedBox(L.douW, L.douH, L.douD, 0.026 * S, 3, 2.2), matWood));
    douBody.position.set(0, L.douCenterY, 0);
    animGroup.add(douBody);

    const skinW = L.douW * 0.86, skinH = L.douH * 0.87, skinThick = 0.010 * S;
    const kawaFront = markNamedPart(makeMesh('shamisen_kawa_front', makeRoundedBox(skinW, skinH, skinThick, 0.008 * S, 2, 2.4), matSkin));
    kawaFront.position.set(0, L.douCenterY, L.douD * 0.5 + 0.002 * S);
    const kawaBack = markNamedPart(makeMesh('shamisen_kawa_back', makeRoundedBox(skinW, skinH, skinThick, 0.008 * S, 2, 2.4), matSkin));
    kawaBack.position.set(0, L.douCenterY, -L.douD * 0.5 - 0.002 * S);
    animGroup.add(kawaFront, kawaBack);

    mountSurfaceDecal('shamisen_bachikawa_decal', kawaFront, matFrontDecal, [skinW * 0.90, skinH * 0.90], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 2. Asymmetric Silk Doukake Guard, Braided Cord & Dual Tassels ----
    const doukakeWrap = markNamedPart(makeMesh('shamisen_doukake_guard', makeCurvedPatch(L.douD * 0.92, L.douH * 0.72, 0.008 * S, 0.85, 0.25, { segX: 8, segY: 8 }), matSilk));
    doukakeWrap.rotation.y = -Math.PI * 0.5;
    doukakeWrap.position.set(-L.douW * 0.5 - 0.004 * S, L.douCenterY + 0.010 * S, 0);
    const doukakeTrim = makeMesh('shamisen_doukake_trim', makeRoundedBox(0.012 * S, L.douH * 0.74, L.douD * 0.14, 0.004 * S, 1, 2.5), matBrass);
    doukakeTrim.position.set(-L.douW * 0.5 - 0.006 * S, L.douCenterY + 0.010 * S, L.douD * 0.42);
    animGroup.add(doukakeWrap, doukakeTrim);

    const cordPts = [
        [-L.douW * 0.48, L.douCenterY + L.douH * 0.36, 0.020 * S],
        [-L.douW * 0.34, L.douTopY + 0.008 * S, 0.016 * S],
        [-0.018 * S, L.douTopY + 0.012 * S, 0.012 * S],
        [-0.018 * S, L.douTopY + 0.012 * S, -0.014 * S],
        [-L.douW * 0.38, L.douTopY + 0.006 * S, -0.022 * S],
        [-L.douW * 0.51, L.douCenterY + L.douH * 0.28, -0.028 * S]
    ];
    const doukakeCord = makeMesh('shamisen_doukake_cord', makeTaperedTube(cordPts, 0.0045 * S, 14, 6, { profile: 'round' }), matSilk);
    animGroup.add(doukakeCord);

    const tasselGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.004 * S], [0.006 * S, 0.036 * S], [0.008 * S, 0.044 * S], [0.003 * S, 0.048 * S], [0, 0.048 * S]], 8);
    const tassel1 = makeMesh('shamisen_tassel_front', tasselGeo, matSilk);
    tassel1.position.set(-L.douW * 0.52, L.douCenterY + L.douH * 0.12, -0.024 * S);
    tassel1.rotation.z = -0.14;
    const tassel2 = makeMesh('shamisen_tassel_rear', tasselGeo, matSilk);
    tassel2.position.set(-L.douW * 0.53, L.douCenterY + L.douH * 0.09, -0.036 * S);
    tassel2.rotation.z = -0.22;
    animGroup.add(tassel1, tassel2);
    tasselGeo.dispose();

    // ---- 3. Lower Tang (Nakago-saki), Braided Tailpiece (Neo) & Bridge (Koma) ----
    const nakago = markNamedPart(makeMesh('shamisen_nakago_tang', makeRoundedBox(0.026 * S, 0.034 * S, 0.024 * S, 0.006 * S, 2, 2.4), matWood));
    nakago.position.set(0, L.douCenterY - L.douH * 0.5 - 0.005 * S, 0);
    const nakagoCap = makeMesh('shamisen_nakago_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.029 * S, 0.010 * S, 0.027 * S, 0.004 * S, 1, 2.5)), matBrass);
    nakagoCap.position.set(0, L.douCenterY - L.douH * 0.5 - 0.018 * S, 0);
    animGroup.add(nakago, nakagoCap);

    const neoPts = [
        [-0.011 * S, L.douCenterY - L.douH * 0.5 - 0.008 * S, 0.006 * S],
        [-0.014 * S, L.douCenterY - L.douH * 0.45, L.douD * 0.5 + 0.011 * S],
        [0, L.douCenterY - L.douH * 0.42, L.douD * 0.5 + 0.014 * S],
        [0.014 * S, L.douCenterY - L.douH * 0.45, L.douD * 0.5 + 0.011 * S],
        [0.011 * S, L.douCenterY - L.douH * 0.5 - 0.008 * S, 0.006 * S]
    ];
    const neoCord = markNamedPart(makeMesh('shamisen_neo_tailpiece', makeTaperedTube(neoPts, 0.0055 * S, 12, 6, { profile: 'strap', aspect: 1.4 }), matSilk));
    animGroup.add(neoCord);

    const komaPts = [
        [-L.komaW * 0.5, 0], [-L.komaW * 0.36, L.komaH], [L.komaW * 0.36, L.komaH], [L.komaW * 0.5, 0],
        [L.komaW * 0.28, 0], [L.komaW * 0.16, L.komaH * 0.44], [-L.komaW * 0.16, L.komaH * 0.44], [-L.komaW * 0.28, 0]
    ];
    const komaBridge = markNamedPart(makeMesh('shamisen_koma_bridge', bakeConvexEdgeHighlight(makeBeveledExtrude(komaPts, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 })), matIvory));
    komaBridge.rotation.x = Math.PI * 0.5;
    komaBridge.position.set(0, L.komaY, L.douD * 0.5 + 0.005 * S);
    animGroup.add(komaBridge);

    // ---- 4. Neck (Sao), Hatomune Collar, Joinery Bands, Azuma-sawari & Kamigoma Nut ----
    const hatomune = markNamedPart(makeMesh('shamisen_hatomune_collar', makeRoundedBox(L.saoW * 1.45, 0.044 * S, L.saoD * 1.65, 0.010 * S, 2, 2.2, 0.72), matWood));
    hatomune.position.set(0, L.douTopY + 0.012 * S, 0.002 * S);
    const saoNeck = markNamedPart(makeMesh('shamisen_sao_neck', makeRoundedBox(L.saoW, L.neckLen + 0.020 * S, L.saoD, 0.008 * S, 2, 2.35, 0.92), matWood));
    saoNeck.position.set(0, L.douTopY + L.neckLen * 0.5 - 0.006 * S, 0);
    animGroup.add(hatomune, saoNeck);

    // Three-piece mitsuori brass joinery rings + subtle position dots
    for (const [idx, frac] of [0.34, 0.68].entries()) {
        const ringY = L.douTopY + L.neckLen * frac;
        const ring = makeMesh(`shamisen_tsugite_band_${idx + 1}`, makeRoundedBox(L.saoW * 1.08, 0.007 * S, L.saoD * 1.08, 0.002 * S, 1, 2.5), matBrass);
        ring.position.set(0, ringY, 0);
        animGroup.add(ring);
    }

    const kamigoma = markNamedPart(makeMesh('shamisen_kamigoma_nut', bakeConvexEdgeHighlight(makeRoundedBox(L.saoW * 1.06, 0.011 * S, 0.010 * S, 0.0025 * S, 1, 2.5)), matBrass));
    kamigoma.position.set(0, L.neckTopY - 0.008 * S, L.saoD * 0.5 + 0.002 * S);
    animGroup.add(kamigoma);

    const sawariGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.010 * S], [0.0085 * S, 0.012 * S], [0.0085 * S, 0.019 * S], [0.004 * S, 0.022 * S], [0, 0.022 * S]], 8);
    const sawariScrew = markNamedPart(makeMesh('shamisen_azuma_sawari', sawariGeo, matBrass));
    sawariScrew.rotation.z = -Math.PI * 0.5;
    sawariScrew.position.set(L.saoW * 0.45, L.neckTopY - 0.036 * S, 0.003 * S);
    animGroup.add(sawariScrew);
    sawariGeo.dispose();

    // ---- 5. Curved Headstock (Tenjin), Recessed Pegbox (Itogura) & 3 Faceted Itomaki Pegs ----
    const tenjinPts = [
        [0.015 * S, -0.012 * S],
        [0.016 * S, 0.048 * S],
        [0.002 * S, 0.098 * S],
        [-0.034 * S, 0.138 * S],
        [-0.078 * S, 0.152 * S],
        [-0.092 * S, 0.132 * S],
        [-0.056 * S, 0.106 * S],
        [-0.028 * S, 0.064 * S],
        [-0.016 * S, -0.012 * S]
    ];
    const tenjinScroll = markNamedPart(makeMesh('shamisen_tenjin_scroll', bakeConvexEdgeHighlight(makeBeveledExtrude(tenjinPts, L.saoW * 1.18, 0.0045 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 })), matWood));
    tenjinScroll.position.set(0, L.neckTopY, 0);
    animGroup.add(tenjinScroll);

    const itoguraSlot = makeMesh('shamisen_itogura_pegbox', makeRecessedPanel(L.saoW * 0.86, 0.088 * S, 0.022 * S, 0.006 * S, 0.014 * S, 0.002 * S, { upAxis: '+z' }), matLacquer);
    itoguraSlot.position.set(0, L.neckTopY + 0.048 * S, 0.002 * S);
    itoguraSlot.rotation.x = -0.26;
    const tenjinCap = makeMesh('shamisen_tenjin_gold_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.saoW * 1.24, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4)), matBrass);
    tenjinCap.position.set(0, L.neckTopY + 0.141 * S, -0.081 * S);
    tenjinCap.rotation.x = -0.62;
    animGroup.add(itoguraSlot, tenjinCap);

    const pegGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPegTip, 0.004 * S], [L.rPegBase * 0.78, L.pegLen * 0.65],
        [L.rPegBase * 1.12, L.pegLen * 0.88], [L.rPegBase * 0.95, L.pegLen], [0, L.pegLen]
    ], 6)));
    const pegCapGeo = makeLatheProfile([[0, 0], [L.rPegBase * 1.02, 0.002 * S], [L.rPegBase * 0.92, 0.012 * S], [0, 0.014 * S]], 8);
    const pegSpecs = [
        { tag: '1_r', sgn: -1, y: L.neckTopY + 0.026 * S, z: 0.000 * S },
        { tag: '2_l', sgn: 1, y: L.neckTopY + 0.058 * S, z: -0.011 * S },
        { tag: '3_r', sgn: -1, y: L.neckTopY + 0.088 * S, z: -0.026 * S }
    ];
    for (const p of pegSpecs) {
        const peg = markNamedPart(makeMesh(`shamisen_itomaki_${p.tag}`, pegGeo, matPeg));
        peg.rotation.z = p.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        peg.position.set(-p.sgn * L.saoW * 0.28, p.y, p.z);
        const cap = makeMesh(`shamisen_itomaki_cap_${p.tag}`, pegCapGeo, matIvory);
        cap.rotation.z = p.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(p.sgn * (L.pegLen - L.saoW * 0.30), p.y, p.z);
        animGroup.add(peg, cap);
    }
    pegGeo.dispose(); pegCapGeo.dispose();

    // ---- 6. Three Graded Silk Strings (Ichi / Ni / San-no-ito) ----
    const stringDefs = [
        { name: 'ichi', sx: 0.010 * S, r: L.rString1, py: pegSpecs[0].y, pz: pegSpecs[0].z },
        { name: 'ni', sx: 0.0, r: L.rString2, py: pegSpecs[1].y, pz: pegSpecs[1].z },
        { name: 'san', sx: -0.010 * S, r: L.rString3, py: pegSpecs[2].y, pz: pegSpecs[2].z }
    ];
    const komaFrontZ = L.douD * 0.5 + 0.005 * S + L.komaH;
    const nutFrontZ = L.saoD * 0.5 + 0.006 * S;
    for (const st of stringDefs) {
        const pNeo = [st.sx * 0.85, L.douCenterY - L.douH * 0.43, L.douD * 0.5 + 0.013 * S];
        const pKoma = [st.sx, L.komaY, komaFrontZ];
        const pNut = [st.sx * 0.72, L.neckTopY - 0.008 * S, nutFrontZ];
        const pPeg = [st.sx * 0.45, st.py, st.pz + 0.004 * S];
        makeStrutBetween(`shamisen_string_${st.name}_low`, pNeo, pKoma, st.r, matString, { parent: animGroup, embed: 0.003 * S, radialSeg: 6 });
        makeStrutBetween(`shamisen_string_${st.name}_main`, pKoma, pNut, st.r, matString, { parent: animGroup, embed: 0.003 * S, radialSeg: 6 });
        makeStrutBetween(`shamisen_string_${st.name}_head`, pNut, pPeg, st.r, matString, { parent: animGroup, embed: 0.003 * S, radialSeg: 6 });
    }

    // ---- 7. Optional Lacquered Stage Stand (hasStand structure knob) ----
    const standNodes = [];
    if (hasStand) {
        const plinth = markNamedPart(makeMesh('shamisen_stand_plinth', makeRoundedBox(L.standW, L.standPlinthH, L.standD, 0.010 * S, 2, 2.45), matLacquer));
        plinth.position.set(0, L.standPlinthH * 0.5, L.plinthZ);
        animGroup.add(plinth); standNodes.push(plinth);

        // Recessed luminous stage trim along front plinth
        const glowStrip = makeMesh('shamisen_stand_stage_glow', makeRoundedBox(L.standW * 0.74, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
        glowStrip.position.set(0, L.standPlinthH * 0.5, L.plinthZ + L.standD * 0.5 + 0.002 * S);
        animGroup.add(glowStrip);

        // Front nameplate plaque mounted proud of plinth
        const plaqueFrame = makeMesh('shamisen_stand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
        mountOnBounds(plaqueFrame, plinth, '+z', 0.002 * S, [0, 0.002 * S, 0], animGroup);
        mountSurfaceDecal('shamisen_stand_plaque_text', plaqueFrame, matPlaqueDecal, [0.102 * S, 0.022 * S], { face: '+z', surfaceOffset: 0.0035 });

        // Lower velvet-lined cradle cushion supporting dou bottom
        const cradleBase = makeMesh('shamisen_stand_cradle_base', makeRoundedBox(L.douW * 0.88, 0.028 * S, L.douD * 1.15, 0.008 * S, 2, 2.4), matLacquer);
        cradleBase.position.set(0, L.standPlinthH + 0.014 * S, 0);
        const cradlePad = makeMesh('shamisen_stand_cradle_pad', makeRoundedBox(L.douW * 0.78, 0.020 * S, L.douD * 0.96, 0.007 * S, 2, 2.2), matSilk);
        cradlePad.position.set(0, L.standPlinthH + 0.036 * S, 0);
        animGroup.add(cradleBase, cradlePad); standNodes.push(cradleBase, cradlePad);

        // Twin vertical rear stanchions + crossbars + brass ferrules
        const postTopY = L.douTopY + L.neckLen * 0.56;
        const postZ = -L.douD * 0.5 - 0.048 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.054 * S;
            const post = markNamedPart(makeStrutBetween(`shamisen_stand_post_${tag}`, [px, L.standPlinthH - 0.008 * S, postZ], [px * 0.76, postTopY, postZ + 0.026 * S], 0.012 * S, matLacquer, { parent: animGroup, embed: 0.012 * S }));
            const brace = makeStrutBetween(`shamisen_stand_brace_${tag}`, [px * 1.35, L.standPlinthH - 0.004 * S, postZ - 0.035 * S], [px * 0.90, L.douCenterY + 0.06 * S, postZ + 0.006 * S], 0.009 * S, matLacquer, { parent: animGroup, embed: 0.010 * S });
            const footCap = makeMesh(`shamisen_stand_ferrule_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, 0.030 * S, 0.004 * S, 1, 2.5)), matBrass);
            footCap.position.set(px, L.standPlinthH + 0.005 * S, postZ);
            animGroup.add(footCap);
            standNodes.push(post, brace);
        }
        makeStrutBetween('shamisen_stand_cross_low', [-0.056 * S, L.douCenterY + 0.02 * S, postZ + 0.005 * S], [0.056 * S, L.douCenterY + 0.02 * S, postZ + 0.005 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('shamisen_stand_cross_top', [-0.044 * S, postTopY - 0.010 * S, postZ + 0.026 * S], [0.044 * S, postTopY - 0.010 * S, postZ + 0.026 * S], 0.011 * S, matLacquer, { parent: animGroup, embed: 0.010 * S });

        // Upper velvet-lined U-yoke catching the neck
        const yokePts = [
            [-L.saoW * 0.78, postTopY - 0.008 * S, 0.012 * S],
            [-L.saoW * 0.72, postTopY - 0.008 * S, -L.saoD * 0.65],
            [0, postTopY - 0.008 * S, postZ + 0.024 * S],
            [L.saoW * 0.72, postTopY - 0.008 * S, -L.saoD * 0.65],
            [L.saoW * 0.78, postTopY - 0.008 * S, 0.012 * S]
        ];
        const neckYoke = markNamedPart(makeMesh('shamisen_stand_neck_yoke', makeTaperedTube(yokePts, 0.009 * S, 16, 8, { profile: 'round' }), matSilk));
        animGroup.add(neckYoke); standNodes.push(neckYoke);
    }

    // ---- 8. Optional Ginkgo-Leaf Bachi Plectrum (hasBachi structure knob) ----
    if (hasBachi) {
        const bachiPts = [
            [-0.012 * S, 0], [0.012 * S, 0],
            [0.014 * S, 0.072 * S], [0.046 * S, 0.168 * S],
            [0.028 * S, 0.178 * S], [-0.028 * S, 0.178 * S],
            [-0.046 * S, 0.168 * S], [-0.014 * S, 0.072 * S]
        ];
        const bachiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bachiPts, 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const bachiBlade = markNamedPart(makeMesh('shamisen_bachi_plectrum', bachiGeo, matIvory));
        const bachiGrip = makeMesh('shamisen_bachi_grip', makeRoundedBox(0.028 * S, 0.042 * S, 0.015 * S, 0.004 * S, 1, 2.5), matSilk);

        if (hasStand) {
            const bx = -L.standW * 0.36, bz = 0.028 * S;
            const bachiRest = makeMesh('shamisen_bachi_rest', makeRoundedBox(0.056 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.5), matBrass);
            bachiRest.position.set(bx, L.standPlinthH + 0.009 * S, bz);
            bachiBlade.position.set(bx, L.standPlinthH + 0.016 * S, bz);
            bachiBlade.rotation.set(-0.22, 0.32, 0.10);
            bachiGrip.position.set(bx - 0.004 * S, L.standPlinthH + 0.044 * S, bz - 0.006 * S);
            bachiGrip.rotation.set(-0.22, 0.32, 0.10);
            animGroup.add(bachiRest, bachiBlade, bachiGrip);
        } else {
            const bx = -L.douW * 0.5 - 0.042 * S, bz = 0.022 * S;
            bachiBlade.position.set(bx, 0.006 * S, bz);
            bachiBlade.rotation.set(-0.18, 0.38, -0.24);
            bachiGrip.position.set(bx + 0.007 * S, 0.036 * S, bz - 0.005 * S);
            bachiGrip.rotation.set(-0.18, 0.38, -0.24);
            animGroup.add(bachiBlade, bachiGrip);
        }
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.neckTopY + 0.155 * S, -0.045 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([douBody, kawaFront, kawaBack], { name: 'col_shamisen_dou', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([saoNeck, tenjinScroll], { name: 'col_shamisen_neck', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasStand && standNodes.length > 0) {
        addAutoCollider(standNodes, { name: 'col_shamisen_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}